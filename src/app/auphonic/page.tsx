"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Sidebar from "@/components/Sidebar";
import { Headphones, Zap, Settings2 } from "lucide-react";

const PRESETS = [
    { id: "podcast", label: "Podcast", lufs: -16, hipfilter: true, noise: true },
    { id: "music", label: "Music", lufs: -14, hipfilter: false, noise: false },
    { id: "broadcast", label: "Broadcast", lufs: -23, hipfilter: true, noise: true },
];

export default function AuphonicPage() {
    const [audioUrl, setAudioUrl] = useState("");
    const [activePreset, setActivePreset] = useState("podcast");
    const [leveler, setLeveler] = useState(true);
    const [hipfilter, setHipfilter] = useState(true);
    const [lufs, setLufs] = useState(-16);
    const [isProcessing, setIsProcessing] = useState(false);
    const [result, setResult] = useState<{ success: boolean; message: string; mode?: string; url?: string } | null>(null);

    const applyPreset = (id: string) => {
        const p = PRESETS.find(p => p.id === id);
        if (!p) return;
        setActivePreset(id);
        setLeveler(true);
        setHipfilter(p.hipfilter);
        setLufs(p.lufs);
    };

    const handleEnhance = async () => {
        if (!audioUrl) return;
        setIsProcessing(true);
        setResult(null);
        try {
            const res = await fetch("/api/auphonic", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ audioUrl, leveler, filter: hipfilter ? "80hz" : "off", lufs }),
            });
            const data = await res.json();
            setResult({
                success: !!data.success,
                message: data.message || data.error,
                mode: data.mode,
                url: data.processedAudioUrl || data.statusUrl,
            });
        } catch {
            setResult({ success: false, message: "API Connection Error" });
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-8 relative">
                <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px] -z-10" />

                <header className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                            <Headphones className="w-8 h-8 text-cyan-400" />
                            Auphonic
                        </h1>
                        <p className="text-zinc-400 mt-1">Broadcast-grade AI audio enhancement pipeline</p>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg border border-white/10 text-sm">
                        <Headphones className="w-4 h-4 text-cyan-400" />
                        <span>{process.env.AUPHONIC_API_KEY ? "Live Mode" : "Simulation Mode"}</span>
                        <span className="text-xs px-2 py-0.5 bg-cyan-500/20 text-cyan-400 rounded-full">Auphonic API v1</span>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Preset Selector */}
                    <div className="glass-panel rounded-xl p-6 border border-white/10 h-fit space-y-4">
                        <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Presets</h2>
                        {PRESETS.map(p => (
                            <motion.button
                                key={p.id}
                                whileHover={{ scale: 1.02 }}
                                onClick={() => applyPreset(p.id)}
                                className={`w-full text-left p-4 rounded-lg border transition-all ${activePreset === p.id
                                    ? "bg-cyan-500/10 border-cyan-500/40 text-white"
                                    : "bg-white/[0.02] border-white/5 text-zinc-400 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                <p className="font-medium text-sm">{p.label}</p>
                                <p className="text-xs mt-1 opacity-60">Target: {p.lufs} LUFS · {p.hipfilter ? "Hi-Pass On" : "Hi-Pass Off"}</p>
                            </motion.button>
                        ))}

                        <div className="pt-4 border-t border-white/10 space-y-4">
                            <h3 className="text-sm font-semibold text-zinc-400 flex items-center gap-2"><Settings2 className="w-4 h-4" /> Manual</h3>
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Adaptive Leveler</span>
                                <button title="Toggle Adaptive Leveler" aria-label="Toggle Adaptive Leveler" onClick={() => setLeveler(!leveler)} className={`w-10 h-5 rounded-full transition-colors relative ${leveler ? "bg-cyan-500" : "bg-zinc-700"}`}>
                                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform ${leveler ? "left-5" : "left-0.5"}`} />
                                </button>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Hi-Pass Filter (80Hz)</span>
                                <button title="Toggle High-Pass Filter" aria-label="Toggle High-Pass Filter" onClick={() => setHipfilter(!hipfilter)} className={`w-10 h-5 rounded-full transition-colors relative ${hipfilter ? "bg-cyan-500" : "bg-zinc-700"}`}>
                                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform ${hipfilter ? "left-5" : "left-0.5"}`} />
                                </button>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-1"><span>Target LUFS</span><span className="font-mono text-cyan-400">{lufs}</span></div>
                                <input type="range" aria-label="Target LUFS" title="Target LUFS" min={-30} max={-10} value={lufs} onChange={e => setLufs(Number(e.target.value))}
                                    className="w-full accent-cyan-500" />
                            </div>
                        </div>

                        <div className="p-4 bg-cyan-500/5 border border-cyan-500/20 rounded-lg">
                            <p className="text-xs text-cyan-300 font-medium mb-1">API Key Required</p>
                            <p className="text-xs text-zinc-500">Add <code className="text-cyan-400">AUPHONIC_API_KEY</code> to <code className="text-zinc-400">.env.local</code> for live production processing.</p>
                        </div>
                    </div>

                    {/* Processing panel */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="lg:col-span-2 glass-panel rounded-xl p-6 border border-white/10 flex flex-col gap-6"
                    >
                        <div>
                            <h2 className="text-xl font-semibold mb-1">Audio Enhancement</h2>
                            <p className="text-sm text-zinc-400">Provide an audio file URL to run through the Auphonic production pipeline.</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-zinc-400 mb-2">Audio File URL</label>
                            <input
                                type="url"
                                value={audioUrl}
                                onChange={(e) => setAudioUrl(e.target.value)}
                                placeholder="https://your-audio-file.mp3"
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                            />
                        </div>

                        <div className="grid grid-cols-3 gap-4 text-sm">
                            <div className="p-3 bg-white/[0.02] rounded-lg border border-white/5">
                                <p className="text-zinc-500 text-xs">Leveler</p>
                                <p className={`font-medium mt-1 ${leveler ? "text-green-400" : "text-zinc-500"}`}>{leveler ? "Enabled" : "Disabled"}</p>
                            </div>
                            <div className="p-3 bg-white/[0.02] rounded-lg border border-white/5">
                                <p className="text-zinc-500 text-xs">Hi-Pass Filter</p>
                                <p className={`font-medium mt-1 ${hipfilter ? "text-green-400" : "text-zinc-500"}`}>{hipfilter ? "80 Hz" : "Off"}</p>
                            </div>
                            <div className="p-3 bg-white/[0.02] rounded-lg border border-white/5">
                                <p className="text-zinc-500 text-xs">Target LUFS</p>
                                <p className="font-medium mt-1 text-cyan-400 font-mono">{lufs} LUFS</p>
                            </div>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                            onClick={handleEnhance}
                            disabled={isProcessing || !audioUrl}
                            className="self-start flex items-center gap-2 px-6 py-3 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white rounded-lg font-medium transition-colors"
                        >
                            <Zap className={`w-4 h-4 ${isProcessing ? "animate-pulse" : ""}`} />
                            {isProcessing ? "Processing..." : "Enhance Audio"}
                        </motion.button>

                        {result && (
                            <motion.div
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                className={`p-4 rounded-lg border ${result.success ? "bg-green-500/10 border-green-500/20" : "bg-red-500/10 border-red-500/20"}`}
                            >
                                {result.mode && (
                                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium mr-2 ${result.mode === "simulation" ? "bg-yellow-500/20 text-yellow-400" : "bg-green-500/20 text-green-400"}`}>
                                        {result.mode === "simulation" ? "Simulated" : "Live"}
                                    </span>
                                )}
                                <p className={`text-sm mt-2 ${result.success ? "text-green-300" : "text-red-300"}`}>{result.message}</p>
                                {result.url && <p className="text-xs text-zinc-400 mt-1 font-mono break-all">{result.url}</p>}
                            </motion.div>
                        )}
                    </motion.div>
                </div>
            </main>
        </div>
    );
}
