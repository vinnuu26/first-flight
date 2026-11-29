interface MonogramProps {
  company: string;
  logo?: string | undefined;
  size?: number | undefined;
  variant?: "sun" | "peach" | undefined;
}

export function OpportunityMonogram({ company, logo, size = 48, variant = "sun" }: MonogramProps) {
  const bg = variant === "peach" ? "var(--peach)" : "var(--sun)";
  if (logo) {
    return (
      <img
        src={logo}
        alt={`${company} logo`}
        width={size}
        height={size}
        loading="lazy"
        style={{ width: size, height: size, borderRadius: "50%", objectFit: "contain" }}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      style={{
        display: "grid",
        placeItems: "center",
        width: size,
        height: size,
        borderRadius: "50%",
        background: bg,
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        fontSize: size * 0.4,
        color: "var(--primary)",
        flexShrink: 0,
        userSelect: "none",
      }}
    >
      {company.charAt(0).toUpperCase()}
    </span>
  );
}
