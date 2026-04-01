import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import { UtensilsCrossed, History, Anchor, HeartPulse, ShoppingBag, Globe } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";
import { MarinaJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Nearby — Dining, History & Local Services",
  description:
    "Everything you need within walking distance of Comox Valley Marina. Restaurants, grocery, pharmacies, museums, and local services near downtown Comox, BC.",
  alternates: { canonical: "https://comoxvalleymarina.com/nearby" },
};

type Business = {
  name: string;
  description?: string;
};

const categories: {
  icon: LucideIcon;
  heading: string;
  businesses: Business[];
}[] = [
  {
    icon: UtensilsCrossed,
    heading: "Food & Dining",
    businesses: [
      { name: "Black Fin Pub", description: "Waterfront pub with local seafood, cold beers, and harbour views." },
      { name: "Church St. Taphouse", description: "Craft beer and comfort food in the heart of downtown Comox." },
      { name: "Martine's Bistro", description: "European-inspired bistro fare — a local favourite for lunch and dinner." },
      { name: "Tidal Cafe", description: "Casual café serving fresh coffee, breakfast, and light lunches." },
      { name: "Toscano's Trattoria", description: "Handmade pasta and Italian classics, warm ambience." },
      { name: "Comox Centre Mall", description: "Food court and grocery options in a convenient central location." },
      { name: "John's Your Independent Grocer", description: "Full-service grocery, deli, and bakery — stocking up made easy." },
    ],
  },
  {
    icon: History,
    heading: "History & Culture",
    businesses: [
      { name: "Comox Air Force Museum", description: "Canada's premier air force heritage museum at 19 Wing Comox." },
      { name: "Comox Archive & Museum", description: "Local history and heritage from the pioneer era to today." },
      {
        name: "Courtenay & District Museum & Palaeontology Centre",
        description: "World-class palaeontology exhibits — a short drive to Courtenay.",
      },
      { name: "Cumberland Museum & Archives", description: "Story of the coal-mining era and the Village of Cumberland." },
      { name: "Discover Comox Valley", description: "The official tourism hub for events, trails, and things to do." },
    ],
  },
  {
    icon: Anchor,
    heading: "Marine & Ocean",
    businesses: [
      {
        name: "Marine Ocean Metal",
        description: "Marine parts and supplies for local boaters.",
      },
    ],
  },
  {
    icon: HeartPulse,
    heading: "Medical",
    businesses: [
      { name: "Comox Medical Clinic", description: "Walk-in and appointment-based primary care in downtown Comox." },
    ],
  },
  {
    icon: ShoppingBag,
    heading: "Pharmacy & Supplies",
    businesses: [
      { name: "The Medicine Shoppe Pharmacy", description: "Independent pharmacy with personalized service." },
      { name: "Comox Centre Mall", description: "Shoppers Drug Mart and other retail under one roof." },
      { name: "John's Your Independent Grocer", description: "In-store pharmacy alongside full grocery." },
    ],
  },
  {
    icon: Globe,
    heading: "Visitor Resources",
    businesses: [
      {
        name: "Comox By the Sea",
        description:
          "Visitor package available free at the Marina Office — coupons, vouchers, and local guides.",
      },
      {
        name: "Discover Comox Valley",
        description: "Official tourism site at discovercomoxvalley.com with maps, events, and itineraries.",
      },
    ],
  },
];

export default function NearbyPage() {
  return (
    <>
      <MarinaJsonLd />
      <PageHero
        eyebrow="Local Favourites"
        title="Everything You Need, Steps from the Dock"
        subtitle="Comox Valley Marina sits minutes from downtown Comox — dining, grocery, medical, culture, and more are all within easy reach."
      />

      <section
        className="py-20"
        style={{ backgroundColor: "var(--color-sand)" }}
        aria-labelledby="nearby-intro-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Visitor package callout */}
          <div
            className="mb-16 rounded-lg p-8"
            style={{
              backgroundColor: "var(--color-mist)",
              border: "1px solid var(--color-border)",
            }}
          >
            <p
              className="mb-1 text-sm font-semibold uppercase tracking-widest"
              style={{ color: "var(--color-amber)" }}
            >
              Free for Visiting Boaters
            </p>
            <h2
              id="nearby-intro-heading"
              className="mb-3 text-2xl"
              style={{ color: "var(--color-navy)" }}
            >
              Pick Up Your "Comox by the Sea" Package
            </h2>
            <p className="max-w-2xl text-base leading-relaxed" style={{ color: "var(--color-slate)" }}>
              Stop by the Marina Office when you arrive and grab a free visitor package — packed with
              coupons, local vouchers, and guides to the best the Comox Valley has to offer.
            </p>
          </div>

          {/* Categories grid */}
          <div className="space-y-16">
            {categories.map((cat) => (
              <section key={cat.heading} aria-labelledby={`cat-${cat.heading.replace(/\s+/g, "-").toLowerCase()}`}>
                <div className="mb-6 flex items-center gap-3">
                  <cat.icon
                    size={22}
                    style={{ color: "var(--color-amber)" }}
                    aria-hidden
                  />
                  <h2
                    id={`cat-${cat.heading.replace(/\s+/g, "-").toLowerCase()}`}
                    className="text-2xl"
                    style={{ color: "var(--color-navy)" }}
                  >
                    {cat.heading}
                  </h2>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {cat.businesses.map((biz) => (
                    <div
                      key={biz.name}
                      className="rounded-lg p-5"
                      style={{
                        backgroundColor: "var(--color-white)",
                        border: "1px solid var(--color-border)",
                      }}
                    >
                      <p
                        className="mb-1 font-semibold"
                        style={{ color: "var(--color-navy)" }}
                      >
                        {biz.name}
                      </p>
                      {biz.description && (
                        <p className="text-sm leading-relaxed" style={{ color: "var(--color-slate)" }}>
                          {biz.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16"
        style={{ backgroundColor: "var(--color-navy)" }}
        aria-labelledby="nearby-cta-heading"
      >
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 id="nearby-cta-heading" className="mb-4 text-white">
            Ready to Explore the Valley?
          </h2>
          <p className="mx-auto mb-8 max-w-md text-base" style={{ color: "rgba(255,255,255,0.75)" }}>
            Reserve your slip and make Comox your home base for everything the Pacific Northwest has to offer.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/reservations" variant="primary">
              Reserve a Slip
            </Button>
            <Button href="/comox-valley" variant="ghost">
              Explore Comox Valley
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
