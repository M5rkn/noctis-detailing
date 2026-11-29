import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif } from "next/font/google";
import { images } from "@/lib/data";
import { site } from "@/lib/site";
import { Providers } from "@/components/Providers";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const ogImage = `${images.hero.src}?auto=format&fit=crop&w=1200&h=630&q=80`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.fullName} — Premium Auto Detailing in Berlin`,
    template: `%s · ${site.fullName}`,
  },
  description: site.description,
  keywords: [
    "auto detailing Berlin",
    "ceramic coating",
    "paint correction",
    "paint protection film",
    "PPF",
    "interior detailing",
    "car detailing studio",
  ],
  applicationName: site.fullName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.fullName,
    title: `${site.fullName} — ${site.tagline}`,
    description: site.description,
    locale: "en_US",
    images: [{ url: ogImage, width: 1200, height: 630, alt: images.hero.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.fullName} — ${site.tagline}`,
    description: site.description,
    images: [ogImage],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#09090a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${instrument.variable}`}>
      <body className="grain overflow-x-hidden">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
