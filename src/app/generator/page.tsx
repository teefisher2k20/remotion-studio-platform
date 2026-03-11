"use client";

import { useState } from "react";
import { Send, Bot, User, Sparkles, Loader2, Play } from "lucide-react";
import Sidebar from "@/components/Sidebar";

export default function ScriptGeneratorPage() {
    const [prompt, setPrompt] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    type Message = { role: string; content: string; hasActions?: boolean };
    const [messages, setMessages] = useState<Message[]>([
        { role: "assistant", content: "Hi! I'm your AI Director. What kind of video are we creating today?" }
    ]);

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

            setMessages([...newMessages, {
                role: "assistant",
                content: assistantResponse || "Failed to generate script.",
                hasActions: response.ok && data.success
            }]);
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
                        <h1 className="text-3xl font-bold tracking-tight">Script & Prompt Generator</h1>
                        <p className="text-zinc-400 mt-1">Agentic planning with generative AI models.</p>
                    </div>
                    <div className="flex gap-2">
                        <span className="px-3 py-1 bg-purple-500/20 text-purple-400 border border-purple-500/20 rounded-full text-xs font-medium flex items-center gap-2">
                            <Sparkles className="w-3 h-3" /> Model: Meta-Llama-3-70B-Instruct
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
                                className="w-full bg-[#18181b] border border-white/10 rounded-xl pl-4 pr-12 py-4 text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all"
                            />
                            <button
                                onClick={handleGenerate}
                                disabled={!prompt || isGenerating}
                                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-purple-600 text-white rounded-lg flex items-center justify-center hover:bg-purple-500 disabled:opacity-50 disabled:hover:bg-purple-600 transition-colors"
                            >
                                <Send className="w-4 h-4 ml-0.5" />
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
