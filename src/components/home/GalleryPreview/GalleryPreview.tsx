"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import { Button } from "@/components/common/Button/Button";
import { galleryPhotos } from "@/data/gallery";
import { EDITORIAL_EASE } from "@/providers/AnimationProvider";
import { cn } from "@/lib/utils";
import "./GalleryPreview.scss";

export function GalleryPreview() {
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
    if (info.offset.x < -60) {
      goNext();
    } else if (info.offset.x > 60) {
      goPrev();
    }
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
    <section className="home-gallery" aria-labelledby="gallery-preview-heading">
      <div className="home-gallery__container">
        <SectionHeading
          eyebrow="Campus Photographs"
          title="Life Across Our Four Campuses"
          description="Click or tap any photograph to open the full-screen viewer with swipe and keyboard navigation."
          action={
            <Button
              href="/campus#campus-gallery"
              variant="outline"
              size="sm"
              withArrow
            >
              Full Campus Gallery
            </Button>
          }
        />

        <div className="home-gallery__grid">
          {galleryPhotos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              className={cn(
                "home-gallery__tile",
                photo.span && `home-gallery__tile--${photo.span}`
              )}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.985 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: EDITORIAL_EASE,
              }}
              onClick={() => setActiveIndex(idx)}
              aria-label={`View larger photograph: ${photo.caption}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="home-gallery__img"
              />
              <div className="home-gallery__caption-bar">
                <span className="home-gallery__cat">{photo.category}</span>
                <p className="home-gallery__caption">{photo.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            className="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
          >
            <div
              className="gallery-lightbox__dialog"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="gallery-lightbox__close"
                aria-label="Close lightbox"
                onClick={() => setActiveIndex(null)}
              >
                <X size={20} aria-hidden="true" />
              </button>

              <div className="gallery-lightbox__stage">
                <button
                  type="button"
                  className="gallery-lightbox__arrow"
                  aria-label="Previous image"
                  onClick={goPrev}
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>

                <motion.div
                  key={activePhoto.id}
                  className="gallery-lightbox__media"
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
                    className="gallery-lightbox__img"
                    draggable={false}
                  />
                </motion.div>

                <button
                  type="button"
                  className="gallery-lightbox__arrow"
                  aria-label="Next image"
                  onClick={goNext}
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>

              <div className="gallery-lightbox__meta">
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
