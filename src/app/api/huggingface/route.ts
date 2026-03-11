import { NextResponse } from 'next/server';

const HF_API = 'https://api-inference.huggingface.co/models';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { model, inputs, task } = body;

        const token = process.env.HUGGINGFACE_API_KEY;

        if (!token) {
            // Simulation mode
            await new Promise((r) => setTimeout(r, 1200));
            return NextResponse.json({
                success: true,
                mode: 'simulation',
                message: `Simulated ${task} output for model: ${model}`,
                output: `[Simulated result for "${inputs}" on ${model}]`,
            });
        }

        const response = await fetch(`${HF_API}/${model}`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ inputs }),
            signal: AbortSignal.timeout(30000),
        });

        if (!response.ok) {
            const err = await response.text();
            return NextResponse.json(
                { error: `Hugging Face API error: ${response.status}`, details: err },
                { status: response.status }
            );
        }

        const contentType = response.headers.get('content-type') || '';

        // Handle binary response (audio/image outputs)
        if (contentType.includes('audio') || contentType.includes('image')) {
            const buffer = await response.arrayBuffer();
            const base64 = Buffer.from(buffer).toString('base64');
            return NextResponse.json({
                success: true,
                mode: 'live',
                task,
                output: `data:${contentType};base64,${base64}`,
            });
        }

        const result = await response.json();
        return NextResponse.json({
            success: true,
            mode: 'live',
            task,
            output: result,
        });

    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        return NextResponse.json({ error: 'HuggingFace request failed', details: message }, { status: 500 });
    }
}

// Test connection endpoint
export async function GET() {
    const token = process.env.HUGGINGFACE_API_KEY;
    if (!token) {
        return NextResponse.json({ connected: false, mode: 'simulation', message: 'No HUGGINGFACE_API_KEY set.' });
    }
    try {
        const r = await fetch('https://huggingface.co/api/whoami-v2', {
            headers: { Authorization: `Bearer ${token}` },
        });
        if (!r.ok) return NextResponse.json({ connected: false, message: 'Invalid API key.' });
        const user = await r.json();
        return NextResponse.json({ connected: true, mode: 'live', username: user.name || user.fullname });
    } catch {
        return NextResponse.json({ connected: false, message: 'Connection failed.' });
    }
}
