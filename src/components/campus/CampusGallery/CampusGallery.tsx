"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import { galleryPhotos } from "@/data/gallery";
import { EDITORIAL_EASE } from "@/providers/AnimationProvider";
import "./CampusGallery.scss";

export function CampusGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const goNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryPhotos.length
    );
  };

  const goPrev = () => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + galleryPhotos.length) % galleryPhotos.length
    );
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -60) goNext();
    else if (info.offset.x > 60) goPrev();
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") goNext();
      if (event.key === "ArrowLeft") goPrev();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex]);

  const activePhoto = activeIndex !== null ? galleryPhotos[activeIndex] : null;

  return (
    <section id="campus-gallery" className="campus-gallery">
      <div className="campus-gallery__container">
        <SectionHeading
          eyebrow="Campus Photographs"
          title="Campus Gallery"
          description="Photographs across our four campuses — Parade, Allapir, Crescent and ECYES."
        />

        <div className="campus-gallery__grid">
          {galleryPhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              className="campus-gallery__card"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open full view: ${photo.caption}`}
            >
              <div className="campus-gallery__media">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 48vw"
                  className="campus-gallery__img"
                />
              </div>
              <div className="campus-gallery__info">
                <span className="campus-gallery__cat">{photo.category}</span>
                <p className="campus-gallery__caption">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            className="campus-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
          >
            <div
              className="campus-lightbox__inner"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="campus-lightbox__close"
                aria-label="Close gallery viewer"
                onClick={() => setActiveIndex(null)}
              >
                <X size={22} aria-hidden="true" />
              </button>

              <div className="campus-lightbox__stage">
                <button
                  type="button"
                  className="campus-lightbox__nav"
                  aria-label="Previous photograph"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + galleryPhotos.length) %
                        galleryPhotos.length
                    )
                  }
                >
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>

                <motion.div
                  key={activePhoto.id}
                  className="campus-lightbox__frame"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={handleDragEnd}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                >
                  <Image
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    fill
                    sizes="92vw"
                    className="campus-lightbox__img"
                    draggable={false}
                  />
                </motion.div>

                <button
                  type="button"
                  className="campus-lightbox__nav"
                  aria-label="Next photograph"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % galleryPhotos.length)
                  }
                >
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
              </div>

              <div className="campus-lightbox__meta">
                <span>
                  {activeIndex + 1} / {galleryPhotos.length} ·{" "}
                  {activePhoto.category}
                </span>
                <p>{activePhoto.caption}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
