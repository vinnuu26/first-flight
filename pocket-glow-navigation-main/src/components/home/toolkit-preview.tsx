import { FileText, Target, MessageCircle, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const tools = [
  {
    icon: FileText,
    title: "Resume analyzer",
    description: "Structured feedback on your resume and areas to improve.",
  },
  {
    icon: Target,
    title: "Skill gap analyzer",
    description: "Understand the skills to develop for your chosen direction.",
  },
  {
    icon: MessageCircle,
    title: "CareerMate AI",
    description: "Guidance for career planning, preparation, and development.",
  },
];

export function ToolkitPreview() {
  return (
    <section style={{ paddingBlock: "60px", background: "var(--background)" }}>
      <div className="shell-width">
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 16,
            flexWrap: "wrap",
            marginBottom: 12,
          }}
        >
          <div>
            <p className="text-eyebrow text-primary" style={{ marginBottom: 8 }}>
              <Sparkles size={13} style={{ display: "inline", marginRight: 6 }} />A little guidance
            </p>
            <h2 className="text-h2">Meet your future career toolkit</h2>
          </div>
          <Badge variant="chip">Coming in a later phase</Badge>
        </div>

        <p className="text-sm text-muted-foreground" style={{ marginBottom: 28, lineHeight: 1.8 }}>
          AI career tools are not available yet. Suggestions will be identified as AI-generated and
          will never guarantee selection.
        </p>

        <div className="toolkit-grid">
          {tools.map(({ icon: Icon, title, description }) => (
            <Card key={title}>
              <CardHeader style={{ paddingBottom: 8 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 12,
                  }}
                >
                  <span
                    style={{
                      display: "grid",
                      placeItems: "center",
                      width: 44,
                      height: 44,
                      borderRadius: "calc(var(--radius) - 8px)",
                      background: "var(--accent)",
                      color: "var(--primary)",
                    }}
                  >
                    <Icon size={20} />
                  </span>
                  <Badge variant="chip">Coming later</Badge>
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 15,
                    fontWeight: 600,
                    margin: 0,
                  }}
                >
                  {title}
                </p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground" style={{ lineHeight: 1.75 }}>
                  {description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
