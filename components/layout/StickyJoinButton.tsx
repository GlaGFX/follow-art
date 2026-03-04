"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function StickyJoinButton() {
  return (
    <motion.div
      className="fixed bottom-6 right-6 z-40"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
    >
      <Link
        href="/signup"
        className="flex items-center gap-2 bg-black text-white px-6 py-3 text-sm font-body hover:bg-neutral-800 transition-colors"
      >
        Join
      </Link>
    </motion.div>
  );
}
