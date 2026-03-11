"use client";

import { motion } from "framer-motion";
import { Player } from "@remotion/player";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import { BrandShowcase } from "@/remotion/BrandShowcase";
import { Play, Settings2, Download } from "lucide-react";

export default function RemotionStudioPage() {
    const [titleText, setTitleText] = useState("Remotion + AntiGravity");
    const [titleColor, setTitleColor] = useState("#8b5cf6");
    const [scrapeUrl, setScrapeUrl] = useState("");
    const [isScraping, setIsScraping] = useState(false);
    const [isRendering, setIsRendering] = useState(false);

    const handleRender = async () => {
        setIsRendering(true);
        try {
            const response = await fetch('/api/render', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ titleText, titleColor }),
            });
            const data = await response.json();
            if (data.success && data.url) {
                // Trigger download
                const link = document.createElement('a');
                link.href = data.url;
                link.download = data.url.split('/').pop() || 'render.mp4';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            } else {
                console.error("Render failed:", data.error, data.details);
                alert("Render failed: " + (data.error || "Unknown error"));
            }
        } catch (error) {
            console.error("Render error:", error);
            alert("Render API connection error.");
        } finally {
            setIsRendering(false);
        }
    };

    const handleScrape = async () => {
        if (!scrapeUrl) return;
        setIsScraping(true);
        try {
            const parsedUrl = scrapeUrl.startsWith('http') ? scrapeUrl : `https://${scrapeUrl}`;
            const response = await fetch('/api/scrape', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ url: parsedUrl }),
            });
            const data = await response.json();

            if (data.success && data.data) {
                setTitleText(data.data.title.toUpperCase());
                setTitleColor(data.data.primaryColor);
            } else {
                console.error("Scraping failed:", data.error);
                // Fallback to basic domain mapping if scraping completely fails
                setTitleText(new URL(parsedUrl).hostname.toUpperCase());
                setTitleColor("#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));
            }
        } catch (error) {
            console.error("Error connecting to scraper API:", error);
        } finally {
            setIsScraping(false);
        }
    };

    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />

            <main className="flex-1 overflow-y-auto p-8 relative flex flex-col">
                {/* Background Ambient Glow */}
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] -z-10" />

                <header className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Remotion Studio</h1>
                        <p className="text-zinc-400 mt-1">Programmatic video generation playground</p>
                    </div>
                    <div className="flex gap-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-4 py-2 bg-white/10 text-white font-medium rounded-md hover:bg-white/20 transition-colors flex items-center gap-2 border border-white/10"
                        >
                            <Settings2 className="w-4 h-4" />
                            Presets
                        </motion.button>
                        <motion.button
                            onClick={handleRender}
                            disabled={isRendering}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-4 py-2 bg-white text-black font-medium rounded-md shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.5)] transition-shadow flex items-center gap-2 disabled:opacity-50"
                        >
                            <Download className={`w-4 h-4 ${isRendering ? "animate-bounce" : ""}`} />
                            {isRendering ? "Rendering..." : "Render MP4"}
                        </motion.button>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1">
                    {/* Main Video Player */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="lg:col-span-2 glass-panel rounded-xl overflow-hidden shadow-[0_0_40px_rgba(139,92,246,0.1)] border border-white/10 flex flex-col"
                    >
                        <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
                            <div className="flex items-center gap-2">
                                <FilmIcon className="w-5 h-5 text-purple-400" />
                                <span className="font-semibold">BrandShowcase.tsx</span>
                            </div>
                            <span className="text-xs text-zinc-500 font-mono">1920x1080 • 30fps • 5s</span>
                        </div>

                        <div className="flex-1 bg-black flex items-center justify-center p-8 relative">
                            {/* Checkboard pattern for transparency visualization */}
                            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(45deg, #fff 25%, transparent 25%), linear-gradient(-45deg, #fff 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #fff 75%), linear-gradient(-45deg, transparent 75%, #fff 75%)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px' }} />

                            <div className="w-full aspect-video rounded-lg overflow-hidden border border-white/20 shadow-2xl relative z-10">
                                <Player
                                    component={BrandShowcase}
                                    inputProps={{ titleText, titleColor, logoUrl: "" }}
                                    durationInFrames={150}
                                    compositionWidth={1920}
                                    compositionHeight={1080}
                                    fps={30}
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                    }}
                                    controls
                                    autoPlay
                                    loop
                                />
                            </div>
                        </div>
                    </motion.div>

                    {/* Controls Editor Sidebar */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass-panel rounded-xl p-6 h-fit"
                    >
                        <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                            <Settings2 className="w-5 h-5" />
                            Parametric Controls
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-zinc-400 mb-2">Headline Text</label>
                                <input
                                    type="text"
                                    value={titleText}
                                    onChange={(e) => setTitleText(e.target.value)}
                                    className="w-full bg-black/50 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-zinc-400 mb-2">Primary Brand Color</label>
                                <div className="flex gap-4 items-center">
                                    <input
                                        type="color"
                                        value={titleColor}
                                        onChange={(e) => setTitleColor(e.target.value)}
                                        className="w-10 h-10 rounded cursor-pointer bg-transparent border-0 p-0"
                                    />
                                    <input
                                        type="text"
                                        value={titleColor}
                                        onChange={(e) => setTitleColor(e.target.value)}
                                        className="flex-1 bg-black/50 border border-white/10 rounded-md px-4 py-2 text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                                    />
                                </div>
                            </div>

                            <div className="pt-6 border-t border-white/10">
                                <h4 className="text-sm font-medium text-zinc-400 mb-3 block">Extract via AntiGravity API</h4>
                                <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                                    <p className="text-xs text-purple-200 mb-3">Input a URL to auto-extract brand colors and typography.</p>
                                    <div className="flex gap-2">
                                        <input
                                            type="url"
                                            value={scrapeUrl}
                                            onChange={(e) => setScrapeUrl(e.target.value)}
                                            placeholder="https://example.com"
                                            className="flex-1 bg-black/50 border border-white/10 rounded-md px-3 py-1.5 text-sm text-white focus:outline-none"
                                        />
                                        <button
                                            onClick={handleScrape}
                                            disabled={isScraping}
                                            className="px-3 py-1.5 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white rounded text-sm font-medium transition-colors"
                                        >
                                            {isScraping ? "Scraping..." : "Scrape"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
}

function FilmIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <path d="M7 3v18" />
            <path d="M3 7.5h4" />
            <path d="M3 12h18" />
            <path d="M3 16.5h4" />
            <path d="M17 3v18" />
            <path d="M17 7.5h4" />
            <path d="M17 16.5h4" />
        </svg>
    )
}
