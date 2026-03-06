"use client";

import Sidebar from "@/components/Sidebar";
import { motion } from "framer-motion";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <motion.main
        className="flex-1 ml-[240px] min-h-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.main>

      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-brand-blue/[0.03] blur-[120px]" />
        <div className="absolute bottom-0 left-[240px] w-[500px] h-[500px] rounded-full bg-brand-purple/[0.03] blur-[120px]" />
      </div>
    </div>
  );
}
