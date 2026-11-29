"use client";

import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { images, processSteps } from "@/lib/data";
import { Reveal } from "../ui/Reveal";
import { Accent, SectionHeading } from "../ui/SectionHeading";

export function Process() {
  const stepsRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ["start 85%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  const bandRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: bandProgress } = useScroll({ target: bandRef, offset: ["start end", "end start"] });
  const bandY = useTransform(bandProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section id="process" className="relative border-t border-line bg-ink py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Process"
          title={["Five steps.", <span key="line-2">No <Accent>shortcuts.</Accent></span>]}
          intro="Every car follows the same documented path, whether it's a weekly driver or a concours entrant. You receive photos and notes at each stage."
        />

        <ol ref={stepsRef} className="relative mt-16 md:mt-24 lg:grid lg:grid-cols-5 lg:gap-8">
          <span className="absolute top-2 bottom-2 left-[0.3rem] w-px bg-line lg:top-[0.3rem] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-full" aria-hidden="true" />
          <motion.span
            className="absolute top-2 bottom-2 left-[0.3rem] w-px origin-top bg-gold lg:hidden"
            style={{ scaleY: progress }}
            aria-hidden="true"
          />
          <motion.span
            className="absolute top-[0.3rem] left-0 hidden h-px w-full origin-left bg-gold lg:block"
            style={{ scaleX: progress }}
            aria-hidden="true"
          />

          {processSteps.map((step, i) => (
            <motion.li
              key={step.title}
              className="relative pb-12 pl-10 last:pb-0 lg:pt-12 lg:pb-0 lg:pl-0"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span
                className="absolute top-0.5 left-0 block h-[0.65rem] w-[0.65rem] rotate-45 border border-gold bg-ink lg:top-0"
                aria-hidden="true"
              />
              <p className="flex items-center justify-between gap-4">
                <span className="font-wide text-[2.6rem] leading-none font-medium text-white/[0.12]">0{i + 1}</span>
                <span className="eyebrow">{step.duration}</span>
              </p>
              <h3 className="font-wide mt-5 text-lg font-medium uppercase">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>

      <Reveal className="container-x mt-24 md:mt-36" y={40}>
        <div ref={bandRef} className="relative h-[52vh] min-h-[22rem] overflow-hidden bg-graphite">
          <motion.div className="absolute inset-[-12%_0]" style={{ y: bandY }}>
            <Image src={images.process.src} alt={images.process.alt} fill sizes="100vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-ink/50" aria-hidden="true" />
          <div className="relative flex h-full flex-col items-start justify-end p-6 md:p-12">
            <p className="eyebrow text-silver">Aftercare included</p>
            <p className="font-wide mt-4 max-w-2xl text-[clamp(1.4rem,3vw,2.4rem)] leading-tight font-medium uppercase">
              Every protected car gets a free <Accent>maintenance wash</Accent> within 30 days.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
