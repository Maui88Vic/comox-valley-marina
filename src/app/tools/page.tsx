import type { Metadata } from "next";
import { Anchor, Calculator, Waves, Cloud } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { MoorageCalculator } from "@/components/tools/MoorageCalculator";
import { MarinaJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Boater Tools — Moorage Calculator & Marine Resources",
  description:
    "Free tools for boaters at Comox Valley Marina. Estimate your moorage cost with our interactive calculator. Marine weather links and cruising resources.",
  alternates: { canonical: "https://comoxvalleymarina.com/tools" },
};

const marineLinks = [
  {
    icon: Cloud,
    title: "Environment Canada Marine Forecast",
    description: "Official forecasts for the Strait of Georgia, Juan de Fuca, and BC coastal waters.",
    href: "https://weather.gc.ca/marine/region_e.html?mapID=02",
    label: "View Marine Forecast (opens in new tab)",
  },
  {
    icon: Waves,
    title: "Navionics Chart Viewer",
    description: "Plan your approach or explore the waters around Comox on the Navionics web chart.",
    href: "http://webapp.navionics.com/#@6&key=ebzkHjqpvV",
    label: "View on Navionics (opens in new tab)",
  },
  {
    icon: Anchor,
    title: "Canadian Hydrographic Service — Tides",
    description: "Official tide and current tables for the BC coast, including Comox and the Strait of Georgia.",
    href: "https://tides.gc.ca/en/stations/07880",
    label: "View Comox tides on CHS (opens in new tab)",
  },
];

export default function ToolsPage() {
  return (
    <>
      <MarinaJsonLd />
      <PageHero
        eyebrow="Boater Resources"
        title="Tools for Planning Your Visit"
        subtitle="Estimate your moorage cost and find the marine resources you need to plan a safe passage to Comox."
      />

      <section
        className="py-20"
        style={{ backgroundColor: "var(--color-sand)" }}
        aria-labelledby="tools-heading"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

          {/* Moorage Calculator */}
          <div className="mb-16">
            <div className="mb-8 flex items-center gap-3">
              <Calculator size={22} style={{ color: "var(--color-amber)" }} aria-hidden="true" />
              <h2 id="tools-heading" className="text-2xl" style={{ color: "var(--color-navy)" }}>
                Moorage Cost Estimator
              </h2>
            </div>
            <MoorageCalculator />
          </div>

          {/* Marine Resources */}
          <div>
            <h2 className="mb-6 text-2xl" style={{ color: "var(--color-navy)" }}>
              Marine Resources
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {marineLinks.map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="group flex flex-col rounded-lg p-6 no-underline shadow-sm transition-shadow hover:shadow-md"
                  style={{
                    backgroundColor: "var(--color-white)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <link.icon
                    size={22}
                    className="mb-4"
                    style={{ color: "var(--color-amber)" }}
                    aria-hidden="true"
                  />
                  <p
                    className="mb-2 font-semibold transition-colors group-hover:underline"
                    style={{ color: "var(--color-navy)" }}
                  >
                    {link.title}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--color-slate)" }}>
                    {link.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
