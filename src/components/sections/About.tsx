"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { images, principles, stats } from "@/lib/data";
import { Counter } from "../ui/Counter";
import { Reveal } from "../ui/Reveal";
import { Accent, SectionHeading } from "../ui/SectionHeading";

export function About() {
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const detailY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section id="about" className="relative bg-ink py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="The studio"
          title={["A quiet place", <span key="line-2">for <Accent>serious</Accent> cars</span>]}
          intro="Noctis started in 2014 as a two-bay workshop for owners who wanted their cars treated like collection pieces. Today we are a team of nine certified detailers — still working on one car at a time."
        />

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-12 lg:gap-10">
          <div ref={imageRef} className="relative lg:col-span-7">
            <Reveal className="relative aspect-[4/3] overflow-hidden bg-graphite" y={40}>
              <motion.div className="absolute inset-[-8%_0]" style={{ y }}>
                <Image
                  src={images.about.src}
                  alt={images.about.alt}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-ink/15" aria-hidden="true" />
            </Reveal>

            <motion.div
              style={{ y: detailY }}
              className="absolute -bottom-10 right-4 hidden w-[38%] border-8 border-ink sm:block md:right-[-6%]"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-graphite">
                <Image
                  src={images.aboutDetail.src}
                  alt={images.aboutDetail.alt}
                  fill
                  sizes="(min-width: 1024px) 22vw, 38vw"
                  className="object-cover"
                />
              </div>
            </motion.div>

            <p className="eyebrow absolute top-5 left-5 bg-ink/70 px-3 py-2 text-silver backdrop-blur-md">
              Bay 02 — Hand finishing
            </p>
          </div>

          <div className="flex flex-col justify-end lg:col-span-4 lg:col-start-9">
            <Reveal>
              <p className="font-serif text-[1.7rem] leading-snug text-bone italic">
                “We don’t make cars look clean. We return them to the condition they left the factory in — or better.”
              </p>
              <p className="eyebrow mt-5">The Noctis philosophy</p>
            </Reveal>

            <ul className="mt-12 divide-y divide-line border-y border-line">
              {principles.map((item, i) => (
                <motion.li
                  key={item.title}
                  className="flex gap-5 py-6"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="mt-1 text-[0.65rem] tracking-[0.2em] text-gold">0{i + 1}</span>
                  <div>
                    <h3 className="text-[0.95rem] font-medium text-bone">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-mist">{item.text}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="mt-24 grid grid-cols-2 gap-px border-y border-line bg-line md:mt-32 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08} className="flex flex-col gap-3 bg-ink px-4 py-10 sm:px-8">
              <dt className="eyebrow order-2">{stat.label}</dt>
              <dd className="font-wide order-1 text-[clamp(2.2rem,5vw,4rem)] leading-none font-medium tracking-[-0.03em]">
                <Counter value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
