import { NextResponse } from "next/server";
import { z } from "zod";
import { generateObject } from "ai";
import { openai } from "@ai-sdk/openai";

import {
  harvardCvSchema,
  buildFallbackCv,
} from "@/lib/harvard-schema";
import { HARVARD_STYLE_SYSTEM_PROMPT } from "@/lib/prompt";

const requestSchema = z.object({
  profile: z
    .string()
    .min(40, "Share enough detail for the AI to work with."),
  emphasis: z.string().optional(),
  instructions: z.string().optional(),
  keywords: z.array(z.string()).optional(),
});

export type GenerateCvResponse = {
  cv: z.infer<typeof harvardCvSchema>;
  isMock: boolean;
  message?: string;
  detail?: string;
};

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);

  const validation = requestSchema.safeParse(body);
  if (!validation.success) {
    return NextResponse.json(
      { error: validation.error.flatten() },
      { status: 400 },
    );
  }

  const payload = validation.data;

  const useFallback = !process.env.OPENAI_API_KEY;
  if (useFallback) {
    return NextResponse.json<GenerateCvResponse>({
      cv: buildFallbackCv(payload.profile),
      isMock: true,
      message:
        "OPENAI_API_KEY is missing. Returned deterministic Harvard-style formatting instead.",
    });
  }

  try {
    const { object } = await generateObject({
      model: openai("gpt-4.1-mini"),
      system: HARVARD_STYLE_SYSTEM_PROMPT,
      prompt: `
PROFILE BRIEF
${payload.profile}

TARGET EMPHASIS
${payload.emphasis ?? "Generalist / Business Leadership"}

CUSTOM INSTRUCTIONS
${payload.instructions ?? "Apply Harvard formatting best practices and keep it one page."}

KEYWORDS TO WEAVE
${payload.keywords?.join(", ") ?? "impact, leadership, problem solving"}
      `.trim(),
      schema: harvardCvSchema,
      output: "object",
    });

    return NextResponse.json<GenerateCvResponse>({
      cv: object,
      isMock: false,
    });
  } catch (error) {
    console.error("harvard-cv:generate", error);
    return NextResponse.json<GenerateCvResponse>({
      cv: buildFallbackCv(payload.profile),
      isMock: true,
      message: "LLM call failed — surfaced deterministic fallback instead.",
      detail: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
