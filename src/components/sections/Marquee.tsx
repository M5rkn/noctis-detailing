const words = [
  "Paint Correction",
  "Ceramic Coating",
  "Paint Protection Film",
  "Interior Restoration",
  "Concours Preparation",
  "Deep Cleaning",
];

export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((word) => (
        <li key={word} className="flex items-center">
          <span className="font-wide px-8 text-[clamp(1.1rem,2.4vw,1.75rem)] font-medium tracking-[-0.01em] whitespace-nowrap text-white/[0.18] uppercase md:px-12">
            {word}
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-gold/70" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative overflow-hidden border-b border-line bg-ink py-7">
      <div className="animate-marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
