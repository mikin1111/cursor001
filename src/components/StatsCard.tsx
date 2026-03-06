"use client";

import { motion } from "framer-motion";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import clsx from "clsx";

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: LucideIcon;
  color: "blue" | "purple" | "green" | "amber";
  delay?: number;
}

const colorMap = {
  blue: {
    bg: "bg-brand-blue/10",
    text: "text-brand-blue",
    glow: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
  },
  purple: {
    bg: "bg-brand-purple/10",
    text: "text-brand-purple",
    glow: "group-hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]",
  },
  green: {
    bg: "bg-brand-green/10",
    text: "text-brand-green",
    glow: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]",
  },
  amber: {
    bg: "bg-brand-amber/10",
    text: "text-brand-amber",
    glow: "group-hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]",
  },
};

export default function StatsCard({
  title,
  value,
  change,
  trend,
  icon: Icon,
  color,
  delay = 0,
}: StatsCardProps) {
  const c = colorMap[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -2 }}
      className={clsx(
        "group relative rounded-2xl glass p-5 cursor-default transition-shadow duration-300",
        c.glow
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={clsx("w-10 h-10 rounded-xl flex items-center justify-center", c.bg)}>
          <Icon className={clsx("w-5 h-5", c.text)} />
        </div>
        <div
          className={clsx(
            "flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full",
            trend === "up"
              ? "text-brand-green bg-brand-green/10"
              : "text-brand-red bg-brand-red/10"
          )}
        >
          {trend === "up" ? (
            <TrendingUp className="w-3 h-3" />
          ) : (
            <TrendingDown className="w-3 h-3" />
          )}
          {change}
        </div>
      </div>
      <p className="text-2xl font-bold tracking-tight">{value}</p>
      <p className="text-sm text-surface-500 mt-0.5">{title}</p>
    </motion.div>
  );
}
