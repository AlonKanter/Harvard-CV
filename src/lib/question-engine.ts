const ACTION_VERBS = [
  "led",
  "built",
  "scaled",
  "launched",
  "managed",
  "created",
  "spearheaded",
  "designed",
  "accelerated",
  "expanded",
];

const LEADERSHIP_TERMS = [
  "president",
  "chair",
  "director",
  "captain",
  "founder",
  "mentor",
  "board",
  "advisor",
  "leadership",
];

const YEAR_REGEX = /\b(19|20)\d{2}\b/i;
const DIGIT_REGEX = /\d/;

export type FollowUpQuestion = {
  id: string;
  prompt: string;
  type: "input" | "textarea";
};

function splitSentences(profile: string) {
  return profile
    .split(/[\r\n]+|(?<=[.!?])\s+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export function deriveFollowUpQuestions(profile: string): FollowUpQuestion[] {
  const questions: FollowUpQuestion[] = [
    {
      id: "targets",
      prompt: "Which companies and industries will you use this CV to apply to?",
      type: "input",
    },
  ];

  const sentences = splitSentences(profile);

  const impactCandidates = sentences
    .filter((sentence) => {
      const lower = sentence.toLowerCase();
      const hasVerb = ACTION_VERBS.some((verb) =>
        lower.includes(`${verb} `),
      );
      return hasVerb && !DIGIT_REGEX.test(sentence);
    })
    .slice(0, 3);

  impactCandidates.forEach((sentence, idx) => {
    questions.push({
      id: `impact-${idx + 1}`,
      prompt: `Provide measurable results (numbers, $, %, headcount) for: “${sentence}”.`,
      type: "textarea",
    });
  });

  const timelineCandidates = sentences
    .filter(
      (sentence) =>
        /( at | @ | – | - )/i.test(sentence) && !YEAR_REGEX.test(sentence),
    )
    .slice(0, 2);

  timelineCandidates.forEach((sentence, idx) => {
    questions.push({
      id: `timeline-${idx + 1}`,
      prompt: `When did this experience happen? Include start and end months/years for: “${sentence}”.`,
      type: "input",
    });
  });

  const lacksLeadership = !LEADERSHIP_TERMS.some((term) =>
    profile.toLowerCase().includes(term),
  );

  if (lacksLeadership) {
    questions.push({
      id: "leadership",
      prompt:
        "Describe one leadership or service experience Harvard should spotlight (role, organization, impact).",
      type: "textarea",
    });
  }

  if (questions.length === 1) {
    questions.push({
      id: "impact-general",
      prompt:
        "List the top three accomplishments (with metrics) you want highlighted.",
      type: "textarea",
    });
  }

  return questions.slice(0, 6);
}
