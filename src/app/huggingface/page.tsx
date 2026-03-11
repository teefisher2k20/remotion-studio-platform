import Sidebar from "@/components/Sidebar";

export default function HuggingFacePage() {
    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-8 relative flex flex-col items-center justify-center text-center">
                <h1 className="text-4xl font-bold mb-4">Hugging Face Integrations</h1>
                <p className="text-zinc-400 max-w-lg mb-8">
                    Connect an inference endpoint or browse AI models hosted on Hugging Face for video generation, segmentation, and voice synthesis.
                </p>
                <div className="glass-panel p-6 rounded-xl border border-white/10 w-full max-w-2xl text-left">
                    <h2 className="text-xl font-semibold mb-4 text-orange-400">Available Pipelines</h2>
                    <ul className="space-y-4 font-mono text-sm text-zinc-300">
                        <li className="flex justify-between p-3 bg-white/5 rounded"><span>Stable Video Diffusion</span> <span className="text-yellow-400">Requires API Key</span></li>
                        <li className="flex justify-between p-3 bg-white/5 rounded"><span>Whisper v3 (Transcription)</span> <span className="text-yellow-400">Requires API Key</span></li>
                        <li className="flex justify-between p-3 bg-white/5 rounded"><span>Bark (TTS)</span> <span className="text-yellow-400">Requires API Key</span></li>
                    </ul>
                </div>
            </main>
        </div>
    );
}
