"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { schoolInfo } from "@/data/school";
import { EDITORIAL_EASE } from "@/providers/AnimationProvider";
import "./Preloader.scss";

export function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || sessionStorage.getItem("ruihss_preloader_seen")) {
      return;
    }

    sessionStorage.setItem("ruihss_preloader_seen", "true");

    const showRaf = window.requestAnimationFrame(() => {
      setVisible(true);
    });

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 900);

    return () => {
      window.cancelAnimationFrame(showRaf);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader"
          role="status"
          aria-label="Loading Raza ul Uloom Islamia Higher Secondary School"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: EDITORIAL_EASE } }}
        >
          <motion.div
            className="preloader__inner"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          >
            <Image
              src="/logo/logo.svg"
              alt=""
              width={64}
              height={64}
              style={{ width: "auto", height: "64px" }}
              priority
            />
            <p className="preloader__title">{schoolInfo.shortName}</p>
            <h2 className="preloader__subtitle">{schoolInfo.subtitle}</h2>
            <div className="preloader__bar" aria-hidden="true">
              <span className="preloader__bar-fill" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
