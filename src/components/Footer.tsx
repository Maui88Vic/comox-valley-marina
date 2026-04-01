import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin, Clock, Radio } from "lucide-react";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Rates", href: "/rates" },
  { label: "Reservations", href: "/reservations" },
  { label: "Location", href: "/location" },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" },
  { label: "Tools", href: "/tools" },
];

export function Footer() {
  return (
    <footer
      style={{ backgroundColor: "var(--color-navy)", color: "var(--color-white)" }}
      role="contentinfo"
    >
      {/* Main footer content */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 lg:grid-cols-4">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" aria-label="Comox Valley Marina — Home">
              <Image
                src="/images/logo.png"
                alt="Comox Valley Marina"
                width={220}
                height={55}
                className="mb-4 h-12 w-auto"
              />
            </Link>
            <p className="mb-6 max-w-xs text-sm leading-relaxed text-white/70">
              A private marina located in beautiful Comox, BC — your gateway
              to the Strait of Georgia and the best of Vancouver Island.
            </p>
            <a
              href="http://webapp.navionics.com/#@6&key=ebzkHjqpvV"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-white/60 underline underline-offset-2 transition-colors hover:text-white"
            >
              View on Navionics Chart →
            </a>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="mb-5 text-sm font-semibold uppercase tracking-widest"
              style={{ color: "var(--color-amber)" }}
            >
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="mt-0.5 shrink-0 text-white/40" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  1805 Beaufort Avenue
                  <br />
                  Comox, BC V9M 1R9
                </address>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={14} className="shrink-0 text-white/40" aria-hidden="true" />
                <a
                  href="tel:+12503392930"
                  className="transition-colors hover:text-white"
                >
                  250-339-2930
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={14} className="mt-0.5 shrink-0 text-white/40" aria-hidden="true" />
                <span className="leading-relaxed">
                  Mon–Sun, 8:00am – 4:00pm
                  <br />
                  <span className="text-white/50 text-xs">
                    After hours: VHF 66A
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Radio size={14} className="shrink-0 text-white/40" aria-hidden="true" />
                <span>
                  After 4pm: Comox Valley Harbour Authority
                  <br />
                  <a
                    href="tel:+12503396041"
                    className="text-xs text-white/50 transition-colors hover:text-white"
                  >
                    250-339-6041
                  </a>
                </span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="mb-5 text-sm font-semibold uppercase tracking-widest"
              style={{ color: "var(--color-amber)" }}
            >
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t px-4 py-6 sm:px-6 lg:px-8"
        style={{ borderColor: "rgba(255,255,255,0.1)" }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Comox Valley Marina. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Mailing: P.O. Box 20019, Comox, BC V9M 4H3
          </p>
        </div>
      </div>
    </footer>
  );
}
