import Sidebar from "@/components/Sidebar";

export default function TeamSettingsPage() {
    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-8 relative flex flex-col">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px] -z-10" />

                <header className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">Team Authentication</h1>
                    <p className="text-zinc-400 mt-1">Manage organizational profiles, usage limits, and secure Supabase Auth settings.</p>
                </header>

                <div className="flex-1 glass-panel rounded-xl flex items-center justify-center p-8 border border-white/10 shadow-[0_0_40px_rgba(251,146,60,0.1)]">
                    <div className="text-center">
                        <div className="w-16 h-16 bg-orange-500/20 text-orange-400 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                        </div>
                        <h2 className="text-xl font-semibold mb-2">Role-Based Access Control</h2>
                        <p className="text-zinc-400 max-w-md mx-auto">
                            Setup dynamic enterprise SSO features and invite editors to access your studio project safely.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}
