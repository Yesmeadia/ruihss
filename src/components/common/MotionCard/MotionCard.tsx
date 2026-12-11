"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { EDITORIAL_EASE } from "@/providers/AnimationProvider";

interface MotionCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  interactive?: boolean;
}

export function MotionCard({
  children,
  className,
  delay = 0,
  interactive = true,
}: MotionCardProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, delay, ease: EDITORIAL_EASE }}
      whileHover={interactive ? { y: -4, transition: { duration: 0.22, ease: EDITORIAL_EASE } } : undefined}
      whileTap={interactive ? { scale: 0.985, transition: { duration: 0.14 } } : undefined}
    >
      {children}
    </motion.div>
  );
}
