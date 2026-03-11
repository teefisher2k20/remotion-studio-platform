import Sidebar from "@/components/Sidebar";

export default function AuphonicPage() {
    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-8 relative flex flex-col items-center justify-center text-center">
                <h1 className="text-4xl font-bold mb-4">Auphonic Enhancements</h1>
                <p className="text-zinc-400 max-w-lg mb-8">
                    Broadcast-grade audio processing. Enhance your video's audio natively before rendering.
                </p>
                <div className="glass-panel p-6 rounded-xl border border-white/10 w-full max-w-md text-left">
                    <h2 className="text-xl font-semibold mb-4 text-blue-400">Current Configuration</h2>
                    <ul className="space-y-4 text-sm text-zinc-300">
                        <li className="flex justify-between"><span>Adaptive Leveler</span> <span className="text-white font-medium">Enabled (-16 LUFS)</span></li>
                        <li className="flex justify-between"><span>Noise Reduction</span> <span className="text-white font-medium">Auto</span></li>
                        <li className="flex justify-between"><span>High-pass Filter</span> <span className="text-white font-medium">80 Hz</span></li>
                    </ul>
                </div>
            </main>
        </div>
    );
}
