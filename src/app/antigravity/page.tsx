"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import { Play } from "lucide-react";

export default function AntiGravityPage() {
    const [videoUrl, setVideoUrl] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");

    const handleProcess = async () => {
        if (!videoUrl) return;
        setIsProcessing(true);
        setStatusMessage("");
        try {
            const res = await fetch('/api/antigravity', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fileUrl: videoUrl, action: 'remove_filler' })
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
                <h1 className="text-4xl font-bold mb-4">AntiGravity CLI</h1>
                <p className="text-zinc-400 max-w-lg mb-8">
                    Manage your automated video editing workflows, cut out filler words, and set up headless rendering paths.
                </p>
                <div className="glass-panel p-6 rounded-xl border border-white/10 w-full max-w-2xl text-left">
                    <h2 className="text-xl font-semibold mb-4 text-purple-400">Worker Status</h2>
                    <ul className="space-y-4 font-mono text-sm text-zinc-300">
                        <li className="flex justify-between p-3 bg-white/5 rounded"><span>Worker node_1</span> <span className="text-green-400">Idle / Ready</span></li>
                        <li className="flex justify-between p-3 bg-white/5 rounded"><span>Worker node_2</span> <span className="text-green-400">Idle / Ready</span></li>
                        <li className="flex justify-between p-3 bg-white/5 rounded"><span>Worker node_3</span> <span className="text-yellow-400">Processing (78%)</span></li>
                    </ul>
                </div>

                <div className="mt-8 flex gap-4 w-full max-w-2xl bg-white/5 p-4 rounded-xl items-center border border-white/10">
                    <input
                        type="url"
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                        placeholder="Path to raw video (.mp4)"
                        className="flex-1 bg-black/50 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    />
                    <button
                        onClick={handleProcess}
                        disabled={isProcessing}
                        className="px-6 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white rounded-md font-medium transition-colors flex items-center gap-2"
                    >
                        <Play className={`w-4 h-4 ${isProcessing ? "animate-pulse" : ""}`} />
                        {isProcessing ? "Extracting Filler..." : "Process Video"}
                    </button>
                </div>
                {statusMessage && (
                    <div className="mt-4 p-4 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg w-full max-w-2xl text-sm">
                        {statusMessage}
                    </div>
                )}
            </main>
        </div>
    );
}
