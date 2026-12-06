import { motion } from "framer-motion";
import {
  FileDown,
  GitCompareArrows,
  LineChart,
  ScanSearch,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: ScanSearch,
    title: "ATS score, explained",
    body: "A 100-point score broken into keywords, formatting, impact and clarity — with the exact evidence behind every deduction.",
    accent: "from-indigo-500/15 to-transparent text-indigo-500",
  },
  {
    icon: Sparkles,
    title: "Truthful bullet rewrites",
    body: "Gemini proposes 10–15 stronger bullets using only facts already on your resume. Pick the ones you trust, or apply all.",
    accent: "from-violet-500/15 to-transparent text-violet-500",
  },
  {
    icon: ShieldCheck,
    title: "Immutable versions",
    body: "Every upload and rewrite is preserved forever. V1 never changes, so you can always prove what improved.",
    accent: "from-emerald-500/15 to-transparent text-emerald-500",
  },
  {
    icon: GitCompareArrows,
    title: "Word & line diffs",
    body: "Compare any two versions side by side. See exactly which bullets changed, what was added, and what disappeared.",
    accent: "from-cyan-500/15 to-transparent text-cyan-500",
  },
  {
    icon: FileDown,
    title: "ATS-safe PDF export",
    body: "Export a clean, single-column PDF with selectable text. No tables, columns or graphics that confuse parsers.",
    accent: "from-amber-500/15 to-transparent text-amber-500",
  },
  {
    icon: LineChart,
    title: "Pattern-level insights",
    body: "Spot recurring issues, missed keywords and score trends across every resume and version you analyze.",
    accent: "from-rose-500/15 to-transparent text-rose-500",
  },
];

export default function FeaturesGrid() {
  return (
    <section id="features" className="relative border-y border-border/70 bg-card/25 py-24">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Not another generic score
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            A full ATS teardown, not a vanity number
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Every score comes with the reasoning, a fix, and a version you can compare. The result
            is a resume you can defend in an interview.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
              className="group surface relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-glow"
            >
              <div
                className={`mb-5 grid size-11 place-items-center rounded-2xl bg-gradient-to-br ${feature.accent} ring-1 ring-border`}
              >
                <feature.icon className="size-5" />
              </div>
              <h3 className="font-display text-[17px] font-semibold">{feature.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{feature.body}</p>
              <div className="pointer-events-none absolute -bottom-12 -right-12 size-32 rounded-full bg-primary/5 blur-2xl transition-opacity group-hover:opacity-100" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
