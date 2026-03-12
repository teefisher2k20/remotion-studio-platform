import { NextResponse } from 'next/server';

// Auto B-Roll fetching via Pexels + Unsplash
const PEXELS_API = 'https://api.pexels.com/videos/search';
const UNSPLASH_API = 'https://api.unsplash.com/search/photos';

interface BrollResult {
    id: string;
    type: 'video' | 'photo';
    keyword: string;
    url: string;
    thumbnail: string;
    source: string;
    alt?: string;
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { keywords, perPage = 6 }: { keywords: string[]; perPage?: number } = body;

        const pexelsKey = process.env.PEXELS_API_KEY;
        const unsplashKey = process.env.UNSPLASH_ACCESS_KEY;

        if (!pexelsKey && !unsplashKey) {
            // Simulation mode
            const fakeResults = keywords.flatMap((kw, i) => ([
                { id: `sim-${i}-1`, type: 'video', keyword: kw, url: `https://videos.pexels.com/video-files/1562206/1562206-uhd_2560_1440_24fps.mp4`, thumbnail: `https://images.pexels.com/videos/1562206/free-video-1562206.jpg`, source: 'Pexels (Simulation)' },
                { id: `sim-${i}-2`, type: 'photo', keyword: kw, url: `https://images.unsplash.com/photo-1518770660439-4636190af475?w=800`, thumbnail: `https://images.unsplash.com/photo-1518770660439-4636190af475?w=400`, source: 'Unsplash (Simulation)' },
            ]));
            return NextResponse.json({ success: true, mode: 'simulation', results: fakeResults.slice(0, perPage * 2) });
        }

        const allResults: BrollResult[] = [];

        // Fetch from Pexels Videos
        if (pexelsKey && keywords.length > 0) {
            const query = keywords.slice(0, 3).join(' ');
            try {
                const res = await fetch(`${PEXELS_API}?query=${encodeURIComponent(query)}&per_page=${perPage}`, {
                    headers: { Authorization: pexelsKey },
                });
                if (res.ok) {
                    const data = await res.json();
                    const videos = (data.videos || []).map((v: { id: number; video_files: { link: string }[]; image: string }) => ({
                        id: `pexels-${v.id}`,
                        type: 'video',
                        keyword: query,
                        url: v.video_files?.[0]?.link || '',
                        thumbnail: v.image,
                        source: 'Pexels',
                    }));
                    allResults.push(...videos);
                }
            } catch (e) { console.error('Pexels error:', e); }
        }

        // Fetch from Unsplash Photos
        if (unsplashKey && keywords.length > 0) {
            const query = keywords.slice(0, 3).join(' ');
            try {
                const res = await fetch(`${UNSPLASH_API}?query=${encodeURIComponent(query)}&per_page=${perPage}&client_id=${unsplashKey}`);
                if (res.ok) {
                    const data = await res.json();
                    const photos = (data.results || []).map((p: { id: string; urls: { regular: string; thumb: string }; alt_description: string }) => ({
                        id: `unsplash-${p.id}`,
                        type: 'photo',
                        keyword: query,
                        url: p.urls.regular,
                        thumbnail: p.urls.thumb,
                        alt: p.alt_description,
                        source: 'Unsplash',
                    }));
                    allResults.push(...photos);
                }
            } catch (e) { console.error('Unsplash error:', e); }
        }

        return NextResponse.json({ success: true, mode: 'live', results: allResults });
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        return NextResponse.json({ error: 'B-Roll fetch failed', details: message }, { status: 500 });
    }
}
