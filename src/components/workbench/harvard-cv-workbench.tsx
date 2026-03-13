"use client";

import { useRef, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { useReactToPrint } from "react-to-print";
import { Loader2, ArrowLeft, ArrowRight, Download } from "lucide-react";

import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { HarvardCvDocument as HarvardCv } from "@/components/cv/harvard-cv-document";
import { SAMPLE_CV_DOCUMENT } from "@/lib/sample-data";
import type { HarvardCvDocument } from "@/lib/harvard-schema";
import { useCvGenerator } from "@/hooks/use-cv-generator";
import { deriveFollowUpQuestions, type FollowUpQuestion } from "@/lib/question-engine";

type FormValues = {
  profile: string;
};

type Stage = "narrative" | "analyzing" | "questions" | "generating" | "results";

const DEFAULT_FORM_VALUES: FormValues = {
  profile: "",
};

export function HarvardCvWorkbench() {
  const previewRef = useRef<HTMLDivElement>(null);
  const [cv, setCv] = useState<HarvardCvDocument>(SAMPLE_CV_DOCUMENT);
  const [profileChars, setProfileChars] = useState(0);
  const [stage, setStage] = useState<Stage>("narrative");
  const [questions, setQuestions] = useState<FollowUpQuestion[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const form = useForm<FormValues>({
    defaultValues: DEFAULT_FORM_VALUES,
  });

  const { mutate } = useCvGenerator();

  const profileRegister = form.register("profile", {
    required: true,
    onChange: (event) =>
      setProfileChars((event.target as HTMLTextAreaElement).value.length),
  });

  const currentQuestion = questions[questionIndex];

  const handleNarrativeNext = async () => {
    const isValid = await form.trigger("profile");
    if (!isValid) return;
    setStage("analyzing");
    const derived = await new Promise<FollowUpQuestion[]>((resolve) => {
      setTimeout(() => {
        resolve(deriveFollowUpQuestions(form.getValues("profile")));
      }, 900);
    });
    setQuestions(derived);
    setQuestionIndex(0);
    setStage("questions");
  };

  const handleQuestionNext = () => {
    if (!currentQuestion) return;
    const value = (answers[currentQuestion.id] ?? "").trim();
    if (!value) return;

    if (questionIndex === questions.length - 1) {
      startGeneration(answers);
    } else {
      setQuestionIndex((prev) => prev + 1);
    }
  };

  const handleQuestionBack = () => {
    if (questionIndex === 0) {
      setStage("narrative");
      return;
    }
    setQuestionIndex((prev) => Math.max(prev - 1, 0));
  };

  const startGeneration = (completedAnswers: Record<string, string>) => {
    setStage("generating");
    const emphasis = completedAnswers["targets"] ?? "";
    const instructionNotes = questions
      .filter((q) => q.id !== "targets")
      .map((q) => `${q.prompt}\n${completedAnswers[q.id] || ""}`)
      .join("\n\n");

    mutate(
      {
        profile: form.getValues("profile"),
        emphasis,
        instructions: instructionNotes,
      },
      {
        onSuccess: (result) => {
          setCv(result.cv);
          setStage("results");
        },
        onError: () => {
          setStage("questions");
        },
      },
    );
  };

  const handlePrint = useReactToPrint({
    contentRef: previewRef,
    documentTitle: `${cv.identity.fullName.replace(/\s+/g, "_")}-Harvard-CV`,
    pageStyle: `
      @page {
        size: 8.5in 11in;
        margin: 0.5in;
      }
      @media print {
        body {
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
      }
    `,
  });

  const narrativeSection = (
    <div className="space-y-10 text-center">
      <p className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/50 px-4 py-1 text-[0.65rem] uppercase tracking-[0.55em] text-neutral-600 shadow-[0_10px_45px_-30px_rgba(0,0,0,0.85)]">
        Harvard CV Studio
      </p>
      <div className="space-y-3">
        <h1 className="text-5xl font-semibold tracking-tight text-neutral-900 sm:text-6xl">
          Modern flow, Harvard rigor.
        </h1>
        <p className="mx-auto max-w-3xl text-lg text-neutral-600">
          One page. 0.5&quot; margins. Uppercase headings. Every bullet grounded in action + context +
          quantified result. Start by giving us every detail you have.
        </p>
      </div>

      <form
        className="rounded-[40px] border border-neutral-200/60 bg-white/85 p-10 shadow-[0_45px_140px_-70px_rgba(15,23,42,0.9)] backdrop-blur-lg transition-all duration-500"
        onSubmit={(event) => {
          event.preventDefault();
          handleNarrativeNext();
        }}
      >
        <div className="text-center">
          <h2 className="text-4xl font-semibold text-neutral-900 sm:text-5xl">
            Tell the complete story.
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base text-neutral-600">
            Paste transcripts, bullet storms, and leadership proof. Harvard style rewards dense
            evidence.
          </p>
        </div>
        <Textarea
          {...profileRegister}
          rows={12}
          aria-label="Tell the complete story"
          className="mx-auto mt-6 w-full max-w-3xl rounded-[28px] border border-neutral-200 bg-white/85 p-6 text-base leading-relaxed text-center shadow-[0_30px_120px_-55px_rgba(15,23,42,0.95)] transition-all duration-500 focus-visible:ring-2"
        />
        <p className="mt-2 text-center text-sm text-neutral-500">
          {profileChars.toLocaleString()} characters · ~
          {Math.ceil(Math.max(profileChars, 1) / 4)} tokens
        </p>
        <div className="mt-8 flex justify-center">
          <Button
            type="submit"
            className="gap-2 rounded-full px-8 py-6 text-base"
            disabled={profileChars === 0}
          >
            Next
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  );

  const analyzingSection = (
    <div className="flex flex-col items-center justify-center gap-4 rounded-[40px] border border-neutral-200/60 bg-white/85 p-16 text-center shadow-[0_45px_140px_-70px_rgba(15,23,42,0.9)]">
      <Loader2 className="h-8 w-8 animate-spin text-neutral-900" />
      <div>
        <p className="text-2xl font-semibold text-neutral-900">Analyzing your narrative</p>
        <p className="mt-2 text-sm text-neutral-600">
          Extracting gaps, leadership hooks, and impact signals before we ask for precision.
        </p>
      </div>
    </div>
  );

  const questionSection = currentQuestion && (
    <div className="space-y-6 text-center">
      <div className="rounded-[40px] border border-neutral-200/60 bg-white/90 p-10 shadow-[0_45px_140px_-70px_rgba(15,23,42,0.9)] backdrop-blur-lg">
        <p className="text-xs uppercase tracking-[0.65em] text-neutral-500">
          Question {questionIndex + 1} of {questions.length}
        </p>
        <h2
          key={currentQuestion.id}
          className="mt-6 text-4xl font-semibold leading-snug text-neutral-900 transition-all duration-500 sm:text-5xl"
        >
          {currentQuestion.prompt}
        </h2>
        <div className="mt-6 flex flex-col gap-4">
          {currentQuestion.type === "textarea" ? (
            <Textarea
              value={answers[currentQuestion.id] ?? ""}
              onChange={(event) =>
                setAnswers((prev) => ({
                  ...prev,
                  [currentQuestion.id]: event.target.value,
                }))
              }
              rows={6}
              aria-label={currentQuestion.prompt}
              className="mx-auto w-full max-w-3xl rounded-[28px] border border-neutral-200 bg-white/90 p-5 text-center text-base shadow-[0_30px_120px_-55px_rgba(15,23,42,0.95)] focus-visible:ring-2"
            />
          ) : (
            <Input
              value={answers[currentQuestion.id] ?? ""}
              onChange={(event) =>
                setAnswers((prev) => ({
                  ...prev,
                  [currentQuestion.id]: event.target.value,
                }))
              }
              aria-label={currentQuestion.prompt}
              autoComplete="off"
              className="mx-auto w-full max-w-2xl rounded-full border border-neutral-200 bg-white/95 px-6 py-6 text-center text-base shadow-[0_25px_100px_-60px_rgba(15,23,42,0.85)] focus-visible:ring-2"
            />
          )}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              type="button"
              variant="ghost"
              className="gap-2 text-neutral-600"
              onClick={handleQuestionBack}
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <Button
              type="button"
              className="gap-2 rounded-full px-8 py-6 text-base"
              onClick={handleQuestionNext}
            >
              {questionIndex === questions.length - 1 ? "Submit" : "Next"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  const loaderSection = (label: string, detail: string) => (
    <div className="flex flex-col items-center justify-center gap-4 rounded-[40px] border border-neutral-200/60 bg-white/90 p-20 text-center shadow-[0_45px_140px_-70px_rgba(15,23,42,0.9)]">
      <Loader2 className="h-8 w-8 animate-spin text-neutral-900" />
      <div>
        <p className="text-2xl font-semibold text-neutral-900">{label}</p>
        <p className="mt-2 text-sm text-neutral-600">{detail}</p>
      </div>
    </div>
  );

  const resultSection = (
    <div className="space-y-6 text-center">
      <div className="rounded-[40px] border border-neutral-200 bg-white/95 p-6 shadow-[0_45px_140px_-70px_rgba(15,23,42,0.9)]">
        <ScrollArea className="h-[80vh] rounded-[32px] border border-dashed border-neutral-200 bg-white p-4">
          <HarvardCv ref={previewRef} data={cv} className="print:shadow-none" />
        </ScrollArea>
      </div>
      <Button
        type="button"
        variant="secondary"
        className="mx-auto flex w-full max-w-xs items-center justify-center gap-2 rounded-full px-6 py-4 text-base"
        onClick={handlePrint}
      >
        <Download className="h-4 w-4" />
        Download PDF
      </Button>
    </div>
  );

  let content: ReactNode = null;

  switch (stage) {
    case "narrative":
      content = narrativeSection;
      break;
    case "analyzing":
      content = analyzingSection;
      break;
    case "questions":
      content = questionSection;
      break;
    case "generating":
      content = loaderSection(
        "Crafting your Harvard CV",
        "Applying section order, spacing rules, and quantified language.",
      );
      break;
    case "results":
      content = resultSection;
      break;
    default:
      content = narrativeSection;
  }

  return <div className="space-y-12">{content}</div>;
}
