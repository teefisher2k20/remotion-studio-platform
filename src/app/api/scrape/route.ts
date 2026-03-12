import { NextResponse } from 'next/server';
import * as cheerio from 'cheerio';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { url } = body;

        if (!url) {
            return NextResponse.json({ error: 'URL is required' }, { status: 400 });
        }

        // Add protocol if missing
        let targetUrl = url;
        if (!/^https?:\/\//i.test(targetUrl)) {
            targetUrl = 'https://' + targetUrl;
        }

        const response = await fetch(targetUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
                'Accept-Language': 'en-US,en;q=0.5'
            },
            signal: AbortSignal.timeout(10000) // 10 second timeout
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
        }

        const html = await response.text();
        const $ = cheerio.load(html);

        // 1. Extract Title
        let title = $('title').text().trim();
        if (!title) {
            title = $('h1').first().text().trim();
        }
        if (!title) {
            title = new URL(targetUrl).hostname;
        }

        // short title 
        title = title.split('|')[0].trim();
        if (title.length > 25) {
            title = title.substring(0, 25) + '...';
        }

        // 2. Extract Primary Color (Fallback to a nice default if none found)
        let primaryColor = '#8b5cf6'; // Default purple

        // Try to find theme-color meta tag
        const themeColorMeta = $('meta[name="theme-color"]').attr('content');
        if (themeColorMeta && /^#([0-9A-F]{3}){1,2}$/i.test(themeColorMeta)) {
            primaryColor = themeColorMeta;
        } else {
            // Heuristic: Check common CSS variables or styles (very basic)
            // Look for style elements and do a regex match for colors
            let styleText = '';
            $('style').each((i, el) => {
                styleText += $(el).html() || '';
            });

            // Look for primary color definitions
            const colorMatch = styleText.match(/--(?:primary|brand)(?:-color)?\s*:\s*(#[0-9a-fA-F]{3,6})/i);
            if (colorMatch && colorMatch[1]) {
                primaryColor = colorMatch[1];
            } else {
                // Or just look for any highly used hex color
                const anyHex = styleText.match(/#([0-9a-fA-F]{6})/i);
                if (anyHex && anyHex[1] !== 'ffffff' && anyHex[1] !== '000000') {
                    primaryColor = anyHex[0];
                }
            }
        }

        // 3. Extract Font Family
        let fontFamily = 'Inter, sans-serif'; // Default
        const bodyStyle = $('body').attr('style');
        if (bodyStyle) {
            const fontMatch = bodyStyle.match(/font-family\s*:\s*([^;]+)/i);
            if (fontMatch && fontMatch[1]) {
                fontFamily = fontMatch[1].replace(/['"]/g, '').trim();
            }
        }

        return NextResponse.json({
            success: true,
            data: {
                title,
                primaryColor,
                fontFamily,
                url: targetUrl
            }
        });

    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error('Scraping error:', error);
        return NextResponse.json({
            error: 'Failed to scrape website',
            details: message
        }, { status: 500 });
    }
}
