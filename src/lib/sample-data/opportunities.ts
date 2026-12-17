import type { RecordStatus } from "@/lib/domain";

export const opportunityTypes = [
  "Full-time jobs",
  "Internships",
  "Campus placements",
  "Off-campus placements",
  "Workshops",
  "Hackathons",
  "Career events",
  "Training programs",
] as const;

export interface DemonstrationOpportunity {
  id: string;
  title: string;
  company: string;
  type: (typeof opportunityTypes)[number];
  location: string;
  eligibility: string;
  deadline: string;
  description: string;
  skills: readonly string[];
  status: Extract<RecordStatus, "sample">;
  demonstration: true;
  logo?: string;
}

// Fictional educational examples. Sample status prevents these from representing real listings.
export const demonstrationOpportunities: readonly DemonstrationOpportunity[] = [
  {
    id: "demo-software-internship",
    title: "Software Development Intern",
    company: "Demonstration company",
    type: "Internships",
    location: "Remote",
    eligibility: "Illustrative: students with programming fundamentals",
    deadline: "Not applicable — demonstration",
    description:
      "An educational example of a software internship listing. A real listing would describe the role, responsibilities, eligibility, and official application process here.",
    skills: ["Programming fundamentals", "Problem solving"],
    status: "sample",
    demonstration: true,
  },
  {
    id: "demo-graduate-role",
    title: "Graduate Software Engineer",
    company: "Demonstration company",
    type: "Full-time jobs",
    location: "Location not specified",
    eligibility: "Illustrative: graduating students",
    deadline: "Not applicable — demonstration",
    description:
      "An educational example of a graduate role. No employer, salary, selection process, or application link is being represented as real.",
    skills: ["Programming", "Communication"],
    status: "sample",
    demonstration: true,
  },
  {
    id: "demo-career-workshop",
    title: "Resume & Interview Workshop",
    company: "Demonstration organizer",
    type: "Workshops",
    location: "Online",
    eligibility: "Illustrative: open to students",
    deadline: "Not applicable — demonstration",
    description:
      "An educational example of a career workshop listing, not a scheduled event. Verified organizers and event details will be supplied before any real event is published.",
    skills: ["Resume preparation", "Interview preparation"],
    status: "sample",
    demonstration: true,
  },
];
