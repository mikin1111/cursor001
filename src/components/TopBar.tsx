"use client";

import { Bell, Search } from "lucide-react";
import WalletConnector from "./WalletConnector";

export default function TopBar({ title }: { title: string }) {
  return (
    <header
      className="sticky top-0 flex items-center justify-between h-16 px-6 border-b border-white/5"
      style={{ zIndex: 40, backgroundColor: "#0A0A0F", overflow: "visible" }}
    >
      <h1 className="text-lg font-semibold tracking-tight">{title}</h1>

      <div className="flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-500" />
          <input
            type="text"
            placeholder="Search artworks..."
            className="w-56 pl-9 pr-4 py-2 rounded-xl bg-white/5 border border-white/5 text-sm text-surface-800 placeholder:text-surface-500 focus:outline-none focus:border-brand-blue/30 focus:ring-1 focus:ring-brand-blue/20 transition-all"
          />
        </div>

        <button className="relative p-2 rounded-xl hover:bg-white/5 transition-colors">
          <Bell className="w-5 h-5 text-surface-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-blue" />
        </button>

        <WalletConnector />
      </div>
    </header>
  );
}
