import { ShieldCheck, Tag, CheckCircle2 } from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    text: "No invented partners — companies appear only after verification.",
  },
  {
    icon: Tag,
    text: "Every sample is labeled — nothing is presented as a real vacancy.",
  },
  {
    icon: CheckCircle2,
    text: "Listings are published only once their information has been reviewed.",
  },
];

export function HonestyStrip() {
  return (
    <div
      style={{
        paddingBlock: "36px",
        borderBlock: "1px solid var(--border)",
        background: "var(--card)",
      }}
    >
      <div className="shell-width">
        <div className="honesty-strip-row">
          {items.map(({ icon: Icon, text }) => (
            <div key={text} style={{ display: "flex", alignItems: "flex-start", gap: 10, flex: 1 }}>
              <Icon size={18} className="text-primary" style={{ flexShrink: 0, marginTop: 2 }} />
              <span className="text-sm text-muted-foreground">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
