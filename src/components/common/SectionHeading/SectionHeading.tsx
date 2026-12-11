"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { EDITORIAL_EASE } from "@/providers/AnimationProvider";
import { cn } from "@/lib/utils";
import "./SectionHeading.scss";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  action,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      className={cn(
        "section-heading",
        `section-heading--${align}`,
        `section-heading--${theme}`,
        action ? "section-heading--with-action" : "",
        className
      )}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
    >
      <div className="section-heading__content">
        <span className="section-heading__eyebrow">{eyebrow}</span>
        <h2 className="section-heading__title">{title}</h2>
        {description && (
          <p className="section-heading__description">{description}</p>
        )}
      </div>
      {action && <div className="section-heading__action">{action}</div>}
    </motion.div>
  );
}
