export const site = {
  name: "Noctis",
  fullName: "Noctis Auto Atelier",
  tagline: "Perfection in every detail",
  description:
    "Noctis is a private auto detailing atelier in Berlin. Paint correction, ceramic coating, paint protection film and concours-level interior care for exceptional cars.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://noctis-atelier.example",
  location: { city: "Berlin", country: "Germany", countryCode: "DE" },
  hours: [
    { days: "Monday – Friday", time: "08:00 – 19:00" },
    { days: "Saturday", time: "09:00 – 16:00" },
    { days: "Sunday", time: "Closed" },
  ],
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "YouTube", href: "https://www.youtube.com/" },
    { label: "TikTok", href: "https://www.tiktok.com/" },
  ],
} as const;

export const navigation = [
  { id: "about", label: "Studio" },
  { id: "services", label: "Services" },
  { id: "results", label: "Results" },
  { id: "gallery", label: "Gallery" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
] as const;
