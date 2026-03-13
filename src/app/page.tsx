import { HarvardCvWorkbench } from "@/components/workbench/harvard-cv-workbench";

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(226,232,240,0.9),_white)] pb-24 pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <HarvardCvWorkbench />
      </div>
    </main>
  );
}
