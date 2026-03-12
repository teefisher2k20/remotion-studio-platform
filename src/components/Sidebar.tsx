"use client";

import { motion } from "framer-motion";
import { LayoutDashboard, Film, Settings, Bot, Webhook, Headphones, Brain, Cpu, Wand2, FolderOpen, Share2, Clapperboard, Palette, Mic2, Subtitles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
    const pathname = usePathname();

    const menu = [
        { name: "Dashboard", href: "/", icon: <LayoutDashboard className="w-5 h-5" /> },
        { name: "Remotion Studio", href: "/remotion", icon: <Film className="w-5 h-5" /> },
        { name: "Timeline Builder", href: "/timeline", icon: <Clapperboard className="w-5 h-5" /> },
        { name: "Script Generator", href: "/generator", icon: <Wand2 className="w-5 h-5" /> },
        { name: "Asset Library", href: "/assets", icon: <FolderOpen className="w-5 h-5" /> },
        { name: "Social Publish", href: "/publish", icon: <Share2 className="w-5 h-5" /> },
        { name: "AntiGravity CLI", href: "/antigravity", icon: <Bot className="w-5 h-5" /> },
        { name: "Auphonic Enhancements", href: "/auphonic", icon: <Headphones className="w-5 h-5" /> },
        { name: "Hugging Face", href: "/huggingface", icon: <Brain className="w-5 h-5" /> },
        { name: "ModelScope", href: "/modelscope", icon: <Cpu className="w-5 h-5" /> },
        { name: "Brand Kit", href: "/brand", icon: <Palette className="w-5 h-5" /> },
        { name: "Voice & TTS", href: "/voice", icon: <Mic2 className="w-5 h-5" /> },
        { name: "Auto-Captions", href: "/captions", icon: <Subtitles className="w-5 h-5" /> },
        { name: "MCP Connections", href: "/mcp", icon: <Webhook className="w-5 h-5" /> },
        { name: "Settings", href: "/settings", icon: <Settings className="w-5 h-5" /> },
    ];

    return (
        <aside className="w-64 border-r border-white/10 bg-[#09090b]/80 backdrop-blur-xl flex flex-col">
            <div className="h-20 flex items-center px-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
                        <Film className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-bold text-lg tracking-tight">Studio AI</span>
                </div>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                {menu.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 relative ${isActive ? "text-white" : "text-zinc-400 hover:text-white hover:bg-white/5"
                                }`}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="sidebar-active"
                                    className="absolute inset-0 bg-white/10 rounded-lg -z-10"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                            {item.icon}
                            {item.name}
                            {isActive && (
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-r-full" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-white/10">
                <div className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center">
                        <span className="text-xs font-bold">TR</span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">Terrance R.</p>
                        <p className="text-xs text-zinc-500 truncate">Admin</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
