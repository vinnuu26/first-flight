import { createFileRoute, Link } from "@tanstack/react-router";
import { ChartNoAxesCombined, ShieldCheck } from "lucide-react";
import { publicHead } from "@/lib/public-metadata";

export const Route = createFileRoute("/placement-insights")({
  head: () => publicHead("Placement insights", "Transparent institution-specific placement insights with clear sources and definitions."),
  component: PlacementInsights,
});

function PlacementInsights() {
  return (
    <div className="shell-width page-content">
      <div className="page-heading"><p className="section-eyebrow">Evidence-led analytics</p><h1>Placement insights</h1><p>Explore verified campus recruitment patterns by academic year when approved institutional data is available.</p></div>
      <section className="empty-state" aria-labelledby="insights-empty-title">
        <ChartNoAxesCombined size={38} aria-hidden="true" />
        <h2 id="insights-empty-title">No approved records to summarize yet</h2>
        <p>There are no verified drives or outcome records to display. Firstlight will not fill missing values with zero or publish a chart without a source and metric definition.</p>
        <div className="trust-note"><ShieldCheck size={18} /><p>Aggregate outcomes require institutional approval and privacy review.</p></div>
        <Link to="/companies">Explore company directory</Link>
      </section>
    </div>
  );
}
