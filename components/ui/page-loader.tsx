"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/** Brief branded loading overlay shown on first paint. */
export function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white dark:bg-[#06080f]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <div className="flex flex-col items-center gap-5">
            <div className="relative h-16 w-16">
              <motion.span
                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
              />
              <span className="absolute inset-[3px] flex items-center justify-center rounded-2xl bg-white font-display text-xl font-bold text-brand-600 dark:bg-[#06080f] dark:text-brand-300">
                DN
              </span>
            </div>
            <motion.span
              className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            >
              Loading
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
