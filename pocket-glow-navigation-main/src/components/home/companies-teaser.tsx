import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CompaniesTeaser() {
  return (
    <section
      style={{
        background: "var(--peach)",
        borderBlock: "1px solid var(--border)",
        paddingBlock: "52px",
      }}
    >
      <div className="shell-width">
        <div className="companies-teaser-row">
          <div>
            <p className="text-eyebrow text-primary" style={{ marginBottom: 8 }}>
              Organizations, with confidence
            </p>
            <h2 className="text-h2" style={{ marginBottom: 16 }}>
              Verified companies, in time.
            </h2>
            <p className="text-sm text-muted-foreground" style={{ lineHeight: 1.8, maxWidth: 520 }}>
              No partnerships are currently claimed. Company profiles appear once their information
              has been reviewed — no logos, no unverified claims.
            </p>
          </div>
          <div style={{ flexShrink: 0 }}>
            <Button asChild>
              <Link to="/companies">
                View companies
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
