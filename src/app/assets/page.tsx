import Sidebar from "@/components/Sidebar";

export default function AssetLibraryPage() {
    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-8 relative flex flex-col">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-green-600/10 rounded-full blur-[120px] -z-10" />

                <header className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">AI Asset Library</h1>
                    <p className="text-zinc-400 mt-1">Manage completed renders, extracted logic, and dataset vaults.</p>
                </header>

                <div className="flex-1 glass-panel rounded-xl flex items-center justify-center p-8 border border-white/10 shadow-[0_0_40px_rgba(74,222,128,0.1)]">
                    <div className="text-center">
                        <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
                        </div>
                        <h2 className="text-xl font-semibold mb-2">Cloud Synced Asset Manager</h2>
                        <p className="text-zinc-400 max-w-md mx-auto">
                            Browse, tag, and export your previous generations securely from your Supabase object storage.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}
