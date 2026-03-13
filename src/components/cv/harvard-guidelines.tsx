"use client";

import { Lightbulb, Ruler, ListChecks } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const pillars = [
  {
    icon: Ruler,
    title: "Structure",
    detail:
      "Contact header, summary, education, experience, leadership, honors, skills—no exceptions. 0.5\" margins, 10–11 pt serif body, uppercase headings.",
  },
  {
    icon: ListChecks,
    title: "Voice",
    detail:
      "Each bullet opens with a verb, anchors in context, closes on quantified outcomes. No pronouns, no fluff, always two lines or fewer.",
  },
  {
    icon: Lightbulb,
    title: "Story",
    detail:
      "Lead with recent impact. Surface leadership, cross-functional wins, global scope, and measurable change across every section.",
  },
];

export function HarvardGuidelines() {
  return (
    <Card className="border border-neutral-200 bg-white/90 text-center shadow-[0_25px_100px_-60px_rgba(15,23,42,0.65)]">
      <CardHeader className="space-y-2">
        <CardTitle className="text-base uppercase tracking-[0.35em] text-neutral-700">
          Harvard Format Blueprint
        </CardTitle>
        <p className="text-sm text-neutral-500">
          Straight from the HBS Career & Professional Development playbook.
        </p>
      </CardHeader>
      <CardContent className="space-y-6 text-sm text-neutral-700">
        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, detail }) => (
            <div
              key={title}
              className="rounded-2xl border border-neutral-200 px-4 py-4 shadow-[0_10px_40px_-35px_rgba(15,23,42,0.8)]"
            >
              <div className="mb-2 flex items-center justify-center gap-2 text-neutral-900">
                <Icon className="h-4 w-4" />
                <span className="text-xs uppercase tracking-[0.35em]">{title}</span>
              </div>
              <p className="text-[0.85rem] leading-relaxed">{detail}</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-neutral-50/80 px-4 py-3 text-center text-[0.85rem] leading-relaxed">
          Bullet recipe: <strong>Action verb</strong> + <strong>Business context</strong> +{" "}
          <strong>Quantified result</strong>. Example cadence—“Scaled, Partnered, Delivered”—keeps
          pace tight and modern.
        </div>
      </CardContent>
    </Card>
  );
}
