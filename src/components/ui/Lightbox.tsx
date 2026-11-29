"use client";

import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { GalleryItem } from "@/lib/data";

type Props = {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
};

export function Lightbox({ items, index, onClose, onChange }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const open = index !== null && items[index] !== undefined;

  const step = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onChange((index + dir + items.length) % items.length);
    },
    [index, items.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open, onClose, step]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80 || info.velocity.x < -500) step(1);
    else if (info.offset.x > 80 || info.velocity.x > 500) step(-1);
  };

  if (!mounted) return null;

  const item = open ? items[index] : null;

  return createPortal(
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title} — image ${index + 1} of ${items.length}`}
          className="fixed inset-0 z-[70] flex flex-col bg-ink/95 backdrop-blur-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="container-x flex h-20 shrink-0 items-center justify-between">
            <p className="eyebrow tabular-nums">
              <span className="text-bone">{String(index + 1).padStart(2, "0")}</span> / {String(items.length).padStart(2, "0")}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="group flex h-11 items-center gap-3 text-[0.7rem] tracking-[0.24em] text-mist uppercase hover:text-bone"
            >
              Close
              <span className="relative block h-4 w-4" aria-hidden="true">
                <span className="absolute top-1/2 left-0 h-px w-4 rotate-45 bg-current" />
                <span className="absolute top-1/2 left-0 h-px w-4 -rotate-45 bg-current" />
              </span>
            </button>
          </div>

          <div className="relative flex-1" onClick={onClose}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={item.id}
                className="absolute inset-x-4 inset-y-0 md:inset-x-24"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={onDragEnd}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  draggable={false}
                  onClick={(e) => e.stopPropagation()}
                />
              </motion.div>
            </AnimatePresence>

            {(["prev", "next"] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(dir === "next" ? 1 : -1);
                }}
                aria-label={dir === "next" ? "Next image" : "Previous image"}
                className={`absolute top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-line bg-ink/60 text-bone backdrop-blur-md transition-colors hover:border-gold hover:text-gold md:flex ${
                  dir === "next" ? "right-6" : "left-6"
                }`}
              >
                <svg viewBox="0 0 16 10" className={`h-2.5 w-4 ${dir === "prev" ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                  <path d="M0 5h15M11 1l4 4-4 4" />
                </svg>
              </button>
            ))}
          </div>

          <div className="container-x flex h-20 shrink-0 items-center justify-between gap-6">
            <p className="text-sm text-bone">{item.title}</p>
            <p className="eyebrow text-gold">{item.category}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
