import { navigation, site } from "@/lib/site";
import { Logo } from "./ui/Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink">
      <div className="container-x pt-20 pb-10 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist">
              A private detailing atelier for owners who notice the difference. Paint correction, ceramic coating, PPF and
              interior care in Berlin.
            </p>
            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-3 border-b border-gold/60 pb-1.5 text-[0.7rem] tracking-[0.24em] uppercase transition-colors hover:text-gold"
            >
              Book a visit
              <svg viewBox="0 0 16 10" className="h-2.5 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                <path d="M0 5h15M11 1l4 4-4 4" />
              </svg>
            </a>
          </div>

          <nav aria-label="Footer" className="md:col-span-2 md:col-start-7">
            <p className="eyebrow">Navigate</p>
            <ul className="mt-5 space-y-3 text-sm">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-silver transition-colors hover:text-bone">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <p className="eyebrow">Studio</p>
            <ul className="mt-5 space-y-3 text-sm text-silver">
              <li>
                {site.location.city}, {site.location.country}
              </li>
              <li className="text-mist">Visits by appointment</li>
              <li>
                <a href="#contact" className="transition-colors hover:text-bone">
                  Request a quote
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow">Follow</p>
            <ul className="mt-5 space-y-3 text-sm">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-silver transition-colors hover:text-bone"
                  >
                    {social.label}
                    <svg viewBox="0 0 10 10" className="h-2 w-2 opacity-50 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                      <path d="M1 9 9 1M3 1h6v6" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          className="font-wide mt-20 text-center text-[clamp(4rem,19vw,17rem)] leading-[0.8] font-semibold tracking-[-0.04em] text-white/[0.04] select-none"
          aria-hidden="true"
        >
          {site.name.toUpperCase()}
        </p>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-8 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.fullName}. All rights reserved.
          </p>
          <a href="#top" className="group inline-flex items-center gap-2 tracking-[0.2em] uppercase transition-colors hover:text-bone">
            Back to top
            <svg viewBox="0 0 10 12" className="h-3 w-2.5 transition-transform group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
              <path d="M5 11V1M1 5l4-4 4 4" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
