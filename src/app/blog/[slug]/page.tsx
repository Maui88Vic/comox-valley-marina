import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { MarinaJsonLd } from "@/components/JsonLd";

// Static post data — in production replace with MDX file reads
const posts: Record<
  string,
  {
    title: string;
    date: string;
    category: string;
    body: string[];
  }
> = {
  "cruising-desolation-sound": {
    title: "Cruising Desolation Sound: What to Know Before You Go",
    date: "2024-07-15",
    category: "Cruising Guides",
    body: [
      "Desolation Sound Marine Provincial Park is the crown jewel of BC coastal cruising — 8,449 hectares of protected water, ancient forests, and some of the warmest swimming temperatures north of Mexico. From Comox Valley Marina, you're well-positioned to make it your first overnight destination heading north.",
      "The entrance to Desolation Sound is roughly 50–60 nautical miles from Comox, a comfortable day's passage in settled conditions. The key is timing Seymour Narrows, which lies between Campbell River and Quadra Island — one of the most powerful tidal passes on the coast. Aim to transit at slack water, which occurs roughly every six hours. A one-knot timing error can put you against 8–12 knots of current.",
      "Once inside Desolation Sound, the anchorages at Tenedos Bay, Prideaux Haven, and Grace Harbour are among the finest in British Columbia. Holding is good in most locations — 20–30 feet of water over mud or sand. Plan on 5:1 scope minimum.",
      "For provisioning, Comox is your last reliable stop for a full grocery run. Campbell River (mid-passage) has grocery options but limited hours. Stock up before you leave. Water is available at several marinas along the way.",
      "The weather window from July through September is generally settled. NW winds predominate in the afternoon — plan your crossings of open water in the morning before the sea breeze builds. The Georgia Strait crossing from Comox to Campbell River is approximately 25 miles of open water — check the marine forecast from Environment and Climate Change Canada (VHF WX) before departing.",
    ],
  },
  "sea-to-ski-comox": {
    title: "Sea to Ski: How to Ski Mount Washington and Sail the Strait in the Same Weekend",
    date: "2024-03-10",
    category: "Local Life",
    body: [
      "The Comox Valley's 'Sea to Ski' identity isn't just a tagline — it's a genuinely achievable weekend. Mount Washington Alpine Resort sits just 35 kilometres from downtown Comox, a 35-minute drive from the marina. The Strait of Georgia is right outside your porthole.",
      "The logistics are straightforward. Arrive Friday evening, tie up at Comox Valley Marina, and have dinner in town. Saturday morning, drive up to Mount Washington for first chair (usually 8:30 am). The resort typically receives over 11 metres of snow annually and offers over 80 runs across 1,700 acres. Ski until early afternoon, drive back down, and be aboard for a late-afternoon sail before sunset.",
      "Sunday is for the water. The anchorages in Comox Harbour and Baynes Sound offer sheltered day-sailing in almost any conditions. If you're feeling ambitious, a morning run to Hornby Island and back (roughly 20 NM round trip) is one of the finest day sails on the BC coast.",
      "The ideal timing is January through March, when snowpack is deepest and the strait is often glassy on calm mornings. April skiing is possible in good snow years, with warming temperatures making for spectacular bluebird days on the mountain.",
      "Comox Valley Marina is open 7 days a week, 8am–4pm. Book your slip in advance during ski season — the marina fills quickly with boaters taking advantage of exactly this combination.",
    ],
  },
  "inside-passage-planning": {
    title: "Planning Your Inside Passage Voyage from Comox",
    date: "2024-05-20",
    category: "Cruising Guides",
    body: [
      "Comox sits at a strategic latitude for northbound Inside Passage cruisers: far enough up the Strait of Georgia to have the worst of the open-water crossings behind you, with a direct line to Discovery Passage, Johnstone Strait, and the northern BC coast beyond.",
      "Most cruisers depart Comox in late May or early June, targeting a mid-July arrival in Southeast Alaska. This timing puts you ahead of the peak summer crowds in Desolation Sound and gives you a buffer for weather delays in Johnstone Strait — historically one of the more challenging stretches, with persistent NW winds and standing waves at Queen Charlotte Strait.",
      "The route from Comox to Prince Rupert (the typical northern terminus before Alaska) is approximately 450 nautical miles. Most cruisers average 35–50 NM per day, making it a 9–13 day passage in settled conditions. Add 30–40% buffer for weather.",
      "Provisioning in Comox is excellent. John's Your Independent Grocer is 10 minutes from the marina and well-stocked for a full offshore provisioning run. Fuel is available at the marina — top off before departure as fuel prices increase significantly north of Campbell River.",
      "The biggest planning consideration is timing the major tidal passes: Seymour Narrows (Campbell River), Dent Rapids, and Nakwakto Rapids (if you're going that way). Download the current year's slack water tables from the Canadian Hydrographic Service and build your passage plan around them before you leave Comox.",
    ],
  },
  "tidal-patterns-georgia-strait": {
    title: "Understanding Tidal Patterns in the Strait of Georgia",
    date: "2024-08-05",
    category: "Boating Tips",
    body: [
      "The Strait of Georgia is one of the most complex tidal environments on the BC coast. Unlike the open Pacific, where tidal patterns are relatively predictable, the Strait's semi-enclosed geometry creates mixed semi-diurnal tides — two high and two low tides per day, but of unequal height. Understanding the difference can make or break a passage.",
      "The key concept is the 'higher high water' and 'lower high water' cycle. On any given day in the Strait, one high tide will be significantly higher than the other. This matters for passage planning: if you're timing a tidal pass or entering a shoal anchorage, you need to know which tide cycle you're in, not just the absolute height.",
      "Currents in the Strait are driven primarily by the tidal exchange with Juan de Fuca Strait to the south and Discovery Passage to the north. During large tidal exchanges (spring tides, near new and full moon), currents in the Strait can run 1–2 knots — enough to meaningfully affect passage times on longer runs.",
      "For day sailing from Comox, the most practical tidal consideration is the afternoon sea breeze. NW winds of 15–20 knots routinely build by noon in summer, creating 1–2 metre chop on the Georgia Strait. Time open-water crossings for early morning when conditions are typically most settled.",
      "The Environment and Climate Change Canada marine forecast for the Strait of Georgia is broadcast continuously on VHF Weather Radio. Tune to WX1 or WX3 before any passage of more than a few miles. The Comox Harbour Authority monitors VHF Channel 66A for after-hours transient moorage inquiries.",
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.body[0]?.slice(0, 160),
    alternates: { canonical: `https://comoxvalleymarina.com/blog/${slug}` },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts[slug];

  if (!post) {
    return (
      <>
        <PageHero eyebrow="Blog" title="Post Not Found" subtitle="" />
        <div className="py-20 text-center" style={{ backgroundColor: "var(--color-sand)" }}>
          <Link href="/blog" style={{ color: "var(--color-sky)" }}>
            ← Back to Blog
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <MarinaJsonLd />
      <PageHero eyebrow={post.category} title={post.title} subtitle="" />

      <article
        className="py-20"
        style={{ backgroundColor: "var(--color-sand)" }}
        aria-labelledby="post-title"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium no-underline transition-colors hover:underline"
            style={{ color: "var(--color-sky)" }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to Blog
          </Link>

          <div className="mb-6 flex items-center gap-3">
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

          <div className="prose-marina">
            {post.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div
            className="mt-16 rounded-lg p-8 text-center"
            style={{ backgroundColor: "var(--color-navy)" }}
          >
            <h3 className="mb-3 text-white">Ready to Visit?</h3>
            <p className="mb-6 text-base" style={{ color: "rgba(255,255,255,0.75)" }}>
              Comox Valley Marina is open 7 days a week. Reserve your slip today.
            </p>
            <Link
              href="/reservations"
              className="inline-block rounded-sm px-8 py-3 text-base font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98]"
              style={{ backgroundColor: "var(--color-amber)" }}
            >
              Reserve a Slip
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
