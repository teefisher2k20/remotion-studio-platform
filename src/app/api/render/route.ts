import { NextResponse } from 'next/server';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import path from 'path';
import fs from 'fs';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { titleText, titleColor } = body;

        // Ensure public folder exists
        const publicDir = path.join(process.cwd(), 'public');
        if (!fs.existsSync(publicDir)) {
            fs.mkdirSync(publicDir, { recursive: true });
        }

        const inputProps = { titleText: titleText || "Next-Gen AI Video Studio", titleColor: titleColor || "#3b82f6", logoUrl: "" };

        // 0. Insert a 'Rendering...' record into Supabase
        let recordId = null;
        try {
            const { data, error } = await supabase
                .from('renders')
                .insert({
                    title: inputProps.titleText,
                    status: 'Rendering...',
                    time_label: 'Just now'
                })
                .select()
                .single();

            if (error) {
                console.error('Supabase insert error:', error);
            } else if (data) {
                recordId = data.id;
            }
        } catch (e) {
            console.error('Failed to create Supabase record:', e);
        }

        // 1. Bundle the composition
        // Entry point for the remotion project
        const entryPoint = path.join(process.cwd(), 'src', 'remotion', 'index.ts');

        console.log('Bundling Remotion project...');
        const bundleLocation = await bundle({
            entryPoint,
            webpackOverride: (config) => config,
        });

        // 2. Select Composition and inject props
        const compositionId = 'BrandShowcase';

        console.log('Evaluating composition...');
        const composition = await selectComposition({
            serveUrl: bundleLocation,
            id: compositionId,
            inputProps,
        });

        // 3. Render the media
        const outputFilename = `render-${Date.now()}.mp4`;
        const outputLocation = path.join(publicDir, outputFilename);

        console.log(`Rendering video to ${outputLocation}...`);
        await renderMedia({
            composition,
            serveUrl: bundleLocation,
            codec: 'h264',
            outputLocation,
            inputProps,
        });

        console.log('Render complete!');

        // 4. Update Supabase record to 'Ready'
        if (recordId) {
            try {
                await supabase
                    .from('renders')
                    .update({ status: 'Ready' })
                    .eq('id', recordId);
            } catch (e) {
                console.error('Failed to update Supabase record:', e);
            }
        }

        return NextResponse.json({
            success: true,
            url: `/${outputFilename}`, // Serve statically from public folder
        });

    } catch (error: any) {
        console.error('Render error:', error);
        return NextResponse.json(
            { error: 'Failed to render video', details: error.message },
            { status: 500 }
        );
    }
}
