import Image from "next/image";
import { images } from "@/lib/data";
import { site } from "@/lib/site";
import { Reveal } from "../ui/Reveal";
import { Accent, SectionHeading } from "../ui/SectionHeading";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" className="relative border-t border-line bg-graphite py-24 md:py-36">
      <div className="container-x">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title={["Book your", <span key="line-2">car&apos;s <Accent>next chapter</Accent></span>]}
          intro="Send a short note about the car and what you'd like done. We'll come back with available dates and a quote — usually the same day."
        />

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7" y={30}>
            <div className="border border-line bg-ink/40 p-6 sm:p-10">
              <p className="eyebrow mb-8 text-gold">Request an appointment</p>
              <ContactForm />
            </div>
          </Reveal>

          <Reveal className="flex flex-col gap-10 lg:col-span-4 lg:col-start-9" delay={0.1} y={30}>
            <div>
              <p className="eyebrow">Studio</p>
              <p className="mt-4 text-lg leading-relaxed text-bone">
                {site.location.city}, {site.location.country}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                A private studio — visits by appointment only, so every car gets the bay, the light and the
                technician it needs.
              </p>
            </div>

            <div>
              <p className="eyebrow">Opening hours</p>
              <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
                {site.hours.map((row) => (
                  <div key={row.days} className="flex justify-between gap-4 py-3">
                    <dt className="text-mist">{row.days}</dt>
                    <dd className="text-bone">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden border border-line bg-steel">
              <Image
                src={images.contact.src}
                alt={images.contact.alt}
                fill
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-ink/35" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-4">
                <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
                <span className="eyebrow text-silver">Climate-controlled bays · {site.location.city}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
