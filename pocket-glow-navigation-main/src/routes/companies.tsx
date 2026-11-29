import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { publicHead } from "@/lib/public-metadata";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/companies")({
  head: () =>
    publicHead(
      "Companies",
      `Verified company information on ${BRAND.name}. No company partnerships are claimed without verification.`,
    ),
  component: Companies,
});

function Companies() {
  return (
    <div className="shell-width" style={{ paddingBottom: 80 }}>
      <PageHeader
        eyebrow="Organizations"
        heading={
          <>
            Verified companies, <span className="serif-accent">in time.</span>
          </>
        }
        lead="No partnerships are currently claimed. Company profiles appear once their information has been reviewed — no logos, no unverified claims."
        actions={
          <Button asChild>
            <Link to="/opportunities" search={{}}>
              Explore opportunities
              <ArrowRight />
            </Link>
          </Button>
        }
      />

      {/* Editorial empty state */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          padding: "56px 24px",
          gap: 16,
        }}
      >
        {/* Sun-arc motif */}
        <svg
          aria-hidden="true"
          width="140"
          height="70"
          viewBox="0 0 140 70"
          style={{ marginBottom: 8 }}
        >
          {[24, 40, 56].map((r) => (
            <path
              key={r}
              d={`M ${70 - r} 70 A ${r} ${r} 0 0 1 ${70 + r} 70`}
              fill="none"
              stroke="var(--sun)"
              strokeOpacity="0.65"
              strokeWidth="2"
            />
          ))}
          <rect x="58" y="58" width="24" height="12" rx="2" fill="var(--sun)" opacity="0.4" />
          <rect x="84" y="62" width="16" height="8" rx="2" fill="var(--sun)" opacity="0.4" />
        </svg>

        <h2 className="text-h2">No verified companies yet</h2>
        <p className="text-sm text-muted-foreground" style={{ maxWidth: 480, lineHeight: 1.85 }}>
          Company profiles will appear here once their information has been reviewed. No company
          partnerships are currently claimed.
        </p>
        <Button asChild variant="outline" style={{ marginTop: 4 }}>
          <Link to="/opportunities" search={{}}>
            Browse demonstrations
            <ArrowRight />
          </Link>
        </Button>
      </div>

      {/* What a verified profile will include */}
      <section style={{ marginTop: 24, borderTop: "1px solid var(--border)", paddingTop: 40 }}>
        <p className="text-eyebrow text-primary" style={{ marginBottom: 8 }}>
          What to expect
        </p>
        <h2 className="text-h3" style={{ marginBottom: 24 }}>
          What a verified profile will include
        </h2>

        <Card style={{ maxWidth: 520 }}>
          <CardContent style={{ paddingTop: 24 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 16,
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: 15,
                  margin: 0,
                }}
              >
                Sample Company Name
              </p>
              <Badge variant="sample">Sample</Badge>
            </div>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {[
                "Company overview and sector",
                "Open verified listings",
                "Verification confirmation and source",
              ].map((item) => (
                <li
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontSize: 13,
                    color: "var(--muted-foreground)",
                  }}
                >
                  <ShieldCheck size={14} style={{ color: "var(--primary)", flexShrink: 0 }} />
                  {item}
                </li>
              ))}
            </ul>
            <p
              style={{
                marginTop: 16,
                fontSize: 11,
                color: "var(--muted-foreground)",
                lineHeight: 1.6,
              }}
            >
              Placeholder only — no real company is represented here.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Trust note */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: 10,
          marginTop: 40,
          padding: "14px 16px",
          borderRadius: "calc(var(--radius) - 8px)",
          background: "color-mix(in oklch, var(--sun) 15%, var(--card))",
          border: "1px solid var(--border)",
          maxWidth: 600,
        }}
      >
        <ShieldCheck size={16} style={{ color: "var(--primary)", flexShrink: 0, marginTop: 2 }} />
        <p style={{ fontSize: 13, color: "var(--muted-foreground)", lineHeight: 1.75, margin: 0 }}>
          Verified information. Clear sources. No unsubstantiated placement claims.
        </p>
      </div>
    </div>
  );
}
