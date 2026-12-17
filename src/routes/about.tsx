import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, GraduationCap, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { publicHead } from "@/lib/public-metadata";

export const Route = createFileRoute("/about")({
  head: () =>
    publicHead(
      "About Us",
      "Firstlight is a campus career platform centered on recruitment history, preparation, and trustworthy information.",
    ),
  component: About,
});

function About() {
  return (
    <div className="shell-width page-content">
      <div className="page-heading">
        <p className="section-eyebrow">About Firstlight</p>
        <h1>Know the process. Prepare with purpose.</h1>
        <p>A student-centered place for campus recruitment intelligence and career preparation.</p>
      </div>

      <section className="editorial-section">
        <div>
          <p className="section-eyebrow">Our purpose</p>
          <h2>
            Understand the process.
            <br />
            Prepare with context.
          </h2>
        </div>
        <div>
          <p>
            Firstlight organizes institution-specific recruitment history, eligibility, selection
            stages, and preparation into one student-focused experience.
          </p>
          <p>
            Our approach is simple: distinguish verified institutional information from educational
            examples and make the next step easier to understand.
          </p>
          <Button variant="link" asChild>
            <Link to="/opportunities" search={{}}>
              Explore opportunities <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      <div className="principle-grid">
        {[
          {
            icon: GraduationCap,
            title: "Student-centered",
            text: "Career preparation grounded in a student's institution.",
          },
          {
            icon: ShieldCheck,
            title: "Trust comes first",
            text: "No invented partnerships, placement numbers, or job guarantees.",
          },
          {
            icon: Compass,
            title: "A clearer direction",
            text: "Historical processes and opportunities, with evidence and context.",
          },
        ].map((item) => (
          <div key={item.title} className="principle">
            <item.icon size={24} />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
