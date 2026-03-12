"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Filter, MoreVertical, FileVideo, FileAudio, Download, Trash2, Cloud, Loader2 } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import { supabase } from "@/lib/supabase";

export default function AssetLibraryPage() {
    type Asset = { id: string | number; name: string; type: string; size: string; duration: string; date: string; };
    const [assets, setAssets] = useState<Asset[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchAssets = async () => {
            setIsLoading(true);
            try {
                const { data, error } = await supabase.from('renders').select('*').order('id', { ascending: false });
                if (!error && data) {
                    const mapped = data.map((item: { id: number; title: string; time_label: string }) => ({
                        id: item.id,
                        name: `${item.title.replace(/\s+/g, '_')}_render.mp4`,
                        type: 'video',
                        size: `${(Math.random() * 20 + 5).toFixed(1)} MB`,
                        duration: '00:15',
                        date: item.time_label || 'Recently',
                    }));
                    setAssets([
                        ...mapped,
                        { id: 'f1', name: "Voiceover_Enhanced.wav", type: "audio", size: "3.2 MB", duration: "00:30", date: "2 hours ago" },
                        { id: 'f2', name: "Background_Beat.mp3", type: "audio", size: "1.5 MB", duration: "02:10", date: "Yesterday" },
                        { id: 'f3', name: "Raw_Interview.wav", type: "audio", size: "45.0 MB", duration: "10:00", date: "Mar 09, 2026" },
                    ]);
                }
            } catch (err) {
                console.error("Failed to fetch assets", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchAssets();
    }, []);

    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 flex flex-col relative overflow-hidden p-8">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-green-600/10 rounded-full blur-[120px] -z-10" />

                <header className="mb-8 shrink-0 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">AI Asset Library</h1>
                        <p className="text-zinc-400 mt-1">Cloud-synced object storage via Supabase.</p>
                    </div>
                    <div className="flex flex-wrap gap-4 items-center">
                        <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm">
                            <Cloud className="w-4 h-4 text-green-400" />
                            <span className="text-zinc-300">Storage Used:</span>
                            <span className="font-semibold text-white">45% <span className="text-zinc-500 font-normal ml-1">(4.5 TB)</span></span>
                        </div>
                        <button className="px-4 py-2 bg-white text-black font-medium rounded-md hover:bg-zinc-200 transition-colors flex items-center gap-2">
                            Upload Media
                        </button>
                    </div>
                </header>

                <div className="flex items-center justify-between mb-6 gap-4">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                        <input
                            type="text"
                            placeholder="Search assets..."
                            className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-green-500/50 text-white"
                        />
                    </div>
                    <button className="p-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors flex items-center gap-2 px-4 shadow-sm">
                        <Filter className="w-4 h-4 text-zinc-400" />
                        <span className="text-sm font-medium">Filter</span>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto pr-2 relative">
                    {isLoading ? (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Loader2 className="w-8 h-8 animate-spin text-green-500" />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 pb-20">
                            {assets.map((asset, i) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    key={asset.id}
                                    className="glass-panel border border-white/5 rounded-xl overflow-hidden group hover:border-green-500/30 hover:shadow-[0_0_20px_rgba(74,222,128,0.1)] transition-all cursor-pointer flex flex-col"
                                >
                                    <div className="aspect-video bg-[#18181b] flex items-center justify-center relative overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900 opacity-50" />
                                        <div className="relative z-10">
                                            {asset.type === 'video' ? (
                                                <FileVideo className="w-12 h-12 text-zinc-500 group-hover:text-green-400 group-hover:scale-110 transition-all" />
                                            ) : (
                                                <FileAudio className="w-12 h-12 text-zinc-500 group-hover:text-green-400 group-hover:scale-110 transition-all" />
                                            )}
                                        </div>
                                        <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 backdrop-blur rounded text-[10px] font-mono font-medium tracking-wide border border-white/10 z-10">
                                            {asset.duration}
                                        </div>
                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-sm z-20">
                                            <button title="Download" className="p-2.5 bg-white text-black rounded-lg hover:bg-zinc-200 hover:scale-105 transition-all"><Download className="w-4 h-4" /></button>
                                            <button title="Delete" className="p-2.5 bg-zinc-900 text-red-500 border border-white/10 rounded-lg hover:bg-black hover:border-red-500/50 hover:scale-105 transition-all"><Trash2 className="w-4 h-4" /></button>
                                        </div>
                                    </div>
                                    <div className="p-4 flex flex-col flex-1">
                                        <div className="flex items-start justify-between mb-2">
                                            <h3 className="text-sm font-medium truncate pr-2" title={asset.name}>{asset.name}</h3>
                                            <button title="Options" className="text-zinc-500 hover:text-white shrink-0"><MoreVertical className="w-4 h-4" /></button>
                                        </div>
                                        <div className="flex items-center justify-between text-xs text-zinc-500 mt-auto">
                                            <span className="bg-white/5 px-2 py-1 rounded border border-white/5">{asset.size}</span>
                                            <span>{asset.date}</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
