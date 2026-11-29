import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/hero";
import { HonestyStrip } from "@/components/home/honesty-strip";
import { Categories } from "@/components/home/categories";
import { LatestOpportunities } from "@/components/home/latest-opportunities";
import { HowItWorks } from "@/components/home/how-it-works";
import { CompaniesTeaser } from "@/components/home/companies-teaser";
import { ToolkitPreview } from "@/components/home/toolkit-preview";
import { PrepBand } from "@/components/home/prep-band";
import { FinalCta } from "@/components/home/final-cta";
import { publicHead } from "@/lib/public-metadata";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/")({
  head: () =>
    publicHead(
      BRAND.tagline,
      "Discover opportunities, build your skills, and prepare for your dream career — all in one place.",
    ),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <HonestyStrip />
      <Categories />
      <LatestOpportunities />
      <HowItWorks />
      <CompaniesTeaser />
      <ToolkitPreview />
      <PrepBand />
      <FinalCta />
    </main>
  );
}
