"use client";

import { useState } from "react";
import { Share2, FileVideo, Youtube, Instagram, Twitter, CheckCircle2 } from "lucide-react";
import Sidebar from "@/components/Sidebar";

export default function SocialPublishPage() {
    const platforms = [
        { id: "tiktok", name: "TikTok", icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.23-.9 4.45-2.23 6.16-1.55 1.95-3.9 3.14-6.39 3.32-2.52.17-5.11-.26-7.22-1.63-2.07-1.34-3.51-3.48-3.99-5.88-.47-2.4-.1-4.94 1.14-7.03 1.16-1.95 3-3.35 5.16-3.92 2.08-.55 4.31-.47 6.32.18.17.06.32.14.49.21v4.18c-1.63-.61-3.51-.68-5.16-.18-1.4.42-2.58 1.4-3.21 2.68-.62 1.25-.79 2.76-.39 4.11.39 1.32 1.23 2.45 2.39 3.17 1.26.79 2.93 1 4.32.61 1.42-.39 2.61-1.38 3.23-2.69.25-.52.42-1.08.49-1.66.04-.3.06-.61.06-.92.01-4.5.01-9 .01-13.5z" /></svg>, color: "bg-black hover:bg-zinc-900 border-zinc-800 text-white", connected: true },
        { id: "youtube", name: "YouTube Shorts", icon: <Youtube className="w-6 h-6 text-white" />, color: "bg-red-600 hover:bg-red-700 border-red-500", connected: true },
        { id: "instagram", name: "Instagram Reels", icon: <Instagram className="w-6 h-6 text-white" />, color: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 hover:opacity-90 border-transparent", connected: false },
        { id: "twitter", name: "X (Twitter)", icon: <Twitter className="w-6 h-6 text-white" />, color: "bg-blue-400 hover:bg-blue-500 border-blue-400", connected: false },
    ];

    const [isPublishing, setIsPublishing] = useState(false);
    const [isPublished, setIsPublished] = useState(false);

    const handlePublish = () => {
        setIsPublishing(true);
        // Simulate API call to social platforms via MCP or custom endpoints
        setTimeout(() => {
            setIsPublishing(false);
            setIsPublished(true);
            setTimeout(() => setIsPublished(false), 3000);
        }, 2000);
    };

    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 flex flex-col relative overflow-hidden p-8">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-[120px] -z-10" />

                <header className="mb-8 shrink-0 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Social Connect & Publish</h1>
                        <p className="text-zinc-400 mt-1">Deploy finished clips straight to your linked social accounts.</p>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full pb-8">
                        {/* Select Content to Publish */}
                        <div className="glass-panel rounded-xl p-6 border border-white/10 flex flex-col">
                            <h2 className="text-xl font-semibold mb-6">Select Content to Publish</h2>

                            <div className="flex-1 min-h-[250px] border border-white/10 border-dashed rounded-xl bg-white/[0.02] flex flex-col items-center justify-center p-8 text-center text-zinc-400 group hover:border-pink-500/50 hover:bg-pink-500/5 transition-all cursor-pointer">
                                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 group-hover:bg-pink-500/20 group-hover:text-pink-400 transition-colors">
                                    <FileVideo className="w-8 h-8" />
                                </div>
                                <p className="font-medium text-white mb-1">Click to browse Asset Library</p>
                                <p className="text-sm">or drag and drop an MP4 file here</p>
                            </div>

                            <div className="mt-6 space-y-4 shrink-0">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-2">Caption Text</label>
                                    <textarea
                                        rows={4}
                                        placeholder="Write a catchy caption... #remotion #ai"
                                        className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/50 resize-none font-medium"
                                    />
                                </div>
                                <button
                                    onClick={handlePublish}
                                    disabled={isPublishing || isPublished}
                                    className={`w-full py-3 font-medium rounded-xl transition-colors ${isPublished ? 'bg-green-600 text-white' :
                                        isPublishing ? 'bg-zinc-700 text-zinc-300 cursor-not-allowed' :
                                            'bg-pink-600 hover:bg-pink-700 text-white'
                                        }`}
                                >
                                    {isPublished ? "Published!" : isPublishing ? "Publishing..." : "Publish Now"}
                                </button>
                            </div>
                        </div>

                        {/* Connected Platforms */}
                        <div className="glass-panel rounded-xl p-6 border border-white/10 h-fit">
                            <h2 className="text-xl font-semibold mb-6">Connected Platforms</h2>

                            <div className="space-y-4">
                                {platforms.map((platform) => (
                                    <div key={platform.id} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-12 h-12 rounded-lg ${platform.color} border flex items-center justify-center shadow-lg`}>
                                                {platform.icon}
                                            </div>
                                            <div>
                                                <h3 className="font-semibold">{platform.name}</h3>
                                                <p className="text-sm text-zinc-400">{platform.connected ? 'Connected as @StudioAI' : 'Not connected'}</p>
                                            </div>
                                        </div>
                                        {platform.connected ? (
                                            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 text-green-400 rounded-lg text-sm font-medium border border-green-500/20">
                                                <CheckCircle2 className="w-4 h-4" /> Active
                                            </div>
                                        ) : (
                                            <button className="px-4 py-1.5 bg-white text-black font-medium text-sm rounded-lg hover:bg-zinc-200 transition-colors">
                                                Connect
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 p-4 bg-pink-500/10 border border-pink-500/20 rounded-xl flex gap-3">
                                <Share2 className="w-5 h-5 text-pink-400 shrink-0" />
                                <div>
                                    <h4 className="text-sm font-semibold text-pink-300">Omnichannel Deployment Built-in</h4>
                                    <p className="text-xs text-pink-200/70 mt-1 leading-relaxed">When publishing, our Model Context Protocol workers automatically format dimensions and handle API rate limits to safely deploy across all connected sources at once.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
