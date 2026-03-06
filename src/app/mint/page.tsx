"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TopBar from "@/components/TopBar";
import {
  Upload,
  Shield,
  Settings,
  Wallet,
  CheckCircle2,
  Image,
  X,
  AlertTriangle,
  Loader2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  FileImage,
  Info,
} from "lucide-react";
import clsx from "clsx";

const steps = [
  { id: 0, icon: Upload, label: "Upload" },
  { id: 1, icon: Shield, label: "AI Scan" },
  { id: 2, icon: Settings, label: "Configure" },
  { id: 3, icon: Wallet, label: "Publish" },
];

export default function MintPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [file, setFile] = useState<{ name: string; size: string } | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const simulateUpload = useCallback(() => {
    setFile({ name: "aurora-genesis-001.png", size: "4.2 MB" });
    setTimeout(() => {
      setCurrentStep(1);
      setScanning(true);
      setTimeout(() => {
        setScanning(false);
        setScanComplete(true);
      }, 3000);
    }, 800);
  }, []);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      simulateUpload();
    },
    [simulateUpload]
  );

  return (
    <div className="relative">
      <TopBar title="Mint Artwork" />

      <div className="p-6 max-w-4xl mx-auto">
        {/* Stepper */}
        <div className="flex items-center justify-center gap-1 mb-10">
          {steps.map((step, i) => (
            <div key={step.id} className="flex items-center">
              <motion.button
                onClick={() => {
                  if (step.id < currentStep) setCurrentStep(step.id);
                }}
                className={clsx(
                  "flex items-center gap-2 px-4 py-2 rounded-xl transition-all text-sm font-medium",
                  currentStep === step.id
                    ? "glass border-brand-blue/30 text-white"
                    : currentStep > step.id
                      ? "text-brand-green cursor-pointer"
                      : "text-surface-500"
                )}
                whileHover={step.id <= currentStep ? { scale: 1.03 } : {}}
              >
                {currentStep > step.id ? (
                  <CheckCircle2 className="w-4 h-4 text-brand-green" />
                ) : (
                  <step.icon
                    className={clsx(
                      "w-4 h-4",
                      currentStep === step.id ? "text-brand-blue" : ""
                    )}
                  />
                )}
                <span className="hidden sm:inline">{step.label}</span>
              </motion.button>
              {i < steps.length - 1 && (
                <div
                  className={clsx(
                    "w-8 h-[1px] mx-1",
                    currentStep > i ? "bg-brand-green/50" : "bg-white/10"
                  )}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          {/* Step 0: Upload */}
          {currentStep === 0 && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={simulateUpload}
                className={clsx(
                  "relative rounded-2xl border-2 border-dashed p-16 text-center cursor-pointer transition-all duration-300",
                  dragActive
                    ? "border-brand-blue bg-brand-blue/5"
                    : "border-white/10 hover:border-white/20 hover:bg-white/[0.02]"
                )}
              >
                {dragActive && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-brand-blue/5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  />
                )}
                <motion.div
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-blue/20 to-brand-purple/20 mx-auto mb-5 flex items-center justify-center"
                  animate={{ y: dragActive ? -5 : 0 }}
                >
                  <Upload className="w-7 h-7 text-brand-blue" />
                </motion.div>
                <p className="text-lg font-semibold mb-2">
                  Drop your artwork here
                </p>
                <p className="text-sm text-surface-500 mb-4">
                  JPG, PNG, GIF, MP4 — Max 50MB
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 text-sm text-surface-700">
                  <FileImage className="w-4 h-4" />
                  Or click to browse
                </div>
              </div>

              {file && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 flex items-center gap-3 p-3 rounded-xl glass"
                >
                  <div className="w-10 h-10 rounded-lg bg-brand-purple/10 flex items-center justify-center">
                    <Image className="w-5 h-5 text-brand-purple" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{file.name}</p>
                    <p className="text-xs text-surface-500">{file.size}</p>
                  </div>
                  <Loader2 className="w-4 h-4 text-brand-blue animate-spin" />
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Step 1: AI Scan */}
          {currentStep === 1 && (
            <motion.div
              key="scan"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl glass p-8"
            >
              <div className="text-center mb-8">
                <div className="relative w-20 h-20 mx-auto mb-4">
                  {scanning ? (
                    <>
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-brand-blue/30"
                        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-brand-blue/20"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Shield className="w-8 h-8 text-brand-blue" />
                      </div>
                    </>
                  ) : (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-brand-green/10 flex items-center justify-center">
                        <CheckCircle2 className="w-8 h-8 text-brand-green" />
                      </div>
                    </motion.div>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-2">
                  {scanning ? "Scanning Artwork..." : "Scan Complete!"}
                </h3>
                <p className="text-sm text-surface-500">
                  {scanning
                    ? "AI is comparing your artwork against global NFT databases"
                    : "Your artwork passed all copyright checks"}
                </p>
              </div>

              {scanning && (
                <div className="space-y-3">
                  {[
                    "Extracting perceptual hash...",
                    "Cross-chain similarity search...",
                    "Verifying uniqueness...",
                  ].map((label, i) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.8 }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03]"
                    >
                      <Loader2 className="w-4 h-4 text-brand-blue animate-spin" />
                      <span className="text-sm text-surface-600">{label}</span>
                    </motion.div>
                  ))}
                  <div className="mt-4 relative h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-blue to-brand-purple"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 3, ease: "linear" }}
                    />
                  </div>
                </div>
              )}

              {scanComplete && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  {[
                    { label: "Similarity Score", value: "2.3%", status: "pass" },
                    { label: "Uniqueness", value: "97.7%", status: "pass" },
                    { label: "Cross-Chain Check", value: "Clear", status: "pass" },
                  ].map((r) => (
                    <div
                      key={r.label}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03]"
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-brand-green" />
                        <span className="text-sm">{r.label}</span>
                      </div>
                      <span className="text-sm font-medium text-brand-green">
                        {r.value}
                      </span>
                    </div>
                  ))}

                  <div className="flex items-center gap-2 mt-4 p-3 rounded-xl bg-brand-green/5 border border-brand-green/10">
                    <Sparkles className="w-4 h-4 text-brand-green" />
                    <span className="text-sm text-brand-green">
                      Artwork is original — Ready to mint!
                    </span>
                  </div>
                </motion.div>
              )}

              {scanComplete && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mt-6 flex justify-end"
                >
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-white text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    Continue <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Step 2: Configure */}
          {currentStep === 2 && (
            <motion.div
              key="config"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl glass p-8"
            >
              <h3 className="text-xl font-bold mb-6">Artwork Details</h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1.5">
                      Title
                    </label>
                    <input
                      type="text"
                      defaultValue="Aurora Genesis #001"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-brand-blue/40 focus:ring-1 focus:ring-brand-blue/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1.5">
                      Description
                    </label>
                    <textarea
                      rows={4}
                      defaultValue="A digital exploration of cosmic light patterns, inspired by aurora borealis captured in algorithmic form."
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-brand-blue/40 focus:ring-1 focus:ring-brand-blue/20 transition-all resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1.5">
                      Collection
                    </label>
                    <select className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-brand-blue/40 transition-all appearance-none">
                      <option>Aurora Series</option>
                      <option>Neon Dreams</option>
                      <option>Create New...</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1.5">
                      Price (MATIC)
                    </label>
                    <input
                      type="number"
                      defaultValue="2.5"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-brand-blue/40 focus:ring-1 focus:ring-brand-blue/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-surface-700 mb-1.5">
                      Royalty Fee (EIP-2981)
                    </label>
                    <div className="relative">
                      <input
                        type="range"
                        min="0"
                        max="10"
                        defaultValue="5"
                        className="w-full accent-brand-purple"
                      />
                      <div className="flex justify-between text-xs text-surface-500 mt-1">
                        <span>0%</span>
                        <span className="text-brand-purple font-medium">5%</span>
                        <span>10%</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-brand-blue/5 border border-brand-blue/10">
                    <div className="flex items-start gap-2">
                      <Info className="w-4 h-4 text-brand-blue mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-brand-blue">
                          Lazy Minting Enabled
                        </p>
                        <p className="text-xs text-surface-500 mt-1">
                          No gas fees until your artwork sells. The buyer pays
                          the minting cost (~$0.01 on Polygon).
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03]">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-xs font-bold">
                      AG
                    </div>
                    <div>
                      <p className="text-sm font-medium">aurora-genesis-001.png</p>
                      <p className="text-xs text-surface-500">4.2 MB · 3000×3000</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-between">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass text-sm font-medium hover:bg-white/10 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  onClick={() => setCurrentStep(3)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-white text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Publish */}
          {currentStep === 3 && (
            <motion.div
              key="publish"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl glass p-8 text-center"
            >
              <motion.div
                className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-blue to-brand-purple mx-auto mb-6 flex items-center justify-center"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Wallet className="w-9 h-9 text-white" />
              </motion.div>

              <h3 className="text-xl font-bold mb-2">Ready to Publish</h3>
              <p className="text-sm text-surface-500 mb-8 max-w-md mx-auto">
                Your artwork will be listed with lazy minting. No gas fee is
                required now — the buyer covers minting cost at purchase.
              </p>

              <div className="max-w-sm mx-auto space-y-3 mb-8">
                {[
                  { label: "Network", value: "Polygon (Matic)" },
                  { label: "Estimated Gas", value: "< $0.01" },
                  { label: "Royalty", value: "5%" },
                  { label: "Copyright", value: "Verified ✓" },
                ].map((r) => (
                  <div
                    key={r.label}
                    className="flex justify-between text-sm p-2.5 rounded-lg bg-white/[0.03]"
                  >
                    <span className="text-surface-500">{r.label}</span>
                    <span className="font-medium">{r.value}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass text-sm font-medium hover:bg-white/10 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <motion.button
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-white font-semibold text-base"
                  whileHover={{
                    scale: 1.03,
                    boxShadow: "0 0 30px rgba(59,130,246,0.4)",
                  }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Wallet className="w-4 h-4" />
                  Sign & Publish
                </motion.button>
              </div>

              <p className="text-xs text-surface-500 mt-4 flex items-center justify-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                Your wallet will prompt for a signature
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
