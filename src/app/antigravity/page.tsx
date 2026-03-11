import Sidebar from "@/components/Sidebar";

export default function AntiGravityPage() {
    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-8 relative flex flex-col items-center justify-center text-center">
                <h1 className="text-4xl font-bold mb-4">AntiGravity CLI</h1>
                <p className="text-zinc-400 max-w-lg mb-8">
                    Manage your automated video editing workflows, cut out filler words, and set up headless rendering paths.
                </p>
                <div className="glass-panel p-6 rounded-xl border border-white/10 w-full max-w-2xl text-left">
                    <h2 className="text-xl font-semibold mb-4 text-purple-400">Worker Status</h2>
                    <ul className="space-y-4 font-mono text-sm text-zinc-300">
                        <li className="flex justify-between p-3 bg-white/5 rounded"><span>Worker node_1</span> <span className="text-green-400">Idle / Ready</span></li>
                        <li className="flex justify-between p-3 bg-white/5 rounded"><span>Worker node_2</span> <span className="text-green-400">Idle / Ready</span></li>
                        <li className="flex justify-between p-3 bg-white/5 rounded"><span>Worker node_3</span> <span className="text-yellow-400">Processing (78%)</span></li>
                    </ul>
                </div>
            </main>
        </div>
    );
}
