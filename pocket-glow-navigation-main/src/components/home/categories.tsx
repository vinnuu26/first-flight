import { Link } from "@tanstack/react-router";
import {
  BriefcaseBusiness,
  GraduationCap,
  Building2,
  Globe,
  Presentation,
  Code,
  CalendarDays,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { opportunityTypes } from "@/lib/opportunities";

const iconMap = [
  BriefcaseBusiness,
  GraduationCap,
  Building2,
  Globe,
  Presentation,
  Code,
  CalendarDays,
  BookOpen,
] as const;

export function Categories() {
  return (
    <section style={{ paddingBlock: "56px", background: "var(--background)" }}>
      <div className="shell-width">
        <p className="text-eyebrow text-primary">Explore by category</p>
        <h2 className="text-h2" style={{ marginTop: 8, marginBottom: 24 }}>
          More than one way forward
        </h2>
        <div className="home-category-grid">
          {opportunityTypes.map((type, index) => {
            const Icon = iconMap[index] ?? BriefcaseBusiness;
            const isWide = index === 0 || index === 4;
            return (
              <Link
                key={type}
                to="/opportunities"
                search={{ type }}
                className="home-category-tile"
                data-wide={isWide ? "true" : undefined}
              >
                <Icon size={22} className="text-primary" style={{ flexShrink: 0 }} />
                <span>{type}</span>
                <ArrowRight
                  size={15}
                  style={{ marginLeft: "auto", color: "var(--muted-foreground)" }}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
