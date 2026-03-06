"use client";

import Sidebar from "@/components/Sidebar";
import { motion } from "framer-motion";

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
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
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-brand-purple/[0.04] blur-[120px]" />
      </div>
    </div>
  );
}
