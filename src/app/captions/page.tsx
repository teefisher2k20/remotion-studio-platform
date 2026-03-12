"use client";

import { useState, useRef } from "react";
import { Upload, Subtitles, Loader2, Clock, Download, Mic2 } from "lucide-react";
import Sidebar from "@/components/Sidebar";

type Caption = { text: string; start: number; end: number };

export default function CaptionsPage() {
    const [captions, setCaptions] = useState<Caption[]>([]);
    const [isTranscribing, setIsTranscribing] = useState(false);
    const [audioFile, setAudioFile] = useState<File | null>(null);
    const [style, setStyle] = useState<"tiktok" | "subtitle" | "karaoke">("tiktok");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const f = e.target.files?.[0];
        if (f) setAudioFile(f);
    };

    const handleTranscribe = async () => {
        if (!audioFile) return;
        setIsTranscribing(true);
        try {
            const formData = new FormData();
            formData.append('audio', audioFile);
            const res = await fetch('/api/captions', { method: 'POST', body: formData });
            const data = await res.json();
            setCaptions(data.captions || []);
        } catch {
            alert("Transcription failed.");
        } finally {
            setIsTranscribing(false);
        }
    };

    const formatTime = (s: number) => {
        const mm = Math.floor(s / 60).toString().padStart(2, '0');
        const ss = (s % 60).toFixed(1).padStart(4, '0');
        return `${mm}:${ss}`;
    };

    const exportSRT = () => {
        const srt = captions.map((c, i) => {
            const toSRTTime = (s: number) => {
                const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = Math.floor(s % 60), ms = Math.round((s % 1) * 1000);
                return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')},${ms.toString().padStart(3, '0')}`;
            };
            return `${i + 1}\n${toSRTTime(c.start)} --> ${toSRTTime(c.end)}\n${c.text}\n`;
        }).join('\n');
        const blob = new Blob([srt], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a'); a.href = url; a.download = 'captions.srt'; a.click();
    };

    const styleOptions = [
        { key: 'tiktok', label: 'TikTok Bold', desc: 'Large centered bold white text with drop shadow' },
        { key: 'subtitle', label: 'Subtitles', desc: 'Classic bottom-bar style for long-form videos' },
        { key: 'karaoke', label: 'Karaoke', desc: 'Word-by-word highlighted play-along style' },
    ] as const;

    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 flex flex-col relative overflow-y-auto p-8">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-[120px] -z-10" />

                <header className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">Auto-Captions</h1>
                    <p className="text-zinc-400 mt-1">Transcribe audio via Whisper AI and burn animated captions into your Remotion video.</p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Upload + Transcribe */}
                    <div className="space-y-6">
                        <div className="glass-panel rounded-xl p-6 border border-white/10 space-y-5">
                            <h2 className="text-lg font-semibold flex items-center gap-2"><Mic2 className="w-5 h-5 text-pink-400" /> Audio Source</h2>

                            <div
                                onClick={() => fileInputRef.current?.click()}
                                className={`border border-dashed rounded-xl p-8 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all ${audioFile ? 'border-pink-500/50 bg-pink-500/5' : 'border-white/10 hover:border-pink-500/30 hover:bg-pink-500/5'}`}
                            >
                                <Upload className={`w-10 h-10 ${audioFile ? 'text-pink-400' : 'text-zinc-500'}`} />
                                {audioFile ? (
                                    <>
                                        <p className="font-semibold text-pink-300">{audioFile.name}</p>
                                        <p className="text-xs text-zinc-500">{(audioFile.size / 1024 / 1024).toFixed(2)} MB • Click to change</p>
                                    </>
                                ) : (
                                    <>
                                        <p className="font-medium">Click to upload audio</p>
                                        <p className="text-xs text-zinc-500">MP3, WAV, M4A supported</p>
                                    </>
                                )}
                            </div>
                            <input ref={fileInputRef} type="file" accept="audio/*" className="hidden" onChange={handleFileChange} aria-label="Audio file upload" />

                            <button
                                onClick={handleTranscribe}
                                disabled={isTranscribing || !audioFile}
                                className="w-full py-3 bg-pink-600 hover:bg-pink-500 text-white font-medium rounded-xl transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                                {isTranscribing ? <><Loader2 className="w-4 h-4 animate-spin" /> Transcribing with Whisper...</> : <><Subtitles className="w-4 h-4" /> Transcribe Audio</>}
                            </button>
                        </div>

                        {/* Caption Style */}
                        <div className="glass-panel rounded-xl p-6 border border-white/10 space-y-3">
                            <h2 className="text-lg font-semibold">Caption Style</h2>
                            {styleOptions.map(opt => (
                                <button
                                    key={opt.key}
                                    onClick={() => setStyle(opt.key)}
                                    className={`w-full text-left p-4 rounded-xl border transition-all ${style === opt.key ? 'border-pink-500/50 bg-pink-500/10' : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.04]'}`}
                                >
                                    <p className="font-semibold text-sm">{opt.label}</p>
                                    <p className="text-xs text-zinc-400 mt-0.5">{opt.desc}</p>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Results */}
                    <div className="space-y-6">
                        <div className="glass-panel rounded-xl p-6 border border-white/10 h-fit">
                            <div className="flex items-center justify-between mb-5">
                                <h2 className="text-lg font-semibold flex items-center gap-2"><Clock className="w-5 h-5 text-pink-400" /> Transcript ({captions.length} segments)</h2>
                                {captions.length > 0 && (
                                    <button onClick={exportSRT} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-medium flex items-center gap-2 hover:bg-white/10 transition-colors">
                                        <Download className="w-3 h-3" /> Export SRT
                                    </button>
                                )}
                            </div>
                            {captions.length > 0 ? (
                                <div className="space-y-2 max-h-[480px] overflow-y-auto pr-1">
                                    {captions.map((c, i) => (
                                        <div key={i} className="flex gap-3 p-3 bg-white/[0.03] border border-white/5 rounded-lg hover:bg-white/[0.05] transition-colors">
                                            <span className="text-xs font-mono text-pink-400 shrink-0 pt-0.5">{formatTime(c.start)}</span>
                                            <p className="text-sm text-zinc-200 leading-relaxed">{c.text}</p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-16 text-zinc-600 text-center gap-2">
                                    <Subtitles className="w-10 h-10" />
                                    <p className="text-sm">No transcription yet.</p>
                                    <p className="text-xs">Upload audio and click "Transcribe" to start.</p>
                                </div>
                            )}
                        </div>

                        {captions.length > 0 && (
                            <div className="glass-panel rounded-xl p-6 border border-pink-500/20 bg-pink-500/5">
                                <h3 className="font-semibold text-pink-300 mb-2">Ready to Burn into Video</h3>
                                <p className="text-xs text-pink-200/70 leading-relaxed">These timestamps are compatible with <code className="bg-pink-500/20 px-1 rounded">@remotion/captions</code>. They will be injected into your composition using the selected <strong>{style}</strong> style. Export the timeline to trigger a render with captions embedded.</p>
                                <button className="mt-4 w-full py-2.5 bg-pink-600 hover:bg-pink-500 text-white font-medium rounded-xl transition-colors text-sm">
                                    Send Captions to Timeline
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
