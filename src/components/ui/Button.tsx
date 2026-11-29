import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type Variant = "primary" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-3 overflow-hidden px-7 py-4 text-[0.72rem] font-medium tracking-[0.24em] uppercase transition-colors duration-500 ease-luxe disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-bone text-ink hover:text-ink",
  ghost: "border border-white/25 text-bone hover:border-gold hover:text-ink",
};

function Inner({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-left scale-x-0 bg-gold transition-transform duration-700 ease-luxe group-hover:scale-x-100 group-disabled:scale-x-0"
      />
      <span className="relative z-10 flex items-center gap-3">
        {children}
        <svg
          viewBox="0 0 16 10"
          className="h-2.5 w-4 transition-transform duration-500 ease-luxe group-hover:translate-x-1"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          aria-hidden="true"
        >
          <path d="M0 5h15M11 1l4 4-4 4" />
        </svg>
      </span>
    </>
  );
}

export function ButtonLink({
  variant = "primary",
  className = "",
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant }) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <Inner>{children}</Inner>
    </a>
  );
}

export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <Inner>{children}</Inner>
    </button>
  );
}
