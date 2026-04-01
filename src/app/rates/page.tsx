import type { Metadata } from "next";
import { Zap, Info } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";
import { MarinaJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Moorage Rates",
  description:
    "Transient moorage from $1.80/ft/day. Annual slips from $3,124/year for 21ft vessels. View full rate tables for guest and permanent moorage at Comox Valley Marina.",
  alternates: { canonical: "https://comoxvalleymarina.com/rates" },
};

const transientRates = [
  {
    type: "Guest Moorage (Jun 1\u2013Aug 31)",
    fee: "$2.25 per foot / day",
    note: "15, 30, and 50 amp power charged separately",
  },
  {
    type: "Guest Moorage (Sep 1\u2013May 31)",
    fee: "$1.80 per foot / day",
    note: "15, 30, and 50 amp power charged separately",
  },
  {
    type: "Monthly Rate (1\u201340\u2019)",
    fee: "$0.95 per foot / day",
    note: "15, 30, and 50 amp power metered and charged separately",
  },
  {
    type: "Monthly Rate (41\u201354\u2019)",
    fee: "$1.11 per foot / day",
    note: "15, 30, and 50 amp power metered and charged separately",
  },
  {
    type: "Monthly Rate (55\u201380\u2019)",
    fee: "$1.28 per foot / day",
    note: "15, 30, and 50 amp power metered and charged separately",
  },
];

const annualRates = [
  { length: "21\u2019", fee: "$3,124.39" },
  { length: "22\u2019", fee: "$3,273.17" },
  { length: "23\u2019", fee: "$3,421.95" },
  { length: "31\u2019", fee: "$5,868.75" },
  { length: "32\u2019", fee: "$6,058.06" },
  { length: "33\u2019", fee: "$6,247.38" },
  { length: "34\u2019", fee: "$6,436.69" },
  { length: "35\u2019", fee: "$6,626.00" },
  { length: "36\u2019", fee: "$6,815.32" },
  { length: "37\u2019", fee: "$7,383.91" },
  { length: "38\u2019", fee: "$7,583.47" },
  { length: "39\u2019", fee: "$7,783.04" },
  { length: "40\u2019", fee: "$8,046.33" },
  { length: "41\u2019", fee: "$8,247.49" },
  { length: "42\u2019", fee: "$8,448.65" },
  { length: "43\u2019", fee: "$9,054.31" },
  { length: "44\u2019", fee: "$9,264.88" },
  { length: "45\u2019", fee: "$9,475.44" },
  { length: "46\u2019", fee: "$10,109.04" },
  { length: "47\u2019", fee: "$10,328.80" },
  { length: "48\u2019", fee: "$10,548.56" },
  { length: "49\u2019", fee: "$10,768.32" },
  { length: "50\u2019", fee: "$11,698.60" },
  { length: "51\u2019", fee: "$11,932.57" },
  { length: "54\u2019", fee: "$12,634.49" },
  { length: "55\u2019", fee: "$13,494.74" },
  { length: "56\u2019", fee: "$13,740.10" },
  { length: "57\u2019", fee: "$13,985.46" },
  { length: "58\u2019", fee: "$14,687.42" },
  { length: "59\u2019", fee: "$14,940.65" },
  { length: "60\u2019", fee: "$15,193.89" },
  { length: "61\u2019", fee: "$15,447.12" },
  { length: "65\u2019", fee: "$17,311.37" },
];

export default function RatesPage() {
  return (
    <>
      <MarinaJsonLd />
      <PageHero
        eyebrow="Pricing"
        title="Moorage Rates at Comox Valley Marina"
        subtitle="Transparent pricing for guest and permanent moorage. All rates in Canadian dollars."
      />

      <div
        className="py-20"
        style={{ backgroundColor: "var(--color-sand)" }}
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

          {/* Reserve CTA — top */}
          <div
            className="mb-14 flex flex-col items-start justify-between gap-4 rounded-lg p-6 sm:flex-row sm:items-center"
            style={{
              backgroundColor: "var(--color-mist)",
              border: "1px solid var(--color-border)",
            }}
          >
            <div>
              <p
                className="text-base font-semibold"
                style={{ color: "var(--color-navy)" }}
              >
                Ready to reserve your slip?
              </p>
              <p className="text-sm" style={{ color: "var(--color-stone)" }}>
                First come, first served. Contact us to check availability.
              </p>
            </div>
            <Button href="/reservations" variant="primary" size="sm">
              Reserve Now
            </Button>
          </div>

          {/* Transient Rates */}
          <section aria-labelledby="transient-rates-heading" className="mb-16">
            <h2
              id="transient-rates-heading"
              className="mb-6"
              style={{ color: "var(--color-navy)" }}
            >
              Guest &amp; Monthly Moorage
            </h2>
            <div className="overflow-x-auto rounded-lg shadow-sm">
              <table
                className="rates-table"
                aria-label="Guest and monthly moorage rates"
              >
                <thead>
                  <tr>
                    <th scope="col">Moorage Type</th>
                    <th scope="col">Rate</th>
                    <th scope="col">Power</th>
                  </tr>
                </thead>
                <tbody>
                  {transientRates.map((rate) => (
                    <tr key={rate.type}>
                      <td className="font-medium">{rate.type}</td>
                      <td
                        className="font-semibold"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {rate.fee}
                      </td>
                      <td className="text-sm" style={{ color: "var(--color-slate)" }}>
                        {rate.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Power info callout */}
          <div
            className="mb-16 flex items-start gap-3 rounded-lg p-5"
            style={{
              backgroundColor: "rgba(46,123,180,0.08)",
              border: "1px solid rgba(46,123,180,0.2)",
            }}
            role="note"
            aria-label="Power information"
          >
            <Zap
              size={18}
              className="mt-0.5 shrink-0"
              style={{ color: "var(--color-sky)" }}
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed" style={{ color: "var(--color-slate)" }}>
              <strong style={{ color: "var(--color-navy)" }}>Power:</strong> 15, 30, and 50
              amp shore power is available at most slips. Power is metered
              separately for monthly moorage and charged additionally for
              guest moorage. Please confirm power availability when booking.
            </p>
          </div>

          {/* Annual Rates */}
          <section aria-labelledby="annual-rates-heading" className="mb-16">
            <h2
              id="annual-rates-heading"
              className="mb-3"
              style={{ color: "var(--color-navy)" }}
            >
              Annual Moorage Rates
            </h2>
            <p
              className="mb-6 text-base"
              style={{ color: "var(--color-slate)" }}
            >
              April 1, 2024 – March 31, 2026. Vessel length determines annual
              rate. Various preferred slip rates are posted in the office.
            </p>

            <div className="overflow-x-auto rounded-lg shadow-sm">
              <table
                className="rates-table"
                aria-label="Annual moorage rates by vessel length"
              >
                <thead>
                  <tr>
                    <th scope="col">Vessel Length</th>
                    <th scope="col">Annual Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {annualRates.map((rate) => (
                    <tr key={rate.length}>
                      <td className="font-medium">{rate.length}</td>
                      <td
                        className="font-semibold"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {rate.fee}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div
              className="mt-5 flex items-start gap-3 rounded-lg p-4"
              style={{
                backgroundColor: "var(--color-mist)",
                border: "1px solid var(--color-border)",
              }}
              role="note"
            >
              <Info
                size={16}
                className="mt-0.5 shrink-0"
                style={{ color: "var(--color-stone)" }}
                aria-hidden="true"
              />
              <p className="text-sm" style={{ color: "var(--color-slate)" }}>
                Vessel lengths not shown above may be accommodated at a
                preferred slip rate. Please{" "}
                <a
                  href="/contact"
                  style={{ color: "var(--color-sky)" }}
                >
                  contact the office
                </a>{" "}
                for pricing on your specific vessel.
              </p>
            </div>
          </section>

          {/* Bottom CTA */}
          <div
            className="rounded-lg p-8 text-center"
            style={{ backgroundColor: "var(--color-navy)" }}
          >
            <h3 className="mb-3 text-white">Questions about rates?</h3>
            <p
              className="mb-6 text-base"
              style={{ color: "rgba(255,255,255,0.75)" }}
            >
              Our office is open Monday–Sunday, 8am to 4pm. Give us a call or
              send a message.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href="/reservations" variant="primary">
                Reserve a Slip
              </Button>
              <Button href="tel:+12503392930" variant="ghost">
                Call 250-339-2930
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
