import { INSTAGRAM_URL, FACEBOOK_URL } from "../lib/site";

const socialLinks = [
  {
    label: "Instagram",
    href: INSTAGRAM_URL,
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
      </g>
    ),
  },
  {
    label: "Facebook",
    href: FACEBOOK_URL,
    icon: (
      <path
        fill="currentColor"
        d="M13.5 22v-8h2.7l.4-3.200h-3.100V8.800c0-.9.300-1.6 1.600-1.6h1.700V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4.100 1.5-4.100 4.2v2.4H7.6V14h2.7v8h3.200z"
      />
    ),
  },
];

const navItems = [
  { label: "Custom Homes", href: "/custom-homes" },
  { label: "Multi-Unit", href: "/multi-unit" },
  { label: "Renovations", href: "/renovations-additions" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Currently Building", href: "/current-builds" },
  { label: "Process", href: "/process" },
  { label: "Knowledge", href: "/knowledge" },
  { label: "Cost Calculator", href: "https://calculator.innovadesignstudio.ca/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-cream-300/60 px-6 py-10">
      <nav className="mb-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-ink/70">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} className="hover:text-accent">
            {item.label}
          </a>
        ))}
      </nav>
      <div className="mb-6 flex justify-center gap-3">
        {socialLinks.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-ink/15 px-4 py-2 text-xs font-bold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
              {s.icon}
            </svg>
            {s.label}
          </a>
        ))}
      </div>
      <div className="mx-auto max-w-3xl text-center text-xs leading-relaxed text-ink/60">
        <p>
          © Innova<span className="text-accent">.</span> Design Studio — Custom home,
          multi-unit, and renovation design in Moncton, Dieppe, Riverview, Shediac, Saint John,
          and Fredericton, across New Brunswick and Atlantic Canada.
        </p>
        <p className="mt-2">
          <a href="tel:5063004380" className="hover:text-accent">
            506-300-4380
          </a>{" "}
          ·{" "}
          <a href="mailto:info@innovadesignstudio.ca" className="hover:text-accent">
            info@innovadesignstudio.ca
          </a>{" "}
          ·{" "}
          <a href="/contact" className="font-bold hover:text-accent">
            Book a free consult — no obligation.
          </a>
        </p>
      </div>
    </footer>
  );
}
