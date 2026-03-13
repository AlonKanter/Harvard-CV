import { z } from "zod";

const entrySchema = z.object({
  title: z.string().min(1, "Each entry needs a title."),
  organization: z.string(),
  location: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  bullets: z.array(z.string().min(1)).max(5, "Keep bullets concise per Harvard guidelines."),
});

export const harvardCvSchema = z.object({
  identity: z.object({
    fullName: z.string().min(1, "Full name is required."),
    tagline: z.string(),
    location: z.string(),
    phone: z.string(),
    email: z.string(),
    links: z.array(z.string()).max(4),
  }),
  summary: z
    .string()
    .max(450, "Harvard summaries should fit in two to three lines."),
  education: z
    .array(entrySchema)
    .min(1)
    .max(3, "One page resumes prioritize the most recent education."),
  experience: z.array(entrySchema).max(6),
  leadership: z.array(entrySchema).max(4),
  honors: z.array(z.string().min(1)).max(6),
  skills: z.array(z.string().min(1)).max(12),
  keywords: z.array(z.string().min(1)).max(18),
});

export type HarvardCvDocument = z.infer<typeof harvardCvSchema>;

const emailRegex = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i;
const phoneRegex = /(\+?\d[\d\s\-().]{8,}\d)/;

const sentenceSplitRegex =
  /(?<=[.!?])\s+(?=[A-Z])|[\r\n]+(?=\p{Lu})/u;

function cleanLine(line: string) {
  return line.replace(/\s+/g, " ").trim();
}

function pickName(lines: string[]) {
  const candidate = lines.find((line) => {
    const words = line.split(" ");
    return words.length <= 4 && /^[A-Za-z ,.'-]+$/.test(line);
  });
  if (candidate) return candidate;
  return "Harvard Candidate";
}

function toEntries(
  label: string,
  blocks: string[],
  fallbackOrg?: string,
): z.infer<typeof entrySchema>[] {
  return blocks.slice(0, 2).map((block) => ({
    title: block.slice(0, 60) || `${label} Impact`,
    organization: fallbackOrg ?? "Organization",
    location: "",
    startDate: "",
    endDate: "",
    bullets: block
      .split(/[\n•-]+/)
      .map((line) => cleanLine(line))
      .filter(Boolean)
      .slice(0, 3),
  }));
}

export function buildFallbackCv(profile: string): HarvardCvDocument {
  const lines = profile
    .split(/\r?\n/)
    .map((line) => cleanLine(line))
    .filter(Boolean);

  const email = profile.match(emailRegex)?.[0];
  const phone = profile.match(phoneRegex)?.[0];
  const identityLine = pickName(lines);
  const summarySentences =
    profile.split(sentenceSplitRegex).slice(0, 3).join(" ") ||
    "Driven professional committed to delivering measurable results with a Harvard-caliber presentation.";

  const paragraphChunks = profile.split(/\n{2,}/).map((block) => block.trim());

  return {
    identity: {
      fullName: identityLine,
      tagline: "Harvard-caliber professional",
      location: "",
      email: email ?? "",
      phone: phone ?? "",
      links: [],
    },
    summary: summarySentences,
    education: toEntries("Education", paragraphChunks, "University"),
    experience: toEntries("Experience", paragraphChunks.slice(1), "Company"),
    leadership: toEntries("Leadership", paragraphChunks.slice(2), "Organization"),
    honors: ["President's List", "Dean's Scholar"],
    skills: ["Strategic Planning", "Stakeholder Management", "Analytical Writing"],
    keywords: ["Harvard Format", "One-Page CV", "Impact Metrics"],
  };
}
