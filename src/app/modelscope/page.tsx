import Sidebar from "@/components/Sidebar";

export default function ModelScopePage() {
    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-8 relative flex flex-col items-center justify-center text-center">
                <h1 className="text-4xl font-bold mb-4">ModelScope Integrations</h1>
                <p className="text-zinc-400 max-w-lg mb-8">
                    Leverage advanced computer vision models from ModelScope. Connect your account for access to state-of-the-art visual generation APIs.
                </p>
                <div className="glass-panel p-6 rounded-xl border border-white/10 w-full max-w-2xl text-left">
                    <h2 className="text-xl font-semibold mb-4 text-blue-400">Model Endpoints</h2>
                    <ul className="space-y-4 font-mono text-sm text-zinc-300">
                        <li className="flex justify-between p-3 bg-white/5 rounded"><span>Text-to-Video Synthesis</span> <span className="text-zinc-500">Not Configured</span></li>
                        <li className="flex justify-between p-3 bg-white/5 rounded"><span>Image Animation</span> <span className="text-zinc-500">Not Configured</span></li>
                        <li className="flex justify-between p-3 bg-white/5 rounded"><span>High-Resolution Generation</span> <span className="text-zinc-500">Not Configured</span></li>
                    </ul>
                </div>
            </main>
        </div>
    );
}
