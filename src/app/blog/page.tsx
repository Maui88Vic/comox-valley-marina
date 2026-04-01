import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { MarinaJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Marina Blog — Tips, Tides & Local Knowledge",
  description:
    "Boating tips, local knowledge, and Pacific Northwest cruising guides from the team at Comox Valley Marina in Comox, BC.",
  alternates: { canonical: "https://comoxvalleymarina.com/blog" },
};

// Static posts — replace with MDX/CMS-driven data once content is authored
const posts = [
  {
    slug: "cruising-desolation-sound",
    title: "Cruising Desolation Sound: What to Know Before You Go",
    excerpt:
      "Desolation Sound is one of the most spectacular cruising destinations in North America — and Comox Valley Marina is your ideal jumping-off point. Here's what you need to plan your trip.",
    date: "2024-07-15",
    category: "Cruising Guides",
  },
  {
    slug: "sea-to-ski-comox",
    title: "Sea to Ski: How to Ski Mount Washington and Sail the Strait in the Same Weekend",
    excerpt:
      "Few places on earth offer skiing and sailing within the same 24 hours. The Comox Valley is one of them. Here's how to make the most of both.",
    date: "2024-03-10",
    category: "Local Life",
  },
  {
    slug: "inside-passage-planning",
    title: "Planning Your Inside Passage Voyage from Comox",
    excerpt:
      "Comox sits at a strategic position for northbound Inside Passage cruisers. We break down timing, provisioning, and what to expect on the route to Alaska.",
    date: "2024-05-20",
    category: "Cruising Guides",
  },
  {
    slug: "tidal-patterns-georgia-strait",
    title: "Understanding Tidal Patterns in the Strait of Georgia",
    excerpt:
      "The Strait of Georgia has some of the most complex tidal patterns on the BC coast. Understanding them makes your passages safer and more predictable.",
    date: "2024-08-05",
    category: "Boating Tips",
  },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  return (
    <>
      <MarinaJsonLd />
      <PageHero
        eyebrow="From the Dock"
        title="Marina Blog"
        subtitle="Cruising guides, boating tips, and local knowledge from the team at Comox Valley Marina."
      />

      <section
        className="py-20"
        style={{ backgroundColor: "var(--color-sand)" }}
        aria-labelledby="blog-list-heading"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 id="blog-list-heading" className="sr-only">
            Blog posts
          </h2>
          <div className="space-y-8">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="rounded-lg p-8 shadow-sm transition-shadow hover:shadow-md"
                style={{
                  backgroundColor: "var(--color-white)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <div className="mb-3 flex items-center gap-3">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: "var(--color-mist)",
                      color: "var(--color-sky)",
                    }}
                  >
                    {post.category}
                  </span>
                  <time
                    dateTime={post.date}
                    className="text-xs"
                    style={{ color: "var(--color-stone)" }}
                  >
                    {formatDate(post.date)}
                  </time>
                </div>
                <h2 className="mb-3 text-2xl" style={{ color: "var(--color-navy)" }}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="no-underline transition-colors hover:underline"
                    style={{ color: "var(--color-navy)" }}
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mb-5 text-base leading-relaxed" style={{ color: "var(--color-slate)" }}>
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold no-underline"
                  style={{ color: "var(--color-amber)" }}
                  aria-label={`Read: ${post.title}`}
                >
                  Read More
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
