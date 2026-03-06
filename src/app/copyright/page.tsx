"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TopBar from "@/components/TopBar";
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Search,
  Filter,
  ArrowUpRight,
  Clock,
  FileWarning,
  Eye,
  ChevronDown,
  Sparkles,
  XCircle,
} from "lucide-react";
import clsx from "clsx";

type ScanStatus = "all" | "passed" | "flagged" | "pending";

const scanReports = [
  {
    id: 1,
    title: "Aurora Genesis #001",
    similarity: 2.3,
    status: "passed" as const,
    scannedAt: "2 hours ago",
    chains: ["Polygon", "Ethereum", "Solana"],
    matchCount: 0,
    gradient: "from-blue-600 to-purple-700",
  },
  {
    id: 2,
    title: "Neon Dreams #47",
    similarity: 1.8,
    status: "passed" as const,
    scannedAt: "3 hours ago",
    chains: ["Polygon", "Ethereum"],
    matchCount: 0,
    gradient: "from-pink-600 to-purple-600",
  },
  {
    id: 3,
    title: "Digital Horizon",
    similarity: 87.2,
    status: "flagged" as const,
    scannedAt: "5 hours ago",
    chains: ["Polygon", "Ethereum", "Solana"],
    matchCount: 3,
    gradient: "from-cyan-600 to-blue-600",
  },
  {
    id: 4,
    title: "Cyber Bloom #3",
    similarity: 4.1,
    status: "passed" as const,
    scannedAt: "6 hours ago",
    chains: ["Polygon"],
    matchCount: 0,
    gradient: "from-green-600 to-teal-600",
  },
  {
    id: 5,
    title: "Fractal Mind",
    similarity: 0.9,
    status: "passed" as const,
    scannedAt: "8 hours ago",
    chains: ["Polygon", "Ethereum", "Solana", "Base"],
    matchCount: 0,
    gradient: "from-amber-600 to-red-600",
  },
  {
    id: 6,
    title: "Quantum Pulse #8",
    similarity: 0,
    status: "pending" as const,
    scannedAt: "Just now",
    chains: [],
    matchCount: 0,
    gradient: "from-violet-600 to-indigo-600",
  },
];

export default function CopyrightPage() {
  const [filter, setFilter] = useState<ScanStatus>("all");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filtered =
    filter === "all"
      ? scanReports
      : scanReports.filter((r) => r.status === filter);

  const stats = {
    total: scanReports.length,
    passed: scanReports.filter((r) => r.status === "passed").length,
    flagged: scanReports.filter((r) => r.status === "flagged").length,
    pending: scanReports.filter((r) => r.status === "pending").length,
  };

  return (
    <div className="relative">
      <TopBar title="Copyright Center" />

      <div className="p-6">
        {/* Protection overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            {
              label: "Total Scans",
              value: stats.total,
              icon: Shield,
              color: "text-brand-blue",
              bg: "bg-brand-blue/10",
            },
            {
              label: "Verified Safe",
              value: stats.passed,
              icon: ShieldCheck,
              color: "text-brand-green",
              bg: "bg-brand-green/10",
            },
            {
              label: "Flagged",
              value: stats.flagged,
              icon: ShieldAlert,
              color: "text-brand-amber",
              bg: "bg-brand-amber/10",
            },
            {
              label: "Pending",
              value: stats.pending,
              icon: Clock,
              color: "text-surface-600",
              bg: "bg-white/5",
            },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl glass p-5"
            >
              <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-sm text-surface-500">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Protection score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl glass p-6 mb-6"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative w-28 h-28">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="8"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 42}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                  animate={{
                    strokeDashoffset: 2 * Math.PI * 42 * (1 - 0.957),
                  }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <motion.p
                    className="text-2xl font-bold text-brand-green"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    95.7%
                  </motion.p>
                </div>
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <h3 className="text-xl font-bold">Protection Score</h3>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles className="w-5 h-5 text-brand-green" />
                </motion.div>
              </div>
              <p className="text-sm text-surface-500 max-w-md">
                Your portfolio has excellent copyright protection coverage. 
                45 of 47 artworks are verified as original across all major 
                NFT chains. 1 artwork requires attention.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-brand-green" />
                <span className="text-surface-600">Verified: {stats.passed}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-brand-amber" />
                <span className="text-surface-600">Flagged: {stats.flagged}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-surface-400" />
                <span className="text-surface-600">Pending: {stats.pending}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Filter & search */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-5">
          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-white/5">
            {(["all", "passed", "flagged", "pending"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={clsx(
                  "px-3 py-1.5 rounded-md text-xs font-medium transition-colors capitalize",
                  filter === f
                    ? "bg-white/10 text-white"
                    : "text-surface-500 hover:text-surface-700"
                )}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex-1" />
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-500" />
            <input
              type="text"
              placeholder="Search reports..."
              className="w-60 pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/5 text-sm focus:outline-none focus:border-brand-blue/30 transition-all"
            />
          </div>
        </div>

        {/* Reports list */}
        <div className="space-y-3">
          {filtered.map((report, i) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl glass overflow-hidden"
            >
              <button
                onClick={() =>
                  setExpandedId(expandedId === report.id ? null : report.id)
                }
                className="w-full flex items-center gap-4 p-4 hover:bg-white/[0.02] transition-colors"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${report.gradient} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                >
                  {report.title
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)}
                </div>

                <div className="flex-1 text-left min-w-0">
                  <p className="text-sm font-medium truncate">{report.title}</p>
                  <p className="text-xs text-surface-500 mt-0.5 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {report.scannedAt}
                  </p>
                </div>

                {report.status === "passed" && (
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-green/10 text-brand-green text-xs font-medium">
                    <CheckCircle2 className="w-3 h-3" />
                    {report.similarity}% match
                  </div>
                )}
                {report.status === "flagged" && (
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-amber/10 text-brand-amber text-xs font-medium animate-pulse">
                    <AlertTriangle className="w-3 h-3" />
                    {report.similarity}% match
                  </div>
                )}
                {report.status === "pending" && (
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 text-surface-500 text-xs font-medium">
                    <Clock className="w-3 h-3 animate-spin" />
                    Scanning...
                  </div>
                )}

                <ChevronDown
                  className={clsx(
                    "w-4 h-4 text-surface-500 transition-transform",
                    expandedId === report.id && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence>
                {expandedId === report.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 pt-1 border-t border-white/5">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
                        <div className="p-3 rounded-xl bg-white/[0.03]">
                          <p className="text-xs text-surface-500">Similarity</p>
                          <p className="text-lg font-bold mt-1">
                            {report.similarity}%
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-white/[0.03]">
                          <p className="text-xs text-surface-500">Chains Scanned</p>
                          <p className="text-lg font-bold mt-1">
                            {report.chains.length}
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-white/[0.03]">
                          <p className="text-xs text-surface-500">Matches Found</p>
                          <p
                            className={clsx(
                              "text-lg font-bold mt-1",
                              report.matchCount > 0
                                ? "text-brand-amber"
                                : "text-brand-green"
                            )}
                          >
                            {report.matchCount}
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-white/[0.03]">
                          <p className="text-xs text-surface-500">Status</p>
                          <p className="text-lg font-bold mt-1 capitalize">
                            {report.status}
                          </p>
                        </div>
                      </div>

                      {report.chains.length > 0 && (
                        <div className="mt-3 flex items-center gap-2 flex-wrap">
                          <span className="text-xs text-surface-500">
                            Scanned chains:
                          </span>
                          {report.chains.map((c) => (
                            <span
                              key={c}
                              className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-surface-600"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      )}

                      {report.status === "flagged" && (
                        <div className="mt-4 p-3 rounded-xl bg-brand-amber/5 border border-brand-amber/10">
                          <div className="flex items-start gap-2">
                            <FileWarning className="w-4 h-4 text-brand-amber mt-0.5" />
                            <div>
                              <p className="text-sm font-medium text-brand-amber">
                                High similarity detected
                              </p>
                              <p className="text-xs text-surface-500 mt-1">
                                This artwork matches 3 existing NFTs with &gt;85%
                                similarity. If this is your original work, please
                                submit ownership proof to resolve this flag.
                              </p>
                              <div className="flex gap-2 mt-3">
                                <button className="text-xs px-3 py-1.5 rounded-lg bg-brand-amber/10 text-brand-amber font-medium hover:bg-brand-amber/20 transition-colors">
                                  Submit Proof
                                </button>
                                <button className="text-xs px-3 py-1.5 rounded-lg bg-white/5 text-surface-600 hover:bg-white/10 transition-colors">
                                  View Matches
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
