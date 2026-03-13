# Harvard CV Studio

AI-native Next.js 16 application that converts dense candidate briefs into Harvard-style, single-page CVs. Built with React Compiler, Tailwind CSS v4, shadcn/ui (Base UI edition), Vercel AI SDK, OpenAI GPT-4.1 mini, Sonner toasts, and modern export tooling.

## Highlights

- **Harvard-compliant template** – fixed 8.5×11 layout, uppercase headings, serif body, 0.5" margins, leadership-first ordering, and quantified bullet heuristics.
- **AI generation with structure guarantees** – API route uses `generateObject` + Zod schema to keep every section on-brand; deterministic formatter runs when `OPENAI_API_KEY` is absent.
- **Modern DX** – Next.js App Router, React Compiler, Tailwind v4, shadcn/ui components, React Query mutation orchestration, and Sonner for UX feedback.
- **One-click export** – `react-to-print`-powered PDF button that respects the page grid, so candidates can download/send immediately.

## Tech Stack

| Layer | Choices |
| --- | --- |
| Framework | Next.js 16 (App Router, React Server Components, React Compiler) |
| Styling | Tailwind CSS v4, shadcn/ui, tw-animate, custom Harvard typography |
| AI | Vercel AI SDK (`ai`), `@ai-sdk/openai`, GPT-4.1 mini (editable), deterministic fallback |
| State / UX | React Hook Form, @tanstack/react-query, Sonner toasts, Lucide icons |
| Export | `react-to-print` single-page PDF |

## Local Development

```bash
npm install
npm run dev
# visit http://localhost:3000
```

Run quality gates:

```bash
npm run lint    # React Compiler-aware ESLint
npm run build   # Next.js production build
```

## Environment Variables

| Name | Required | Description |
| --- | --- | --- |
| `OPENAI_API_KEY` | optional (recommended) | Enables live GPT-4.1 mini generations. Without it, the API returns a deterministic formatter so the UI still works. |

Create a `.env.local` file in the project root:

```bash
OPENAI_API_KEY=sk-...
```

## Project Structure

```
src/
  app/
    api/generate-cv/route.ts    # AI/Zod guarded resume generation
    page.tsx                    # Layout that hosts the workbench
  components/
    cv/                         # Harvard template + guidelines modules
    workbench/                  # Form + preview UI
    providers/                  # React Query + Tooltip + Sonner providers
  hooks/use-cv-generator.ts     # React Query mutation
  lib/                          # Prompt, schema, sample inputs
```

## Deployment

Deploy anywhere that supports Next.js 16 edge/server runtimes (e.g., Vercel, Netlify). Ensure `OPENAI_API_KEY` is set in the hosting provider. Static assets (landing + preview) prerender; `/api/generate-cv` remains dynamic.

## Roadmap Ideas

1. Add optional sections (Publications, Case Competitions) with schema toggles.
2. Support multi-language Harvard templates (EN/FR) with l10n aware prompts.
3. Persist candidate briefs via durable storage (Vercel KV, Drizzle, or Supabase).
