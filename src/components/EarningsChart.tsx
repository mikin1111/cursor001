"use client";

import { motion } from "framer-motion";
import { BarChart3, ArrowUpRight } from "lucide-react";

const chartData = [
  { day: "Mon", value: 35 },
  { day: "Tue", value: 52 },
  { day: "Wed", value: 41 },
  { day: "Thu", value: 78 },
  { day: "Fri", value: 63 },
  { day: "Sat", value: 89 },
  { day: "Sun", value: 45 },
];

export default function EarningsChart() {
  const maxVal = Math.max(...chartData.map((d) => d.value));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35 }}
      className="rounded-2xl glass p-5"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-surface-600" />
          <h3 className="font-semibold">Weekly Earnings</h3>
        </div>
        <div className="flex items-center gap-1 text-brand-green text-sm font-medium">
          <ArrowUpRight className="w-3.5 h-3.5" />
          +24.5%
        </div>
      </div>

      <div className="flex items-end gap-3 h-36">
        {chartData.map((d, i) => {
          const height = (d.value / maxVal) * 100;
          return (
            <div
              key={d.day}
              className="flex-1 flex flex-col items-center gap-2"
            >
              <motion.div
                className="w-full rounded-lg bg-gradient-to-t from-brand-blue/20 to-brand-purple/20 relative group cursor-pointer overflow-hidden"
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.05, ease: "easeOut" }}
                whileHover={{ opacity: 0.9 }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue to-brand-purple opacity-0 group-hover:opacity-30 transition-opacity" />
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-surface-200 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                  {d.value} MATIC
                </div>
              </motion.div>
              <span className="text-xs text-surface-500">{d.day}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
        <div>
          <p className="text-xs text-surface-500">This week</p>
          <p className="text-lg font-bold">403 MATIC</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-surface-500">~ USD</p>
          <p className="text-lg font-bold text-surface-700">$362.70</p>
        </div>
      </div>
    </motion.div>
  );
}
