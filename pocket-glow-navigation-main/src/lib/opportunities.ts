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

export type OpportunityType = (typeof opportunityTypes)[number];

export type Opportunity = {
  id: string;
  title: string;
  company: string;
  type: string;
  location: string;
  eligibility: string;
  deadline: string;
  description: string;
  skills: string[];
  stipend?: string;
  selectionRounds?: string[];
  applicationLink?: string;
  verified: boolean;
  demonstration: boolean;
  logo?: string;
};

// ─── Educational demonstrations only ────────────────────────────────────────
// These are NOT real vacancies, verified employers, or open applications.
// Every entry carries demonstration: true and verified: false.
// ─────────────────────────────────────────────────────────────────────────────

export const demonstrationOpportunities: Opportunity[] = [
  // ── Full-time jobs ──────────────────────────────────────────────────────────
  {
    id: "demo-graduate-swe",
    title: "Graduate Software Engineer",
    company: "Demonstration Company A",
    type: "Full-time jobs",
    location: "Bangalore, Karnataka",
    eligibility: "Illustrative: B.E./B.Tech (CS/IT/ECE), 2025 batch",
    stipend: "Not disclosed — demonstration",
    deadline: "Not applicable — demonstration",
    description:
      "An educational example of a graduate software engineering role. A real listing would describe the team, responsibilities, tech stack, and selection process here. No employer, salary, or offer is implied.",
    skills: ["Data structures", "Algorithms", "Java or Python", "Communication"],
    selectionRounds: ["Online assessment", "Technical interview × 2", "HR interview"],
    verified: false,
    demonstration: true,
  },
  {
    id: "demo-data-analyst",
    title: "Junior Data Analyst",
    company: "Demonstration Company B",
    type: "Full-time jobs",
    location: "Hyderabad, Telangana",
    eligibility: "Illustrative: B.Sc./B.Tech (Statistics/CS/Math), any batch",
    stipend: "Not disclosed — demonstration",
    deadline: "Not applicable — demonstration",
    description:
      "An educational example of a data analyst position. A real listing would include responsibilities, required tools, team structure, and application steps. No employer or compensation is implied.",
    skills: ["SQL", "Excel", "Python", "Data visualisation"],
    selectionRounds: ["Aptitude test", "Case study", "Technical interview", "HR interview"],
    verified: false,
    demonstration: true,
  },

  // ── Internships ─────────────────────────────────────────────────────────────
  {
    id: "demo-software-internship",
    title: "Software Development Intern",
    company: "Demonstration Company C",
    type: "Internships",
    location: "Remote",
    eligibility: "Illustrative: 2nd or 3rd year B.Tech students",
    stipend: "Not disclosed — demonstration",
    deadline: "Not applicable — demonstration",
    description:
      "An educational example of a software internship. A real listing would describe the project, mentorship, duration, and stipend. No employer partnership or open application is implied.",
    skills: ["Programming fundamentals", "Git", "Problem solving"],
    selectionRounds: ["Coding round", "Technical interview"],
    verified: false,
    demonstration: true,
  },
  {
    id: "demo-ux-internship",
    title: "UX Design Intern",
    company: "Demonstration Company D",
    type: "Internships",
    location: "Mumbai, Maharashtra",
    eligibility: "Illustrative: students in design or CS with portfolio",
    stipend: "Not disclosed — demonstration",
    deadline: "Not applicable — demonstration",
    description:
      "An educational example of a UX design internship. Real listings include portfolio requirements, project scope, duration, and stipend details. No employer partnership is implied.",
    skills: ["Figma", "User research", "Wireframing", "Prototyping"],
    selectionRounds: ["Portfolio review", "Design challenge", "Interview"],
    verified: false,
    demonstration: true,
  },

  // ── Campus placements ───────────────────────────────────────────────────────
  {
    id: "demo-campus-product",
    title: "Associate Product Manager (Campus)",
    company: "Demonstration Company E",
    type: "Campus placements",
    location: "Delhi NCR",
    eligibility: "Illustrative: MBA / B.Tech final year, 2025 batch",
    stipend: "Not disclosed — demonstration",
    deadline: "Not applicable — demonstration",
    description:
      "An educational example of a campus placement drive for a product management role. A real listing includes campus eligibility criteria, CGPA cutoffs, and official process details.",
    skills: ["Analytical thinking", "Communication", "Product sense"],
    selectionRounds: ["Aptitude test", "Group discussion", "Case interview", "HR round"],
    verified: false,
    demonstration: true,
  },
  {
    id: "demo-campus-sde",
    title: "Software Development Engineer (Campus)",
    company: "Demonstration Company F",
    type: "Campus placements",
    location: "Pune, Maharashtra",
    eligibility: "Illustrative: B.Tech (CS/IT), 60%+ aggregate, 2025 batch",
    stipend: "Not disclosed — demonstration",
    deadline: "Not applicable — demonstration",
    description:
      "An educational example of a campus SDE placement. Real listings specify CGPA requirements, branch eligibility, and an official campus registration link.",
    skills: ["C++", "Data structures", "Algorithms", "OS concepts"],
    selectionRounds: ["Online coding test", "Technical interview × 2", "HR interview"],
    verified: false,
    demonstration: true,
  },

  // ── Off-campus placements ───────────────────────────────────────────────────
  {
    id: "demo-offcampus-frontend",
    title: "Frontend Developer (Off-campus)",
    company: "Demonstration Company G",
    type: "Off-campus placements",
    location: "Chennai, Tamil Nadu",
    eligibility: "Illustrative: graduates with frontend project experience",
    stipend: "Not disclosed — demonstration",
    deadline: "Not applicable — demonstration",
    description:
      "An educational example of an off-campus frontend role. Real listings include the official portal link, application window, and eligibility criteria.",
    skills: ["React", "TypeScript", "CSS", "REST APIs"],
    selectionRounds: ["Assignment", "Technical interview", "HR interview"],
    verified: false,
    demonstration: true,
  },

  // ── Workshops ───────────────────────────────────────────────────────────────
  {
    id: "demo-career-workshop",
    title: "Resume & Interview Workshop",
    company: "Demonstration Organiser",
    type: "Workshops",
    location: "Online",
    eligibility: "Illustrative: open to all students",
    stipend: "Not applicable",
    deadline: "Not applicable — demonstration",
    description:
      "An educational example of a career workshop. A real listing includes the event date, registration link, facilitator details, and whether a certificate is provided.",
    skills: ["Resume preparation", "Interview preparation", "Communication"],
    verified: false,
    demonstration: true,
  },
  {
    id: "demo-cloud-workshop",
    title: "Cloud Fundamentals Workshop",
    company: "Demonstration Organiser",
    type: "Workshops",
    location: "Online",
    eligibility: "Illustrative: beginner-friendly, no prior cloud knowledge required",
    stipend: "Not applicable",
    deadline: "Not applicable — demonstration",
    description:
      "An educational example of a technical workshop on cloud computing basics. Real listings specify platform (AWS / Azure / GCP), duration, and certificate eligibility.",
    skills: ["Cloud basics", "Networking fundamentals", "Linux"],
    verified: false,
    demonstration: true,
  },

  // ── Hackathons ──────────────────────────────────────────────────────────────
  {
    id: "demo-hackathon-ai",
    title: "AI for Social Good Hackathon",
    company: "Demonstration Organiser",
    type: "Hackathons",
    location: "Online",
    eligibility: "Illustrative: team of 2–4 students, any branch",
    stipend: "Not applicable",
    deadline: "Not applicable — demonstration",
    description:
      "An educational example of a hackathon listing. Real listings include registration link, problem statements, judging criteria, prizes, and schedule.",
    skills: ["Machine learning", "Python", "Problem solving", "Teamwork"],
    verified: false,
    demonstration: true,
  },

  // ── Career events ───────────────────────────────────────────────────────────
  {
    id: "demo-career-fair",
    title: "Annual Engineering Career Fair",
    company: "Demonstration Institution",
    type: "Career events",
    location: "Campus — location not specified",
    eligibility: "Illustrative: final-year students and recent graduates",
    stipend: "Not applicable",
    deadline: "Not applicable — demonstration",
    description:
      "An educational example of a career fair listing. Real listings include participating companies, event date, registration process, and what to bring.",
    skills: ["Networking", "Resume preparation", "Elevator pitch"],
    verified: false,
    demonstration: true,
  },

  // ── Training programs ───────────────────────────────────────────────────────
  {
    id: "demo-training-fullstack",
    title: "Full-Stack Web Development Training",
    company: "Demonstration Institute",
    type: "Training programs",
    location: "Online / Hybrid",
    eligibility: "Illustrative: students with basic programming knowledge",
    stipend: "Not applicable",
    deadline: "Not applicable — demonstration",
    description:
      "An educational example of a training programme listing. Real listings include curriculum, duration, certification, fees (if any), and batch start date.",
    skills: ["HTML/CSS", "JavaScript", "React", "Node.js", "Databases"],
    verified: false,
    demonstration: true,
  },
  {
    id: "demo-training-dsa",
    title: "Data Structures & Algorithms Bootcamp",
    company: "Demonstration Institute",
    type: "Training programs",
    location: "Online",
    eligibility: "Illustrative: students preparing for placement season",
    stipend: "Not applicable",
    deadline: "Not applicable — demonstration",
    description:
      "An educational example of a DSA training programme. Real listings include duration, weekly schedule, difficulty levels, and whether placement assistance is provided.",
    skills: ["Arrays", "Trees", "Graphs", "Dynamic programming", "C++/Java/Python"],
    verified: false,
    demonstration: true,
  },
];

export type OpportunitySearch = { q?: string; type?: string; location?: string };

export function validateOpportunitySearch(input: Record<string, unknown>): OpportunitySearch {
  const output: OpportunitySearch = {};
  if (typeof input["q"] === "string") output.q = input["q"].slice(0, 200);
  if (typeof input["type"] === "string" && opportunityTypes.some((t) => t === input["type"]))
    output.type = input["type"];
  if (typeof input["location"] === "string") output.location = input["location"].slice(0, 100);
  return output;
}

export function filterOpportunities(items: Opportunity[], search: OpportunitySearch) {
  const query = search.q?.trim().toLowerCase() ?? "";
  const location = search.location?.trim().toLowerCase() ?? "";
  return items.filter(
    (item) =>
      (!search.type || item.type === search.type) &&
      (!location || item.location.toLowerCase().includes(location)) &&
      (!query ||
        [item.title, item.company, item.type, item.eligibility, ...item.skills]
          .join(" ")
          .toLowerCase()
          .includes(query)),
  );
}
