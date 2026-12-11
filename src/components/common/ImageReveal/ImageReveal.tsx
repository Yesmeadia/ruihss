"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { EDITORIAL_EASE } from "@/providers/AnimationProvider";
import { cn } from "@/lib/utils";
import "./ImageReveal.scss";

interface ImageRevealProps {
  src: string;
  alt: string;
  aspectRatio?: string;
  priority?: boolean;
  sizes?: string;
  caption?: string;
  className?: string;
}

export function ImageReveal({
  src,
  alt,
  aspectRatio = "4 / 3",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  caption,
  className,
}: ImageRevealProps) {
  return (
    <figure className={cn("image-reveal", className)}>
      <motion.div
        className="image-reveal__frame"
        style={{ aspectRatio }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      >
        <motion.div
          className="image-reveal__inner"
          initial={{ scale: 1.05 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="image-reveal__img"
          />
        </motion.div>
      </motion.div>
      {caption && <figcaption className="image-reveal__caption">{caption}</figcaption>}
    </figure>
  );
}
