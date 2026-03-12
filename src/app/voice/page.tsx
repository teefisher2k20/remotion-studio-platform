"use client";

import { useState, useRef, useEffect } from "react";
import { Mic2, Play, Loader2, Music, Volume2 } from "lucide-react";
import Sidebar from "@/components/Sidebar";

type Voice = { voice_id: string; name: string; category: string };

export default function VoicePage() {
    const [voices, setVoices] = useState<Voice[]>([]);
    const [selectedVoice, setSelectedVoice] = useState("");
    const [text, setText] = useState("Welcome to Studio AI. Render stunning videos in seconds.");
    const [stability, setStability] = useState(0.5);
    const [similarity, setSimilarity] = useState(0.75);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [mode, setMode] = useState<"simulation" | "live">("simulation");
    const audioRef = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        fetch('/api/tts').then(r => r.json()).then(data => {
            setVoices(data.voices || []);
            setMode(data.mode || "simulation");
            if (data.voices?.[0]) setSelectedVoice(data.voices[0].voice_id);
        });
    }, []);

    const handleGenerate = async () => {
        setIsGenerating(true);
        setAudioUrl(null);
        try {
            const res = await fetch('/api/tts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text, voiceId: selectedVoice, stability, similarityBoost: similarity }),
            });
            const data = await res.json();
            if (data.audioUrl) {
                setAudioUrl(data.audioUrl);
                setTimeout(() => audioRef.current?.play(), 100);
            } else {
                alert(data.message || "Voice synthesis is in simulation mode — set ELEVENLABS_API_KEY to enable real audio.");
            }
        } catch {
            alert("Failed to generate voice audio.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 flex flex-col relative overflow-y-auto p-8">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] -z-10" />

                <header className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <h1 className="text-3xl font-bold tracking-tight">Voice & TTS</h1>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${mode === 'live' ? 'bg-green-500/20 text-green-400 border-green-500/20' : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/20'}`}>
                            {mode === 'live' ? 'ElevenLabs Connected' : 'Simulation Mode'}
                        </span>
                    </div>
                    <p className="text-zinc-400">Transform your script into a natural-sounding voiceover using voice cloning.</p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Controls */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="glass-panel rounded-xl p-6 border border-white/10 space-y-5">
                            <h2 className="text-lg font-semibold flex items-center gap-2"><Volume2 className="w-5 h-5 text-indigo-400" /> Voice Settings</h2>

                            <div>
                                <label className="block text-xs font-medium text-zinc-400 mb-2">Select Voice</label>
                                <select
                                    aria-label="Voice selection"
                                    value={selectedVoice}
                                    onChange={e => setSelectedVoice(e.target.value)}
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500/50 cursor-pointer"
                                >
                                    {voices.map(v => (<option key={v.voice_id} value={v.voice_id}>{v.name} — {v.category}</option>))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-zinc-400 mb-2">Stability — {Math.round(stability * 100)}%</label>
                                <input type="range" min={0} max={1} step={0.05} value={stability} onChange={e => setStability(Number(e.target.value))} aria-label="Voice stability" className="w-full accent-indigo-500" />
                                <p className="text-xs text-zinc-500 mt-1">Higher = more consistent. Lower = more expressive.</p>
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-zinc-400 mb-2">Clarity/Similarity — {Math.round(similarity * 100)}%</label>
                                <input type="range" min={0} max={1} step={0.05} value={similarity} onChange={e => setSimilarity(Number(e.target.value))} aria-label="Voice similarity" className="w-full accent-indigo-500" />
                                <p className="text-xs text-zinc-500 mt-1">How closely the output matches the selected voice.</p>
                            </div>
                        </div>

                        <div className="glass-panel rounded-xl p-6 border border-white/10 space-y-5">
                            <h2 className="text-lg font-semibold flex items-center gap-2"><Music className="w-5 h-5 text-indigo-400" /> Script Input</h2>
                            <textarea
                                rows={6}
                                value={text}
                                onChange={e => setText(e.target.value)}
                                placeholder="Paste your script or type what you'd like the voice to say..."
                                aria-label="TTS script input"
                                className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 resize-none font-medium text-sm"
                            />
                            <button
                                onClick={handleGenerate}
                                disabled={isGenerating || !text}
                                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {isGenerating ? <><Loader2 className="w-4 h-4 animate-spin" /> Generating...</> : <><Mic2 className="w-4 h-4" /> Generate Voiceover</>}
                            </button>
                        </div>
                    </div>

                    {/* Audio Output */}
                    <div>
                        <div className="glass-panel rounded-xl p-6 border border-white/10 h-fit space-y-4">
                            <h2 className="text-lg font-semibold">Audio Output</h2>
                            {audioUrl ? (
                                <div className="space-y-4">
                                    <div className="bg-black/50 rounded-xl p-4 border border-indigo-500/20 flex flex-col items-center gap-3">
                                        <div className="w-16 h-16 rounded-full bg-indigo-500/20 flex items-center justify-center">
                                            <Play className="w-7 h-7 text-indigo-400 fill-current" />
                                        </div>
                                        <p className="text-sm text-zinc-400 text-center">Voiceover Ready</p>
                                    </div>
                                    <audio ref={audioRef} src={audioUrl} controls className="w-full" aria-label="Generated voiceover audio" />
                                    <a
                                        href={audioUrl}
                                        download="voiceover.mp3"
                                        className="w-full py-2.5 bg-white/5 border border-white/10 text-sm font-medium rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
                                    >
                                        Download MP3
                                    </a>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-12 text-zinc-600 text-center gap-2">
                                    <Mic2 className="w-10 h-10" />
                                    <p className="text-sm">No audio generated yet.</p>
                                    <p className="text-xs">Enter a script and hit Generate.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
