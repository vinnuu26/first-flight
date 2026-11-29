import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Building2, BriefcaseIcon, GraduationCap, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  demonstrationOpportunities,
  opportunityTypes,
  validateOpportunitySearch,
} from "@/lib/opportunities";

export function Hero() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [location, setLocation] = useState("");

  const firstOpportunity = demonstrationOpportunities[0]!;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const raw: Record<string, string> = {};
    if (q.trim()) raw["q"] = q.trim();
    if (type) raw["type"] = type;
    if (location.trim()) raw["location"] = location.trim();
    const validated = validateOpportunitySearch(raw);
    void navigate({ to: "/opportunities", search: validated });
  }

  return (
    <section
      aria-labelledby="hero-title"
      style={{ position: "relative", overflow: "hidden", minHeight: "72svh" }}
    >
      {/* SVG Sunrise graphic */}
      <svg
        aria-hidden="true"
        focusable="false"
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "220px",
          width: "100%",
          overflow: "visible",
          zIndex: 0,
        }}
        preserveAspectRatio="none"
        viewBox="0 0 1000 220"
      >
        {/* Concentric arcs centered at cx=50% cy=100% (500, 220) */}
        {[
          { r: 160, color: "var(--primary)", opacity: 0.18 },
          { r: 220, color: "var(--sun)", opacity: 0.32 },
          { r: 280, color: "var(--primary)", opacity: 0.18 },
          { r: 340, color: "var(--sun)", opacity: 0.32 },
          { r: 400, color: "var(--primary)", opacity: 0.18 },
        ].map(({ r, color, opacity }) => (
          <path
            key={r}
            d={`M ${500 - r} 220 A ${r} ${r} 0 0 1 ${500 + r} 220`}
            fill="none"
            stroke={color}
            strokeOpacity={opacity}
            strokeWidth="2"
          />
        ))}
        {/* Three flat blocks near bottom-center */}
        <rect x="430" y="202" width="60" height="18" fill="var(--sun)" opacity="0.5" />
        <rect x="500" y="206" width="40" height="14" fill="var(--sun)" opacity="0.5" />
        <rect x="380" y="198" width="80" height="22" fill="var(--sun)" opacity="0.5" rx="2" />
      </svg>

      {/* Main content */}
      <div
        className="shell-width"
        style={{
          maxWidth: 860,
          marginInline: "auto",
          paddingBlock: "80px 64px",
          position: "relative",
          zIndex: 1,
        }}
      >
        <h1 id="hero-title" className="text-display">
          Tell us three things. Find your
          <br />
          <span className="serif-accent">direction.</span>
        </h1>

        <p className="text-lead text-muted-foreground" style={{ marginTop: 20, maxWidth: 600 }}>
          Match your interests to real paths. Tell us what you&apos;re looking for and we&apos;ll
          filter from our current demonstrations — real listings appear as they are verified.
        </p>

        {/* Cards row */}
        <div className="hero-cards-row">
          {/* Left card — form */}
          <div className="hero-card">
            <p className="section-eyebrow" style={{ marginBottom: 16 }}>
              What you tell us
            </p>
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: 14 }}
            >
              <div>
                <label
                  htmlFor="hero-interest"
                  style={{
                    fontSize: 11,
                    fontWeight: 500,
                    display: "block",
                    marginBottom: 6,
                    color: "var(--muted-foreground)",
                  }}
                >
                  Interest
                </label>
                <Input
                  id="hero-interest"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="e.g. software, design, finance"
                  maxLength={200}
                />
              </div>
              <div>
                <label
                  htmlFor="hero-type"
                  style={{
                    fontSize: 11,
                    fontWeight: 500,
                    display: "block",
                    marginBottom: 6,
                    color: "var(--muted-foreground)",
                  }}
                >
                  Opportunity type
                </label>
                <Select value={type} onValueChange={setType}>
                  <SelectTrigger id="hero-type">
                    <SelectValue placeholder="Any type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Any type</SelectItem>
                    {opportunityTypes.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label
                  htmlFor="hero-location"
                  style={{
                    fontSize: 11,
                    fontWeight: 500,
                    display: "block",
                    marginBottom: 6,
                    color: "var(--muted-foreground)",
                  }}
                >
                  Location
                </label>
                <Input
                  id="hero-location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Remote, Bangalore"
                  maxLength={100}
                />
              </div>
              <Button type="submit" variant="default" style={{ marginTop: 4 }}>
                Show me opportunities
                <ArrowRight />
              </Button>
            </form>
          </div>

          {/* Arrow */}
          <ArrowRight
            size={28}
            className="text-primary flex-shrink-0 self-center hero-cards-arrow"
            style={{ marginTop: 64 }}
          />

          {/* Right card — sample result */}
          <div className="hero-card">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <p className="section-eyebrow">What you&apos;ll see</p>
              <Badge variant="sample">Sample</Badge>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    display: "grid",
                    placeItems: "center",
                    width: 34,
                    height: 34,
                    borderRadius: "calc(var(--radius) - 8px)",
                    background: "var(--accent)",
                    color: "var(--primary)",
                    flexShrink: 0,
                  }}
                >
                  <Building2 size={20} />
                </span>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 14,
                    fontWeight: 500,
                    lineHeight: 1.4,
                    margin: 0,
                  }}
                >
                  {firstOpportunity.title}
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 6 }}>
                <span
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 7,
                    color: "var(--muted-foreground)",
                    fontSize: 11,
                  }}
                >
                  <MapPin size={12} style={{ marginTop: 2, flexShrink: 0 }} />
                  {firstOpportunity.location}
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 7,
                    color: "var(--muted-foreground)",
                    fontSize: 11,
                  }}
                >
                  <GraduationCap size={12} style={{ marginTop: 2, flexShrink: 0 }} />
                  {firstOpportunity.eligibility}
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 7,
                    color: "var(--muted-foreground)",
                    fontSize: 11,
                  }}
                >
                  <BriefcaseIcon size={12} style={{ marginTop: 2, flexShrink: 0 }} />
                  {firstOpportunity.type}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Third floating card */}
        <div className="hero-floating-card">
          <Badge variant="sample">Demonstration</Badge>
          <p
            style={{
              fontSize: 12,
              color: "var(--muted-foreground)",
              marginTop: 8,
              lineHeight: 1.6,
            }}
          >
            Real listings appear here once they are verified.
          </p>
        </div>

        {/* Popular directions */}
        <div
          style={{
            marginTop: 48,
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <span style={{ fontSize: 12, color: "var(--muted-foreground)", marginRight: 4 }}>
            Popular directions:
          </span>
          <Link to="/opportunities" search={{ type: "Internships" }}>
            <Badge variant="chip">Internships</Badge>
          </Link>
          <Link to="/opportunities" search={{ q: "software" }}>
            <Badge variant="chip">Software development</Badge>
          </Link>
          <Link to="/opportunities" search={{ location: "Remote" }}>
            <Badge variant="chip">Remote</Badge>
          </Link>
        </div>
      </div>
    </section>
  );
}
