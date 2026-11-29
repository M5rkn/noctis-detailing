"use client";

import Image from "next/image";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  alt: string;
  priority?: boolean;
};

export function CompareSlider({ src, alt, priority = false }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const position = useMotionValue(50);
  const [value, setValue] = useState(50);
  const [dragging, setDragging] = useState(false);

  const clip = useTransform(position, (v) => `inset(0 ${100 - v}% 0 0)`);
  const handleLeft = useTransform(position, (v) => `${v}%`);

  const setFromClientX = useCallback(
    (clientX: number) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const next = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
      position.set(next);
      setValue(Math.round(next));
    },
    [position],
  );

  useEffect(() => {
    position.set(50);
    setValue(50);
  }, [src, position]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) setFromClientX(e.clientX);
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    setDragging(false);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    let next: number | null = null;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = position.get() - step;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") next = position.get() + step;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = 100;
    if (next === null) return;
    e.preventDefault();
    const clamped = Math.min(100, Math.max(0, next));
    animate(position, clamped, { duration: 0.25, ease: "easeOut" });
    setValue(Math.round(clamped));
  };

  return (
    <div
      ref={containerRef}
      className={`relative aspect-[4/3] w-full touch-pan-y overflow-hidden bg-graphite select-none sm:aspect-[16/9] ${
        dragging ? "cursor-grabbing" : "cursor-ew-resize"
      }`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <Image src={src} alt={`${alt} — after detailing`} fill priority={priority} sizes="(min-width: 1024px) 66vw, 100vw" className="pointer-events-none object-cover" draggable={false} />

      <motion.div className="pointer-events-none absolute inset-0" style={{ clipPath: clip }} aria-hidden="true">
        <Image
          src={src}
          alt=""
          fill
          sizes="(min-width: 1024px) 66vw, 100vw"
          className="object-cover [filter:saturate(0.55)_contrast(0.82)_brightness(0.78)_sepia(0.22)_blur(0.4px)]"
          draggable={false}
        />
        <div className="before-dust absolute inset-0 opacity-70" />
        <div className="before-swirls absolute inset-0" />
        <div className="absolute inset-0 bg-[#3a3328]/25 mix-blend-multiply" />
      </motion.div>

      <span className="eyebrow pointer-events-none absolute top-4 left-4 bg-ink/70 px-3 py-1.5 text-silver backdrop-blur-md">
        Before
      </span>
      <span className="eyebrow pointer-events-none absolute top-4 right-4 bg-ink/70 px-3 py-1.5 text-gold backdrop-blur-md">
        After
      </span>

      <motion.div
        className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-bone/90"
        style={{ left: handleLeft }}
      >
        <div
          role="slider"
          tabIndex={0}
          aria-label="Before and after comparison"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          aria-valuetext={`${value}% before`}
          onKeyDown={onKeyDown}
          className={`absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-bone/70 bg-ink/60 backdrop-blur-md transition-transform duration-300 ${
            dragging ? "scale-90" : "hover:scale-105"
          }`}
        >
          <svg viewBox="0 0 24 12" className="h-3 w-6 text-bone" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
            <path d="M6 1 1 6l5 5M18 1l5 5-5 5" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
