"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { images } from "@/lib/data";
import { ButtonLink } from "../ui/Button";

const ease = [0.22, 1, 0.36, 1] as const;

const headline = [
  { text: "Perfection", accent: false },
  { text: "in every", accent: true },
  { text: "detail", accent: false },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.18]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink">
      <motion.div className="absolute inset-0" style={{ y: imageY, scale: imageScale }}>
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.2, ease }}
        >
          <Image
            src={images.hero.src}
            alt={images.hero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[60%_center]"
          />
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 bg-ink/45" aria-hidden="true" />
      <div
        className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-ink via-ink/60 to-transparent"
        aria-hidden="true"
      />
      <div className="absolute inset-y-0 left-0 w-2/3 bg-linear-to-r from-ink/70 to-transparent" aria-hidden="true" />

      <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
        <div className="container-x relative h-full">
          <motion.span
            className="absolute top-0 bottom-0 left-[33.333%] w-px origin-top bg-white/[0.06]"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.8, delay: 0.4, ease }}
          />
          <motion.span
            className="absolute top-0 bottom-0 left-[66.666%] w-px origin-top bg-white/[0.06]"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.8, delay: 0.55, ease }}
          />
        </div>
      </div>

      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="container-x relative z-10 flex flex-1 flex-col justify-end pt-32 pb-14 md:pb-20"
      >
        <motion.p
          className="eyebrow mb-8 flex items-center gap-4 text-silver"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5, ease }}
        >
          <span className="h-px w-10 bg-gold" />
          Private detailing atelier · Berlin
        </motion.p>

        <h1 className="font-wide text-[clamp(2.6rem,9vw,8.75rem)] leading-[0.9] font-medium tracking-[-0.035em] uppercase">
          {headline.map((line, i) => (
            <span key={line.text} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={`block ${
                  line.accent
                    ? "font-serif pl-[0.08em] text-[0.92em] font-normal tracking-[-0.01em] text-gold normal-case italic"
                    : ""
                }`}
                style={line.accent ? { fontStretch: "100%" } : undefined}
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.3, delay: 0.65 + i * 0.12, ease }}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-end">
          <motion.p
            className="max-w-md text-[0.98rem] leading-relaxed text-silver md:col-span-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.15, ease }}
          >
            Paint correction, ceramic coating and protection film for cars that deserve more than a car wash.
            One car per technician. Measured, documented, flawless.
          </motion.p>

          <motion.div
            className="flex flex-col gap-3 sm:flex-row md:col-span-7 md:justify-end"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.3, ease }}
          >
            <ButtonLink href="#services" variant="ghost">
              Our services
            </ButtonLink>
            <ButtonLink href="#contact">Book a visit</ButtonLink>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="relative z-10 border-t border-line"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
      >
        <div className="container-x flex h-16 items-center justify-between text-[0.66rem] tracking-[0.26em] text-mist uppercase">
          <span className="hidden sm:block">Est. 2014</span>
          <span className="flex items-center gap-6">
            <span>Ceramic</span>
            <span className="h-1 w-1 rotate-45 bg-gold" />
            <span>Correction</span>
            <span className="h-1 w-1 rotate-45 bg-gold" />
            <span>PPF</span>
          </span>
          <a href="#about" className="group hidden items-center gap-3 transition-colors hover:text-bone sm:flex">
            Scroll
            <span className="relative block h-6 w-px overflow-hidden bg-white/15">
              <motion.span
                className="absolute inset-x-0 top-0 h-2 bg-gold"
                animate={{ y: [-8, 24] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
