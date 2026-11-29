import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OpportunityCard } from "@/components/opportunity-card";
import { demonstrationOpportunities } from "@/lib/opportunities";
import { Reveal } from "./reveal";

const featured = demonstrationOpportunities.slice(0, 3);

export function LatestOpportunities() {
  return (
    <section
      style={{
        paddingBlock: "60px",
        background: "var(--peach)",
        borderBlock: "1px solid var(--border)",
      }}
    >
      <div className="shell-width">
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 16,
            flexWrap: "wrap",
            marginBottom: 8,
          }}
        >
          <div>
            <p className="section-eyebrow">Find your next chapter</p>
            <h2 className="text-h2">Latest opportunities</h2>
          </div>
          <Button variant="link" asChild>
            <Link to="/opportunities" search={{}}>
              View all
              <ArrowRight />
            </Link>
          </Button>
        </div>
        <p className="text-sm text-muted-foreground" style={{ marginBottom: 24 }}>
          Educational demonstrations only — not real vacancies or open applications.
        </p>
        <Reveal>
          <div className="home-latest-grid">
            {featured.map((item) => (
              <OpportunityCard key={item.id} opportunity={item} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
