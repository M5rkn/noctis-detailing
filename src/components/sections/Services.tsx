"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { services, type Service } from "@/lib/data";
import { SELECT_SERVICE_EVENT } from "@/lib/events";
import { Reveal } from "../ui/Reveal";
import { Accent, SectionHeading } from "../ui/SectionHeading";

const ease = [0.22, 1, 0.36, 1] as const;

function bookService(id: string) {
  window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: id }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function ServiceDetail({ service, compact = false }: { service: Service; compact?: boolean }) {
  return (
    <div className="flex h-full flex-col">
      <div className={`relative overflow-hidden bg-graphite ${compact ? "aspect-[16/10]" : "aspect-[16/11]"}`}>
        <motion.div
          key={service.id}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease }}
        >
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-ink/10" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 flex items-center gap-4 bg-ink/80 px-5 py-3 backdrop-blur-md">
          <span className="eyebrow text-silver">Duration</span>
          <span className="text-sm text-bone">{service.duration}</span>
        </div>
      </div>

      <div className={`flex flex-1 flex-col ${compact ? "pt-6 pb-8" : "pt-8"}`}>
        <p className="max-w-xl text-[0.95rem] leading-relaxed text-silver">{service.description}</p>

        <ul className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {service.benefits.map((benefit) => (
            <li key={benefit} className="flex items-start gap-3 text-sm text-mist">
              <svg viewBox="0 0 12 12" className="mt-1 h-3 w-3 shrink-0 text-gold" fill="none" aria-hidden="true">
                <path d="M1.5 6.5 4.5 9.5 10.5 2.5" stroke="currentColor" strokeWidth="1.3" />
              </svg>
              {benefit}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-line pt-6">
          <div>
            <p className="eyebrow">Indicative price</p>
            <p className="font-wide mt-2 text-2xl font-medium">{service.price}</p>
          </div>
          <button
            type="button"
            onClick={() => bookService(service.id)}
            className="group flex items-center gap-3 border-b border-gold/60 pb-1.5 text-[0.7rem] tracking-[0.24em] text-bone uppercase transition-colors hover:border-gold hover:text-gold"
          >
            Book this service
            <svg viewBox="0 0 16 10" className="h-2.5 w-4 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
              <path d="M0 5h15M11 1l4 4-4 4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export function Services() {
  const [activeId, setActiveId] = useState(services[0].id);
  const active = services.find((s) => s.id === activeId) ?? services[0];

  return (
    <section id="services" className="relative border-t border-line bg-graphite py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Services"
          title={["Six disciplines.", <span key="line-2">One <Accent>standard.</Accent></span>]}
          intro="Every service starts with an inspection and a fixed quote. Prices below are a starting point for a mid-size car in good condition — the final figure depends on size, paint and condition."
        />

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12">
          <div className="border-t border-line lg:col-span-5">
            {services.map((service, i) => {
              const isActive = service.id === activeId;
              return (
                <Reveal key={service.id} delay={i * 0.05} y={16}>
                  <div className="border-b border-line">
                    <button
                      type="button"
                      aria-expanded={isActive}
                      onClick={() => setActiveId(service.id)}
                      className="group flex w-full items-center gap-6 py-6 text-left md:py-7"
                    >
                      <span className={`text-[0.65rem] tracking-[0.2em] transition-colors ${isActive ? "text-gold" : "text-mist"}`}>
                        0{i + 1}
                      </span>
                      <span className="flex-1">
                        <span
                          className={`font-wide block text-[clamp(1.05rem,2vw,1.4rem)] font-medium tracking-[-0.01em] uppercase transition-colors duration-500 ${
                            isActive ? "text-bone" : "text-white/45 group-hover:text-white/80"
                          }`}
                        >
                          {service.title}
                        </span>
                        <span className="mt-1.5 block text-sm text-mist">{service.short}</span>
                      </span>
                      <span className="hidden text-sm text-mist sm:block">{service.price.replace("from ", "")}</span>
                      <span
                        className={`relative h-3 w-3 shrink-0 transition-transform duration-500 ease-luxe ${isActive ? "rotate-45" : ""}`}
                        aria-hidden="true"
                      >
                        <span className={`absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 ${isActive ? "bg-gold" : "bg-mist"}`} />
                        <span className={`absolute top-0 left-1/2 h-3 w-px -translate-x-1/2 ${isActive ? "bg-gold" : "bg-mist"}`} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          key="panel"
                          className="overflow-hidden lg:hidden"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.6, ease }}
                        >
                          <ServiceDetail service={service} compact />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="hidden lg:col-span-6 lg:col-start-7 lg:block">
            <div className="sticky top-28" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, ease }}
                >
                  <h3 className="sr-only">{active.title}</h3>
                  <ServiceDetail service={active} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
