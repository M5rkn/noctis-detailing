import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { About } from "@/components/sections/About";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Contact } from "@/components/sections/Contact";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { images, services } from "@/lib/data";
import { site } from "@/lib/site";

const dayMap = {
  "Monday – Friday": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  Saturday: ["Saturday"],
} as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoWash",
  name: site.fullName,
  description: site.description,
  url: site.url,
  image: `${images.hero.src}?auto=format&fit=crop&w=1200&q=80`,
  priceRange: "€€€",
  address: {
    "@type": "PostalAddress",
    addressLocality: site.location.city,
    addressCountry: site.location.countryCode,
  },
  openingHoursSpecification: site.hours
    .filter((row) => row.days in dayMap)
    .map((row) => {
      const [opens, closes] = row.time.split(" – ");
      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: dayMap[row.days as keyof typeof dayMap],
        opens,
        closes,
      };
    }),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Detailing services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.title, description: service.short },
    })),
  },
};

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[80] bg-bone px-4 py-3 text-sm text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <BeforeAfter />
        <Gallery />
        <Process />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
