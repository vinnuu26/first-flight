import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Calculator,
  Brain,
  Code2,
  Server,
  Users,
  Building2,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { publicHead } from "@/lib/public-metadata";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/interview-prep")({
  head: () =>
    publicHead(
      "Interview Preparation",
      `Prepare for aptitude tests, logical reasoning, programming rounds, technical interviews, and HR interviews with ${BRAND.name}'s interview preparation guides.`,
    ),
  component: InterviewPrep,
});

const categories = [
  {
    id: "aptitude",
    icon: Calculator,
    title: "Aptitude",
    description:
      "Quantitative ability, number series, percentages, profit & loss, time & work, and speed-distance-time problems — common in placement aptitude rounds.",
    topics: [
      "Quantitative ability",
      "Number systems",
      "Percentages",
      "Time & work",
      "Speed & distance",
    ],
    difficulty: "Beginner–Intermediate",
    questionsCount: "50+ topics",
  },
  {
    id: "logical",
    icon: Brain,
    title: "Logical Reasoning",
    description:
      "Verbal and non-verbal reasoning, syllogisms, blood relations, seating arrangements, and coding-decoding puzzles — standard in aptitude and placement tests.",
    topics: [
      "Syllogisms",
      "Blood relations",
      "Seating arrangement",
      "Coding-decoding",
      "Analogies",
    ],
    difficulty: "Beginner–Intermediate",
    questionsCount: "40+ topics",
  },
  {
    id: "programming",
    icon: Code2,
    title: "Programming Questions",
    description:
      "Data structures, algorithms, arrays, strings, trees, graphs, and dynamic programming. Practice problems commonly asked in coding rounds at top companies.",
    topics: [
      "Arrays & strings",
      "Linked lists",
      "Trees & graphs",
      "Dynamic programming",
      "Sorting & searching",
    ],
    difficulty: "Intermediate–Advanced",
    questionsCount: "100+ problems",
  },
  {
    id: "technical",
    icon: Server,
    title: "Technical Interview",
    description:
      "Core computer science subjects: operating systems, DBMS, computer networks, OOP concepts, and system design fundamentals.",
    topics: [
      "Operating systems",
      "DBMS & SQL",
      "Computer networks",
      "OOP concepts",
      "System design basics",
    ],
    difficulty: "Intermediate–Advanced",
    questionsCount: "60+ topics",
  },
  {
    id: "hr",
    icon: Users,
    title: "HR Interview",
    description:
      "Behavioural questions, 'tell me about yourself', strengths & weaknesses, situational questions, and salary negotiation guidance.",
    topics: [
      "Tell me about yourself",
      "Strengths & weaknesses",
      "Situational questions",
      "Career goals",
      "Salary discussion",
    ],
    difficulty: "Beginner",
    questionsCount: "30+ questions",
  },
  {
    id: "company",
    icon: Building2,
    title: "Company Preparation",
    description:
      "Interview patterns, frequently asked questions, and selection process breakdowns for well-known companies — based on publicly reported interview experiences.",
    topics: [
      "Company-wise patterns",
      "Frequently asked questions",
      "Interview tips",
      "Process breakdown",
    ],
    difficulty: "Varies by company",
    questionsCount: "Multiple companies",
  },
];

const stats = [
  { icon: BookOpen, value: "280+", label: "Practice topics" },
  { icon: CheckCircle2, value: "6", label: "Preparation categories" },
  { icon: TrendingUp, value: "Free", label: "For all students" },
  { icon: Clock, value: "Self-paced", label: "Learn at your pace" },
];

function InterviewPrep() {
  return (
    <div>
      {/* Hero band */}
      <section className="prep-hero">
        <div className="shell-width prep-hero-inner">
          <div>
            <p className="section-eyebrow">
              <BookOpen size={13} />
              Confidence begins with preparation
            </p>
            <h1 className="prep-hero-title">Interview Preparation</h1>
            <p className="prep-hero-desc">
              Aptitude, reasoning, programming, technical, and HR — everything you need to walk into
              an interview ready.
            </p>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="prep-stats-strip">
        <div className="shell-width prep-stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="prep-stat">
              <s.icon size={22} />
              <span className="prep-stat-value">{s.value}</span>
              <span className="prep-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Category cards */}
      <section className="content-band">
        <div className="shell-width">
          <div className="section-header">
            <div>
              <p className="section-eyebrow">Choose your focus</p>
              <h2>Preparation categories</h2>
            </div>
          </div>

          <div className="prep-grid">
            {categories.map((cat) => (
              <article key={cat.id} className="prep-card">
                <div className="prep-card-header">
                  <span className="prep-icon">
                    <cat.icon size={22} />
                  </span>
                  <div>
                    <h3>{cat.title}</h3>
                    <span className="prep-meta">{cat.difficulty}</span>
                  </div>
                </div>

                <p className="prep-desc">{cat.description}</p>

                <div className="prep-topics">
                  <p className="prep-topics-label">Topics covered</p>
                  <ul>
                    {cat.topics.map((t) => (
                      <li key={t}>
                        <CheckCircle2 size={12} />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="prep-card-footer">
                  <span className="type-badge">{cat.questionsCount}</span>
                  <Button size="sm" variant="outline" disabled>
                    Coming soon
                  </Button>
                </div>
              </article>
            ))}
          </div>

          <div className="prep-coming-soon">
            <p>
              Full practice question banks, timers, and performance tracking are in development. The
              topics above outline what will be covered.
            </p>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="preparation-band">
        <div className="shell-width preparation-inner">
          <div>
            <p className="section-eyebrow">Your next step</p>
            <h2>Opportunities are waiting.</h2>
            <p>Explore internships, placements, hackathons, and more while you prepare.</p>
            <Button asChild className="mt-6">
              <Link to="/opportunities" search={{}}>
                Explore opportunities
                <ArrowRight size={15} />
              </Link>
            </Button>
          </div>
          <div className="preparation-aside">
            <BookOpen size={48} strokeWidth={1.3} />
            <span className="type-badge">Interview preparation · active development</span>
          </div>
        </div>
      </section>
    </div>
  );
}
