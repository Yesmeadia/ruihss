"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

interface AnimationProviderProps {
  children: ReactNode;
}

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const staggerContainerVariant = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export function AnimationProvider({ children }: AnimationProviderProps) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
    >
      {children}
    </MotionConfig>
  );
}
