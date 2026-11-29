import { BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function PrepBand() {
  return (
    <section
      style={{
        background: "var(--ink)",
        color: "var(--primary-foreground)",
        paddingBlock: "64px",
      }}
    >
      <div className="shell-width">
        <div className="prep-band-row">
          <div>
            <p className="text-eyebrow" style={{ color: "var(--primary)", marginBottom: 12 }}>
              Confidence begins with preparation
            </p>
            <h2 className="text-h2" style={{ color: "var(--primary-foreground)" }}>
              Ready for the conversation that comes
              <br />
              <span className="serif-accent">next.</span>
            </h2>
            <p
              style={{
                color: "oklch(1 0 0 / 0.65)",
                fontSize: 14,
                lineHeight: 1.9,
                marginTop: 16,
                maxWidth: 440,
              }}
            >
              Aptitude, programming, technical, and HR interview preparation.
            </p>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 16,
              flexShrink: 0,
            }}
          >
            <BookOpen size={48} strokeWidth={1.3} className="text-primary" />
            <Badge variant="chip" style={{ marginTop: 4 }}>
              Interview preparation · coming later
            </Badge>
          </div>
        </div>
      </div>
    </section>
  );
}
