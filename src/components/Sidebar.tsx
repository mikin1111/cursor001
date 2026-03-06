"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Plus,
  User,
  Shield,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Hexagon,
  Home,
} from "lucide-react";
import clsx from "clsx";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/mint", icon: Plus, label: "Mint" },
  { href: "/profile", icon: User, label: "Portfolio" },
  { href: "/copyright", icon: Shield, label: "Protection" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed left-0 top-0 h-screen z-50 flex flex-col glass border-r border-white/5"
    >
      <Link href="/" className="flex items-center gap-3 px-4 h-16 border-b border-white/5 hover:bg-white/[0.03] transition-colors">
        <motion.div
          className="relative flex-shrink-0"
          whileHover={{ rotate: 30 }}
          transition={{ duration: 0.4 }}
        >
          <Hexagon className="w-8 h-8 text-brand-blue" strokeWidth={1.5} />
          <Sparkles className="w-3.5 h-3.5 text-brand-purple absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </motion.div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="text-lg font-bold tracking-tight text-gradient whitespace-nowrap"
            >
              GuardArt
            </motion.span>
          )}
        </AnimatePresence>
      </Link>

      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                className={clsx(
                  "relative flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors group",
                  isActive
                    ? "text-white"
                    : "text-surface-600 hover:text-surface-800"
                )}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-blue/20 to-brand-purple/10 border border-brand-blue/20"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                  />
                )}
                <item.icon
                  className={clsx(
                    "w-5 h-5 flex-shrink-0 relative z-10",
                    isActive && "text-brand-blue"
                  )}
                />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-sm font-medium relative z-10 whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {isActive && !collapsed && (
                  <motion.div
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-blue relative z-10"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="p-2 border-t border-white/5 space-y-1">
        <Link href="/">
          <motion.div
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-surface-600 hover:text-surface-800 hover:bg-white/5 transition-colors"
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
          >
            <Home className="w-5 h-5 flex-shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-sm font-medium whitespace-nowrap"
                >
                  Back to Home
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </Link>
        <motion.button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center py-2 rounded-lg text-surface-600 hover:text-surface-800 hover:bg-white/5 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </motion.button>
      </div>
    </motion.aside>
  );
}
