import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, CalendarDays, GraduationCap, Banknote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { OpportunityCard } from "@/components/opportunity-card";
import { OpportunityMonogram } from "@/components/opportunities/opportunity-monogram";
import { demonstrationOpportunities } from "@/lib/opportunities";
import { publicHead } from "@/lib/public-metadata";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/opportunities/$id")({
  head: ({ params }) => {
    const item = demonstrationOpportunities.find((o) => o.id === params.id);
    return publicHead(
      item ? `${item.title} — Demonstration` : "Opportunity unavailable",
      item
        ? `Educational sample of ${item.title}. Not a real vacancy; no applications are accepted.`
        : `This opportunity is not available on ${BRAND.name}.`,
    );
  },
  pendingComponent: DetailPending,
  component: OpportunityDetails,
});

function DetailPending() {
  return (
    <div className="shell-width" style={{ paddingBlock: "58px 80px", minHeight: "65svh" }}>
      <Skeleton style={{ width: 200, height: 20, marginBottom: 20 }} />
      <div className="opp-detail-grid">
        <div>
          <Skeleton style={{ width: "100%", height: 180 }} />
        </div>
        <Skeleton style={{ width: "100%", height: 300 }} />
      </div>
    </div>
  );
}

function SunArcs() {
  return (
    <svg
      aria-hidden="true"
      width="120"
      height="60"
      viewBox="0 0 120 60"
      style={{ marginBottom: 16 }}
    >
      {[20, 35, 50].map((r) => (
        <path
          key={r}
          d={`M ${60 - r} 60 A ${r} ${r} 0 0 1 ${60 + r} 60`}
          fill="none"
          stroke="var(--sun)"
          strokeOpacity="0.6"
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}

function OpportunityDetails() {
  const { id } = Route.useParams();
  const opportunity = demonstrationOpportunities.find((o) => o.id === id);

  if (!opportunity) {
    return (
      <div className="shell-width" style={{ paddingBlock: "58px 80px", minHeight: "65svh" }}>
        <div className="opp-empty" style={{ minHeight: "50svh" }}>
          <SunArcs />
          <h1 className="text-h3">Opportunity unavailable</h1>
          <p className="text-sm text-muted-foreground">This listing could not be found.</p>
          <Button asChild>
            <Link to="/opportunities" search={{}}>
              Explore opportunities
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="shell-width" style={{ paddingBlock: "58px 80px", minHeight: "65svh" }}>
      {/* Breadcrumb */}
      <Breadcrumb style={{ marginBottom: 20 }}>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/opportunities" search={{}}>
                Opportunities
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{opportunity.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Detail header */}
      <div className="opp-detail-header">
        <OpportunityMonogram company={opportunity.company} logo={opportunity.logo} size={64} />
        <div>
          <p style={{ fontSize: 12, color: "var(--muted-foreground)", marginBottom: 4 }}>
            {opportunity.company}
          </p>
          <h1 className="text-h1" style={{ marginBottom: 8 }}>
            {opportunity.title}
          </h1>
          <div
            style={{
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <Badge variant="chip">{opportunity.type}</Badge>
            <Badge variant="sample">Demonstration</Badge>
          </div>
        </div>
      </div>

      {/* Full-width alert */}
      <Alert style={{ marginBottom: 28 }}>
        <AlertTitle>Educational example — not a verified vacancy</AlertTitle>
        <AlertDescription>
          This listing is an educational demonstration. No employer partnership or open application
          is implied. Verified listings will carry a confirmed official link and deadline.
        </AlertDescription>
      </Alert>

      {/* Two-column layout */}
      <div className="opp-detail-grid">
        {/* Left column */}
        <div className="opp-detail-body">
          <h2 className="text-h3" style={{ marginBottom: 12 }}>
            About this opportunity
          </h2>
          <p className="text-sm text-muted-foreground" style={{ lineHeight: 2 }}>
            {opportunity.description}
          </p>

          <h2 className="text-h3" style={{ margin: "28px 0 12px" }}>
            Skills highlighted
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {opportunity.skills.map((skill) => (
              <Badge key={skill} variant="chip">
                {skill}
              </Badge>
            ))}
          </div>

          {opportunity.selectionRounds && opportunity.selectionRounds.length > 0 && (
            <>
              <h2 className="text-h3" style={{ margin: "28px 0 12px" }}>
                Typical selection process
              </h2>
              <ol className="opp-rounds">
                {opportunity.selectionRounds.map((round, i) => (
                  <li key={round} className="opp-round-item">
                    <span className="opp-round-number text-eyebrow text-primary">0{i + 1}</span>
                    <span className="text-sm">{round}</span>
                  </li>
                ))}
              </ol>
            </>
          )}

          <h2 className="text-h3" style={{ margin: "28px 0 12px" }}>
            Application information
          </h2>
          <div className="opp-no-apply-panel">
            <p className="text-sm text-muted-foreground" style={{ lineHeight: 1.9 }}>
              Applications are not available for demonstration listings. Real verified listings will
              include an administrator-confirmed official application link and closing deadline.
            </p>
          </div>
        </div>

        {/* Right sidebar */}
        <aside className="opp-detail-aside">
          <Card style={{ padding: 24, position: "sticky", top: 100 }}>
            <h2 className="text-h3" style={{ marginBottom: 16 }}>
              At a glance
            </h2>
            <dl className="opp-glance-list">
              <div className="opp-glance-row">
                <dt>
                  <MapPin size={14} /> Location
                </dt>
                <dd>{opportunity.location}</dd>
              </div>
              <div className="opp-glance-row">
                <dt>
                  <GraduationCap size={14} /> Eligibility
                </dt>
                <dd>{opportunity.eligibility}</dd>
              </div>
              {opportunity.stipend && (
                <div className="opp-glance-row">
                  <dt>
                    <Banknote size={14} /> Stipend
                  </dt>
                  <dd>{opportunity.stipend}</dd>
                </div>
              )}
              <div className="opp-glance-row">
                <dt>
                  <CalendarDays size={14} /> Deadline
                </dt>
                <dd>{opportunity.deadline}</dd>
              </div>
              <div className="opp-glance-row">
                <dt>Verification</dt>
                <dd style={{ color: "var(--muted-foreground)" }}>Not verified — sample only</dd>
              </div>
            </dl>
          </Card>
        </aside>
      </div>

      {/* Other samples */}
      <section style={{ marginTop: 48, borderTop: "1px solid var(--border)", paddingTop: 32 }}>
        <h2 className="text-h3" style={{ marginBottom: 20 }}>
          Other samples
        </h2>
        <div className="opp-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
          {demonstrationOpportunities
            .filter((o) => o.id !== opportunity.id)
            .slice(0, 2)
            .map((o, i) => (
              <OpportunityCard key={o.id} opportunity={o} tileVariant={i === 0 ? "sun" : "peach"} />
            ))}
        </div>
      </section>
    </div>
  );
}
