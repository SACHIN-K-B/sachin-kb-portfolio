"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 12) + 4;
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center bg-bg"
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
        >
          <motion.p
            className="font-mono text-sm tracking-[0.3em] text-primary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            INITIALIZING PORTFOLIO
          </motion.p>
          <div className="mt-6 h-[2px] w-52 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full bg-cta-gradient"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <p className="mt-3 font-mono text-xs text-ink-muted">
            {Math.min(progress, 100)}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
