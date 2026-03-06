"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Image,
  ShieldCheck,
  Coins,
  Clock,
} from "lucide-react";

const activities = [
  {
    icon: Image,
    color: "text-brand-purple",
    bg: "bg-brand-purple/10",
    title: 'Minted "Aurora Series #12"',
    desc: "Token ID: 0x7f2c...4a1b",
    time: "3 min ago",
  },
  {
    icon: ShieldCheck,
    color: "text-brand-green",
    bg: "bg-brand-green/10",
    title: "Copyright verified",
    desc: '"Neon Dreams #47" — Similarity: 2%',
    time: "15 min ago",
  },
  {
    icon: Coins,
    color: "text-brand-amber",
    bg: "bg-brand-amber/10",
    title: "Royalty received",
    desc: '0.25 MATIC from "Cyber Bloom #1"',
    time: "1 hour ago",
  },
  {
    icon: Image,
    color: "text-brand-blue",
    bg: "bg-brand-blue/10",
    title: 'Listed "Digital Horizon"',
    desc: "Price: 2.5 MATIC",
    time: "2 hours ago",
  },
  {
    icon: ShieldCheck,
    color: "text-brand-green",
    bg: "bg-brand-green/10",
    title: "Bulk scan completed",
    desc: "5 artworks verified — All clear",
    time: "3 hours ago",
  },
];

export default function RecentActivity() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-2xl glass p-5"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-surface-600" />
          <h3 className="font-semibold">Recent Activity</h3>
        </div>
        <button className="text-xs text-brand-blue hover:text-brand-blue/80 flex items-center gap-0.5">
          View All <ArrowUpRight className="w-3 h-3" />
        </button>
      </div>

      <div className="space-y-1">
        {activities.map((a, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.05 }}
            className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.03] transition-colors cursor-default group"
          >
            <div
              className={`w-8 h-8 rounded-lg ${a.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}
            >
              <a.icon className={`w-4 h-4 ${a.color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{a.title}</p>
              <p className="text-xs text-surface-500 mt-0.5 truncate">
                {a.desc}
              </p>
            </div>
            <span className="text-xs text-surface-500 whitespace-nowrap mt-1">
              {a.time}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
