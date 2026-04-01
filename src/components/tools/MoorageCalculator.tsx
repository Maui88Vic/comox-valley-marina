"use client";

import { useState, useMemo } from "react";
import { Info } from "lucide-react";

type MoorageType = "guest-summer" | "guest-offseason" | "monthly";

const RATES: Record<MoorageType, { label: string; ratePerFtPerDay: (length: number) => number }> = {
  "guest-summer": {
    label: "Guest Moorage (Jun 1 – Aug 31)",
    ratePerFtPerDay: () => 2.25,
  },
  "guest-offseason": {
    label: "Guest Moorage (Sep 1 – May 31)",
    ratePerFtPerDay: () => 1.8,
  },
  monthly: {
    label: "Monthly Moorage",
    ratePerFtPerDay: (length) => {
      if (length <= 40) return 0.95;
      if (length <= 54) return 1.11;
      return 1.28;
    },
  },
};

function fmt(n: number) {
  return n.toLocaleString("en-CA", { style: "currency", currency: "CAD" });
}

export function MoorageCalculator() {
  const [moorageType, setMoorageType] = useState<MoorageType>("guest-summer");
  const [boatLength, setBoatLength] = useState(35);
  const [nights, setNights] = useState(3);

  const estimate = useMemo(() => {
    const rate = RATES[moorageType].ratePerFtPerDay(boatLength);
    const total = rate * boatLength * nights;
    const daily = rate * boatLength;
    return { rate, daily, total };
  }, [moorageType, boatLength, nights]);

  const fieldStyle = {
    borderColor: "var(--color-border)",
    color: "var(--color-ink)",
    backgroundColor: "var(--color-white)",
  };

  return (
    <div
      className="rounded-lg p-8 shadow-sm"
      style={{
        backgroundColor: "var(--color-white)",
        border: "1px solid var(--color-border)",
      }}
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_auto]">
        {/* Controls */}
        <div className="space-y-6">
          {/* Moorage type */}
          <div>
            <label
              htmlFor="moorage-type"
              className="mb-2 block text-sm font-semibold"
              style={{ color: "var(--color-ink)" }}
            >
              Moorage Type
            </label>
            <select
              id="moorage-type"
              value={moorageType}
              onChange={(e) => setMoorageType(e.target.value as MoorageType)}
              className="w-full rounded-sm border px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-[var(--color-amber)]"
              style={fieldStyle}
            >
              {(Object.entries(RATES) as [MoorageType, (typeof RATES)[MoorageType]][]).map(
                ([key, val]) => (
                  <option key={key} value={key}>
                    {val.label}
                  </option>
                )
              )}
            </select>
          </div>

          {/* Boat length */}
          <div>
            <label
              htmlFor="boat-length"
              className="mb-2 block text-sm font-semibold"
              style={{ color: "var(--color-ink)" }}
            >
              Vessel Length: <span style={{ color: "var(--color-navy)" }}>{boatLength} ft</span>
            </label>
            <input
              id="boat-length"
              type="range"
              min={21}
              max={80}
              step={1}
              value={boatLength}
              onChange={(e) => setBoatLength(Number(e.target.value))}
              className="w-full accent-[var(--color-amber)]"
              aria-valuemin={21}
              aria-valuemax={80}
              aria-valuenow={boatLength}
              aria-valuetext={`${boatLength} feet`}
            />
            <div
              className="mt-1 flex justify-between text-xs"
              style={{ color: "var(--color-stone)" }}
              aria-hidden="true"
            >
              <span>21 ft</span>
              <span>80 ft</span>
            </div>
          </div>

          {/* Number of nights */}
          <div>
            <label
              htmlFor="nights"
              className="mb-2 block text-sm font-semibold"
              style={{ color: "var(--color-ink)" }}
            >
              Number of Nights: <span style={{ color: "var(--color-navy)" }}>{nights}</span>
            </label>
            <input
              id="nights"
              type="range"
              min={1}
              max={30}
              step={1}
              value={nights}
              onChange={(e) => setNights(Number(e.target.value))}
              className="w-full accent-[var(--color-amber)]"
              aria-valuemin={1}
              aria-valuemax={30}
              aria-valuenow={nights}
              aria-valuetext={`${nights} nights`}
            />
            <div
              className="mt-1 flex justify-between text-xs"
              style={{ color: "var(--color-stone)" }}
              aria-hidden="true"
            >
              <span>1 night</span>
              <span>30 nights</span>
            </div>
          </div>
        </div>

        {/* Result */}
        <div
          className="flex min-w-[200px] flex-col items-center justify-center rounded-lg p-8 text-center"
          style={{ backgroundColor: "var(--color-navy)" }}
          aria-live="polite"
          aria-atomic="true"
        >
          <p className="mb-1 text-sm font-semibold uppercase tracking-widest text-white/60">
            Estimated Total
          </p>
          <p
            className="mb-2 text-4xl font-bold text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {fmt(estimate.total)}
          </p>
          <p className="text-sm text-white/70">
            {fmt(estimate.daily)} / night
            <br />
            {fmt(estimate.rate)}/ft/day × {boatLength} ft
          </p>
        </div>
      </div>

      {/* Disclaimer */}
      <div
        className="mt-6 flex items-start gap-3 rounded-lg p-4"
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
          Estimate only. Power (15, 30, 50 amp) is metered and charged separately. Rates are in
          Canadian dollars. Contact the office at{" "}
          <a href="tel:+12503392930" style={{ color: "var(--color-sky)" }}>
            250-339-2930
          </a>{" "}
          to confirm availability and current pricing.
        </p>
      </div>
    </div>
  );
}
