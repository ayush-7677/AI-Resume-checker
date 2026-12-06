import { ArrowUpRight, CheckCircle2, Flame, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const points = [
  "Role-aware ATS scoring with evidence for every point lost",
  "10–15 truthful bullet rewrites you can accept one by one",
  "Immutable versions, word-level diffs and ATS-safe PDF export",
];

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-background">
      <div className="hero-glow absolute inset-0 -z-10 opacity-80" />
      <div className="grid min-h-dvh lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative hidden flex-col justify-between overflow-hidden border-r border-border p-10 lg:flex xl:p-14">
          <div className="dot-pattern absolute inset-0 -z-10 opacity-20" />
          <Link to="/" className="flex w-fit items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-[0_10px_30px_-12px_var(--primary)]">
              <Flame className="size-5" />
            </span>
            <span className="font-display text-[15px] font-semibold">Resume Roaster</span>
          </Link>

          <div className="max-w-lg">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3 py-1.5 text-[11px] font-medium text-primary">
              <Sparkles className="size-3" />
              Gemini 2.5 Flash · Structured Outputs
            </div>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] xl:text-5xl">
              A resume is a document.
              <br />
              <span className="text-gradient">A version history is a case.</span>
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
              See exactly what the ATS sees, fix the bullets that matter, and keep proof of every
              improvement.
            </p>

            <ul className="mt-8 space-y-3.5">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-[13px] text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between gap-6 rounded-2xl border border-border bg-card/50 p-4">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl bg-success/10 text-success">
                <ShieldCheck className="size-4" />
              </span>
              <div>
                <p className="text-xs font-semibold">Private by default</p>
                <p className="text-[10px] text-muted-foreground">
                  Your resume is only available to your account.
                </p>
              </div>
            </div>
            <ArrowUpRight className="size-4 text-muted-foreground" />
          </div>
        </div>

        <div className="relative flex min-h-dvh flex-col p-5 sm:p-8">
          <div className="flex items-center justify-between lg:justify-end">
            <Link to="/" className="flex items-center gap-2 lg:hidden">
              <span className="grid size-8 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Flame className="size-4" />
              </span>
              <span className="font-display text-sm font-semibold">Resume Roaster</span>
            </Link>
            <ThemeToggle />
          </div>

          <div className="flex flex-1 items-center justify-center py-10">
            <div className="w-full max-w-[420px]">
              <div className="mb-7">
                <h2 className="font-display text-3xl font-semibold tracking-tight">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{subtitle}</p>
              </div>
              <div className="surface rounded-2xl p-6 shadow-float sm:p-7">{children}</div>
              <div className="mt-6 text-center text-xs text-muted-foreground">{footer}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
