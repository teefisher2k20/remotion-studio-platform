/* eslint-disable react/forbid-dom-props, react/forbid-component-props */
"use client";

import { useState, useRef } from "react";
import { Palette, Type, Image, Upload, Save, RotateCcw, Check, Plus, X } from "lucide-react";
import Sidebar from "@/components/Sidebar";

const DEFAULT_KIT = {
    primaryColor: "#3b82f6",
    secondaryColor: "#8b5cf6",
    accentColor: "#22c55e",
    backgroundColor: "#09090b",
    fontPrimary: "Inter",
    fontSecondary: "Outfit",
    logoUrl: "",
    brandName: "Studio AI",
    tagline: "Next-Gen AI Video Studio",
};

type BrandKit = typeof DEFAULT_KIT;

const FONTS = ["Inter", "Outfit", "Roboto", "Poppins", "DM Sans", "Sora", "Manrope", "Space Grotesk"];

export default function BrandKitPage() {
    const [kit, setKit] = useState<BrandKit>(DEFAULT_KIT);
    const [saved, setSaved] = useState(false);
    const [customColors, setCustomColors] = useState<string[]>([]);
    const logoInputRef = useRef<HTMLInputElement>(null);

    const handleChange = (key: keyof BrandKit, value: string) => {
        setKit(prev => ({ ...prev, [key]: value }));
        setSaved(false);
    };

    const handleSave = () => {
        // In production: persist to Supabase or localStorage
        localStorage.setItem('brand_kit', JSON.stringify(kit));
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
    };

    const handleReset = () => {
        setKit(DEFAULT_KIT);
        setSaved(false);
    };

    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                handleChange('logoUrl', ev.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const addCustomColor = () => {
        setCustomColors(prev => [...prev, "#ffffff"]);
    };

    const removeCustomColor = (i: number) => {
        setCustomColors(prev => prev.filter((_, idx) => idx !== i));
    };

    return (
        <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
            <Sidebar />
            <main className="flex-1 flex flex-col relative overflow-y-auto p-8">
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] -z-10" />

                <header className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Brand Kit</h1>
                        <p className="text-zinc-400 mt-1">Your colors, fonts, and identity injected into every render.</p>
                    </div>
                    <div className="flex gap-3">
                        <button onClick={handleReset} className="px-4 py-2 bg-white/5 border border-white/10 rounded-md text-sm hover:bg-white/10 transition-colors flex items-center gap-2">
                            <RotateCcw className="w-4 h-4" /> Reset
                        </button>
                        <button onClick={handleSave} className={`px-4 py-2 font-medium rounded-md text-sm flex items-center gap-2 transition-colors ${saved ? 'bg-green-600 text-white' : 'bg-white text-black hover:bg-zinc-200'}`}>
                            {saved ? <><Check className="w-4 h-4" /> Saved!</> : <><Save className="w-4 h-4" /> Save Brand Kit</>}
                        </button>
                    </div>
                </header>

                {/* Live Preview Banner */}
                <div
                    className="w-full rounded-2xl mb-8 p-8 flex flex-col items-center justify-center text-center relative overflow-hidden border border-white/5"
                    style={{
                        background: `linear-gradient(135deg, ${kit.backgroundColor} 0%, ${kit.primaryColor}30 100%)`,
                        minHeight: 180,
                        // @ts-expect-error - Dynamic CSS variables
                        '--primary-color': kit.primaryColor,
                        '--bg-color': kit.backgroundColor,
                        '--accent-color': kit.accentColor,
                        '--font-primary': kit.fontPrimary,
                        '--font-secondary': kit.fontSecondary
                    } as React.CSSProperties}
                >
                    <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 70% 50%, ${kit.primaryColor}20 0%, transparent 60%)` }} />
                    {kit.logoUrl ? (
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={kit.logoUrl} alt="Brand logo" className="w-16 h-16 rounded-xl object-cover mb-4 shadow-lg relative z-10" />
                    ) : (
                        <div className="w-16 h-16 rounded-xl mb-4 shadow-lg relative z-10" style={{ background: 'var(--primary-color)' }} />
                    )}
                    <h2 className="text-2xl font-bold relative z-10" style={{ color: '#ffffff', fontFamily: 'var(--font-primary)' }}>{kit.brandName}</h2>
                    <p className="text-sm mt-1 relative z-10" style={{ color: `${kit.secondaryColor}cc`, fontFamily: 'var(--font-secondary)' }}>{kit.tagline}</p>
                    <span className="mt-3 px-3 py-1 rounded-full text-xs font-medium relative z-10 border border-white/10" style={{ background: 'color-mix(in srgb, var(--accent-color), transparent 80%)', color: 'var(--accent-color)' }}>
                        Live Brand Preview
                    </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Identity */}
                    <div className="glass-panel rounded-xl p-6 border border-white/10 space-y-5">
                        <h2 className="text-lg font-semibold flex items-center gap-2"><Image className="w-4 h-4 text-blue-400" /> Brand Identity</h2>

                        <div>
                            <label htmlFor="brandName" className="block text-xs font-medium text-zinc-400 mb-1">Brand / Company Name</label>
                            <input id="brandName" value={kit.brandName} onChange={e => handleChange('brandName', e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50" placeholder="e.g. Acme Corp" />
                        </div>

                        <div>
                            <label htmlFor="tagline" className="block text-xs font-medium text-zinc-400 mb-1">Tagline / Slogan</label>
                            <input id="tagline" value={kit.tagline} onChange={e => handleChange('tagline', e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500/50" placeholder="e.g. The best in the business" />
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-zinc-400 mb-2">Logo</label>
                            <div
                                onClick={() => logoInputRef.current?.click()}
                                className="border border-white/10 border-dashed rounded-xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-blue-500/40 hover:bg-blue-500/5 transition-all"
                            >
                                {kit.logoUrl ? (
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={kit.logoUrl} alt="Uploaded logo" className="h-16 object-contain" />
                                ) : (
                                    <>
                                        <Upload className="w-8 h-8 text-zinc-500" />
                                        <p className="text-sm text-zinc-400">Click to upload logo (PNG/SVG)</p>
                                    </>
                                )}
                            </div>
                            <input ref={logoInputRef} type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} aria-label="Upload logo" />
                        </div>
                    </div>

                    {/* Colors */}
                    <div className="glass-panel rounded-xl p-6 border border-white/10 space-y-5">
                        <h2 className="text-lg font-semibold flex items-center gap-2"><Palette className="w-4 h-4 text-purple-400" /> Color Palette</h2>

                        {([
                            { key: 'primaryColor' as const, label: 'Primary Color' },
                            { key: 'secondaryColor' as const, label: 'Secondary Color' },
                            { key: 'accentColor' as const, label: 'Accent / CTA Color' },
                            { key: 'backgroundColor' as const, label: 'Background Color' },
                        ]).map(({ key, label }) => (
                            <div key={key} className="flex items-center gap-4">
                                <label className="text-xs font-medium text-zinc-400 w-36 shrink-0">{label}</label>
                                <div className="flex items-center gap-3 flex-1">
                                    <input
                                        type="color"
                                        value={kit[key]}
                                        onChange={e => handleChange(key, e.target.value)}
                                        aria-label={label}
                                        className="w-10 h-10 rounded-lg cursor-pointer border border-white/10 bg-transparent p-0.5"
                                    />
                                    <input
                                        type="text"
                                        value={kit[key]}
                                        onChange={e => handleChange(key, e.target.value)}
                                        aria-label={`${label} hex`}
                                        className="flex-1 bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-purple-500/50"
                                    />
                                </div>
                            </div>
                        ))}

                        {/* Custom extra colors */}
                        {customColors.map((col, i) => (
                            <div key={i} className="flex items-center gap-4">
                                <label className="text-xs font-medium text-zinc-400 w-36 shrink-0">Extra #{i + 1}</label>
                                <div className="flex items-center gap-3 flex-1">
                                    <input type="color" value={col} onChange={e => {
                                        const copy = [...customColors];
                                        copy[i] = e.target.value;
                                        setCustomColors(copy);
                                    }} aria-label={`Custom color ${i + 1}`} className="w-10 h-10 rounded-lg cursor-pointer border border-white/10 bg-transparent p-0.5" />
                                    <button onClick={() => removeCustomColor(i)} className="p-2 text-zinc-500 hover:text-red-400 transition-colors" aria-label="Remove color"><X className="w-4 h-4" /></button>
                                </div>
                            </div>
                        ))}

                        <button onClick={addCustomColor} className="w-full py-2 border border-dashed border-white/10 rounded-lg text-sm text-zinc-400 hover:text-white hover:border-purple-500/40 transition-all flex items-center justify-center gap-2">
                            <Plus className="w-4 h-4" /> Add custom color
                        </button>
                    </div>

                    {/* Typography */}
                    <div className="glass-panel rounded-xl p-6 border border-white/10 space-y-5 lg:col-span-2">
                        <h2 className="text-lg font-semibold flex items-center gap-2"><Type className="w-4 h-4 text-green-400" /> Typography</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-xs font-medium text-zinc-400 mb-2">Primary Font (Headings)</label>
                                <select
                                    aria-label="Primary font"
                                    value={kit.fontPrimary}
                                    onChange={e => handleChange('fontPrimary', e.target.value)}
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-green-500/50 cursor-pointer"
                                >
                                    {FONTS.map(f => (<option key={f} value={f}>{f}</option>))}
                                </select>
                                <p className="mt-3 text-2xl font-bold" style={{ fontFamily: 'var(--font-primary)' }}>The quick brown fox</p>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-zinc-400 mb-2">Secondary Font (Body / Subtitles)</label>
                                <select
                                    aria-label="Secondary font"
                                    value={kit.fontSecondary}
                                    onChange={e => handleChange('fontSecondary', e.target.value)}
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-green-500/50 cursor-pointer"
                                >
                                    {FONTS.map(f => (<option key={f} value={f}>{f}</option>))}
                                </select>
                                <p className="mt-3 text-base" style={{ fontFamily: 'var(--font-secondary)' }}>The quick brown fox jumps over the lazy dog.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
