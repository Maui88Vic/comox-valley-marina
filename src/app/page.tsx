import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Anchor, Shield, Clock, MapPin, ArrowRight, Waves } from "lucide-react";
import { Button } from "@/components/Button";
import { SectionHeader } from "@/components/SectionHeader";
import { MarinaJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Comox Valley Marina — Private Marina in Comox, BC",
  description:
    "Comox Valley Marina offers private, secure guest and permanent moorage in beautiful Comox, BC. Reserve your slip online. Open 7 days a week, 8am–4pm.",
  alternates: { canonical: "https://comoxvalleymarina.com" },
};

const trustItems = [
  { icon: Shield, label: "Private & Secure" },
  { icon: Anchor, label: "Guest & Annual Moorage" },
  { icon: Clock, label: "Open 7 Days / Week" },
  { icon: MapPin, label: "Comox, BC" },
];

const services = [
  {
    title: "Guest Moorage",
    description:
      "Visiting the Comox Valley by boat? Secure transient moorage with power, in the heart of Comox. Easy access to downtown dining, shopping, and everything the Valley has to offer.",
    cta: "Reserve a Slip",
    href: "/reservations",
  },
  {
    title: "Annual Moorage",
    description:
      "Make Comox Valley Marina your home port. Annual slips available for vessels from 21\u2019 to 65\u2019. Private, secure, and managed by people who love the water as much as you do.",
    cta: "View Rates",
    href: "/rates",
  },
  {
    title: "Gateway to Adventure",
    description:
      "From your slip, the Strait of Georgia is your backyard. Ski Forbidden Plateau, paddle pristine shorelines, dive the kelp forests, or simply watch the sun set over the Beaufort Mountains.",
    cta: "Explore the Valley",
    href: "/comox-valley",
  },
];

const testimonials = [
  {
    quote:
      "We\u2019ve been coming to Comox Valley Marina for years. The staff know us by name, the facilities are excellent, and the location is unbeatable \u2014 right in the heart of town.",
    name: "Robert & Susan M.",
    detail: "Permanent moorage tenants",
  },
  {
    quote:
      "Best stop on our cruise up the Inside Passage. The dock is clean, secure, and the marina team were incredibly helpful with local recommendations.",
    name: "Captain Dave T.",
    detail: "Guest moorage, 2023",
  },
  {
    quote:
      "Comox has become our favourite port of call. The marina is private and well-maintained, and you\u2019re steps from everything the town has to offer.",
    name: "Sarah & Mike L.",
    detail: "Returning guest",
  },
];

export default function Home() {
  return (
    <>
      <MarinaJsonLd />

      {/* ===== HERO ===== */}
      <section
        className="relative flex min-h-[88vh] items-end overflow-hidden"
        aria-label="Welcome to Comox Valley Marina"
      >
        <div className="absolute inset-0">
          <Image
            src="/images/hero-marina.jpg"
            alt="Boats moored at Comox Valley Marina with the Beaufort Mountains in the background"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(30,27,75,0.92) 0%, rgba(30,27,75,0.55) 50%, rgba(30,27,75,0.2) 100%)",
            }}
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p
              className="mb-4 text-sm font-semibold uppercase tracking-widest"
              style={{ color: "var(--color-amber-light)" }}
            >
              Comox, BC · Vancouver Island
            </p>
            <h1
              className="mb-6 font-bold leading-tight"
              style={{ color: "var(--color-white)" }}
            >
              Your Home
              <br />
              on the Water
            </h1>
            <p
              className="mb-10 max-w-lg text-xl leading-relaxed"
              style={{ color: "rgba(255,255,255,0.85)" }}
            >
              Private, secure moorage in the heart of Comox — your gateway
              to the Strait of Georgia and the best of Vancouver Island.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="/reservations" variant="primary" size="lg">
                Reserve a Slip
              </Button>
              <Button href="/rates" variant="ghost" size="lg">
                View Rates
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TRUST BAR ===== */}
      <div
        className="border-b"
        style={{
          backgroundColor: "var(--color-navy)",
          borderColor: "rgba(255,255,255,0.1)",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 py-5">
            {trustItems.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2.5 text-sm font-medium text-white/80"
              >
                <Icon
                  size={16}
                  aria-hidden="true"
                  style={{ color: "var(--color-amber-light)" }}
                />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ===== SERVICES ===== */}
      <section
        className="py-24"
        style={{ backgroundColor: "var(--color-sand)" }}
        aria-labelledby="services-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What We Offer"
            title="Moorage & Beyond"
            subtitle="Whether you're passing through or putting down roots, Comox Valley Marina has a place for you."
            align="center"
          />
          <div className="grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group flex flex-col rounded-lg p-8 shadow-sm transition-shadow hover:shadow-md"
                style={{
                  backgroundColor: "var(--color-white)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <div
                  className="mb-3 h-1 w-12 rounded-full"
                  style={{ backgroundColor: "var(--color-amber)" }}
                  aria-hidden="true"
                />
                <h3
                  className="mb-3 text-xl"
                  style={{ color: "var(--color-navy)" }}
                >
                  {service.title}
                </h3>
                <p
                  className="mb-6 flex-1 text-base leading-relaxed"
                  style={{ color: "var(--color-slate)" }}
                >
                  {service.description}
                </p>
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold no-underline transition-transform"
                  style={{ color: "var(--color-amber)" }}
                  aria-label={`${service.cta} — ${service.title}`}
                >
                  {service.cta}
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT TEASER ===== */}
      <section
        className="overflow-hidden py-24"
        style={{ backgroundColor: "var(--color-mist)" }}
        aria-labelledby="about-teaser-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <p
                className="mb-3 text-sm font-semibold uppercase tracking-widest"
                style={{ color: "var(--color-amber)" }}
              >
                About the Marina
              </p>
              <h2
                id="about-teaser-heading"
                className="mb-6"
                style={{ color: "var(--color-navy)" }}
              >
                A Private Marina That Feels Like Home
              </h2>
              <p
                className="mb-5 text-lg leading-relaxed"
                style={{ color: "var(--color-slate)" }}
              >
                Here on the east coast of Vancouver Island, we have miles and
                miles of ocean, shoreline, and islands to explore. Comox Valley
                Marina sits right in the heart of it all — minutes from
                downtown Comox, and steps from the water you love.
              </p>
              <p
                className="mb-8 text-lg leading-relaxed"
                style={{ color: "var(--color-slate)" }}
              >
                Whether you prefer the surge of a powerboat or the natural push
                of wind in your sails, this is the place you come home to. Our
                team is here 7 days a week to make your time on the water
                everything it should be.
              </p>
              <Button href="/about" variant="outline">
                Meet the Team
              </Button>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-xl">
              <Image
                src="/images/garden-boardwalk.jpg"
                alt="The garden boardwalk at Comox Valley Marina, with flowering plants, boats at dock, and mountains in the distance"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== SEA TO SKI FEATURE ===== */}
      <section
        className="relative overflow-hidden py-36"
        aria-labelledby="sea-to-ski-heading"
      >
        <div className="absolute inset-0">
          <Image
            src="/images/sea-to-ski.jpg"
            alt="Skier on the slopes above Comox Valley with the ocean visible in the distance"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(30,27,75,0.88) 0%, rgba(30,27,75,0.5) 60%, rgba(30,27,75,0.25) 100%)",
            }}
            aria-hidden="true"
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p
              className="mb-3 text-sm font-semibold uppercase tracking-widest"
              style={{ color: "var(--color-amber-light)" }}
            >
              The Comox Valley
            </p>
            <h2
              id="sea-to-ski-heading"
              className="mb-6"
              style={{ color: "var(--color-white)", lineHeight: 1.15 }}
            >
              Ski the mountain.
              <br />
              Sail the strait.
              <br />
              Same weekend.
            </h2>
            <p
              className="mb-8 text-lg leading-relaxed"
              style={{ color: "rgba(255,255,255,0.82)" }}
            >
              Few places on earth let you ski fresh powder in the morning and
              be back on the water by afternoon. The Comox Valley is one of
              them.
            </p>
            <Button href="/comox-valley" variant="ghost">
              Explore the Valley
            </Button>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section
        className="py-24"
        style={{ backgroundColor: "var(--color-sand)" }}
        aria-labelledby="testimonials-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What Our Boaters Say"
            title="Stories from the Dock"
            align="center"
          />
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <blockquote
                key={i}
                className="flex flex-col rounded-lg p-8 shadow-sm"
                style={{
                  backgroundColor: "var(--color-white)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <Waves
                  size={28}
                  className="mb-4"
                  style={{ color: "var(--color-sky)" }}
                  aria-hidden="true"
                />
                <p
                  className="mb-6 flex-1 text-base italic leading-relaxed"
                  style={{ color: "var(--color-slate)" }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "var(--color-navy)" }}
                  >
                    {t.name}
                  </p>
                  <p className="text-xs" style={{ color: "var(--color-stone)" }}>
                    {t.detail}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section
        className="py-24"
        style={{
          backgroundColor: "var(--color-navy)",
          backgroundImage:
            "radial-gradient(ellipse at 30% 50%, rgba(46,123,180,0.2) 0%, transparent 60%)",
        }}
        aria-labelledby="final-cta-heading"
      >
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p
            className="mb-3 text-sm font-semibold uppercase tracking-widest"
            style={{ color: "var(--color-amber-light)" }}
          >
            Ready to Come Home?
          </p>
          <h2
            id="final-cta-heading"
            className="mb-6"
            style={{ color: "var(--color-white)" }}
          >
            Your Slip is Waiting
          </h2>
          <p
            className="mx-auto mb-10 max-w-lg text-lg leading-relaxed"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            Reserve guest moorage or inquire about a permanent slip. First
            come, first served — contact us today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/reservations" variant="primary" size="lg">
              Reserve a Slip
            </Button>
            <Button href="tel:+12503392930" variant="ghost" size="lg">
              Call 250-339-2930
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
