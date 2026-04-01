import type { Metadata } from "next";
import Image from "next/image";
import { Mountain, Waves, Wind, Binoculars, UtensilsCrossed, Music } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";
import { SectionHeader } from "@/components/SectionHeader";
import { MarinaJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Explore Comox Valley, BC",
  description:
    "Ski Forbidden Plateau in the morning, sail the Strait of Georgia in the afternoon. Comox Valley Marina is your gateway to the best of Vancouver Island.",
  alternates: { canonical: "https://comoxvalleymarina.com/comox-valley" },
};

const activities = [
  {
    icon: Mountain,
    title: "Ski & Snowboard",
    description:
      "Mount Washington Alpine Resort sits just 35 minutes from the marina. Ski fresh powder on Forbidden Plateau in the morning and be back on your boat by afternoon — a combination found almost nowhere else on earth.",
  },
  {
    icon: Waves,
    title: "Paddle & Dive",
    description:
      "The Strait of Georgia and surrounding islands offer world-class kayaking, stand-up paddleboarding, and scuba diving. Dive the kelp forests off Hornby Island or paddle the sheltered waters of Baynes Sound.",
  },
  {
    icon: Wind,
    title: "Sail & Cruise",
    description:
      "From Comox, you're minutes from the Gulf Islands, Desolation Sound, and the full Inside Passage to Alaska. The anchorages, fishing, and coastal scenery are legendary.",
  },
  {
    icon: Binoculars,
    title: "Wildlife & Nature",
    description:
      "Orcas, humpback whales, bald eagles, and black bears are regulars along the Vancouver Island coastline. The Comox Valley wetlands are also a premier birding destination.",
  },
  {
    icon: UtensilsCrossed,
    title: "Dining & Local Flavour",
    description:
      "Downtown Comox is a five-minute walk from the marina. Explore local pubs, farm-to-table bistros, coffee roasters, craft breweries, and a thriving farmers' market.",
  },
  {
    icon: Music,
    title: "Arts & Culture",
    description:
      "The Valley hosts year-round festivals, live music, and a vibrant arts scene. Visit one of the many galleries, explore local history at the Comox Air Force Museum, or take in a show at the Sid Williams Theatre.",
  },
];

export default function ComoxValleyPage() {
  return (
    <>
      <MarinaJsonLd />
      <PageHero
        eyebrow="The Comox Valley"
        title="Play. Stay. Explore. Relax."
        subtitle="Few destinations in the world let you ski powder in the morning and sail open ocean in the afternoon. The Comox Valley is one of them."
      />

      {/* Sea to Ski feature */}
      <section
        className="relative overflow-hidden py-32"
        aria-labelledby="sea-to-ski-heading"
      >
        <div className="absolute inset-0">
          <Image
            src="/images/sea-to-ski.jpg"
            alt="Skier on a mountain above the Comox Valley with the Strait of Georgia visible in the distance"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(30,27,75,0.88) 0%, rgba(30,27,75,0.5) 60%, rgba(30,27,75,0.2) 100%)",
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
              Sea to Ski
            </p>
            <h2
              id="sea-to-ski-heading"
              className="mb-6 text-white"
              style={{ lineHeight: 1.15 }}
            >
              Ski the mountain.
              <br />
              Sail the strait.
              <br />
              Same weekend.
            </h2>
            <p
              className="mb-8 text-lg leading-relaxed"
              style={{ color: "rgba(255,255,255,0.85)" }}
            >
              Mount Washington is 35 minutes from the marina. The Strait of Georgia is right outside
              your porthole. The Comox Valley is one of the few places on earth where you can do both in a day.
            </p>
            <Button
              href="https://www.mountwashington.ca"
              variant="ghost"
              external
              aria-label="Visit Mount Washington Alpine Resort website (opens in new tab)"
            >
              Mount Washington Alpine Resort →
            </Button>
          </div>
        </div>
      </section>

      {/* Activities */}
      <section
        className="py-24"
        style={{ backgroundColor: "var(--color-sand)" }}
        aria-labelledby="activities-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="What to Do"
            title="Year-Round Adventure"
            subtitle="From alpine ski slopes to deep-sea diving, mountain biking to kilometres of shoreline — there's something for every kind of adventurer."
            align="center"
          />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {activities.map((activity) => (
              <div
                key={activity.title}
                className="rounded-lg p-7"
                style={{
                  backgroundColor: "var(--color-white)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <activity.icon
                  size={24}
                  className="mb-4"
                  style={{ color: "var(--color-amber)" }}
                  aria-hidden="true"
                />
                <h3 className="mb-3 text-xl" style={{ color: "var(--color-navy)" }}>
                  {activity.title}
                </h3>
                <p className="text-base leading-relaxed" style={{ color: "var(--color-slate)" }}>
                  {activity.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Discover Comox Valley */}
      <section
        className="py-20"
        style={{ backgroundColor: "var(--color-mist)" }}
        aria-labelledby="discover-heading"
      >
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p
            className="mb-3 text-sm font-semibold uppercase tracking-widest"
            style={{ color: "var(--color-amber)" }}
          >
            Your Gateway to the Valley
          </p>
          <h2 id="discover-heading" className="mb-6" style={{ color: "var(--color-navy)" }}>
            Discover the Comox Valley
          </h2>
          <p
            className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed"
            style={{ color: "var(--color-slate)" }}
          >
            The official Discover Comox Valley tourism website is the best resource for events,
            trails, itineraries, and local recommendations. And when you arrive at the marina,
            stop by the office for your free{" "}
            <strong style={{ color: "var(--color-navy)" }}>"Comox by the Sea"</strong> visitor
            package — coupons, guides, and local vouchers all in one place.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              href="https://www.discovercomoxvalley.com"
              variant="outline"
              external
              aria-label="Visit Discover Comox Valley website (opens in new tab)"
            >
              Discover Comox Valley →
            </Button>
            <Button href="/nearby" variant="outline">
              View Nearby Businesses
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20"
        style={{ backgroundColor: "var(--color-navy)" }}
        aria-labelledby="valley-cta-heading"
      >
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 id="valley-cta-heading" className="mb-4 text-white">
            Make Comox Your Home Port
          </h2>
          <p
            className="mx-auto mb-8 max-w-md text-lg leading-relaxed"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            Reserve guest moorage or ask about a permanent slip. The Strait of Georgia is waiting.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/reservations" variant="primary" size="lg">
              Reserve a Slip
            </Button>
            <Button href="/rates" variant="ghost" size="lg">
              View Rates
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
