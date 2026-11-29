import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, GraduationCap, CalendarDays, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { OpportunityMonogram } from "@/components/opportunities/opportunity-monogram";
import type { Opportunity } from "@/lib/opportunities";

export function OpportunityCard({
  opportunity,
  tileVariant,
}: {
  opportunity: Opportunity;
  tileVariant?: "sun" | "peach";
}) {
  return (
    <Card
      style={{
        position: "relative",
        transition: "box-shadow 200ms, transform 200ms",
      }}
      className="opp-card-hover"
    >
      <article className="opp-card">
        {/* Row 1: monogram + demo badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 12,
          }}
        >
          <OpportunityMonogram
            company={opportunity.company}
            logo={opportunity.logo}
            size={48}
            variant={tileVariant ?? "sun"}
          />
          <Badge variant="sample">Demonstration</Badge>
        </div>

        {/* Row 2: company caption */}
        <p
          style={{
            fontSize: 11,
            color: "var(--muted-foreground)",
            marginBottom: 6,
            marginTop: 0,
          }}
        >
          {opportunity.company}
        </p>

        {/* Row 3: title link (stretched) */}
        <Link
          to="/opportunities/$id"
          params={{ id: opportunity.id }}
          className="opp-card-link"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 16,
            fontWeight: 500,
            lineHeight: 1.5,
            color: "inherit",
          }}
        >
          {opportunity.title}
        </Link>

        {/* Row 4: type badge */}
        <div style={{ marginTop: 8, marginBottom: 16, display: "inline-flex" }}>
          <Badge variant="chip">{opportunity.type}</Badge>
        </div>

        {/* Row 5: facts */}
        <div>
          <p
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 8,
              fontSize: 11,
              color: "var(--muted-foreground)",
              marginBottom: 6,
              marginTop: 0,
            }}
          >
            <MapPin size={12} style={{ marginTop: 1, flexShrink: 0 }} />
            {opportunity.location}
          </p>
          <p
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 8,
              fontSize: 11,
              color: "var(--muted-foreground)",
              marginBottom: 6,
              marginTop: 0,
            }}
          >
            <GraduationCap size={12} style={{ marginTop: 1, flexShrink: 0 }} />
            {opportunity.eligibility}
          </p>
          <p
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 8,
              fontSize: 11,
              color: "var(--muted-foreground)",
              marginBottom: 0,
              marginTop: 0,
            }}
          >
            <CalendarDays size={12} style={{ marginTop: 1, flexShrink: 0 }} />
            {opportunity.deadline}
          </p>
        </div>

        {/* Row 6: bottom bar */}
        <div
          style={{
            marginTop: "auto",
            paddingTop: 14,
            borderTop: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: 10,
              color: "var(--muted-foreground)",
            }}
          >
            <ShieldCheck size={12} />
            Not verified · sample only
          </span>
          <ArrowUpRight size={16} className="text-primary" aria-hidden="true" />
        </div>
      </article>
    </Card>
  );
}
