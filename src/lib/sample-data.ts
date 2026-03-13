import { HarvardCvDocument } from "@/lib/harvard-schema";

export const SAMPLE_PROFILE_INPUT = `Alexis Chen is a product and operations leader with eight years of experience accelerating climate adaptation companies.

CONTACT
Boston, MA | 617-555-0199 | alexischen@mba2026.hbs.edu | linkedin.com/in/alexischen

PROFESSIONAL SUMMARY
Empathetic builder who layers analytical rigor with narrative storytelling. Known for turning ambiguous opportunities into measurable revenue, operationalizing partnerships across continents, and hiring inclusive teams that thrive under pressure.

EXPERIENCE
Hydra Impact Capital – Director of Platform (2022-Present): Built investor services org for a $1.2B climate fund. Created Harvard-inspired founder profiles that helped close 14 investments. Led 12-person global team delivering go-to-market playbooks, raising Series B round for 3 portfolio companies.

Lumen Mobility – Senior Program Manager (2019-2022): Rebuilt East Coast network operations. Designed capital forecasting process, trimming costs 22%. Launched EV apprenticeship with MassDOT.

EDUCATION
Harvard Business School, MBA 2026. Mitchell Scholar, Tech for Climate Co-President.
Brown University, B.A. in Public Policy, magna cum laude, 2016.

LEADERSHIP & SERVICE
TechForward Conference Director, Rewriting the Code mentor, MassChallenge judge.

SKILLS
Stakeholder mapping, capital strategy, SQL, French, Tableau, Harvard-format resume craftsmanship.

HONORS
Forbes 30 Under 30 (Energy), Forté Fellow, Climate Ledger Award nominee.`;

export const SAMPLE_CV_DOCUMENT: HarvardCvDocument = {
  identity: {
    fullName: "Alexis Chen",
    tagline: "Climate strategy & operations leader",
    location: "Boston, MA",
    email: "alexischen@mba2026.hbs.edu",
    phone: "617-555-0199",
    links: ["linkedin.com/in/alexischen"],
  },
  summary:
    "Climate-focused operator with eight years scaling venture-backed teams. Converts ambiguous mandates into structured plans, leading cross-functional groups that land measurable revenue, cost, and impact results.",
  education: [
    {
      title: "Master of Business Administration",
      organization: "Harvard Business School",
      location: "Boston, MA",
      startDate: "2024",
      endDate: "2026",
      bullets: [
        "Mitchell Scholar focused on climate capital markets and venture acceleration.",
        "Co-President, Tech for Climate; Director, Harvard Climate Symposium (450+ attendees).",
      ],
    },
    {
      title: "B.A., Public Policy, magna cum laude",
      organization: "Brown University",
      location: "Providence, RI",
      startDate: "2012",
      endDate: "2016",
      bullets: ["Senior Fellow, Swearer Center for Public Service."],
    },
  ],
  experience: [
    {
      title: "Director of Platform",
      organization: "Hydra Impact Capital",
      location: "Boston, MA",
      startDate: "2022",
      endDate: "Present",
      bullets: [
        "Built investor services org serving a $1.2B climate fund; developed Harvard-style founder dossiers that helped close 14 investments within 18 months.",
        "Led 12-person global team deploying go-to-market playbooks; supported three portfolio companies in raising Series B rounds totaling $420M.",
        "Operationalized partnership OKRs across five continents, improving accountability cycle time by 35%.",
      ],
    },
    {
      title: "Senior Program Manager, Network Operations",
      organization: "Lumen Mobility",
      location: "New York, NY",
      startDate: "2019",
      endDate: "2022",
      bullets: [
        "Scaled multimodal logistics footprint across six metros while trimming per-route cost 22%.",
        "Created capital forecasting framework aligning finance, hardware, and field teams; freed $6M in inventory cash.",
        "Launched EV workforce apprenticeship with MassDOT and SEIU, employing 80+ technicians.",
      ],
    },
  ],
  leadership: [
    {
      title: "Conference Director",
      organization: "TechForward",
      location: "Boston, MA",
      startDate: "2023",
      endDate: "Present",
      bullets: [
        "Designed inclusive programming for 1,100+ attendees; orchestrated speaker faculty across 30 sessions.",
      ],
    },
    {
      title: "Mentor & Judge",
      organization: "MassChallenge / Rewriting the Code",
      location: "Remote",
      startDate: "2020",
      endDate: "Present",
      bullets: [
        "Mentored 18 women of color transitioning into climate tech roles; 15 received offers within 90 days.",
      ],
    },
  ],
  honors: [
    "Forbes 30 Under 30 – Energy",
    "Forté Fellow",
    "Climate Ledger Award Nominee",
  ],
  skills: [
    "Strategic Storytelling",
    "Capital Strategy",
    "SQL & Tableau",
    "Stakeholder Mapping",
    "French (Professional)",
  ],
  keywords: [
    "Harvard One-Page",
    "Metrics-First Bullets",
    "Global Operations",
    "Climate Capital",
  ],
};
