"use client";

import { useState } from "react";
import { Send, Bot, User, Sparkles, Loader2, Play, Film, ExternalLink } from "lucide-react";
import Sidebar from "@/components/Sidebar";

type Message = { role: string; content: string; hasActions?: boolean };
type BrollItem = { id: string; type: string; url: string; thumbnail: string; keyword: string; source: string };

export default function ScriptGeneratorPage() {
    const [prompt, setPrompt] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [broll, setBroll] = useState<BrollItem[]>([]);
    const [isFetchingBroll, setIsFetchingBroll] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: "assistant", content: "Hi! I'm your AI Director. What kind of video are we creating today?" }
    ]);

    const extractKeywords = (text: string): string[] => {
        const stopWords = new Set(['the', 'a', 'an', 'is', 'in', 'on', 'at', 'to', 'for', 'of', 'and', 'or', 'but', 'with', 'that', 'this', 'it']);
        return text.toLowerCase()
            .replace(/[^a-z\s]/g, ' ')
            .split(/\s+/)
            .filter(w => w.length > 4 && !stopWords.has(w))
            .slice(0, 5);
    };

    const handleGenerate = async () => {
        if (!prompt) return;

        const newMessages: Message[] = [...messages, { role: "user", content: prompt }];
        setMessages(newMessages);
        setPrompt("");
        setIsGenerating(true);

        try {
            const response = await fetch('/api/huggingface', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: 'meta-llama/Meta-Llama-3-8B-Instruct',
                    inputs: prompt,
                    task: 'text-generation'
                })
            });
            const data = await response.json();

            let assistantResponse = data.output;
            if (Array.isArray(data.output) && data.output.length > 0 && data.output[0].generated_text) {
                assistantResponse = data.output[0].generated_text;
            }

            const finalContent: string = assistantResponse || "Failed to generate script.";
            setMessages([...newMessages, {
                role: "assistant",
                content: finalContent,
                hasActions: response.ok && data.success
            }]);

            // Auto-fetch B-Roll after script generation
            if (response.ok) {
                setIsFetchingBroll(true);
                try {
                    const keywords = extractKeywords(finalContent);
                    if (keywords.length > 0) {
                        const brollRes = await fetch('/api/broll', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ keywords, perPage: 4 }),
                        });
                        const brollData = await brollRes.json();
                        if (brollData.results) setBroll(brollData.results);
                    }
                } catch (e) { console.warn('B-Roll fetch failed:', e); }
                finally { setIsFetchingBroll(false); }
            }
        } catch (error) {
            console.error("Error generating script:", error);
            setMessages([...newMessages, {
                role: "assistant",
                content: "I'm sorry, there was a connection error while trying to generate the script.",
                hasActions: false
            }]);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 flex flex-col relative overflow-hidden p-8">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] -z-10" />

                <header className="mb-8 shrink-0 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Script &amp; Prompt Generator</h1>
                        <p className="text-zinc-400 mt-1">Agentic planning with generative AI models.</p>
                    </div>
                    <div className="flex gap-2">
                        <span className="px-3 py-1 bg-purple-500/20 text-purple-400 border border-purple-500/20 rounded-full text-xs font-medium flex items-center gap-2">
                            <Sparkles className="w-3 h-3" /> Model: Meta-Llama-3-8B-Instruct
                        </span>
                    </div>
                </header>

                <div className="flex-1 bg-[#111113] rounded-xl border border-white/10 flex flex-col overflow-hidden glass-panel relative">
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {messages.map((msg, i) => (
                            <div key={i} className={`flex gap-4 max-w-3xl ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-blue-600' : 'bg-purple-600'}`}>
                                    {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                                </div>
                                <div className={`px-5 py-4 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-blue-600/20 border border-blue-500/20 text-white' : 'bg-white/5 border border-white/10 text-zinc-200'} whitespace-pre-wrap leading-relaxed shadow-lg`}>
                                    {msg.content}
                                    {msg.hasActions && (
                                        <div className="mt-4 pt-4 border-t border-white/10 flex gap-3">
                                            <button className="px-3 py-1.5 bg-white text-black rounded text-xs font-semibold flex items-center gap-1.5 hover:bg-zinc-200 transition-colors">
                                                <Play className="w-3 h-3 fill-current" /> Send to Remotion Timeline
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        {isGenerating && (
                            <div className="flex gap-4 max-w-3xl">
                                <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center shrink-0">
                                    <Bot className="w-4 h-4" />
                                </div>
                                <div className="px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-zinc-400 flex items-center gap-3">
                                    <Loader2 className="w-4 h-4 animate-spin text-purple-400" /> Generating script layers...
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="p-4 bg-black/40 border-t border-white/10 backdrop-blur-md">
                        <div className="max-w-4xl mx-auto relative">
                            <input
                                type="text"
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                                placeholder="Describe the video you want to make..."
                                aria-label="Script generation prompt"
                                className="w-full bg-[#18181b] border border-white/10 rounded-xl pl-4 pr-12 py-4 text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all"
                            />
                            <button
                                onClick={handleGenerate}
                                disabled={!prompt || isGenerating}
                                aria-label="Generate script"
                                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-purple-600 text-white rounded-lg flex items-center justify-center hover:bg-purple-500 disabled:opacity-50 disabled:hover:bg-purple-600 transition-colors"
                            >
                                <Send className="w-4 h-4 ml-0.5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Auto B-Roll Panel */}
                {(broll.length > 0 || isFetchingBroll) && (
                    <div className="mt-6 shrink-0">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-sm font-semibold flex items-center gap-2 text-zinc-300">
                                <Film className="w-4 h-4 text-purple-400" /> Auto B-Roll Suggestions
                                {isFetchingBroll && <Loader2 className="w-3 h-3 animate-spin text-purple-400" />}
                            </h3>
                            <span className="text-xs text-zinc-500">Fetched from Pexels &amp; Unsplash</span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {broll.map(item => (
                                <a
                                    key={item.id}
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative aspect-video bg-zinc-900 rounded-lg overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all"
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={item.thumbnail} alt={item.keyword} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1">
                                        <ExternalLink className="w-4 h-4" />
                                        <span className="text-xs">{item.source}</span>
                                    </div>
                                    <span className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black/80 rounded text-[9px] font-medium uppercase tracking-wide">{item.type}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
