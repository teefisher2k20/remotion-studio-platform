"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Sidebar from "@/components/Sidebar";
import { Cpu, Zap, CheckCircle, XCircle, Loader } from "lucide-react";

const MODELS = [
    { id: "damo/text-to-video-synthesis", label: "Text-to-Video Synthesis", desc: "Generate short clips from text prompts", task: "text-to-video", placeholder: "A futuristic city at sunset, cinematic, 4K..." },
    { id: "damo/image-to-video", label: "Image Animation", desc: "Animate a static image with motion", task: "image-to-video", placeholder: "https://your-image-url.jpg" },
    { id: "damo/cv_convnext-base_image-classification_224", label: "Image Classification", desc: "Classify images using Vision Transformers", task: "image-classification", placeholder: "https://your-image-url.jpg" },
];

type ConnStatus = "idle" | "checking" | "connected" | "error";

export default function ModelScopePage() {
    const [connStatus, setConnStatus] = useState<ConnStatus>("idle");
    const [connUser, setConnUser] = useState("");
    const [connMode, setConnMode] = useState("");
    const [activeModel, setActiveModel] = useState(MODELS[0].id);
    const [inputs, setInputs] = useState("");
    const [isRunning, setIsRunning] = useState(false);
    const [result, setResult] = useState("");

    useEffect(() => {
        checkConnection();
    }, []);

    const checkConnection = async () => {
        setConnStatus("checking");
        try {
            const res = await fetch("/api/modelscope");
            const data = await res.json();
            setConnMode(data.mode || "");
            if (data.connected) {
                setConnStatus("connected");
                setConnUser("Authenticated");
            } else {
                setConnStatus(data.mode === "simulation" ? "connected" : "error");
                setConnUser(data.mode === "simulation" ? "Simulation Mode" : (data.message || "Error"));
            }
        } catch {
            setConnStatus("error");
        }
    };

    const activeModelDef = MODELS.find(m => m.id === activeModel) || MODELS[0];

    const handleRun = async () => {
        if (!inputs) return;
        setIsRunning(true);
        setResult("");
        try {
            const res = await fetch("/api/modelscope", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ model: activeModel, inputs, task: activeModelDef.task }),
            });
            const data = await res.json();
            if (data.success) {
                setResult(typeof data.output === "string" ? data.output : JSON.stringify(data.output, null, 2));
            } else {
                setResult(`Error: ${data.error}\n${data.details || ""}`);
            }
        } catch {
            setResult("Connection error.");
        } finally {
            setIsRunning(false);
        }
    };

    const statusIcon = {
        idle: <Loader className="w-4 h-4 text-zinc-500" />,
        checking: <Loader className="w-4 h-4 text-yellow-400 animate-spin" />,
        connected: <CheckCircle className="w-4 h-4 text-green-400" />,
        error: <XCircle className="w-4 h-4 text-red-400" />,
    }[connStatus];

    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-8 relative">
                <div className="absolute top-0 right-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -z-10" />

                <header className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                            <Cpu className="w-8 h-8 text-blue-400" />
                            ModelScope
                        </h1>
                        <p className="text-zinc-400 mt-1">Vision & Video AI Inference Pipelines</p>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg border border-white/10">
                        {statusIcon}
                        <span className="text-sm font-medium">
                            {connStatus === "checking" ? "Connecting..." : connUser || "Not Connected"}
                        </span>
                        {connMode === "simulation" && (
                            <span className="text-xs px-2 py-0.5 bg-yellow-500/20 text-yellow-400 rounded-full">Sim</span>
                        )}
                        {connMode === "live" && (
                            <span className="text-xs px-2 py-0.5 bg-green-500/20 text-green-400 rounded-full">Live</span>
                        )}
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Model selector */}
                    <div className="glass-panel rounded-xl p-6 border border-white/10 h-fit">
                        <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">Model Endpoints</h2>
                        <div className="space-y-3">
                            {MODELS.map((m) => (
                                <motion.button
                                    key={m.id}
                                    whileHover={{ scale: 1.02 }}
                                    onClick={() => { setActiveModel(m.id); setInputs(""); setResult(""); }}
                                    className={`w-full text-left p-4 rounded-lg border transition-all ${activeModel === m.id
                                        ? "bg-blue-500/10 border-blue-500/40 text-white"
                                        : "bg-white/[0.02] border-white/5 text-zinc-400 hover:text-white hover:bg-white/5"
                                        }`}
                                >
                                    <p className="font-medium text-sm">{m.label}</p>
                                    <p className="text-xs mt-1 opacity-70">{m.desc}</p>
                                </motion.button>
                            ))}
                        </div>
                        <div className="mt-6 p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                            <p className="text-xs text-blue-300 font-medium mb-1">API Key Required</p>
                            <p className="text-xs text-zinc-500">Add <code className="text-blue-400">MODELSCOPE_API_KEY</code> to your <code className="text-zinc-400">.env.local</code> to enable live mode.</p>
                        </div>
                    </div>

                    {/* Inference panel */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="lg:col-span-2 glass-panel rounded-xl p-6 border border-white/10 flex flex-col gap-6"
                    >
                        <div>
                            <h2 className="text-xl font-semibold mb-1">{activeModelDef.label}</h2>
                            <p className="text-sm text-zinc-400">{activeModelDef.desc} · <span className="font-mono text-xs text-zinc-500">{activeModelDef.id}</span></p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-zinc-400 mb-2">Input</label>
                            <textarea
                                rows={4}
                                value={inputs}
                                onChange={(e) => setInputs(e.target.value)}
                                placeholder={activeModelDef.placeholder}
                                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
                            />
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleRun}
                            disabled={isRunning || !inputs}
                            className="self-start flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-lg font-medium transition-colors"
                        >
                            <Zap className={`w-4 h-4 ${isRunning ? "animate-pulse" : ""}`} />
                            {isRunning ? "Running..." : "Run Inference"}
                        </motion.button>

                        {result && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="p-4 bg-white/[0.02] border border-white/10 rounded-lg"
                            >
                                <p className="text-xs text-zinc-500 mb-2 uppercase tracking-wider">Output</p>
                                <pre className="text-sm text-blue-400 whitespace-pre-wrap break-all">{result}</pre>
                            </motion.div>
                        )}
                    </motion.div>
                </div>
            </main>
        </div>
    );
}
