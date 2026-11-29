import { site } from "@/lib/site";

export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path d="M16 1.5 30.5 16 16 30.5 1.5 16 16 1.5Z" stroke="currentColor" strokeWidth="1" />
      <path d="M10 22V10l12 12V10" stroke="var(--color-gold)" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3 text-bone">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-wide text-[0.95rem] font-semibold tracking-[0.34em]">
          {site.name.toUpperCase()}
        </span>
        {!compact && (
          <span className="mt-1 text-[0.55rem] tracking-[0.5em] text-mist uppercase">Auto Atelier</span>
        )}
      </span>
    </span>
  );
}
