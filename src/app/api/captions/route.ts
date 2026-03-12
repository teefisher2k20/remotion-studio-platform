import { NextResponse } from 'next/server';

// Auto-Captions via Whisper AI on Hugging Face
export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const audioFile = formData.get('audio') as File | null;
        const token = process.env.HUGGINGFACE_API_KEY;

        if (!audioFile) {
            return NextResponse.json({ error: 'No audio file provided' }, { status: 400 });
        }

        if (!token) {
            // Simulation mode
            const simulatedCaptions = [
                { text: "Welcome to our AI Video Studio.", start: 0.0, end: 2.5 },
                { text: "Generate stunning videos in minutes.", start: 2.5, end: 5.0 },
                { text: "Powered by Remotion and Hugging Face.", start: 5.0, end: 8.0 },
                { text: "Start creating today.", start: 8.0, end: 10.0 },
            ];
            return NextResponse.json({ success: true, mode: 'simulation', captions: simulatedCaptions });
        }

        const audioBuffer = await audioFile.arrayBuffer();

        const response = await fetch('https://api-inference.huggingface.co/models/openai/whisper-large-v3', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': audioFile.type || 'audio/wav',
            },
            body: audioBuffer,
            signal: AbortSignal.timeout(60000),
        });

        if (!response.ok) {
            const err = await response.text();
            return NextResponse.json({ error: `Whisper API error: ${response.status}`, details: err }, { status: response.status });
        }

        const result = await response.json();

        // Whisper returns { text, chunks: [{timestamp: [start, end], text}] }
        const captions = (result.chunks || []).map((chunk: { timestamp: [number, number]; text: string }) => ({
            text: chunk.text.trim(),
            start: chunk.timestamp[0],
            end: chunk.timestamp[1],
        }));

        return NextResponse.json({ success: true, mode: 'live', captions, fullText: result.text });
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        return NextResponse.json({ error: 'Whisper transcription failed', details: message }, { status: 500 });
    }
}
