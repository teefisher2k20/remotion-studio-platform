import { NextResponse } from 'next/server';

const MS_API = 'https://api-inference.modelscope.cn/api/v1';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { model, inputs, task } = body;

        const token = process.env.MODELSCOPE_API_KEY;

        if (!token) {
            await new Promise((r) => setTimeout(r, 1200));
            return NextResponse.json({
                success: true,
                mode: 'simulation',
                message: `Simulated ${task} output for model: ${model}`,
                output: `[Simulated result for "${inputs}" on ${model}]`,
            });
        }

        const response = await fetch(`${MS_API}/inference`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ model, input: { text: inputs }, parameters: {} }),
            signal: AbortSignal.timeout(30000),
        });

        if (!response.ok) {
            const err = await response.text();
            return NextResponse.json(
                { error: `ModelScope API error: ${response.status}`, details: err },
                { status: response.status }
            );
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
        return NextResponse.json({ error: 'ModelScope request failed', details: message }, { status: 500 });
    }
}

// Test connection endpoint
export async function GET() {
    const token = process.env.MODELSCOPE_API_KEY;
    if (!token) {
        return NextResponse.json({ connected: false, mode: 'simulation', message: 'No MODELSCOPE_API_KEY set.' });
    }
    try {
        const r = await fetch(`${MS_API}/status`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        if (!r.ok) return NextResponse.json({ connected: false, message: 'Invalid API key.' });
        return NextResponse.json({ connected: true, mode: 'live' });
    } catch {
        return NextResponse.json({ connected: false, message: 'Connection failed.' });
    }
}
