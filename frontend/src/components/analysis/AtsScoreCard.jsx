import * as React from "react";
import { CalendarDays, Sparkles, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatDate, scoreColor } from "@/lib/utils";

export default function AtsScoreCard({ analysis, onReanalyze }) {
  const gradientId = React.useId().replace(/:/g, "");
  if (!analysis) return null;

  const score = analysis.overallScore;
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const label = score >= 80 ? "Strong signal" : score >= 60 ? "Needs sharpening" : "High ATS risk";
  const tone = score >= 80 ? "success" : score >= 60 ? "warning" : "danger";

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col gap-6 p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="relative mx-auto size-[138px] shrink-0">
          <svg viewBox="0 0 130 130" className="size-full -rotate-90">
            <circle cx="65" cy="65" r={radius} fill="none" stroke="var(--muted)" strokeWidth="10" />
            <circle
              cx="65"
              cy="65"
              r={radius}
              fill="none"
              stroke={`url(#ats-score-${gradientId})`}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference - progress}
              style={{ transition: "stroke-dashoffset 1s ease" }}
            />
            <defs>
              <linearGradient id={`ats-score-${gradientId}`} x1="0" y1="0" x2="1" y2="1">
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
                ATS score
              </p>
            </div>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={tone}>{label}</Badge>
            <Badge variant="neutral">
              <Target className="size-3" />
              {analysis.targetRole}
            </Badge>
            <Badge variant="neutral">
              <CalendarDays className="size-3" />
              {formatDate(analysis.createdAt)}
            </Badge>
          </div>
          <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">Recruiter verdict</h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
            {analysis.verdict}
          </p>
          {onReanalyze && (
            <Button variant="outline" size="sm" className="mt-4" onClick={onReanalyze}>
              <Sparkles className="size-3.5" />
              Analyze again
            </Button>
          )}
        </div>
      </div>
      <div className="border-t border-border bg-muted/20 px-5 py-2.5 text-[10px] text-muted-foreground">
        Score = keywords + formatting + impact + clarity (4 × 25 points).
      </div>
    </Card>
  );
}
