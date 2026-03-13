"use client";

import { forwardRef } from "react";
import type { HarvardCvDocument } from "@/lib/harvard-schema";
import { cn } from "@/lib/utils";

type Props = {
  data: HarvardCvDocument;
  className?: string;
};

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="space-y-2">
    <div className="flex items-center gap-3">
      <h3 className="text-[0.9rem] font-semibold tracking-[0.35em] text-neutral-900">
        {title.toUpperCase()}
      </h3>
      <div className="h-px flex-1 bg-neutral-300" />
    </div>
    {children}
  </section>
);

function formatDateRange(start?: string, end?: string) {
  if (!start && !end) return "";
  if (!start && end) return end;
  if (start && !end) return `${start} – Present`;
  return `${start} – ${end}`;
}

const HarvardCvDocument = forwardRef<HTMLDivElement, Props>(
  ({ data, className }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "mx-auto min-h-[11in] w-full max-w-[8.5in] bg-white p-10 text-neutral-900 shadow-sm ring-1 ring-neutral-200 print:shadow-none print:ring-0",
          "font-['Source_Serif_4',serif]",
          className,
        )}
      >
        <header className="border-b border-neutral-300 pb-3">
          <div className="flex flex-wrap items-center justify-between gap-3 text-[0.95rem]">
            <div>
              <p className="text-2xl font-bold tracking-wider">
                {data.identity.fullName}
              </p>
              {data.identity.tagline && (
                <p className="text-[0.95rem] uppercase tracking-[0.3em] text-neutral-600">
                  {data.identity.tagline}
                </p>
              )}
            </div>
            <div className="text-right text-[0.85rem] leading-tight text-neutral-700">
              <p>{data.identity.location}</p>
              <p>{data.identity.phone}</p>
              <p>{data.identity.email}</p>
              {data.identity.links?.map((link) => (
                <p key={link}>{link}</p>
              ))}
            </div>
          </div>
        </header>

        <div className="mt-4 flex flex-col gap-6 text-[0.92rem] leading-tight">
          <Section title="Professional Summary">
            <p className="text-[0.9rem] leading-relaxed">{data.summary}</p>
          </Section>

          <Section title="Education">
            <div className="space-y-4">
              {data.education.map((entry) => (
                <article key={`${entry.title}-${entry.organization}`} className="space-y-1">
                  <div className="flex items-start justify-between text-[0.9rem]">
                    <div>
                      <p className="font-semibold">{entry.title}</p>
                      <p className="italic">{entry.organization}</p>
                    </div>
                    <div className="text-right text-[0.8rem] text-neutral-700">
                      <p>{entry.location}</p>
                      <p>{formatDateRange(entry.startDate, entry.endDate)}</p>
                    </div>
                  </div>
                  {entry.bullets.length > 0 && (
                    <ul className="ml-4 list-disc space-y-1 text-[0.85rem]">
                      {entry.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </Section>

          <Section title="Professional Experience">
            <div className="space-y-4">
              {data.experience.map((entry) => (
                <article key={`${entry.title}-${entry.organization}`} className="space-y-1">
                  <div className="flex items-start justify-between text-[0.9rem]">
                    <div>
                      <p className="font-semibold uppercase tracking-wide">
                        {entry.title}
                      </p>
                      <p className="italic">{entry.organization}</p>
                    </div>
                    <div className="text-right text-[0.8rem] text-neutral-700">
                      <p>{entry.location}</p>
                      <p>{formatDateRange(entry.startDate, entry.endDate)}</p>
                    </div>
                  </div>
                  {entry.bullets.length > 0 && (
                    <ul className="ml-4 list-disc space-y-1 text-[0.85rem]">
                      {entry.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </Section>

          {data.leadership.length > 0 && (
            <Section title="Leadership & Service">
              <div className="space-y-4">
                {data.leadership.map((entry) => (
                  <article key={`${entry.title}-${entry.organization}`} className="space-y-1">
                    <div className="flex items-start justify-between text-[0.9rem]">
                      <div>
                        <p className="font-semibold">{entry.title}</p>
                        <p className="italic">{entry.organization}</p>
                      </div>
                      <div className="text-right text-[0.8rem] text-neutral-700">
                        <p>{entry.location}</p>
                        <p>{formatDateRange(entry.startDate, entry.endDate)}</p>
                      </div>
                    </div>
                    {entry.bullets.length > 0 && (
                      <ul className="ml-4 list-disc space-y-1 text-[0.85rem]">
                        {entry.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </Section>
          )}

          <div className="grid grid-cols-2 gap-6">
            {data.honors.length > 0 && (
              <Section title="Honors & Awards">
                <ul className="list-disc space-y-1 pl-4 text-[0.85rem]">
                  {data.honors.map((honor) => (
                    <li key={honor}>{honor}</li>
                  ))}
                </ul>
              </Section>
            )}

            {data.skills.length > 0 && (
              <Section title="Skills">
                <p className="text-[0.85rem] leading-snug">
                  {data.skills.join(" • ")}
                </p>
              </Section>
            )}
          </div>

          {data.keywords.length > 0 && (
            <p className="text-[0.7rem] uppercase tracking-[0.3em] text-neutral-400">
              Keywords: {data.keywords.join(" · ")}
            </p>
          )}
        </div>
      </div>
    );
  },
);

HarvardCvDocument.displayName = "HarvardCvDocument";

export { HarvardCvDocument };
