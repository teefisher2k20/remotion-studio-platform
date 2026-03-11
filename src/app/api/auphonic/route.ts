import { NextResponse } from 'next/server';

// Auphonic API v1 Base URL
const AUPHONIC_API = 'https://auphonic.com/api';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { audioUrl, leveler = true, filter = '80hz' } = body;

        if (!audioUrl) {
            return NextResponse.json({ error: 'audioUrl is required' }, { status: 400 });
        }

        // Check if Auphonic credentials are configured
        const auphonicToken = process.env.AUPHONIC_API_KEY;

        if (!auphonicToken) {
            // Graceful fallback: simulate the response if no credentials are set
            console.warn('[Auphonic] No AUPHONIC_API_KEY set. Running in simulation mode.');
            await new Promise((resolve) => setTimeout(resolve, 1500));
            return NextResponse.json({
                success: true,
                status: 'ready',
                mode: 'simulation',
                message: 'Audio enhancement complete (simulated). Set AUPHONIC_API_KEY in .env.local for live processing.',
                processedAudioUrl: `/enhanced-audio-${Date.now()}.mp3`
            });
        }

        // --- Real Auphonic API integration ---

        // 2. Create a new Auphonic Production with the input URL
        const productionPayload = {
            metadata: { title: `Studio AI Enhancement - ${Date.now()}` },
            input_file: audioUrl,
            algorithms: {
                hipfilter: filter === '80hz', // High-pass filter at 80Hz
                leveler: leveler,             // Adaptive leveler
                normloudness: true,           // Normalize loudness
            },
            output_files: [
                { format: 'mp3', suffix: '-enhanced', bitrate: '192' }
            ]
        };

        const createRes = await fetch(`${AUPHONIC_API}/productions.json`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${auphonicToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(productionPayload)
        });

        if (!createRes.ok) {
            const err = await createRes.text();
            throw new Error(`Failed to create Auphonic production: ${err}`);
        }

        const production = await createRes.json();
        const productionUuid = production.data?.uuid;

        if (!productionUuid) {
            throw new Error('Auphonic did not return a production UUID');
        }

        // 3. Start the production
        await fetch(`${AUPHONIC_API}/production/${productionUuid}/start.json`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${auphonicToken}` }
        });

        // Return immediately with the job ID — the client can poll or use a webhook
        return NextResponse.json({
            success: true,
            status: 'processing',
            mode: 'live',
            message: `Auphonic production started. UUID: ${productionUuid}`,
            productionUuid,
            statusUrl: `${AUPHONIC_API}/production/${productionUuid}.json`
        });

    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error('Auphonic MCP error:', message);
        return NextResponse.json({ error: 'Failed to contact Auphonic API', details: message }, { status: 500 });
    }
}
