import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail, ShieldCheck, Building2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/layout/page-header";
import { publicHead } from "@/lib/public-metadata";
import { BRAND, CONTACT_EMAIL } from "@/lib/brand";

export const Route = createFileRoute("/contact")({
  head: () =>
    publicHead(
      "Contact Us",
      `Contact ${BRAND.name} with questions about opportunities, company listings, or the student career platform.`,
    ),
  component: Contact,
});

const topics = [
  {
    icon: Building2,
    title: "Opportunity questions",
    body: "For real vacancies, use the verified employer contact and official application information provided with the listing.",
  },
  {
    icon: ShieldCheck,
    title: "Company information",
    body: "Company profiles appear only after their information has been reviewed. Reach out to begin the verification process.",
  },
  {
    icon: MessageSquare,
    title: "Platform feedback",
    body: "Found an issue or have a suggestion? We want to hear from you.",
  },
];

function Contact() {
  return (
    <div className="shell-width" style={{ paddingBottom: 80 }}>
      <PageHeader
        eyebrow="Let's connect"
        heading={
          <>
            Contact <span className="serif-accent">us.</span>
          </>
        }
        lead="Questions about opportunities, company information, or the platform?"
      />

      {/* Two-column layout: contact info left, reach-out card right */}
      <div
        className="contact-page-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 48,
          alignItems: "start",
        }}
      >
        {/* Left — topic cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {topics.map(({ icon: Icon, title, body }) => (
            <Card key={title}>
              <CardContent style={{ paddingTop: 20 }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <span
                    style={{
                      display: "grid",
                      placeItems: "center",
                      width: 36,
                      height: 36,
                      borderRadius: "calc(var(--radius) - 8px)",
                      background: "var(--sun)",
                      color: "var(--primary)",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={16} />
                  </span>
                  <div>
                    <h2
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: 14,
                        fontWeight: 600,
                        margin: "0 0 6px",
                      }}
                    >
                      {title}
                    </h2>
                    <p
                      className="text-sm text-muted-foreground"
                      style={{ lineHeight: 1.85, margin: 0 }}
                    >
                      {body}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          <Button variant="link" asChild style={{ alignSelf: "flex-start", padding: 0 }}>
            <Link to="/opportunities" search={{}}>
              Explore opportunities
              <ArrowRight size={15} />
            </Link>
          </Button>
        </div>

        {/* Right — reach-out card (mailto when CONTACT_EMAIL is set, honest message while null) */}
        <div>
          <Card>
            <CardContent style={{ paddingTop: 24, paddingBottom: 24 }}>
              <div
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: 44,
                  height: 44,
                  borderRadius: "calc(var(--radius) - 8px)",
                  background: "var(--sun)",
                  color: "var(--primary)",
                  marginBottom: 16,
                }}
              >
                <Mail size={20} />
              </div>

              {CONTACT_EMAIL === null ? (
                <>
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 18,
                      fontWeight: 600,
                      marginBottom: 10,
                    }}
                  >
                    Contact address coming soon
                  </h2>
                  <p
                    className="text-sm text-muted-foreground"
                    style={{ lineHeight: 1.85, marginBottom: 16 }}
                  >
                    We&apos;re finalising the contact address for {BRAND.name}. Once confirmed, an
                    email link will appear here. No form or personal data is collected in the
                    meantime.
                  </p>
                  <p className="text-sm text-muted-foreground" style={{ lineHeight: 1.85 }}>
                    For now, use the topic guides on the left or browse our current listings.
                  </p>
                </>
              ) : (
                <>
                  <h2
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 18,
                      fontWeight: 600,
                      marginBottom: 10,
                    }}
                  >
                    Send us an email
                  </h2>
                  <p
                    className="text-sm text-muted-foreground"
                    style={{ lineHeight: 1.85, marginBottom: 16 }}
                  >
                    Write to us at{" "}
                    <span style={{ color: "var(--foreground)", fontWeight: 500 }}>
                      {CONTACT_EMAIL}
                    </span>
                    . We aim to respond within two working days.
                  </p>
                  <Button asChild>
                    <a href={`mailto:${CONTACT_EMAIL}`}>
                      <Mail size={15} />
                      Email us
                    </a>
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
