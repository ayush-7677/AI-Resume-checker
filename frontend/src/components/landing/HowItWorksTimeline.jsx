import { ArrowRight, FileDown, ListChecks, Sparkles, UploadCloud } from "lucide-react";

const steps = [
  {
    icon: UploadCloud,
    title: "Drop in your PDF",
    body: "We extract the text, guard against scanned/image-only files, and turn your resume into nine clean structured sections.",
    detail: "5 MB max · text-based PDF",
  },
  {
    icon: Sparkles,
    title: "Get roasted by Gemini",
    body: "Set a target role. Gemini scores the resume against it and returns five issues, five strengths, keywords and rewrite candidates.",
    detail: "Structured Outputs · 2.5 Flash",
  },
  {
    icon: ListChecks,
    title: "Choose your rewrites",
    body: "Review each original and rewrite side by side. Apply only the ones that are true, then save them as a new immutable version.",
    detail: "No facts invented",
  },
  {
    icon: FileDown,
    title: "Export and keep climbing",
    body: "Diff V1 against V3, watch the score evolve, then download a clean single-column PDF that ATS parsers can read.",
    detail: "Selectable text · ATS-safe",
  },
];

export default function HowItWorksTimeline() {
  return (
    <section id="how-it-works" className="py-24">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              How it works
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              From PDF to proof in four steps
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              The whole loop takes minutes. The version history means you can always show the
              before, the after, and the reason.
            </p>
            <a
              href="/register"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              Start your first roast
              <ArrowRight className="size-4" />
            </a>
          </div>

          <div className="relative">
            <div className="absolute bottom-6 left-[23px] top-6 w-px bg-gradient-to-b from-primary/60 via-border to-transparent" />
            <div className="space-y-4">
              {steps.map((step, index) => (
                <div key={step.title} className="relative flex gap-5">
                  <div className="relative z-10 grid size-12 shrink-0 place-items-center rounded-2xl border border-border bg-card shadow-card">
                    <step.icon className="size-5 text-primary" />
                    <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
                      {index + 1}
                    </span>
                  </div>
                  <div className="surface flex-1 rounded-2xl p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-semibold">{step.title}</h3>
                      <span className="rounded-full border border-border bg-background/60 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                        {step.detail}
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
