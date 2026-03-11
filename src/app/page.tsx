"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Activity, Users, Video, DollarSign, ArrowUpRight, Zap } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {
  const [renders, setRenders] = useState([
    { id: 1, title: "Brand Showcase - TechCorp", status: "Ready", time: "2 mins ago" },
    { id: 2, title: "Campaign Ad - Q3", status: "Rendering (82%)", time: "Just now" },
    { id: 3, title: "Social Reel - Update", status: "Ready", time: "1 hour ago" },
  ]);

  useEffect(() => {
    // 1. Fetch initial data (Optional/Assuming data exists)
    // 2. Subscribe to realtime updates on the 'renders' table
    const channel = supabase
      .channel('schema-db-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'renders' },
        (payload) => {
          console.log("Realtime event received!", payload);
          if (payload.eventType === 'INSERT') {
            setRenders(prev => [payload.new as any, ...prev].slice(0, 5)); // Keep last 5
          } else if (payload.eventType === 'UPDATE') {
            setRenders(prev => prev.map(item => item.id === payload.new.id ? payload.new as any : item));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);
  const metrics = [
    { label: "Total Revenue", value: "$45,231.89", icon: <DollarSign className="w-5 h-5 text-green-400" />, trend: "+20.1%" },
    { label: "Videos Rendered", value: "1,204", icon: <Video className="w-5 h-5 text-blue-400" />, trend: "+12.5%" },
    { label: "Active Users", value: "8,920", icon: <Users className="w-5 h-5 text-orange-400" />, trend: "+5.2%" },
    { label: "Live Automations", value: "34", icon: <Zap className="w-5 h-5 text-purple-400" />, trend: "+2.4%" },
  ];

  return (
    <div className="flex h-screen bg-[#09090b] text-white overflow-hidden">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-8 relative">
        {/* Background Ambient Glow */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] -z-10" />

        <header className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
            <p className="text-zinc-400 mt-1">Real-time metrics from Supabase & AntiGravity CLI</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-white text-black font-medium rounded-md shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.5)] transition-shadow flex items-center gap-2"
          >
            <Activity className="w-4 h-4" />
            Generate Video
          </motion.button>
        </header>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={metric.label}
              className="glass-panel p-6 rounded-xl hover:bg-white/5 transition-colors group cursor-default"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-zinc-400">{metric.label}</p>
                <div className="p-2 bg-white/5 rounded-lg group-hover:scale-110 transition-transform">
                  {metric.icon}
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <h2 className="text-3xl font-bold tracking-tight">{metric.value}</h2>
                <span className="text-xs font-semibold text-green-400 flex items-center">
                  <ArrowUpRight className="w-3 h-3 mr-1" />
                  {metric.trend}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Recent Renders & Active Streams */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 glass-panel rounded-xl p-6"
          >
            <h3 className="text-xl font-semibold mb-6">Recent Video Renders (Remotion)</h3>
            <div className="space-y-4">
              {renders.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded-lg hover:bg-white/[0.04] transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-10 bg-zinc-800 rounded flex items-center justify-center">
                      <Video className="w-5 h-5 text-zinc-500" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{item.title}</p>
                      <p className="text-xs text-zinc-500">Processed via Auphonic • 15s • MP4</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${item.status === 'Ready' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                      {item.status}
                    </span>
                    <span className="text-xs text-zinc-500 mt-1">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-panel rounded-xl p-6"
          >
            <h3 className="text-xl font-semibold mb-6">System Status & MCP</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-500/20 rounded-full mt-1">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-medium">Supabase Realtime</h4>
                  <p className="text-xs text-zinc-400 mt-1">Connected: Streaming database patches via secure socket.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 bg-purple-500/20 rounded-full mt-1">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-medium">AntiGravity Node CLI</h4>
                  <p className="text-xs text-zinc-400 mt-1">Workers idle. Ready for silent cuts & typography generation.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
