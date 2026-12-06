import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "The diff view is the part I didn't know I needed. I could see every rewrite, keep the honest ones, and prove the score jump to my coach.",
    name: "Priya S.",
    role: "Senior Frontend Engineer",
    initials: "PS",
    color: "from-indigo-500 to-violet-500",
  },
  {
    quote:
      "It called out that I had zero quantified outcomes. The rewrites gave me better language without inventing numbers I couldn't defend.",
    name: "Marcus L.",
    role: "Product Manager",
    initials: "ML",
    color: "from-emerald-500 to-cyan-500",
  },
  {
    quote:
      "I exported the single-column PDF and made it past two ATS screens in the same week. The keyword gap list was brutally accurate.",
    name: "Ananya R.",
    role: "Data Engineer",
    initials: "AR",
    color: "from-amber-500 to-orange-500",
  },
];

const stats = [
  { value: "4×", label: "points scored" },
  { value: "10–15", label: "rewrites per analysis" },
  { value: "∞", label: "immutable versions" },
  { value: "100%", label: "selectable PDF text" },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="border-y border-border/70 bg-card/25 py-24">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Field notes
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Built for people who take their resume seriously
          </h2>
          <div className="mt-5 flex items-center justify-center gap-1 text-warning">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="size-4 fill-current" />
            ))}
            <span className="ml-2 text-xs font-medium text-muted-foreground">
              Trusted feedback from beta users
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="surface flex flex-col rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <Quote className="size-6 text-primary/40" />
              <blockquote className="mt-4 flex-1 text-[13px] leading-relaxed text-muted-foreground">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span
                  className={`grid size-9 place-items-center rounded-xl bg-gradient-to-br ${testimonial.color} text-[11px] font-bold text-white`}
                >
                  {testimonial.initials}
                </span>
                <div>
                  <p className="text-xs font-semibold">{testimonial.name}</p>
                  <p className="text-[10px] text-muted-foreground">{testimonial.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 gap-6 rounded-2xl border border-border bg-background/50 p-6 sm:grid-cols-4 sm:p-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-3xl font-bold tracking-tight text-gradient">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
