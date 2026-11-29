"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { beforeAfter } from "@/lib/data";
import { CompareSlider } from "../ui/CompareSlider";
import { Reveal } from "../ui/Reveal";
import { Accent, SectionHeading } from "../ui/SectionHeading";

const ease = [0.22, 1, 0.36, 1] as const;

export function BeforeAfter() {
  const [index, setIndex] = useState(0);
  const item = beforeAfter[index];
  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + beforeAfter.length) % beforeAfter.length);

  return (
    <section id="results" className="relative overflow-hidden border-t border-line bg-ink py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Before / After"
          title={["The difference", <span key="line-2">is in the <Accent>reflection</Accent></span>]}
          intro="Drag the handle to compare. Oxidation, wash marring and swirl marks are removed in measured stages — never masked with fillers."
        />

        <div className="mt-16 grid gap-10 md:mt-20 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-8" y={40}>
            <CompareSlider src={item.image.src} alt={item.image.alt} />
          </Reveal>

          <div className="flex flex-col lg:col-span-4">
            <div className="min-h-[11rem]" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease }}
                >
                  <p className="eyebrow text-gold">
                    Case {String(index + 1).padStart(2, "0")} / {String(beforeAfter.length).padStart(2, "0")}
                  </p>
                  <h3 className="font-wide mt-4 text-2xl font-medium uppercase md:text-3xl">{item.title}</h3>
                  <dl className="mt-6 space-y-3 text-sm">
                    <div className="flex justify-between gap-6 border-b border-line pb-3">
                      <dt className="text-mist">Vehicle</dt>
                      <dd className="text-right text-bone">{item.car}</dd>
                    </div>
                    <div className="flex justify-between gap-6 border-b border-line pb-3">
                      <dt className="text-mist">Treatment</dt>
                      <dd className="text-right text-bone">{item.service}</dd>
                    </div>
                  </dl>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 grid grid-cols-4 gap-2 lg:mt-auto">
              {beforeAfter.map((example, i) => (
                <button
                  key={example.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show case ${i + 1}: ${example.title}`}
                  aria-pressed={i === index}
                  className="group relative aspect-square overflow-hidden bg-graphite"
                >
                  <Image
                    src={example.image.src}
                    alt=""
                    fill
                    sizes="120px"
                    className={`object-cover transition-all duration-700 ease-luxe group-hover:scale-110 ${
                      i === index ? "opacity-100" : "opacity-40 grayscale group-hover:opacity-80"
                    }`}
                  />
                  <span
                    className={`absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gold transition-transform duration-500 ${
                      i === index ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <p className="text-xs text-mist">← → keys move the handle</p>
              <div className="flex gap-2">
                {([-1, 1] as const).map((dir) => (
                  <button
                    key={dir}
                    type="button"
                    onClick={() => go(dir)}
                    aria-label={dir === -1 ? "Previous case" : "Next case"}
                    className="flex h-11 w-11 items-center justify-center border border-line text-bone transition-colors hover:border-gold hover:text-gold"
                  >
                    <svg viewBox="0 0 16 10" className={`h-2.5 w-4 ${dir === -1 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                      <path d="M0 5h15M11 1l4 4-4 4" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
