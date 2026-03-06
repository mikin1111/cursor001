"use client";

import { motion } from "framer-motion";
import { Shield, CheckCircle2, AlertTriangle, Clock } from "lucide-react";

const scanItems = [
  {
    name: "Neon Dreams #47",
    status: "passed" as const,
    similarity: 2,
    time: "2 min ago",
  },
  {
    name: "Abstract Flow #12",
    status: "scanning" as const,
    similarity: 0,
    time: "Just now",
  },
  {
    name: "Digital Horizon",
    status: "flagged" as const,
    similarity: 87,
    time: "5 min ago",
  },
  {
    name: "Cyber Bloom #3",
    status: "passed" as const,
    similarity: 4,
    time: "12 min ago",
  },
  {
    name: "Fractal Mind",
    status: "passed" as const,
    similarity: 1,
    time: "18 min ago",
  },
];

const statusConfig = {
  passed: {
    icon: CheckCircle2,
    color: "text-brand-green",
    bg: "bg-brand-green/10",
    label: "Verified",
  },
  scanning: {
    icon: Clock,
    color: "text-brand-blue",
    bg: "bg-brand-blue/10",
    label: "Scanning",
  },
  flagged: {
    icon: AlertTriangle,
    color: "text-brand-amber",
    bg: "bg-brand-amber/10",
    label: "Flagged",
  },
};

export default function CopyrightRadar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="rounded-2xl glass p-5"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Shield className="w-5 h-5 text-brand-green" />
            <motion.div
              className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-brand-green"
              animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          <h3 className="font-semibold">Copyright Radar</h3>
        </div>
        <span className="text-xs text-surface-500">Live</span>
      </div>

      {/* Radar visual */}
      <div className="relative w-full aspect-square max-w-[180px] mx-auto mb-5">
        <div className="absolute inset-0 rounded-full border border-white/5" />
        <div className="absolute inset-[20%] rounded-full border border-white/5" />
        <div className="absolute inset-[40%] rounded-full border border-white/5" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-brand-green" />
        </div>
        {/* Sweep line */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-1/2 h-[1px] origin-left"
          style={{
            background:
              "linear-gradient(90deg, rgba(16,185,129,0.6), transparent)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        {/* Dots */}
        <div className="absolute top-[25%] left-[60%] w-1.5 h-1.5 rounded-full bg-brand-green/80" />
        <div className="absolute top-[45%] left-[70%] w-1.5 h-1.5 rounded-full bg-brand-green/60" />
        <div className="absolute top-[65%] left-[35%] w-2 h-2 rounded-full bg-brand-amber/80 animate-pulse" />
        <div className="absolute top-[30%] left-[30%] w-1.5 h-1.5 rounded-full bg-brand-green/70" />
      </div>

      {/* Scan list */}
      <div className="space-y-2">
        {scanItems.map((s, i) => {
          const cfg = statusConfig[s.status];
          const StatusIcon = cfg.icon;
          return (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.05 }}
              className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/[0.03] transition-colors group"
            >
              <div
                className={`w-7 h-7 rounded-lg ${cfg.bg} flex items-center justify-center flex-shrink-0`}
              >
                <StatusIcon className={`w-3.5 h-3.5 ${cfg.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{s.name}</p>
                <p className="text-xs text-surface-500">{s.time}</p>
              </div>
              <div className="text-right">
                <span
                  className={`text-xs font-medium ${cfg.color} ${cfg.bg} px-2 py-0.5 rounded-full`}
                >
                  {s.status === "scanning"
                    ? "..."
                    : s.status === "flagged"
                      ? `${s.similarity}%`
                      : cfg.label}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
