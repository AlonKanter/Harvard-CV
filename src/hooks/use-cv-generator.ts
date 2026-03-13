"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import type { HarvardCvDocument } from "@/lib/harvard-schema";

type GenerateCvPayload = {
  profile: string;
  emphasis?: string;
  instructions?: string;
  keywords?: string[];
};

type GenerateCvResult = {
  cv: HarvardCvDocument;
  isMock: boolean;
  message?: string;
  detail?: string;
};

async function requestCv(payload: GenerateCvPayload) {
  const res = await fetch("/api/generate-cv", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    throw new Error(
      errorBody?.detail ||
        errorBody?.message ||
        "Could not generate Harvard CV.",
    );
  }

  return (await res.json()) as GenerateCvResult;
}

export function useCvGenerator() {
  return useMutation({
    mutationFn: requestCv,
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: (data) => {
      if (data.isMock) {
        toast.warning(
          data.message ||
            "Using deterministic fallback. Add OPENAI_API_KEY for live AI output.",
        );
      } else {
        toast.success("Harvard resume drafted!");
      }
    },
  });
}
