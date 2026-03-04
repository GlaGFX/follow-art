"use client";

import { motion } from "framer-motion";

interface TextUnderlineAnimationProps {
  children: React.ReactNode;
  className?: string;
}

export function TextUnderlineAnimation({ children, className = "" }: TextUnderlineAnimationProps) {
  return (
    <motion.span
      className={`relative inline-block ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      {children}
      <motion.span
        className="absolute bottom-0 left-0 h-[2px] bg-current"
        variants={{
          hidden: { width: "0%" },
          visible: { width: "100%", transition: { duration: 0.8, ease: "easeOut" } },
        }}
      />
    </motion.span>
  );
}
