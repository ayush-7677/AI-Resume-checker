import * as React from "react";
import {
  ArrowRight,
  FilePlus2,
  Files,
  Gauge,
  GitBranch,
  RefreshCw,
  Sparkles,
  Target,
  Trophy,
  UploadCloud,
} from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDashboard } from "@/hooks/useAnalytics";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/progress";
import KpiSparklineCard from "@/components/dashboard/KpiSparklineCard";
import ScoreEvolutionChart from "@/components/dashboard/ScoreEvolutionChart";
import ReadinessGauge from "@/components/dashboard/ReadinessGauge";
import VersionProgressionStack from "@/components/dashboard/VersionProgressionStack";
import RecentActivityFeed from "@/components/dashboard/RecentActivityFeed";
import PdfDropzone from "@/components/resume/PdfDropzone";
import { formatDate } from "@/lib/utils";

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-9 w-64" />
        </div>
        <Skeleton className="h-10 w-32" />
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
      <div className="grid gap-4 lg:grid-cols-2">
        <Skeleton className="h-[330px] rounded-2xl" />
        <Skeleton className="h-[330px] rounded-2xl" />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { data, isLoading, isError, error, refetch, isFetching } = useDashboard();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const uploadOpen = searchParams.get("upload") === "1";

  const setUploadOpen = (open) => {
    const next = new URLSearchParams(searchParams);
    if (open) next.set("upload", "1");
    else next.delete("upload");
    setSearchParams(next, { replace: true });
  };

  const onUploaded = (result) => {
    setUploadOpen(false);
    navigate(`/resumes/${result.resume.id}`);
  };

  if (isLoading) return <DashboardSkeleton />;

  if (isError) {
    return (
      <Card className="mx-auto mt-10 max-w-xl p-8 text-center">
        <p className="font-display text-xl font-semibold">Could not load your dashboard</p>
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

  const kpis = data.kpis;
  const hasResumes = kpis.totalResumes > 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              {formatDate(new Date(), { weekday: "long", month: "long", day: "numeric" })}
            </p>
            {user?.targetRoleDefault && (
              <Badge variant="neutral">
                <Target className="size-3" />
                {user.targetRoleDefault}
              </Badge>
            )}
          </div>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {greeting()}, {user?.name?.split(" ")[0]}.
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {hasResumes
              ? "Here is how your resume performance is trending."
              : "Upload a resume to get your first honest ATS teardown."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => refetch()}
            aria-label="Refresh dashboard"
            title="Refresh"
            disabled={isFetching}
          >
            <RefreshCw className={`size-4 ${isFetching ? "animate-spin" : ""}`} />
          </Button>
          <Button onClick={() => setUploadOpen(true)}>
            <FilePlus2 className="size-4" />
            New resume
          </Button>
        </div>
      </div>

      {!hasResumes ? (
        <div className="grid overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-card lg:grid-cols-[1fr_1fr]">
          <div className="relative flex flex-col justify-center overflow-hidden p-7 sm:p-10">
            <div className="hero-glow absolute inset-0 -z-10 opacity-80" />
            <div className="dot-pattern absolute inset-0 -z-10 opacity-20" />
            <span className="grid size-12 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-glow">
              <UploadCloud className="size-6" />
            </span>
            <h2 className="mt-6 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Your first roast starts with a PDF.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              We extract your resume, score it against a target role, and hand you a concrete list
              of fixes and rewrites. Version 1 is saved forever.
            </p>
            <div className="mt-6 space-y-3">
              {[
                "Text-based PDF, 5 MB maximum",
                "Parsed into nine structured sections",
                "Then analyzed by Gemini 2.5 Flash",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="grid size-5 place-items-center rounded-full bg-success/10 text-success">
                    <ArrowRight className="size-3" />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center border-t border-border bg-background/50 p-5 lg:border-l lg:border-t-0 sm:p-8">
            <PdfDropzone onUploaded={onUploaded} className="w-full" />
          </div>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiSparklineCard
              label="Average ATS score"
              value={kpis.avgScore}
              suffix="/ 100"
              icon={Gauge}
              sparkline={kpis.scoreSparkline}
              delta={kpis.scoreDelta}
              hint={`Across ${kpis.totalAnalyses} analyses`}
              accent="var(--chart-1)"
            />
            <KpiSparklineCard
              label="Best score"
              value={kpis.bestScore}
              suffix="/ 100"
              icon={Trophy}
              sparkline={kpis.scoreSparkline}
              hint="Your strongest analysis so far"
              accent="var(--chart-4)"
            />
            <KpiSparklineCard
              label="Resumes"
              value={kpis.totalResumes}
              icon={Files}
              hint={`${kpis.totalVersions} total versions tracked`}
              accent="var(--chart-2)"
            />
            <KpiSparklineCard
              label="Versions"
              value={kpis.totalVersions}
              icon={GitBranch}
              hint={`${kpis.totalAnalyses} analyses on record`}
              accent="var(--chart-3)"
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ScoreEvolutionChart data={data.scoreEvolution} />
            </div>
            <ReadinessGauge data={data.readinessGauge} />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <VersionProgressionStack data={data.versionStack} />
            <RecentActivityFeed events={data.recentActivity} />
          </div>

          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-gradient-to-r from-primary/8 via-card to-chart-3/8 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-primary/12 text-primary">
                <Sparkles className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">Keep the streak going</p>
                <p className="text-xs text-muted-foreground">
                  Analyze your latest version, then apply the rewrites you trust.
                </p>
              </div>
            </div>
            <Button variant="outline" onClick={() => setUploadOpen(true)}>
              Add another resume
            </Button>
          </div>
        </>
      )}

      <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Upload a resume</DialogTitle>
            <DialogDescription>
              We will extract the text, parse all nine sections, and create an immutable V1. AI
              analysis happens on the next step.
            </DialogDescription>
          </DialogHeader>
          <PdfDropzone onUploaded={onUploaded} compact />
        </DialogContent>
      </Dialog>
    </div>
  );
}
