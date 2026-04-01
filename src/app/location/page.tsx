import type { Metadata } from "next";
import { MapPin, Phone, Clock, Radio } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";
import { MarinaJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Location & Directions",
  description:
    "Comox Valley Marina is located at 1805 Beaufort Avenue, Comox BC — minutes from downtown. VHF 66A. Get directions and find us on the water.",
  alternates: { canonical: "https://comoxvalleymarina.com/location" },
};

export default function LocationPage() {
  return (
    <>
      <MarinaJsonLd />
      <PageHero
        eyebrow="Find Us"
        title="1805 Beaufort Avenue, Comox, BC"
        subtitle="Minutes from downtown Comox, on the east coast of Vancouver Island. Look for us on the water."
      />

      <section
        className="py-20"
        style={{ backgroundColor: "var(--color-sand)" }}
        aria-labelledby="location-details-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">

            {/* Map embed */}
            <div className="overflow-hidden rounded-lg shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2608.3!2d-124.9279!3d49.6717!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5488a0e3c7e4a5b3%3A0x0!2s1805+Beaufort+Ave%2C+Comox%2C+BC+V9M+1R9!5e0!3m2!1sen!2sca!4v1710000000000!5m2!1sen!2sca"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Map showing Comox Valley Marina at 1805 Beaufort Avenue, Comox BC"
                aria-label="Google Maps showing the location of Comox Valley Marina"
              />
            </div>

            {/* Details */}
            <div>
              <h2
                id="location-details-heading"
                className="mb-8"
                style={{ color: "var(--color-navy)" }}
              >
                Marina Details
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: "var(--color-mist)" }}
                  >
                    <MapPin size={18} style={{ color: "var(--color-amber)" }} aria-hidden="true" />
                  </div>
                  <div>
                    <p
                      className="mb-1 text-sm font-semibold uppercase tracking-wider"
                      style={{ color: "var(--color-stone)" }}
                    >
                      Physical Address
                    </p>
                    <address className="not-italic text-base font-medium" style={{ color: "var(--color-navy)" }}>
                      1805 Beaufort Avenue
                      <br />
                      Comox, BC V9M 1R9
                    </address>
                    <a
                      href="https://maps.google.com/?q=1805+Beaufort+Avenue+Comox+BC"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm"
                      style={{ color: "var(--color-sky)" }}
                      aria-label="Get directions to Comox Valley Marina on Google Maps (opens in new tab)"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: "var(--color-mist)" }}
                  >
                    <Phone size={18} style={{ color: "var(--color-amber)" }} aria-hidden="true" />
                  </div>
                  <div>
                    <p
                      className="mb-1 text-sm font-semibold uppercase tracking-wider"
                      style={{ color: "var(--color-stone)" }}
                    >
                      Office Phone
                    </p>
                    <a
                      href="tel:+12503392930"
                      className="text-base font-medium no-underline"
                      style={{ color: "var(--color-navy)" }}
                    >
                      250-339-2930
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: "var(--color-mist)" }}
                  >
                    <Clock size={18} style={{ color: "var(--color-amber)" }} aria-hidden="true" />
                  </div>
                  <div>
                    <p
                      className="mb-1 text-sm font-semibold uppercase tracking-wider"
                      style={{ color: "var(--color-stone)" }}
                    >
                      Office Hours
                    </p>
                    <p
                      className="text-base font-medium"
                      style={{ color: "var(--color-navy)" }}
                    >
                      Monday to Sunday
                      <br />
                      8:00&nbsp;am – 4:00&nbsp;pm
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: "var(--color-mist)" }}
                  >
                    <Radio size={18} style={{ color: "var(--color-amber)" }} aria-hidden="true" />
                  </div>
                  <div>
                    <p
                      className="mb-1 text-sm font-semibold uppercase tracking-wider"
                      style={{ color: "var(--color-stone)" }}
                    >
                      After-Hours Transient Moorage
                    </p>
                    <p
                      className="text-base font-medium"
                      style={{ color: "var(--color-navy)" }}
                    >
                      Comox Valley Harbour Authority
                    </p>
                    <p className="text-sm" style={{ color: "var(--color-slate)" }}>
                      VHF Channel 66A{" "}
                      <span className="mx-1 text-stone-400">or</span>
                      <a
                        href="tel:+12503396041"
                        style={{ color: "var(--color-sky)" }}
                      >
                        250-339-6041
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <Button href="/reservations" variant="primary">
                  Reserve a Slip Before You Arrive
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navionics */}
      <section
        className="py-16"
        style={{ backgroundColor: "var(--color-mist)" }}
        aria-labelledby="charts-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="charts-heading"
            className="mb-4 text-2xl"
            style={{ color: "var(--color-navy)" }}
          >
            Nautical Charts
          </h2>
          <p className="mb-6 text-base" style={{ color: "var(--color-slate)" }}>
            Plan your approach and find us on the Navionics chart viewer.
          </p>
          <Button
            href="http://webapp.navionics.com/#@6&key=ebzkHjqpvV"
            variant="outline"
            external
            aria-label="View Comox Valley Marina on Navionics chart viewer (opens in new tab)"
          >
            View on Navionics →
          </Button>
        </div>
      </section>
    </>
  );
}
