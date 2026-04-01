interface PageHeroProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}

export function PageHero({ title, subtitle, eyebrow }: PageHeroProps) {
  return (
    <section
      className="py-20 sm:py-24"
      style={{
        backgroundColor: "var(--color-navy)",
        backgroundImage:
          "radial-gradient(ellipse at 70% 50%, rgba(46,123,180,0.2) 0%, transparent 60%)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {eyebrow && (
          <p
            className="mb-3 text-sm font-semibold uppercase tracking-widest"
            style={{ color: "var(--color-amber)" }}
          >
            {eyebrow}
          </p>
        )}
        <h1
          className="max-w-2xl"
          style={{ color: "var(--color-white)" }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="mt-5 max-w-xl text-lg leading-relaxed"
            style={{ color: "rgba(255,255,255,0.75)" }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
