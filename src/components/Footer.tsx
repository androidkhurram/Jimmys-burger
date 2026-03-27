import Link from "next/link";
import {
  SITE_NAME,
  DOORDASH_URL,
  CONTACT,
} from "@/lib/constants";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/catering", label: "Catering" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-surface-dark text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <p className="font-display text-xl font-extrabold tracking-tight">
            {SITE_NAME}
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
            From juicy burgers to authentic Pakistani cuisine — and full-service
            catering for your biggest events.
          </p>
          <a
            href={DOORDASH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand/90"
          >
            Order on DoorDash
          </a>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-premium">
            Quick links
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-white/80 transition hover:text-accent"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-premium">
            Contact
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>{CONTACT.addressLine1}</li>
            <li>{CONTACT.cityStateZip}</li>
            <li>
              <a href={CONTACT.phoneHref} className="hover:text-accent">
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CONTACT.email}`}
                className="hover:text-accent"
              >
                {CONTACT.email}
              </a>
            </li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a
              href="#"
              className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white/70 hover:border-accent hover:text-accent"
              aria-label="Instagram (placeholder)"
            >
              IG
            </a>
            <a
              href="#"
              className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-white/70 hover:border-accent hover:text-accent"
              aria-label="Facebook (placeholder)"
            >
              FB
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {SITE_NAME}. Demo website — replace with live
        links and legal copy.
      </div>
    </footer>
  );
}
