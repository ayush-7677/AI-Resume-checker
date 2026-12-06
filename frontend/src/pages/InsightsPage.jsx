import {
  ArrowRight,
  BarChart3,
  FileStack,
  Lightbulb,
  RefreshCw,
  Sparkles,
  Trophy,
  UploadCloud,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/progress";
import KpiSparklineCard from "@/components/dashboard/KpiSparklineCard";
import KeywordGapCloud from "@/components/insights/KeywordGapCloud";
import RecurringIssuesBars from "@/components/insights/RecurringIssuesBars";
import ResumePerformanceTable from "@/components/insights/ResumePerformanceTable";
import ScoreTrendChart from "@/components/insights/ScoreTrendChart";
import { useInsights } from "@/hooks/useAnalytics";
import { cn } from "@/lib/utils";

const severityText = {
  high: "text-destructive bg-destructive/10",
  medium: "text-warning bg-warning/10",
  low: "text-muted-foreground bg-muted",
};

function InsightsSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-9 w-72" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-[154px] rounded-2xl" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Skeleton className="h-[370px] rounded-2xl lg:col-span-2" />
        <Skeleton className="h-[370px] rounded-2xl" />
      </div>
      <Skeleton className="h-[330px] rounded-2xl" />
    </div>
  );
}

function PriorityFixes({ issues = [] }) {
  const priority = issues.slice(0, 4);
  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>Fix priority</CardTitle>
          <CardDescription>Highest-leverage changes first</CardDescription>
        </div>
        <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary">
          <Lightbulb className="size-4" />
        </span>
      </CardHeader>
      <CardContent className="space-y-3">
        {priority.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-5 text-center text-[11px] text-muted-foreground">
            Analyze more resumes to rank fixes.
          </p>
        ) : (
          priority.map((issue, index) => (
            <div key={`${issue.title}-${index}`} className="rounded-xl border border-border bg-background/40 p-3">
              <div className="flex items-start gap-2">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md bg-muted text-[9px] font-bold text-muted-foreground">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[11.5px] font-semibold">{issue.title}</p>
                  <span
                    className={cn(
                      "mt-1 inline-block rounded px-1 py-0.5 text-[8px] font-bold uppercase tracking-wide",
                      severityText[issue.severity] || severityText.low,
                    )}
                  >
                    {issue.severity} · {issue.count}×
                  </span>
                  <p className="mt-1.5 line-clamp-2 text-[10px] leading-relaxed text-muted-foreground">
                    {issue.fix}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}

export default function InsightsPage() {
  const { data, isLoading, isError, error, refetch, isFetching } = useInsights();

  if (isLoading) return <InsightsSkeleton />;

  if (isError) {
    return (
      <Card className="mx-auto mt-10 max-w-xl p-8 text-center">
        <p className="font-display text-xl font-semibold">Could not load insights</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {error?.response?.data?.message || "Check your connection and try again."}
        </p>
        <Button className="mt-5" onClick={() => refetch()}>
          <RefreshCw className="size-4" />
          Retry
        </Button>
      </Card>
    );
  }

  const summary = data.summary;
  const sparkline = data.chronologicalTrend.map((point) => point.score);
  const hasAnalyses = summary.totalAnalyses > 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Portfolio intelligence
            </p>
            <Badge variant="neutral">
              <Sparkles className="size-3" />
              Pattern-level view
            </Badge>
          </div>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Insights that repeat.
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">
            Recurring issues, missed keywords and score movement across every resume and version you
            have analyzed.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => refetch()}
            disabled={isFetching}
            aria-label="Refresh insights"
            title="Refresh"
          >
            <RefreshCw className={cn("size-4", isFetching && "animate-spin")} />
          </Button>
          <Link to="/dashboard?upload=1">
            <Button>
              <UploadCloud className="size-4" />
              Add resume
            </Button>
          </Link>
        </div>
      </div>

      {!hasAnalyses && (
        <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/10 via-card to-chart-3/10 p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-glow">
                <BarChart3 className="size-5" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold">Insights need data</p>
                <p className="mt-0.5 max-w-xl text-xs leading-relaxed text-muted-foreground">
                  Upload a resume and run an ATS analysis. This page will then surface repeated
                  issues, keyword gaps and score trends automatically.
                </p>
              </div>
            </div>
            <Link to="/dashboard?upload=1" className="shrink-0">
              <Button size="sm">
                Upload a resume
                <ArrowRight className="size-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiSparklineCard
          label="Average score"
          value={summary.avgScore}
          suffix="/ 100"
          icon={BarChart3}
          sparkline={sparkline}
          hint={`${summary.totalAnalyses} analyses on record`}
          accent="var(--chart-1)"
        />
        <KpiSparklineCard
          label="Best score"
          value={summary.bestScore}
          suffix="/ 100"
          icon={Trophy}
          sparkline={sparkline}
          hint="Peak performance across versions"
          accent="var(--chart-4)"
        />
        <KpiSparklineCard
          label="Resumes"
          value={summary.totalResumes}
          icon={FileStack}
          hint={`${summary.totalVersions} immutable versions`}
          accent="var(--chart-2)"
        />
        <KpiSparklineCard
          label="Analyses"
          value={summary.totalAnalyses}
          icon={Sparkles}
          hint="Each one scored against its target role"
          accent="var(--chart-3)"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ScoreTrendChart data={data.chronologicalTrend} />
        </div>
        <PriorityFixes issues={data.recurringIssues} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <RecurringIssuesBars issues={data.recurringIssues} />
        <KeywordGapCloud
          missedKeywords={data.missedKeywords}
          keywordAnchors={data.keywordAnchors}
        />
      </div>

      <ResumePerformanceTable resumes={data.perResumeStats} />
    </div>
  );
}
