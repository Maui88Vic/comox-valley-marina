import type { Metadata } from "next";
import Link from "next/link";
import { Anchor } from "lucide-react";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <main
      className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center"
      style={{ backgroundColor: "var(--color-sand)" }}
    >
      <Anchor
        size={48}
        className="mb-6"
        style={{ color: "var(--color-amber)" }}
        aria-hidden="true"
      />
      <p
        className="mb-2 text-sm font-semibold uppercase tracking-widest"
        style={{ color: "var(--color-amber)" }}
      >
        404
      </p>
      <h1 className="mb-4" style={{ color: "var(--color-navy)" }}>
        Page Not Found
      </h1>
      <p
        className="mb-8 max-w-md text-lg leading-relaxed"
        style={{ color: "var(--color-slate)" }}
      >
        Looks like you've drifted off course. The page you're looking for doesn't exist or may
        have moved.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Button href="/" variant="primary">
          Back to Home
        </Button>
        <Button href="/reservations" variant="outline">
          Reserve a Slip
        </Button>
      </div>
      <nav
        className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm"
        aria-label="Quick links"
      >
        {[
          { href: "/about", label: "About" },
          { href: "/rates", label: "Rates" },
          { href: "/location", label: "Location" },
          { href: "/contact", label: "Contact" },
        ].map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="no-underline transition-colors hover:underline"
            style={{ color: "var(--color-sky)" }}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </main>
  );
}
