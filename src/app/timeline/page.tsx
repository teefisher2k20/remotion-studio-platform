/* eslint-disable react/forbid-dom-props, react/forbid-component-props */
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward, Scissors, Copy, Trash2, ZoomIn, ZoomOut, Clapperboard, Music, Type } from "lucide-react";
import Sidebar from "@/components/Sidebar";

export default function TimelineBuilderPage() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [zoom, setZoom] = useState(1);
    const [isExporting, setIsExporting] = useState(false);
    const [duration, setDuration] = useState(150);

    const durationOptions = [
        { label: "Short (5s)", frames: 150 },
        { label: "Standard (15s)", frames: 450 },
        { label: "Medium (30s)", frames: 900 },
        { label: "Long (45s)", frames: 1350 },
        { label: "1 Minute", frames: 1800 },
        { label: "2 Minutes", frames: 3600 },
        { label: "5 Minutes", frames: 9000 },
        { label: "10 Minutes", frames: 18000 },
    ];

    const handleExport = async () => {
        setIsExporting(true);
        try {
            const response = await fetch('/api/render', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ titleText: "Timeline Export", titleColor: "#8b5cf6", durationInFrames: duration }),
            });
            if (response.ok) {
                alert("Timeline export queued! The background worker is processing it. Check the Video Renders view for the output.");
            }
        } catch (error) {
            console.error("Export error:", error);
            alert("Export connection error.");
        } finally {
            setIsExporting(false);
        }
    };

    const tracks = [
        { id: "video", name: "Video", icon: <Clapperboard className="w-4 h-4" />, color: "bg-blue-500", clips: [{ id: 1, start: 0, duration: 40, name: "Intro.mp4" }, { id: 2, start: 40, duration: 60, name: "Product_Shot.mp4" }] },
        { id: "audio", name: "Audio", icon: <Music className="w-4 h-4" />, color: "bg-green-500", clips: [{ id: 3, start: 0, duration: 100, name: "Upbeat_Background.wav" }] },
        { id: "text", name: "Text", icon: <Type className="w-4 h-4" />, color: "bg-purple-500", clips: [{ id: 4, start: 10, duration: 20, name: "Headline" }, { id: 5, start: 50, duration: 30, name: "Call to Action" }] },
    ];

    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -z-10" />

                {/* Header */}
                <header className="p-6 border-b border-white/10 shrink-0 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Timeline Builder</h1>
                        <p className="text-zinc-400 text-sm mt-1">Visually sequence your Remotion clips.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <select
                            aria-label="Video duration"
                            value={duration}
                            onChange={(e) => setDuration(Number(e.target.value))}
                            className="bg-[#18181b] border border-white/10 text-white text-sm rounded-md px-3 py-2 cursor-pointer focus:outline-none focus:border-blue-500/50"
                        >
                            {durationOptions.map(opt => (
                                <option key={opt.frames} value={opt.frames}>{opt.label}</option>
                            ))}
                        </select>
                        <button
                            onClick={handleExport}
                            disabled={isExporting}
                            className="px-4 py-2 bg-white text-black font-medium rounded-md hover:bg-zinc-200 transition-colors text-sm disabled:opacity-50"
                        >
                            {isExporting ? "Queuing..." : "Export Timeline"}
                        </button>
                    </div>
                </header>

                {/* Video Preview Area (Top Half) */}
                <div className="flex-1 p-6 flex items-center justify-center bg-black/40 relative">
                    <div className="aspect-video w-full max-w-3xl bg-black border border-white/10 rounded-lg shadow-2xl relative overflow-hidden flex items-center justify-center">
                        <Clapperboard className="w-16 h-16 text-white/5" />

                        {/* Simulation markings */}
                        <div className="absolute inset-0 border-[4px] border-white/5 block m-8" />

                        {/* Controls Overlay */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-4">
                            <button aria-label="Skip Back" className="hover:text-blue-400 transition-colors"><SkipBack className="w-5 h-5" /></button>
                            <button aria-label={isPlaying ? "Pause" : "Play"} onClick={() => setIsPlaying(!isPlaying)} className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform">
                                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
                            </button>
                            <button aria-label="Skip Forward" className="hover:text-blue-400 transition-colors"><SkipForward className="w-5 h-5" /></button>
                        </div>
                    </div>
                </div>

                {/* Timeline Area (Bottom Half) */}
                <div className="h-72 border-t border-white/10 bg-[#0f0f13] flex flex-col shrink-0">
                    {/* Toolbar */}
                    <div className="h-12 border-b border-white/10 flex items-center justify-between px-4 bg-[#18181b]">
                        <div className="flex items-center gap-2">
                            <button aria-label="Split Clip" title="Split Clip" className="p-1.5 hover:bg-white/10 rounded text-zinc-400 hover:text-white transition-colors"><Scissors className="w-4 h-4" /></button>
                            <button aria-label="Copy Clip" title="Copy Clip" className="p-1.5 hover:bg-white/10 rounded text-zinc-400 hover:text-white transition-colors"><Copy className="w-4 h-4" /></button>
                            <button aria-label="Delete Clip" title="Delete Clip" className="p-1.5 hover:bg-white/10 rounded text-zinc-400 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                        </div>
                        <div className="flex items-center gap-2">
                            <button aria-label="Zoom Out" title="Zoom Out" onClick={() => setZoom(Math.max(0.5, zoom - 0.1))} className="p-1.5 hover:bg-white/10 rounded text-zinc-400 hover:text-white transition-colors"><ZoomOut className="w-4 h-4" /></button>
                            <span className="text-xs font-mono text-zinc-500 w-12 text-center">{Math.round(zoom * 100)}%</span>
                            <button aria-label="Zoom In" title="Zoom In" onClick={() => setZoom(Math.min(2, zoom + 0.1))} className="p-1.5 hover:bg-white/10 rounded text-zinc-400 hover:text-white transition-colors"><ZoomIn className="w-4 h-4" /></button>
                        </div>
                    </div>

                    {/* Tracks */}
                    <div className="flex-1 overflow-y-auto overflow-x-hidden flex">
                        {/* Track Headers */}
                        <div className="w-48 shrink-0 border-r border-white/10 bg-[#18181b]">
                            {tracks.map(track => (
                                <div key={track.id} className="h-16 border-b border-white/5 flex items-center px-4 gap-3 text-sm font-medium text-zinc-300">
                                    {track.icon}
                                    {track.name}
                                </div>
                            ))}
                        </div>

                        {/* Track Content */}
                        <div className="flex-1 relative bg-black/20" style={{ backgroundImage: 'linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: `${20 * zoom}px 100%` }}>
                            {/* Time ruler */}
                            <div className="absolute top-0 left-0 right-0 h-6 border-b border-white/10 flex items-end px-2 text-[10px] text-zinc-600 font-mono">
                                00:00:00
                            </div>

                            <div className="pt-6">
                                {tracks.map(track => (
                                    <div key={track.id} className="h-16 border-b border-white/5 relative group cursor-pointer hover:bg-white/[0.02]">
                                        {track.clips.map(clip => (
                                            <motion.div
                                                key={clip.id}
                                                drag="x"
                                                dragMomentum={false}
                                                className={`absolute top-2 bottom-2 rounded-md ${track.color} bg-opacity-20 border border-white/10 border-l-${track.color.split('-')[1]}-500/50 flex items-center px-2 text-xs font-medium cursor-grab active:cursor-grabbing overflow-hidden hover:brightness-125 transition-all`}
                                                style={{ left: `${clip.start * zoom}%`, width: `${clip.duration * zoom}%`, borderLeftWidth: '4px' }}
                                            >
                                                <span className="truncate">{clip.name}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                ))}
                            </div>

                            {/* Playhead */}
                            <div className="absolute top-0 bottom-0 w-px bg-red-500 z-10 pointer-events-none" style={{ left: '25%' }}>
                                <div className="absolute top-0 -translate-x-1/2 w-3 h-3 bg-red-500" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }} aria-hidden="true" />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
