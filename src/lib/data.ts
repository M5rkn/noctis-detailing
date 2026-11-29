const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const images = {
  hero: { src: u("1645400379459-f6fd3d963fd4"), alt: "Black sports car under studio lights in a dark room" },
  about: { src: u("1708805282706-f44730b7e527"), alt: "Detailer hand-waxing a car in the studio" },
  aboutDetail: { src: u("1761934657948-708146148588"), alt: "Microfiber cloth resting on a gloss black hood" },
  process: { src: u("1608506375591-b90e1f955e4b"), alt: "Snow foam being applied to a black sports car" },
  contact: { src: u("1626621394541-b9a48e35a95d"), alt: "Black car parked in a dark studio" },
};

export type Service = {
  id: string;
  title: string;
  short: string;
  description: string;
  benefits: string[];
  price: string;
  duration: string;
  image: { src: string; alt: string };
};

export const services: Service[] = [
  {
    id: "exterior",
    title: "Exterior Detailing",
    short: "Safe-wash, decontamination and a deep hand-finished gloss.",
    description:
      "A multi-stage hand wash built around paint safety: pre-foam, two-bucket contact wash, iron and tar decontamination, clay treatment and a sealant layer. Wheels, arches and glass are treated as separately as the paint.",
    benefits: ["pH-neutral snow foam pre-wash", "Iron, tar & clay decontamination", "Wheel faces, barrels & arches", "Six-month sealant protection"],
    price: "from €290",
    duration: "1 day",
    image: { src: u("1608506375591-b90e1f955e4b"), alt: "Snow foam pre-wash on a black sports car" },
  },
  {
    id: "interior",
    title: "Interior Detailing",
    short: "Leather, Alcantara and trim restored to factory feel.",
    description:
      "Every surface is cleaned with the chemistry it needs — leather is cleaned and conditioned, Alcantara is brushed and revived, carpets are extracted and steam is used to sanitise the cabin without residue.",
    benefits: ["Leather cleaning & conditioning", "Alcantara and suede revival", "Steam sanitising & odour removal", "Glass and screens streak-free"],
    price: "from €340",
    duration: "1 day",
    image: { src: u("1605437241278-c1806d14a4d9"), alt: "Black leather car interior after detailing" },
  },
  {
    id: "ceramic",
    title: "Ceramic Coating",
    short: "A hard, hydrophobic shell with years of deep gloss.",
    description:
      "Professional-grade SiO₂ coatings applied in a controlled, lit environment after full paint preparation. The result is a harder, slicker surface that resists contamination, UV and chemical etching — and stays easy to wash.",
    benefits: ["Up to 5 years of protection", "Extreme water and dirt repellence", "Enhanced depth and colour", "Includes wheels & glass coating"],
    price: "from €1,190",
    duration: "2–3 days",
    image: { src: u("1581439645268-ea7bbe6bd091"), alt: "Water beading on a coated black sports car" },
  },
  {
    id: "correction",
    title: "Paint Correction",
    short: "Swirls, holograms and haze removed — not hidden.",
    description:
      "We measure paint thickness panel by panel, then machine-polish in one to three stages to remove swirl marks, scratches and oxidation. No fillers, no glazes: what you see after correction is the true surface.",
    benefits: ["Paint depth measured per panel", "Up to 95% defect removal", "Fillers-free, honest finish", "Inspection under multiple light sources"],
    price: "from €690",
    duration: "2–4 days",
    image: { src: u("1780558852670-3f49298ecc1f"), alt: "Detailer machine-polishing a car hood" },
  },
  {
    id: "ppf",
    title: "Paint Protection Film",
    short: "Invisible, self-healing armour against chips.",
    description:
      "Premium TPU film, precision-cut and wrapped edges where possible, protects against stone chips, scratches and road rash. Available as front-end, track pack or full-body — in gloss or satin finish.",
    benefits: ["Self-healing TPU, 10-year warranty", "Gloss or satin stealth finish", "Wrapped edges, near-invisible seams", "Front-end to full-body packages"],
    price: "from €1,890",
    duration: "3–5 days",
    image: { src: u("1526459915562-c5ca724b1d02"), alt: "Close-up of a black car body panel" },
  },
  {
    id: "deep-cleaning",
    title: "Deep Cleaning",
    short: "Engine bay, wheels and the places others skip.",
    description:
      "A forensic clean for cars that need a reset: engine bay degreasing and dressing, wheel faces and barrels, door shuts, seat rails and vents. Ideal before a sale, after winter or after a long ownership gap.",
    benefits: ["Engine bay degrease & dress", "Wheel barrels and calipers", "Door shuts, rails and vents", "Pre-sale presentation ready"],
    price: "from €220",
    duration: "½–1 day",
    image: { src: u("1708805282683-50a060eba80f"), alt: "Detailer cleaning a car tyre with a brush" },
  },
];

export const serviceOptions = [
  ...services.map((service) => ({ value: service.id, label: service.title })),
  { value: "consultation", label: "Not sure yet — consultation" },
];

export type BeforeAfterItem = {
  id: string;
  title: string;
  service: string;
  car: string;
  image: { src: string; alt: string };
  position?: string;
};

export const beforeAfter: BeforeAfterItem[] = [
  {
    id: "911-silver",
    title: "Two-stage correction",
    service: "Paint Correction + Ceramic",
    car: "Porsche 911 · Carrara White",
    image: { src: u("1613921568536-555645be4032"), alt: "White Porsche in a modern showroom" },
  },
  {
    id: "458-red",
    title: "Gloss restoration",
    service: "Exterior + Ceramic Coating",
    car: "Ferrari 458 Italia · Rosso Corsa",
    image: { src: u("1583121274602-3e2820c69888"), alt: "Red Ferrari 458 Italia" },
  },
  {
    id: "911-black",
    title: "Swirl removal",
    service: "Paint Correction",
    car: "Porsche 911 · Jet Black",
    image: { src: u("1580274455191-1c62238fa333"), alt: "Black Porsche 911 on the road" },
  },
  {
    id: "interior-leather",
    title: "Leather revival",
    service: "Interior Detailing",
    car: "Grand tourer · Leather cabin",
    image: { src: u("1649136378672-b965cb9935d5"), alt: "Car interior with leather seats" },
  },
];

export const galleryCategories = ["All", "Exterior", "Interior", "Coating", "Protection"] as const;
export type GalleryCategory = Exclude<(typeof galleryCategories)[number], "All">;

export type GalleryItem = {
  id: string;
  title: string;
  category: GalleryCategory;
  src: string;
  alt: string;
  span?: "wide" | "tall";
};

export const gallery: GalleryItem[] = [
  { id: "g1", title: "Panamera 4S — full exterior", category: "Exterior", src: u("1601929862217-f1bf94503333"), alt: "Black Porsche Panamera on a coastal road at golden hour", span: "wide" },
  { id: "g2", title: "Cabin reset — white leather", category: "Interior", src: u("1652860316277-370ca5b1b1df"), alt: "Car interior with white leather seats", span: "tall" },
  { id: "g3", title: "Chrome & grille coating", category: "Coating", src: u("1618418721668-0d1f72aa4bab"), alt: "Front of a luxury car with chrome grille at night" },
  { id: "g4", title: "Satin stealth PPF", category: "Protection", src: u("1617814086906-d847a8bc6fca"), alt: "Two matte black sports cars on a harbor quay" },
  { id: "g5", title: "Rolls-Royce — maintenance detail", category: "Exterior", src: u("1681167816895-940c56e0d2a5"), alt: "Black Rolls-Royce parked in front of trees" },
  { id: "g6", title: "Tan leather conditioning", category: "Interior", src: u("1691157415383-9e85455a0f9e"), alt: "Car interior with brown leather seats" },
  { id: "g7", title: "Ceramic — rear lights & paint", category: "Coating", src: u("1542328689-df6c076c1604"), alt: "Close-up of car tail lights", span: "tall" },
  { id: "g8", title: "GT front-end PPF", category: "Protection", src: u("1634673970798-a15ae56f6c65"), alt: "Grey Porsche parked in front of a building", span: "wide" },
  { id: "g9", title: "Snow foam pre-wash", category: "Exterior", src: u("1761312834150-4beefff097a7"), alt: "Black car covered in soap suds during wash" },
  { id: "g10", title: "Steering & controls", category: "Interior", src: u("1661336878257-1c51b5af959a"), alt: "Close-up of a car steering wheel" },
  { id: "g11", title: "Deep gloss — Rosso finish", category: "Coating", src: u("1567410508636-da81b03875a7"), alt: "Macro of glossy red car paint" },
  { id: "g12", title: "Full-body clear film", category: "Protection", src: u("1683217253769-d72ce68f3a65"), alt: "White sports car parked in front of a building" },
];

export const processSteps = [
  {
    title: "Consultation",
    duration: "30 min",
    description: "We talk through how you use the car, what bothers you about it and what result you expect. You leave with a clear scope and a fixed quote.",
  },
  {
    title: "Inspection",
    duration: "1 hour",
    description: "Paint depth readings, defect mapping under different light temperatures and a documented condition report with photos.",
  },
  {
    title: "Detailing",
    duration: "1–5 days",
    description: "The work itself, in a climate-controlled bay. Only one car per technician at a time — never rushed, never batched.",
  },
  {
    title: "Final Inspection",
    duration: "1 hour",
    description: "A second technician checks every panel under inspection lights. If something isn't right, it goes back — before you see it.",
  },
  {
    title: "Delivery",
    duration: "30 min",
    description: "A walkaround handover with aftercare guidance and a care kit. Collected from the studio or delivered to your door.",
  },
];

export const stats = [
  { value: 12, suffix: "", label: "Years of craft" },
  { value: 2400, suffix: "+", label: "Cars perfected" },
  { value: 98, suffix: "%", label: "Clients who return" },
  { value: 4.9, suffix: "/5", label: "Average rating", decimals: 1 },
];

export const principles = [
  { title: "One car, one technician", text: "Each vehicle has a dedicated detailer from inspection to handover." },
  { title: "Measured, not guessed", text: "Paint gauges and controlled lighting decide every polishing step." },
  { title: "Honest finishes", text: "No fillers or glazes that wash away. What you see is the real surface." },
];
