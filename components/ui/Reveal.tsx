"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "fade-up" | "fade" | "scale";
};

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "fade-up",
}: RevealProps) {
  const initial =
    as === "scale"
      ? { opacity: 0, scale: 0.96 }
      : as === "fade"
      ? { opacity: 0 }
      : { opacity: 0, y };

  const animate = as === "scale" ? { opacity: 1, scale: 1 } : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
