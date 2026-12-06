import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Flame,
  LockKeyhole,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import FeaturesGrid from "@/components/landing/FeaturesGrid";
import HeroGaugePreview from "@/components/landing/HeroGaugePreview";
import HowItWorksTimeline from "@/components/landing/HowItWorksTimeline";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import { buttonVariants } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

const signals = [
  { icon: BrainCircuit, label: "Gemini 2.5 Flash" },
  { icon: LockKeyhole, label: "Immutable versions" },
  { icon: Sparkles, label: "Structured rewrites" },
];

export default function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-dvh overflow-x-hidden bg-background">
      <Navbar />

      <main>
        <section className="relative isolate overflow-hidden">
          <div className="hero-glow absolute inset-0 -z-20" />
          <div className="grid-pattern absolute inset-0 -z-10 opacity-50" />
          <div className="absolute left-1/2 top-0 -z-10 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

          <div className="mx-auto grid w-full max-w-7xl gap-14 px-5 pb-24 pt-16 sm:px-8 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:pb-32 lg:pt-24">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3 py-1.5 text-[11px] font-medium text-primary">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                </span>
                Powered by Gemini 2.5 Flash + Structured Outputs
              </div>

              <h1 className="mt-6 font-display text-[2.75rem] font-bold leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[4.1rem]">
                Your resume,
                <br />
                <span className="text-gradient">under fire.</span>
                <br />
                Rebuilt for the ATS.
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Upload a PDF. Get an honest, role-aware ATS teardown, 10–15 truthful bullet
                rewrites, immutable versions, side-by-side diffs, and a PDF that machines can
                actually read.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to={user ? "/dashboard" : "/register"}
                  className={buttonVariants({ size: "lg", className: "group" })}
                >
                  {user ? "Open dashboard" : "Roast my resume"}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to={user ? "/insights" : "/login"}
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  {user ? "See insights" : "Sign in"}
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-muted-foreground">
                {signals.map((signal) => (
                  <span key={signal.label} className="flex items-center gap-1.5">
                    <signal.icon className="size-3.5 text-primary" />
                    {signal.label}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex items-center gap-5 border-t border-border/70 pt-6">
                <div className="flex -space-x-2">
                  {["AR", "ML", "PS", "JK"].map((initials, index) => (
                    <span
                      key={initials}
                      className={`grid size-8 place-items-center rounded-full border-2 border-background text-[9px] font-bold text-white ${
                        [
                          "bg-indigo-500",
                          "bg-emerald-500",
                          "bg-amber-500",
                          "bg-rose-500",
                        ][index]
                      }`}
                    >
                      {initials}
                    </span>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-[11px] font-semibold">
                    <CheckCircle2 className="size-3.5 text-success" />
                    No inflated scores
                  </div>
                  <p className="text-[10px] text-muted-foreground">
                    Every deduction comes with evidence and a fix.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative lg:pl-4">
              <HeroGaugePreview />
            </div>
          </div>
        </section>

        <FeaturesGrid />
        <HowItWorksTimeline />
        <TestimonialsSection />

        <section className="relative overflow-hidden py-24">
          <div className="hero-glow absolute inset-0 -z-10 opacity-80" />
          <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
            <div className="surface relative overflow-hidden rounded-[2rem] px-6 py-14 text-center shadow-float sm:px-12">
              <div className="dot-pattern absolute inset-0 -z-10 opacity-30" />
              <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-glow">
                <Flame className="size-6" />
              </span>
              <h2 className="mx-auto mt-6 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Stop guessing why the callback never came.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Get a scored, versioned, ATS-ready resume in minutes — and keep every improvement
                on record.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  to={user ? "/dashboard" : "/register"}
                  className={buttonVariants({ size: "lg", className: "group" })}
                >
                  {user ? "Back to dashboard" : "Start free"}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <a
                  href="#how-it-works"
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  See the process
                </a>
              </div>
              <p className="mt-5 text-[11px] text-muted-foreground">
                Built with React, Express, MongoDB and Google Gemini.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card/30">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Flame className="size-4" />
            </span>
            <div>
              <p className="text-xs font-semibold">AI Resume Roaster</p>
              <p className="text-[10px] text-muted-foreground">Honest feedback. Real versions.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-[11px] text-muted-foreground">
            <a href="#features" className="hover:text-foreground">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-foreground">
              How it works
            </a>
            <Link to="/login" className="hover:text-foreground">
              Sign in
            </Link>
            <span>© {new Date().getFullYear()} Resume Roaster</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
