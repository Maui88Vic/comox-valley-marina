interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  dark = false,
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${align === "center" ? "text-center" : ""}`}>
      {eyebrow && (
        <p
          className="mb-3 text-sm font-semibold uppercase tracking-widest"
          style={{ color: dark ? "var(--color-amber-light)" : "var(--color-amber)" }}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className="mb-4"
        style={{ color: dark ? "var(--color-white)" : "var(--color-navy)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`max-w-2xl text-lg leading-relaxed ${align === "center" ? "mx-auto" : ""}`}
          style={{ color: dark ? "rgba(255,255,255,0.75)" : "var(--color-slate)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
