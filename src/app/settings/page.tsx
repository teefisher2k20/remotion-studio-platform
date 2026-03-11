import Sidebar from "@/components/Sidebar";

export default function SettingsPage() {
    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-8 relative flex flex-col items-center justify-center text-center">
                <h1 className="text-4xl font-bold mb-4">Studio Settings</h1>
                <p className="text-zinc-400 max-w-lg mb-8">
                    Global preferences and API key configurations for your automated video environment.
                </p>
            </main>
        </div>
    );
}
