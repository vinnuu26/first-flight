import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpenCheck,
  Building2,
  ClipboardCheck,
  Compass,
  FileSearch,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { OpportunityCard } from "@/components/opportunity-card";
import { sampleOpportunityRepository } from "@/lib/opportunities";
import { publicHead } from "@/lib/public-metadata";

export const Route = createFileRoute("/")({
  head: () =>
    publicHead(
      "Know the process. Prepare with purpose.",
      "Explore institution-specific recruitment history, eligibility, selection stages, and preparation for students.",
    ),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="firstlight-hero" aria-labelledby="welcome-title">
        <div className="shell-width firstlight-hero-inner">
          <p className="welcome-eyebrow">
            <Sparkles size={14} /> Campus placement intelligence
          </p>
          <h1 id="welcome-title" className="text-display">
            Know the process.
            <br />
            <span className="serif-accent">Prepare with purpose.</span>
          </h1>
          <p className="hero-description">
            Understand how campus recruitment works at your institution: the companies that visited,
            the roles they offered, the criteria they used, and the stages students prepared for.
          </p>
          <div className="hero-actions">
            <Button size="lg" asChild>
              <Link to="/companies">
                Explore company history
                <ArrowRight />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/opportunities" search={{}}>
                Browse opportunities
              </Link>
            </Button>
          </div>
          <p className="hero-note">
            <ShieldCheck size={16} /> No verified institutional records are published yet.
          </p>
        </div>
      </section>

      <section className="content-band" aria-labelledby="how-title">
        <div className="shell-width">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">A clearer path</p>
              <h2 id="how-title">Recruitment context, in one place</h2>
            </div>
            <p className="section-description">
              Firstlight brings historical records and preparation together so students can make
              their next step with context.
            </p>
          </div>
          <div className="steps-grid">
            {[
              {
                icon: Building2,
                title: "Explore campus history",
                text: "See which companies visited and what roles were recorded for each academic year.",
              },
              {
                icon: FileSearch,
                title: "Understand the process",
                text: "Review eligibility criteria and selection stages when verified drive records become available.",
              },
              {
                icon: ClipboardCheck,
                title: "Prepare with purpose",
                text: "Connect preparation to approved rounds and student experiences, not generic claims.",
              },
            ].map((step, index) => (
              <article className="step" key={step.title}>
                <span className="step-number">0{index + 1}</span>
                <step.icon size={22} aria-hidden="true" />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-band band-tinted" aria-labelledby="companies-title">
        <div className="shell-width">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">Institution-specific intelligence</p>
              <h2 id="companies-title">Company visits, roles, and eligibility</h2>
            </div>
            <Button variant="link" asChild>
              <Link to="/companies">
                Company directory
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="company-empty">
            <Building2 size={28} aria-hidden="true" />
            <div>
              <h3>No verified company records yet</h3>
              <p>
                Company profiles and historical drives will appear after the institution supplies
                and approves their sources.
              </p>
            </div>
            <ShieldCheck size={22} aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="content-band" aria-labelledby="insights-title">
        <div className="shell-width">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">Evidence before numbers</p>
              <h2 id="insights-title">Placement insights with clear sources</h2>
            </div>
            <a className="text-link" href="/placement-insights">
              Explore insights
              <ArrowRight size={16} />
            </a>
          </div>
          <div className="insight-preview">
            <Badge variant="outline">No verified records</Badge>
            <p>
              There are no approved institutional records to summarize. Firstlight will show a
              metric only when its source, period, and definition are available.
            </p>
          </div>
        </div>
      </section>

      <section className="content-band band-tinted" aria-labelledby="experience-title">
        <div className="shell-width editorial-preview">
          <div>
            <p className="section-eyebrow">Senior knowledge, responsibly shared</p>
            <h2 id="experience-title">Learn from approved experiences</h2>
            <p>
              Individual accounts can help students prepare, but each experience is moderated and
              does not guarantee a future process will be the same.
            </p>
          </div>
          <div className="preview-aside">
            <BookOpenCheck size={34} aria-hidden="true" />
            <a href="/interview-experiences">
              Browse interview experiences
              <ArrowRight size={16} />
            </a>
            <p>No approved experiences are available yet.</p>
          </div>
        </div>
      </section>

      <section className="content-band" aria-labelledby="prep-title">
        <div className="shell-width editorial-preview">
          <div>
            <p className="section-eyebrow">Preparation grounded in evidence</p>
            <h2 id="prep-title">A checklist connected to the real process</h2>
            <p>
              Preparation guides will point to approved selection stages and experiences so students
              can see why each topic is recommended.
            </p>
          </div>
          <div className="preview-aside">
            <ClipboardCheck size={34} aria-hidden="true" />
            <a href="/preparation">
              Visit the preparation hub
              <ArrowRight size={16} />
            </a>
            <p>Preparation content will be added with approved source records.</p>
          </div>
        </div>
      </section>

      <section className="content-band band-tinted" aria-labelledby="opportunities-title">
        <div className="shell-width">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">Current opportunities</p>
              <h2 id="opportunities-title">Only approved listings can invite applications</h2>
            </div>
            <Button variant="link" asChild>
              <Link to="/opportunities" search={{}}>
                Browse listings
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="demo-notice">
            <Badge variant="sample">Demonstration</Badge>
            <p>
              These are educational examples only. They are not real vacancies, have no application
              links, and do not accept applications.
            </p>
          </div>
          <div className="opportunity-grid">
            {sampleOpportunityRepository.list().map((item) => (
              <OpportunityCard key={item.id} opportunity={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="content-band trust-band" aria-labelledby="trust-title">
        <div className="shell-width trust-inner">
          <ShieldCheck size={28} aria-hidden="true" />
          <div>
            <p className="section-eyebrow">Trust and provenance</p>
            <h2 id="trust-title">Know what is verified, pending, or a sample</h2>
            <p>
              Historical eligibility is shown with its year. Unknown values stay unknown. Recruiter
              submissions require placement administrator review before publication.
            </p>
          </div>
          <a href="/about">
            How Firstlight works
            <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section className="preparation-band" aria-labelledby="contribute-title">
        <div className="shell-width preparation-inner">
          <div>
            <p className="section-eyebrow">For students and contributors</p>
            <h2 id="contribute-title">Build a clearer picture of campus recruitment.</h2>
            <p>
              Browse the public examples now. Secure submissions and moderation will open when the
              institution configures the required services.
            </p>
          </div>
          <div className="preparation-aside">
            <Compass size={38} strokeWidth={1.4} />
            <a href="/interview-experiences">
              Explore the experience library
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
