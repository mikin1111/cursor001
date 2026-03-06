"use client";

import { useState, useRef, useEffect } from "react";
import {
  Wallet,
  Copy,
  ExternalLink,
  LogOut,
  Check,
  ChevronDown,
  Circle,
} from "lucide-react";
import { motion } from "framer-motion";

export default function WalletConnector() {
  const [connected, setConnected] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const mockAddress = "0x71C7...F3a9";
  const fullAddress = "0x71C7656EC7ab88b098defB751B7401B5f6d8976F3a9";

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!connected) {
    return (
      <motion.button
        onClick={() => setConnected(true)}
        className="relative flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-white text-sm font-medium overflow-hidden group"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-brand-purple to-brand-blue opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <Wallet className="w-4 h-4 relative z-10" />
        <span className="relative z-10">Connect Wallet</span>
      </motion.button>
    );
  }

  return (
    <div className="relative" ref={menuRef} style={{ zIndex: 100 }}>
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.08] cursor-pointer transition-colors"
      >
        <div className="relative">
          <Circle className="w-2.5 h-2.5 fill-brand-green text-brand-green" />
        </div>
        <span className="text-sm font-medium text-surface-800">
          {mockAddress}
        </span>
        <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-brand-purple/10 text-brand-purple text-xs font-medium">
          Polygon
        </div>
        <ChevronDown
          className={`w-3.5 h-3.5 text-surface-600 transition-transform ${showMenu ? "rotate-180" : ""}`}
        />
      </button>

      {showMenu && (
        <div
          className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-white/10 overflow-hidden shadow-2xl shadow-black/80"
          style={{ backgroundColor: "#18181c", zIndex: 101 }}
        >
          <div className="p-3 border-b border-white/[0.06]">
            <p className="text-xs text-surface-600 mb-1">Connected Wallet</p>
            <p className="text-sm font-mono text-surface-800">{mockAddress}</p>
          </div>
          <div className="p-1">
            <button
              onClick={handleCopy}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-surface-700 hover:bg-white/[0.06] transition-colors"
            >
              {copied ? (
                <Check className="w-4 h-4 text-brand-green" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              {copied ? "Copied!" : "Copy Address"}
            </button>
            <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-surface-700 hover:bg-white/[0.06] transition-colors">
              <ExternalLink className="w-4 h-4" />
              View on Explorer
            </button>
            <button
              onClick={() => {
                setConnected(false);
                setShowMenu(false);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Disconnect
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
