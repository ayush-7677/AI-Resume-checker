import * as React from "react";
import { ArrowRight, Gauge } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { scoreColor } from "@/lib/utils";

const dimensionMeta = [
  { key: "keywords", label: "Keywords", color: "var(--chart-1)" },
  { key: "formatting", label: "Formatting", color: "var(--chart-2)" },
  { key: "impact", label: "Impact", color: "var(--chart-3)" },
  { key: "clarity", label: "Clarity", color: "var(--chart-4)" },
];

export default function ReadinessGauge({ data }) {
  const gradientId = React.useId().replace(/:/g, "");
  const score = data?.score ?? null;
  const radius = 55;
  const circumference = 2 * Math.PI * radius;
  const progress = ((score || 0) / 100) * circumference;

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>Readiness</CardTitle>
          <CardDescription>Latest ATS analysis</CardDescription>
        </div>
        <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary">
          <Gauge className="size-4" />
        </span>
      </CardHeader>
      <CardContent>
        {!data ? (
          <div className="grid h-[290px] place-items-center rounded-xl border border-dashed border-border bg-muted/20">
            <div className="text-center">
              <Gauge className="mx-auto size-6 text-muted-foreground/60" />
              <p className="mt-2 text-sm font-medium">Not analyzed yet</p>
              <p className="mt-1 text-xs text-muted-foreground">Run an ATS analysis to see readiness.</p>
            </div>
          </div>
        ) : (
          <div className="flex h-full flex-col">
            <div className="relative mx-auto mt-1 size-[150px]">
              <svg viewBox="0 0 140 140" className="size-full -rotate-90">
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="var(--muted)"
                  strokeWidth="10"
                />
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke={`url(#readiness-${gradientId})`}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference - progress}
                  style={{ transition: "stroke-dashoffset 1s ease" }}
                />
                <defs>
                  <linearGradient id={`readiness-${gradientId}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" />
                    <stop offset="55%" stopColor="var(--chart-2)" />
                    <stop offset="100%" stopColor="var(--chart-3)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <p
                    className="font-display text-4xl font-bold leading-none tabular-nums"
                    style={{ color: scoreColor(score) }}
                  >
                    {score}
                  </p>
                  <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    of 100
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-2 flex justify-center">
              <Badge variant="neutral" className="max-w-full truncate">
                {data.targetRole}
              </Badge>
            </div>

            <div className="mt-4 space-y-3">
              {dimensionMeta.map((dimension) => {
                const value = data.dimensions?.[dimension.key] ?? 0;
                return (
                  <div key={dimension.key}>
                    <div className="mb-1 flex items-center justify-between text-[10px]">
                      <span className="text-muted-foreground">{dimension.label}</span>
                      <span className="font-semibold tabular-nums">{value}/25</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full transition-[width] duration-700"
                        style={{
                          width: `${(value / 25) * 100}%`,
                          backgroundColor: dimension.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <Link
              to={`/resumes/${data.resumeId}?versionId=${data.versionId}&tab=analysis`}
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-primary/80"
            >
              Review the teardown
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
