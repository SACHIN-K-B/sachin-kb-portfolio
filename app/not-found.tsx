"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="grid-glow-bg flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-mono text-sm text-primary"
      >
        console.error(&quot;Route not found&quot;)
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-4 font-display text-7xl font-bold text-gradient sm:text-8xl"
      >
        404
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-4 max-w-md text-ink-muted"
      >
        This page doesn&apos;t exist yet — maybe it&apos;s still compiling.
        Let&apos;s get you back to a page that resolves.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <Link
          href="/"
          className="bg-cta-gradient flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-bg shadow-glow transition-transform hover:scale-105"
        >
          <Home size={16} />
          Back to home
        </Link>
        <Link
          href="/#projects"
          className="glass flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-ink-soft transition-colors hover:text-primary"
        >
          <ArrowLeft size={16} />
          View projects instead
        </Link>
      </motion.div>
    </main>
  );
}
