"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useMemo, useState } from "react";
import { gallery, galleryCategories } from "@/lib/data";
import { Lightbox } from "../ui/Lightbox";
import { Reveal } from "../ui/Reveal";
import { Accent, SectionHeading } from "../ui/SectionHeading";

type Filter = (typeof galleryCategories)[number];

const spanClass = {
  wide: "sm:col-span-2",
  tall: "sm:row-span-2",
} as const;

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === "All" ? gallery : gallery.filter((item) => item.category === filter)),
    [filter],
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: gallery.length };
    gallery.forEach((item) => (map[item.category] = (map[item.category] ?? 0) + 1));
    return map;
  }, []);

  const close = useCallback(() => setLightboxIndex(null), []);

  return (
    <section id="gallery" className="relative border-t border-line bg-graphite py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Gallery"
          title={["Recent work", <span key="line-2">from the <Accent>bays</Accent></span>]}
          intro="A selection of cars that passed through the studio this season. Tap any photo to open it full screen."
        />

        <Reveal className="mt-14 md:mt-20" y={14}>
          <div role="group" aria-label="Filter gallery by category" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
            {galleryCategories.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(category)}
                  className={`relative shrink-0 border px-5 py-3 text-[0.68rem] tracking-[0.22em] uppercase transition-colors duration-500 ${
                    active ? "border-bone text-ink" : "border-line text-mist hover:border-white/30 hover:text-bone"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-filter"
                      className="absolute inset-0 bg-bone"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative">
                    {category}
                    <sup className="ml-1.5 text-[0.55rem] opacity-60">{counts[category]}</sup>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.ul layout className="mt-8 grid auto-rows-[16rem] grid-cols-1 gap-3 sm:grid-cols-2 sm:auto-rows-[15rem] lg:grid-cols-3 lg:auto-rows-[17rem] lg:grid-flow-dense">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className={item.span ? spanClass[item.span] : ""}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  className="group relative block h-full w-full overflow-hidden bg-steel text-left"
                  aria-label={`Open ${item.title} full screen`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={item.span === "wide" ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                    className="object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-[1.06]"
                  />
                  <span className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/35" aria-hidden="true" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 opacity-100 transition-all duration-500 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                    <span className="bg-ink/70 px-3 py-2 text-sm text-bone backdrop-blur-md">{item.title}</span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-bone text-ink" aria-hidden="true">
                      <svg viewBox="0 0 14 14" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.3">
                        <path d="M1 5V1h4M13 9v4H9M1 1l4.5 4.5M13 13 8.5 8.5" />
                      </svg>
                    </span>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <Lightbox items={items} index={lightboxIndex} onClose={close} onChange={setLightboxIndex} />
    </section>
  );
}
