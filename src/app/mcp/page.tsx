import Sidebar from "@/components/Sidebar";

export default function MCPPage() {
    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-8 relative flex flex-col items-center justify-center text-center">
                <h1 className="text-4xl font-bold mb-4">MCP Connections</h1>
                <p className="text-zinc-400 max-w-lg mb-8">
                    Manage your Model Context Protocol servers connecting Remotion Studio to external services.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
                    <div className="glass-panel p-6 rounded-xl border border-white/10 text-left">
                        <h3 className="text-lg font-semibold text-green-400 mb-2">Supabase MCP</h3>
                        <p className="text-sm text-zinc-400 mb-4">Provides live streaming database patches.</p>
                        <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-full font-medium">Connected</span>
                    </div>
                    <div className="glass-panel p-6 rounded-xl border border-white/10 text-left">
                        <h3 className="text-lg font-semibold text-zinc-300 mb-2">Zapier MCP</h3>
                        <p className="text-sm text-zinc-400 mb-4">Automate video generation from external triggers.</p>
                        <span className="text-xs px-2 py-1 bg-zinc-500/20 text-zinc-400 rounded-full font-medium">Disconnected</span>
                    </div>
                </div>
            </main>
        </div>
    );
}
