import { Key, Link as LinkIcon, Lock } from "lucide-react";
import Sidebar from "@/components/Sidebar";

export default function SettingsPage() {
    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-12 relative">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-zinc-600/10 rounded-full blur-[120px] -z-10" />

                <div className="max-w-4xl mx-auto">
                    <header className="mb-12">
                        <h1 className="text-3xl font-bold tracking-tight">Studio Settings</h1>
                        <p className="text-zinc-400 mt-2">
                            Global preferences and API key configurations for your automated video environment.
                        </p>
                    </header>

                    <section className="space-y-6">
                        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                            <Key className="w-5 h-5 text-blue-400" />
                            <h2 className="text-xl font-semibold">API Integrations & Keys</h2>
                        </div>
                        <p className="text-sm text-zinc-400">
                            The studio accesses these platforms to generate dynamic content. Make sure to define these keys inside your <code className="bg-black border border-white/10 px-1 py-0.5 rounded text-white">.env.local</code> file at the root of the project.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                {
                                    name: "ElevenLabs API Key",
                                    envVar: "ELEVENLABS_API_KEY",
                                    url: "https://elevenlabs.io/app/settings/api-keys",
                                    desc: "Enables ultra-realistic Voice cloning and TTS."
                                },
                                {
                                    name: "Hugging Face Token",
                                    envVar: "HUGGINGFACE_API_KEY",
                                    url: "https://huggingface.co/settings/tokens",
                                    desc: "Powers agentic script generation and Whisper auto-captions."
                                },
                                {
                                    name: "Pexels API Key",
                                    envVar: "PEXELS_API_KEY",
                                    url: "https://www.pexels.com/api/new/",
                                    desc: "Automatically fetches free high-quality video B-Roll."
                                },
                                {
                                    name: "Unsplash Access Key",
                                    envVar: "UNSPLASH_ACCESS_KEY",
                                    url: "https://unsplash.com/developers",
                                    desc: "Automatically fetches free high-quality photo B-Roll."
                                },
                                {
                                    name: "Supabase URL & Key",
                                    envVar: "NEXT_PUBLIC_SUPABASE_URL",
                                    url: "https://supabase.com/dashboard/project/_/settings/api",
                                    desc: "Database and storage bucket backend."
                                }
                            ].map((api) => (
                                <div key={api.envVar} className="glass-panel p-5 rounded-xl border border-white/5 space-y-3">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h3 className="font-medium text-zinc-200">{api.name}</h3>
                                            <p className="text-xs text-zinc-500 mt-1">{api.desc}</p>
                                        </div>
                                        <Lock className="w-4 h-4 text-zinc-600" />
                                    </div>
                                    <div className="pt-2 flex items-center justify-between border-t border-white/5">
                                        <code className="text-[10px] text-zinc-400 font-mono select-all">
                                            {api.envVar}=...
                                        </code>
                                        <a
                                            href={api.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"
                                        >
                                            Get Key <LinkIcon className="w-3 h-3" />
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
