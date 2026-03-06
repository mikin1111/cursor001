"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Shield,
  Zap,
  Palette,
  Hexagon,
  Sparkles,
  ChevronRight,
  Star,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Shield,
    title: "AI Copyright Shield",
    desc: "Perceptual hashing and cross-chain scanning detects duplicates before minting. Your originals stay protected.",
    color: "brand-green",
  },
  {
    icon: Zap,
    title: "One-Click Minting",
    desc: "Drag, drop, publish. Lazy minting means zero gas until your first sale. Art first, fees later.",
    color: "brand-blue",
  },
  {
    icon: Palette,
    title: "Artist Portfolio",
    desc: "Beautiful verified galleries with on-chain provenance. Your digital identity, fully sovereign.",
    color: "brand-purple",
  },
];

const artists = [
  { name: "Luna Cipher", works: 47, avatar: "LC", gradient: "from-blue-500 to-purple-600" },
  { name: "Neon Flux", works: 32, avatar: "NF", gradient: "from-purple-500 to-pink-600" },
  { name: "Pixel Sage", works: 61, avatar: "PS", gradient: "from-green-500 to-teal-600" },
  { name: "Echo Drift", works: 28, avatar: "ED", gradient: "from-amber-500 to-orange-600" },
  { name: "Void Canvas", works: 55, avatar: "VC", gradient: "from-pink-500 to-red-600" },
  { name: "Aura Smith", works: 39, avatar: "AS", gradient: "from-cyan-500 to-blue-600" },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-brand-blue/[0.07] blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-brand-purple/[0.07] blur-[120px]" />
        <div className="absolute top-[40%] left-[50%] w-[400px] h-[400px] rounded-full bg-brand-green/[0.04] blur-[100px]" />
      </div>

      {/* Nav */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 flex items-center justify-between px-6 md:px-12 h-16"
      >
        <div className="flex items-center gap-2">
          <div className="relative">
            <Hexagon className="w-8 h-8 text-brand-blue" strokeWidth={1.5} />
            <Sparkles className="w-3.5 h-3.5 text-brand-purple absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <span className="text-lg font-bold tracking-tight text-gradient">GuardArt</span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm text-surface-700 hover:text-white transition-colors"
          >
            Explore <ChevronRight className="w-3.5 h-3.5" />
          </Link>
          <Link href="/dashboard">
            <motion.button
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-white text-sm font-medium"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Launch App
            </motion.button>
          </Link>
        </div>
      </motion.nav>

      {/* Hero */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-20 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs text-surface-700 mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
            Built on Polygon · Gas fees &lt; $0.01
          </motion.div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Your Art.{" "}
            <span className="text-gradient">Your Chain.</span>
            <br />
            Your{" "}
            <span className="text-gradient-warm">Rules.</span>
          </h1>

          <p className="text-lg sm:text-xl text-surface-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Mint, protect, and showcase your digital art with AI-powered copyright
            verification. Zero technical friction. Full creative sovereignty.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard">
              <motion.button
                className="group flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-brand-blue to-brand-purple text-white font-semibold text-base"
                whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(59,130,246,0.4)" }}
                whileTap={{ scale: 0.97 }}
              >
                Start Creating
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            <motion.button
              className="flex items-center gap-2 px-6 py-3 rounded-2xl glass glass-hover text-surface-800 font-medium text-base"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              How it Works
            </motion.button>
          </div>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          className="mt-16 grid grid-cols-3 max-w-lg mx-auto gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {[
            { label: "Artists", value: "2,400+" },
            { label: "Artworks", value: "18K+" },
            { label: "Protected", value: "99.2%" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-gradient">{stat.value}</p>
              <p className="text-xs text-surface-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pb-24">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-5"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={item}
              className="group relative rounded-2xl glass p-6 hover:border-white/10 transition-all duration-300 cursor-default"
              whileHover={{ y: -4 }}
            >
              <div
                className={`w-10 h-10 rounded-xl bg-${f.color}/10 flex items-center justify-center mb-4`}
              >
                <f.icon className={`w-5 h-5 text-${f.color}`} />
              </div>
              <h3 className="text-base font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-surface-600 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Hot Artists */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pb-32">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Trending Artists</h2>
              <p className="text-sm text-surface-500 mt-1">Top creators this week</p>
            </div>
            <button className="text-sm text-brand-blue hover:text-brand-blue/80 flex items-center gap-1">
              View All <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {artists.map((a, i) => (
              <motion.div
                key={a.name}
                className="relative rounded-2xl glass p-4 text-center group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4, borderColor: "rgba(255,255,255,0.1)" }}
              >
                <div
                  className={`w-14 h-14 rounded-full bg-gradient-to-br ${a.gradient} mx-auto mb-3 flex items-center justify-center text-white font-bold text-sm`}
                >
                  {a.avatar}
                </div>
                <p className="text-sm font-medium truncate">{a.name}</p>
                <p className="text-xs text-surface-500 mt-0.5 flex items-center justify-center gap-1">
                  <Star className="w-3 h-3 fill-brand-amber text-brand-amber" />
                  {a.works} works
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-surface-500 text-sm">
            <Hexagon className="w-4 h-4 text-brand-blue" />
            GuardArt &copy; 2026
          </div>
          <div className="flex gap-6 text-sm text-surface-500">
            <span className="hover:text-white cursor-pointer transition-colors">Docs</span>
            <span className="hover:text-white cursor-pointer transition-colors">GitHub</span>
            <span className="hover:text-white cursor-pointer transition-colors">Discord</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
