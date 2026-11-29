import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Bookmark,
  FileText,
  Bell,
  TrendingUp,
  Briefcase,
  GraduationCap,
  ArrowRight,
  UserCircle,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { publicHead } from "@/lib/public-metadata";
import { BRAND } from "@/lib/brand";

export const Route = createFileRoute("/dashboard")({
  head: () =>
    publicHead(
      "Student Dashboard",
      `Your personalised ${BRAND.name} dashboard — saved opportunities, application tracker, notifications, and career progress.`,
    ),
  component: Dashboard,
});

// Authentication is not yet configured.
// Once Supabase auth is connected, replace this constant with the actual
// session check (e.g. useSession() from a Supabase context hook).
const isAuthenticated = false;

const dashboardFeatures = [
  {
    icon: Bookmark,
    title: "Saved opportunities",
    description:
      "Bookmark internships, placements, hackathons, and events so you can revisit them anytime.",
  },
  {
    icon: FileText,
    title: "Application tracker",
    description:
      "Track every application — applied, in review, interview scheduled, offer received — in one place.",
  },
  {
    icon: Bell,
    title: "Notifications",
    description:
      "Get notified when new opportunities match your profile, deadlines approach, or your applications are updated.",
  },
  {
    icon: TrendingUp,
    title: "Career progress",
    description:
      "See how your profile completeness, skill set, and preparation level compare to what employers are looking for.",
  },
  {
    icon: UserCircle,
    title: "Student profile",
    description:
      "Build your profile with education, skills, and a resume — the foundation for personalised opportunity matching.",
  },
  {
    icon: Briefcase,
    title: "Personalised matches",
    description:
      "Opportunities matched to your branch, year, and skills surface first so you don't miss what matters most.",
  },
];

function Dashboard() {
  if (!isAuthenticated) {
    return (
      <div className="shell-width" style={{ paddingBlock: "58px 80px", minHeight: "65svh" }}>
        <div className="auth-gate">
          <span className="auth-gate-icon">
            <Lock size={32} />
          </span>
          <div>
            <p className="section-eyebrow">Student dashboard</p>
            <h1>Your career hub, personalised.</h1>
            <p className="auth-gate-desc">
              Create a free account or sign in to access your dashboard, saved opportunities,
              application tracker, and personalised matches.
            </p>
            <div className="auth-gate-actions">
              <Button size="lg" asChild>
                <Link to="/register">
                  <GraduationCap size={16} />
                  Create free account
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/login">Sign in</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="section-header" style={{ marginTop: "3rem" }}>
          <div>
            <p className="section-eyebrow">What's inside</p>
            <h2>Everything in your dashboard</h2>
          </div>
        </div>

        <div className="dashboard-preview-grid">
          {dashboardFeatures.map((f) => (
            <div key={f.title} className="dashboard-preview-card">
              <f.icon size={22} />
              <div>
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="auth-gate-footer">
          <Button variant="link" asChild>
            <Link to="/opportunities" search={{}}>
              Explore opportunities without an account
              <ArrowRight size={15} />
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  // ── Authenticated view (shown once auth is wired) ──────────────────────────
  return (
    <div className="shell-width" style={{ paddingBlock: "58px 80px", minHeight: "65svh" }}>
      <div style={{ marginBottom: 32 }}>
        <p className="section-eyebrow">Welcome back</p>
        <h1 className="text-h1" style={{ marginBottom: 8 }}>
          Your Dashboard
        </h1>
        <p className="text-sm text-muted-foreground">
          Your saved opportunities, applications, and career progress.
        </p>
      </div>
      <p className="text-sm text-muted-foreground">
        Dashboard content loads here once authentication is active.
      </p>
    </div>
  );
}
