"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TopBar from "@/components/TopBar";
import {
  ShieldCheck,
  Copy,
  ExternalLink,
  Twitter,
  Globe,
  Image,
  Grid3X3,
  List,
  Eye,
  Heart,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import clsx from "clsx";

const artworks = [
  {
    id: 1,
    title: "Aurora Genesis #001",
    price: "2.5 MATIC",
    views: 342,
    likes: 47,
    verified: true,
    gradient: "from-blue-600 to-purple-700",
    initials: "AG",
  },
  {
    id: 2,
    title: "Neon Dreams #47",
    price: "1.8 MATIC",
    views: 218,
    likes: 31,
    verified: true,
    gradient: "from-pink-600 to-purple-600",
    initials: "ND",
  },
  {
    id: 3,
    title: "Cyber Bloom #3",
    price: "3.2 MATIC",
    views: 567,
    likes: 89,
    verified: true,
    gradient: "from-green-600 to-teal-600",
    initials: "CB",
  },
  {
    id: 4,
    title: "Fractal Mind",
    price: "5.0 MATIC",
    views: 892,
    likes: 156,
    verified: true,
    gradient: "from-amber-600 to-red-600",
    initials: "FM",
  },
  {
    id: 5,
    title: "Digital Horizon",
    price: "1.2 MATIC",
    views: 154,
    likes: 22,
    verified: false,
    gradient: "from-cyan-600 to-blue-600",
    initials: "DH",
  },
  {
    id: 6,
    title: "Quantum Pulse #8",
    price: "4.1 MATIC",
    views: 733,
    likes: 102,
    verified: true,
    gradient: "from-violet-600 to-indigo-600",
    initials: "QP",
  },
  {
    id: 7,
    title: "Solar Echoes",
    price: "2.0 MATIC",
    views: 289,
    likes: 44,
    verified: true,
    gradient: "from-orange-600 to-yellow-600",
    initials: "SE",
  },
  {
    id: 8,
    title: "Void Canvas #12",
    price: "6.5 MATIC",
    views: 1204,
    likes: 198,
    verified: true,
    gradient: "from-gray-600 to-zinc-700",
    initials: "VC",
  },
];

export default function ProfilePage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedArt, setSelectedArt] = useState<number | null>(null);

  return (
    <div className="relative">
      <TopBar title="Portfolio" />

      <div className="p-6">
        {/* Profile header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl glass p-6 mb-6"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <motion.div
              className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center text-2xl font-bold text-white"
              whileHover={{ rotate: 5, scale: 1.05 }}
            >
              LC
            </motion.div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-xl font-bold">Luna Cipher</h2>
                <motion.div
                  className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-green/10 text-brand-green text-xs font-medium"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <ShieldCheck className="w-3 h-3" />
                  Verified Artist
                </motion.div>
              </div>
              <div className="flex items-center gap-2 text-sm text-surface-500 mb-3">
                <span className="font-mono">0x71C7...F3a9</span>
                <button className="hover:text-surface-700 transition-colors">
                  <Copy className="w-3.5 h-3.5" />
                </button>
                <button className="hover:text-surface-700 transition-colors">
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-sm text-surface-600 max-w-lg">
                Digital artist exploring the intersection of algorithms and emotion.
                Creating generative art that bridges the organic and synthetic.
              </p>
              <div className="flex items-center gap-3 mt-3">
                <button className="p-1.5 rounded-lg hover:bg-white/5 transition-colors text-surface-500 hover:text-white">
                  <Twitter className="w-4 h-4" />
                </button>
                <button className="p-1.5 rounded-lg hover:bg-white/5 transition-colors text-surface-500 hover:text-white">
                  <Globe className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex gap-6 text-center">
              {[
                { label: "Works", value: "47" },
                { label: "Collectors", value: "128" },
                { label: "Volume", value: "1.2K" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-xl font-bold">{s.value}</p>
                  <p className="text-xs text-surface-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Gallery controls */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Image className="w-5 h-5 text-surface-600" />
            <h3 className="font-semibold">Artworks</h3>
            <span className="text-xs text-surface-500 bg-white/5 px-2 py-0.5 rounded-full">
              {artworks.length}
            </span>
          </div>
          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-white/5">
            <button
              onClick={() => setViewMode("grid")}
              className={clsx(
                "p-1.5 rounded-md transition-colors",
                viewMode === "grid" ? "bg-white/10 text-white" : "text-surface-500"
              )}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={clsx(
                "p-1.5 rounded-md transition-colors",
                viewMode === "list" ? "bg-white/10 text-white" : "text-surface-500"
              )}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Grid gallery */}
        <motion.div
          className={clsx(
            viewMode === "grid"
              ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
              : "space-y-3"
          )}
          layout
        >
          {artworks.map((art, i) => (
            <motion.div
              key={art.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              onClick={() =>
                setSelectedArt(selectedArt === art.id ? null : art.id)
              }
              className={clsx(
                "group cursor-pointer rounded-2xl glass overflow-hidden transition-all duration-300",
                viewMode === "list" && "flex items-center gap-4 p-3",
                selectedArt === art.id && "ring-1 ring-brand-blue/30"
              )}
            >
              <div
                className={clsx(
                  `bg-gradient-to-br ${art.gradient} flex items-center justify-center font-bold text-white relative overflow-hidden`,
                  viewMode === "grid"
                    ? "aspect-square text-2xl"
                    : "w-16 h-16 rounded-xl text-sm flex-shrink-0"
                )}
              >
                {art.initials}
                {art.verified && viewMode === "grid" && (
                  <div className="absolute top-2 right-2">
                    <motion.div
                      className="w-6 h-6 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-brand-green" />
                    </motion.div>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  {viewMode === "grid" && (
                    <Sparkles className="w-6 h-6 text-white" />
                  )}
                </div>
              </div>
              <div className={viewMode === "grid" ? "p-3" : "flex-1 min-w-0"}>
                <div className="flex items-center gap-1">
                  <p className="text-sm font-medium truncate">{art.title}</p>
                  {art.verified && viewMode === "list" && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-green flex-shrink-0" />
                  )}
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-brand-blue font-medium">
                    {art.price}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-surface-500">
                    <span className="flex items-center gap-0.5">
                      <Eye className="w-3 h-3" /> {art.views}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Heart className="w-3 h-3" /> {art.likes}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
