import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, FileText, Sparkles, Zap } from "lucide-react";

const dimensions = [
  { label: "Keywords", value: 22, color: "var(--chart-1)" },
  { label: "Formatting", value: 21, color: "var(--chart-2)" },
  { label: "Impact", value: 18, color: "var(--chart-3)" },
  { label: "Clarity", value: 20, color: "var(--chart-4)" },
];

export default function HeroGaugePreview() {
  const score = 81;
  const radius = 62;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;

  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-primary/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 24, rotate: -1.5 }}
        animate={{ opacity: 1, y: 0, rotate: -1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="surface relative rounded-[1.7rem] p-5 shadow-float sm:p-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-xl bg-primary/12 text-primary">
              <FileText className="size-4" />
            </span>
            <div>
              <p className="text-xs font-semibold">Senior Full-Stack Engineer</p>
              <p className="text-[10px] text-muted-foreground">V3 · AI rewrite applied</p>
            </div>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-success/10 px-2 py-1 text-[10px] font-semibold text-success">
            <ArrowUpRight className="size-3" />
            +14
          </span>
        </div>

        <div className="mt-5 grid grid-cols-[138px_1fr] items-center gap-4 rounded-2xl border border-border bg-background/45 p-4">
          <div className="relative mx-auto size-[138px]">
            <svg viewBox="0 0 160 160" className="size-full -rotate-90">
              <circle
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke="var(--muted)"
                strokeWidth="12"
              />
              <motion.circle
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke="url(#hero-score-gradient)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: circumference - progress }}
                transition={{ duration: 1.3, delay: 0.35, ease: "easeOut" }}
              />
              <defs>
                <linearGradient id="hero-score-gradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="var(--chart-1)" />
                  <stop offset="55%" stopColor="var(--chart-2)" />
                  <stop offset="100%" stopColor="var(--chart-3)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 grid place-items-center text-center">
              <div>
                <p className="font-display text-4xl font-bold leading-none tabular-nums">{score}</p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  ATS score
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {dimensions.map((dimension, index) => (
              <div key={dimension.label}>
                <div className="mb-1 flex items-center justify-between text-[10px]">
                  <span className="text-muted-foreground">{dimension.label}</span>
                  <span className="font-semibold tabular-nums">{dimension.value}/25</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: dimension.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${(dimension.value / 25) * 100}%` }}
                    transition={{ duration: 0.7, delay: 0.5 + index * 0.08 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 rounded-xl border border-success/20 bg-success/5 px-3 py-2.5">
          <CheckCircle2 className="size-4 shrink-0 text-success" />
          <p className="text-[11px] leading-snug text-muted-foreground">
            <span className="font-semibold text-foreground">Keyword match fixed.</span> React,
            Node.js, AWS and system design now surface in the first scan.
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="surface animate-float absolute -right-4 top-16 hidden w-40 rounded-2xl p-3 shadow-float sm:block"
      >
        <div className="flex items-center gap-1.5 text-[10px] font-semibold text-warning">
          <Zap className="size-3.5" />
          ATS fix
        </div>
        <p className="mt-1.5 text-[10px] leading-relaxed text-muted-foreground">
          “Responsible for” → “Owned AWS cost optimization, saving $18k/mo.”
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="surface animate-float-slow absolute -bottom-5 -left-3 hidden rounded-2xl px-3 py-2.5 shadow-float sm:flex sm:items-center sm:gap-2"
      >
        <span className="grid size-7 place-items-center rounded-lg bg-chart-2/15 text-chart-2">
          <Sparkles className="size-3.5" />
        </span>
        <div>
          <p className="text-[10px] font-semibold">12 rewrites ready</p>
          <p className="text-[9px] text-muted-foreground">Apply one or all</p>
        </div>
      </motion.div>
    </div>
  );
}
