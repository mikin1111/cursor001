"use client";

import { motion } from "framer-motion";
import { Plus, Shield, Upload, BarChart3 } from "lucide-react";
import Link from "next/link";

const actions = [
  {
    icon: Plus,
    label: "Mint New",
    desc: "Create & publish",
    href: "/mint",
    gradient: "from-brand-blue to-brand-purple",
  },
  {
    icon: Shield,
    label: "Scan Art",
    desc: "Verify copyright",
    href: "/copyright",
    gradient: "from-brand-green to-teal-500",
  },
  {
    icon: Upload,
    label: "Bulk Upload",
    desc: "Multi-file mint",
    href: "/mint",
    gradient: "from-brand-purple to-pink-500",
  },
  {
    icon: BarChart3,
    label: "Analytics",
    desc: "View insights",
    href: "/dashboard",
    gradient: "from-brand-amber to-orange-500",
  },
];

export default function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-2xl glass p-5"
    >
      <h3 className="font-semibold mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((a, i) => (
          <Link key={a.label} href={a.href}>
            <motion.div
              className="relative group rounded-xl p-4 cursor-pointer overflow-hidden border border-white/5 hover:border-white/10 transition-colors"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.05 }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${a.gradient} opacity-[0.06] group-hover:opacity-[0.12] transition-opacity`}
              />
              <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${a.gradient} flex items-center justify-center mb-3`}>
                <a.icon className="w-4.5 h-4.5 text-white" />
              </div>
              <p className="text-sm font-medium relative z-10">{a.label}</p>
              <p className="text-xs text-surface-500 mt-0.5 relative z-10">
                {a.desc}
              </p>
            </motion.div>
          </Link>
        ))}
      </div>
    </motion.div>
  );
}
