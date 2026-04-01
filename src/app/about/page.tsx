import type { Metadata } from "next";
import { Phone, MapPin, Clock, Radio, Mail } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";
import { MarinaJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the team at Comox Valley Marina. Located at 1805 Beaufort Avenue, Comox BC. Call 250-339-2930. Open Monday–Sunday, 8am to 4pm.",
  alternates: { canonical: "https://comoxvalleymarina.com/about" },
};

const team = [
  {
    name: "Allan Gornall",
    role: "General Manager",
    initials: "AG",
  },
  {
    name: "Kira Hak",
    role: "Office Manager",
    initials: "KH",
  },
  {
    name: "Neale Mullen",
    role: "Dock & Facilities Manager",
    initials: "NM",
  },
];

const contactDetails = [
  {
    icon: MapPin,
    label: "Location",
    value: "1805 Beaufort Avenue, Comox, BC V9M 1R9",
    href: "https://maps.google.com/?q=1805+Beaufort+Avenue+Comox+BC",
  },
  {
    icon: Mail,
    label: "Mailing Address",
    value: "P.O. Box 20019, Comox, BC V9M 4H3",
  },
  {
    icon: Phone,
    label: "Office Phone",
    value: "250-339-2930",
    href: "tel:+12503392930",
  },
  {
    icon: Clock,
    label: "Office Hours",
    value: "Monday to Sunday, 8:00\u202fam\u2013\u20094:00\u202fpm",
  },
  {
    icon: Radio,
    label: "After Hours (Transient Moorage)",
    value: "Comox Valley Harbour Authority — VHF 66A or 250-339-6041",
    href: "tel:+12503396041",
  },
];

export default function AboutPage() {
  return (
    <>
      <MarinaJsonLd />
      <PageHero
        eyebrow="About Us"
        title="Meet the Team at Comox Valley Marina"
        subtitle="We\u2019re a small, dedicated crew that loves the water as much as you do. Come say hello — we\u2019re here seven days a week."
      />

      {/* Team */}
      <section
        className="py-20"
        style={{ backgroundColor: "var(--color-sand)" }}
        aria-labelledby="team-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="team-heading"
            className="mb-12"
            style={{ color: "var(--color-navy)" }}
          >
            Our Team
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <div
                key={member.name}
                className="flex items-center gap-5 rounded-lg p-6 shadow-sm"
                style={{
                  backgroundColor: "var(--color-white)",
                  border: "1px solid var(--color-border)",
                }}
              >
                {/* Avatar placeholder */}
                <div
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white"
                  style={{ backgroundColor: "var(--color-navy)" }}
                  aria-hidden="true"
                >
                  {member.initials}
                </div>
                <div>
                  <p
                    className="text-lg font-semibold"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--color-navy)",
                    }}
                  >
                    {member.name}
                  </p>
                  <p className="text-sm" style={{ color: "var(--color-stone)" }}>
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section
        className="py-20"
        style={{ backgroundColor: "var(--color-mist)" }}
        aria-labelledby="story-heading"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p
            className="mb-3 text-sm font-semibold uppercase tracking-widest"
            style={{ color: "var(--color-amber)" }}
          >
            Our Story
          </p>
          <h2
            id="story-heading"
            className="mb-6"
            style={{ color: "var(--color-navy)" }}
          >
            A Private Marina on the East Coast of Vancouver Island
          </h2>
          <div
            className="space-y-5 text-lg leading-relaxed"
            style={{ color: "var(--color-slate)" }}
          >
            <p>
              Comox Valley Marina is a private marina located in beautiful
              Comox, BC — a small city on the east coast of Vancouver Island,
              surrounded by the Strait of Georgia, the Beaufort Mountains, and
              some of the most spectacular boating waters in the world.
            </p>
            <p>
              We welcome both permanent and visiting vessels. Whether you
              like to feel the surge of a powerboat racing over the water or
              the natural push of the wind caressing your sails, here you have
              miles of ocean, shoreline, and islands to explore.
            </p>
            <p>
              Minutes away from downtown Comox, dining, shopping, sporting,
              and cultural activities are all close at hand. We also offer
              visitors a &ldquo;Comox by the Sea&rdquo; package — drop by the
              office to pick yours up when you arrive.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Details */}
      <section
        className="py-20"
        style={{ backgroundColor: "var(--color-sand)" }}
        aria-labelledby="contact-info-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="contact-info-heading"
            className="mb-12"
            style={{ color: "var(--color-navy)" }}
          >
            Find Us
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {contactDetails.map((item) => (
              <div
                key={item.label}
                className="rounded-lg p-6"
                style={{
                  backgroundColor: "var(--color-white)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <item.icon
                  size={20}
                  className="mb-3"
                  style={{ color: "var(--color-amber)" }}
                  aria-hidden="true"
                />
                <p
                  className="mb-1 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--color-stone)" }}
                >
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="text-base font-medium leading-relaxed no-underline transition-colors hover:underline"
                    style={{ color: "var(--color-navy)" }}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >
                    {item.value}
                  </a>
                ) : (
                  <p
                    className="text-base font-medium leading-relaxed"
                    style={{ color: "var(--color-navy)" }}
                  >
                    {item.value}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20"
        style={{ backgroundColor: "var(--color-navy)" }}
      >
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-6 text-white">Ready to Reserve a Slip?</h2>
          <p
            className="mx-auto mb-8 max-w-md text-lg"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            Guest and permanent moorage available. First come, first served.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/reservations" variant="primary">
              Reserve Now
            </Button>
            <Button href="/contact" variant="ghost">
              Ask a Question
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
