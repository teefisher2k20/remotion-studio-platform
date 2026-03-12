import { NextResponse } from 'next/server';

// Voice Cloning / Custom TTS via ElevenLabs
export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { text, voiceId = 'pNInz6obpgDQGcFmaJgB', stability = 0.5, similarityBoost = 0.75 } = body;

        const token = process.env.ELEVENLABS_API_KEY;

        if (!token) {
            // Simulation mode
            return NextResponse.json({
                success: true,
                mode: 'simulation',
                message: 'ElevenLabs API key not set. Set ELEVENLABS_API_KEY to enable voice synthesis.',
                audioUrl: null,
            });
        }

        const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
            method: 'POST',
            headers: {
                'xi-api-key': token,
                'Content-Type': 'application/json',
                Accept: 'audio/mpeg',
            },
            body: JSON.stringify({
                text,
                model_id: 'eleven_turbo_v2',
                voice_settings: {
                    stability,
                    similarity_boost: similarityBoost,
                },
            }),
            signal: AbortSignal.timeout(30000),
        });

        if (!response.ok) {
            const err = await response.text();
            return NextResponse.json({ error: `ElevenLabs error: ${response.status}`, details: err }, { status: response.status });
        }

        const buffer = await response.arrayBuffer();
        const base64Audio = Buffer.from(buffer).toString('base64');

        return NextResponse.json({
            success: true,
            mode: 'live',
            audioUrl: `data:audio/mpeg;base64,${base64Audio}`,
        });
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        return NextResponse.json({ error: 'Voice synthesis failed', details: message }, { status: 500 });
    }
}

// List available voices
export async function GET() {
    const token = process.env.ELEVENLABS_API_KEY;
    if (!token) {
        return NextResponse.json({
            voices: [
                { voice_id: 'pNInz6obpgDQGcFmaJgB', name: 'Adam (Simulation)', category: 'premade' },
                { voice_id: 'EXAVITQu4vr4xnSDxMaL', name: 'Bella (Simulation)', category: 'premade' },
                { voice_id: 'VR6AewLTigWG4xSOukaG', name: 'Arnold (Simulation)', category: 'premade' },
            ],
            mode: 'simulation'
        });
    }
    try {
        const r = await fetch('https://api.elevenlabs.io/v1/voices', { headers: { 'xi-api-key': token } });
        const data = await r.json();
        return NextResponse.json({ voices: data.voices || [], mode: 'live' });
    } catch {
        return NextResponse.json({ error: 'Failed to fetch voices' }, { status: 500 });
    }
}
