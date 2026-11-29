import { MaskedLines, Reveal } from "./Reveal";

type Props = {
  index: string;
  eyebrow: string;
  title: React.ReactNode[];
  intro?: string;
  align?: "left" | "split";
};

export function SectionHeading({ index, eyebrow, title, intro, align = "split" }: Props) {
  return (
    <div
      className={
        align === "split"
          ? "grid gap-8 lg:grid-cols-12 lg:items-end"
          : "flex max-w-3xl flex-col gap-6"
      }
    >
      <div className={align === "split" ? "lg:col-span-7" : ""}>
        <Reveal y={12}>
          <p className="eyebrow flex items-center gap-4">
            <span className="text-gold">{index}</span>
            <span className="h-px w-10 bg-line" />
            {eyebrow}
          </p>
        </Reveal>
        <MaskedLines
          lines={title}
          className="font-wide mt-6 text-[clamp(2rem,5vw,4.25rem)] leading-[0.98] font-medium tracking-[-0.02em] uppercase"
        />
      </div>
      {intro && (
        <Reveal delay={0.15} className={align === "split" ? "lg:col-span-4 lg:col-start-9" : ""}>
          <p className="text-[0.95rem] leading-relaxed text-mist">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

export function Accent({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-serif font-normal tracking-normal text-gold normal-case italic" style={{ fontStretch: "100%" }}>
      {children}
    </span>
  );
}
