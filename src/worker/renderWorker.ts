import { Worker } from 'bullmq';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import path from 'path';
import fs from 'fs';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://xyzcompany.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'public-anon-key';
const supabase = createClient(supabaseUrl, supabaseKey);

const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';
function parseRedisUrl(url: string) {
    try {
        const parsed = new URL(url);
        return { host: parsed.hostname || 'localhost', port: parseInt(parsed.port || '6379', 10), password: parsed.password || undefined };
    } catch { return { host: 'localhost', port: 6379 }; }
}
const connection = parseRedisUrl(redisUrl);

const worker = new Worker('render-queue', async job => {
    const { recordId, inputProps } = job.data as { recordId: string; inputProps: Record<string, unknown> };
    console.log(`[Job ${job.id}] Started rendering for record ${recordId}...`);

    try {
        await supabase.from('renders').update({ status: 'Rendering...' }).eq('id', recordId);

        const publicDir = path.join(process.cwd(), 'public');
        if (!fs.existsSync(publicDir)) {
            fs.mkdirSync(publicDir, { recursive: true });
        }

        const entryPoint = path.join(process.cwd(), 'src', 'remotion', 'index.ts');

        console.log(`[Job ${job.id}] Bundling Remotion project...`);
        const bundleLocation = await bundle({ entryPoint, webpackOverride: (config) => config });

        console.log(`[Job ${job.id}] Evaluating composition...`);
        const composition = await selectComposition({
            serveUrl: bundleLocation,
            id: 'BrandShowcase',
            inputProps,
        });

        const outputFilename = `render-${Date.now()}.mp4`;
        const outputLocation = path.join(publicDir, outputFilename);

        console.log(`[Job ${job.id}] Rendering video to ${outputLocation}...`);
        await renderMedia({
            composition,
            serveUrl: bundleLocation,
            codec: 'h264',
            outputLocation,
            inputProps,
        });

        console.log(`[Job ${job.id}] Render complete!`);
        await supabase.from('renders').update({ status: 'Ready' }).eq('id', recordId);

        return { outputFilename };
    } catch (e: unknown) {
        const message = e instanceof Error ? e.message : 'Unknown error';
        console.error(`[Job ${job.id}] Failed: ${message}`);
        await supabase.from('renders').update({ status: 'Failed' }).eq('id', recordId);
        throw e;
    }
}, { connection });

worker.on('completed', job => {
    console.log(`[Job ${job.id}] has completed!`);
});

worker.on('failed', (job, err) => {
    console.log(`[Job ${job?.id}] has failed with ${err.message}`);
});

console.log("Render Worker listening for jobs...");
