"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, ChevronDown } from "lucide-react";

const navItems = [
  { label: "About", href: "/about" },
  {
    label: "Moorage",
    href: "#",
    dropdown: [
      { label: "Reserve a Slip", href: "/reservations" },
      { label: "View Rates", href: "/rates" },
    ],
  },
  { label: "Location", href: "/location" },
  {
    label: "Explore",
    href: "#",
    dropdown: [
      { label: "Nearby", href: "/nearby" },
      { label: "Comox Valley", href: "/comox-valley" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-shadow duration-300 ${
        scrolled ? "shadow-md" : ""
      }`}
      style={{ backgroundColor: "var(--color-navy)" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{ outlineColor: "var(--color-amber)" }}
          aria-label="Comox Valley Marina — Home"
        >
          <Image
            src="/images/logo.jpg"
            alt="Comox Valley Marina"
            width={220}
            height={55}
            className="h-12 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) =>
            item.dropdown ? (
              <div key={item.label} className="relative">
                <button
                  onClick={() =>
                    setOpenDropdown(openDropdown === item.label ? null : item.label)
                  }
                  onBlur={() => setTimeout(() => setOpenDropdown(null), 200)}
                  className="flex items-center gap-1 rounded-sm px-4 py-2 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                  aria-expanded={openDropdown === item.label}
                  aria-haspopup="true"
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`}
                  />
                </button>
                {openDropdown === item.label && (
                  <div
                    className="absolute top-full left-0 mt-1 min-w-[180px] overflow-hidden rounded-md shadow-lg"
                    style={{ backgroundColor: "var(--color-white)", border: "1px solid var(--color-border)" }}
                    role="menu"
                  >
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block px-4 py-2.5 text-sm font-medium transition-colors hover:bg-[var(--color-mist)]"
                        style={{ color: "var(--color-ink)" }}
                        role="menuitem"
                        onClick={() => setOpenDropdown(null)}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-sm px-4 py-2 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:+12503392930"
            className="flex items-center gap-1.5 text-sm font-medium text-white/80 transition-colors hover:text-white"
            aria-label="Call us at 250-339-2930"
          >
            <Phone size={14} />
            <span>250-339-2930</span>
          </a>
          <Link
            href="/reservations"
            className="rounded-sm px-4 py-2 text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: "var(--color-amber)" }}
          >
            Reserve Now
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-sm p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="border-t border-white/10 lg:hidden"
          style={{ backgroundColor: "var(--color-navy)" }}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col px-4 py-4">
            {navItems.map((item) =>
              item.dropdown ? (
                <div key={item.label} className="flex flex-col">
                  <span className="px-3 py-2 text-xs font-semibold uppercase tracking-widest text-white/40">
                    {item.label}
                  </span>
                  {item.dropdown.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className="rounded-sm px-5 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                      onClick={() => setIsOpen(false)}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-sm px-3 py-2.5 text-base font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              )
            )}
            <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4">
              <a
                href="tel:+12503392930"
                className="flex items-center gap-2 px-3 text-sm text-white/70"
              >
                <Phone size={14} />
                <span>250-339-2930</span>
              </a>
              <Link
                href="/reservations"
                className="rounded-sm px-4 py-3 text-center text-sm font-semibold text-white"
                style={{ backgroundColor: "var(--color-amber)" }}
                onClick={() => setIsOpen(false)}
              >
                Reserve a Slip
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
