import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, ShieldCheck, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import campusImage from "@/assets/campus-welcome.png.asset.json";
import { PageHeader } from "@/components/layout/page-header";
import { publicHead } from "@/lib/public-metadata";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/about")({
  head: () =>
    publicHead(
      "About Us",
      `${BRAND.name} is a student career platform centered on opportunities, skill development, preparation, and trustworthy information.`,
    ),
  component: About,
});

const principles = [
  {
    num: "01",
    icon: GraduationCap,
    title: "Student-centered",
    text: "Career discovery built around students and their ambitions.",
  },
  {
    num: "02",
    icon: ShieldCheck,
    title: "Trust comes first",
    text: "No invented partnerships, placement numbers, or job guarantees.",
  },
  {
    num: "03",
    icon: Compass,
    title: "A clearer direction",
    text: "Opportunities and preparation, with room to grow.",
  },
];

function About() {
  return (
    <div className="shell-width" style={{ paddingBottom: 80 }}>
      <PageHeader
        eyebrow={`About ${BRAND.name}`}
        heading={
          <>
            Your future, <span className="serif-accent">in focus.</span>
          </>
        }
        lead="A student-centered place for career discovery and preparation."
      />

      {/* Campus image */}
      <figure
        style={{
          margin: "0 0 48px",
          borderRadius: "1rem",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/*
          Image notes:
          - The asset is 2.8 MB PNG stored on the Lovable CDN.
          - No local binary exists in this repo; compression requires a Lovable
            asset upload from the editor (use the Lovable asset uploader to replace
            campus-welcome.png with a WebP at ≤200 KB, then update campus-welcome.png.asset.json).
          - Current mitigations: loading="lazy", decoding="async", fetchPriority="low",
            explicit width/height for CLS prevention, clamp height so only the
            displayed portion is decoded.
        */}
        <img
          src={campusImage.url}
          alt="Illustrative tree-lined university campus with a sunlit walkway"
          width={1200}
          height={400}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          style={{
            width: "100%",
            height: "clamp(200px, 30vw, 400px)",
            objectFit: "cover",
            display: "block",
          }}
        />
        <figcaption
          style={{
            position: "absolute",
            bottom: 10,
            right: 12,
            fontSize: 10,
            padding: "4px 8px",
            background: "var(--card)",
            color: "var(--muted-foreground)",
            borderRadius: 4,
          }}
        >
          Illustrative image
        </figcaption>
      </figure>

      {/* Editorial two-column section */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "start",
          marginBottom: 56,
        }}
        className="about-editorial"
      >
        <div>
          <p className="text-eyebrow text-primary" style={{ marginBottom: 10 }}>
            Our purpose
          </p>
          <h2 className="text-h2" style={{ lineHeight: 1.2 }}>
            {BRAND.tagline.split(". ").map((line, i, arr) => (
              <span key={i}>
                {i === 2 ? (
                  <>
                    <span className="serif-accent">{line}</span>
                    {i < arr.length - 1 ? ". " : ""}
                  </>
                ) : (
                  <>
                    {line}
                    {i < arr.length - 1 ? ". " : ""}
                  </>
                )}
                {i < arr.length - 1 && <br />}
              </span>
            ))}
          </h2>
        </div>
        <div>
          <p className="text-sm text-muted-foreground" style={{ lineHeight: 2, marginBottom: 16 }}>
            {BRAND.name} brings career opportunities, skill development, and interview preparation
            into one student-focused experience.
          </p>
          <p className="text-sm text-muted-foreground" style={{ lineHeight: 2, marginBottom: 24 }}>
            Our approach is simple: put students first, distinguish verified information from
            educational examples, and make the next step easier to understand.
          </p>
          <Button variant="outline" asChild>
            <Link to="/opportunities" search={{}}>
              Explore opportunities
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      {/* Principles */}
      <section
        style={{
          borderTop: "1px solid var(--border)",
          paddingTop: 48,
          marginBottom: 56,
        }}
      >
        <p className="text-eyebrow text-primary" style={{ marginBottom: 32 }}>
          What guides us
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 40,
          }}
          className="about-principles"
        >
          {principles.map(({ num, icon: Icon, title, text }) => (
            <div key={title}>
              <span
                className="text-h2 serif-accent text-primary"
                style={{ display: "block", marginBottom: 16 }}
              >
                {num}
              </span>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 10,
                }}
              >
                <Icon size={18} style={{ color: "var(--primary)", flexShrink: 0 }} />
                <h3 className="text-h3">{title}</h3>
              </div>
              <p className="text-sm text-muted-foreground" style={{ lineHeight: 1.85 }}>
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          padding: "48px 24px",
          background: "var(--peach)",
          borderRadius: "1rem",
          border: "1px solid var(--border)",
        }}
      >
        <h2 className="text-h2" style={{ marginBottom: 12 }}>
          Ready to explore?
        </h2>
        <p
          className="text-sm text-muted-foreground"
          style={{ maxWidth: 400, marginBottom: 24, lineHeight: 1.85 }}
        >
          Browse our current demonstration listings while verified opportunities are prepared.
        </p>
        <Button asChild size="lg">
          <Link to="/opportunities" search={{}}>
            Explore opportunities
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  );
}
