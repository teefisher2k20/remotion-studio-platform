"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import { Headphones } from "lucide-react";

export default function AuphonicPage() {
    const [audioUrl, setAudioUrl] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");

    const handleEnhance = async () => {
        if (!audioUrl) return;
        setIsProcessing(true);
        setStatusMessage("");
        try {
            const res = await fetch('/api/auphonic', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ audioUrl, leveler: true, filter: '80hz' })
            });
            const data = await res.json();
            if (data.success) setStatusMessage(data.message);
            else setStatusMessage("Error: " + data.error);
        } catch (err) {
            setStatusMessage("API Connection Error");
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-8 relative flex flex-col items-center justify-center text-center">
                <h1 className="text-4xl font-bold mb-4">Auphonic Enhancements</h1>
                <p className="text-zinc-400 max-w-lg mb-8">
                    Broadcast-grade audio processing. Enhance your video&apos;s audio natively before rendering.
                </p>
                <div className="glass-panel p-6 rounded-xl border border-white/10 w-full max-w-md text-left">
                    <h2 className="text-xl font-semibold mb-4 text-blue-400">Current Configuration</h2>
                    <ul className="space-y-4 text-sm text-zinc-300">
                        <li className="flex justify-between"><span>Adaptive Leveler</span> <span className="text-white font-medium">Enabled (-16 LUFS)</span></li>
                        <li className="flex justify-between"><span>Noise Reduction</span> <span className="text-white font-medium">Auto</span></li>
                        <li className="flex justify-between"><span>High-pass Filter</span> <span className="text-white font-medium">80 Hz</span></li>
                    </ul>
                </div>

                <div className="mt-8 flex gap-4 w-full max-w-md bg-white/5 p-4 rounded-xl items-center border border-white/10">
                    <input
                        type="url"
                        value={audioUrl}
                        onChange={(e) => setAudioUrl(e.target.value)}
                        placeholder="Path to audio (.wav/.mp3)"
                        className="flex-1 bg-black/50 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                    />
                    <button
                        onClick={handleEnhance}
                        disabled={isProcessing}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-md font-medium transition-colors flex items-center gap-2"
                    >
                        <Headphones className={`w-4 h-4 ${isProcessing ? "animate-pulse" : ""}`} />
                        {isProcessing ? "Enhancing..." : "Apply"}
                    </button>
                </div>
                {statusMessage && (
                    <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg w-full max-w-md text-sm">
                        {statusMessage}
                    </div>
                )}
            </main>
        </div>
    );
}
