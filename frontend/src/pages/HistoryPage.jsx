import * as React from "react";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  Clock3,
  FileStack,
  GitBranch,
  History,
  RefreshCw,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/progress";
import { useHistory } from "@/hooks/useAnalytics";
import { cn, formatDate, relativeTime } from "@/lib/utils";

const filters = [
  { value: "all", label: "Everything" },
  { value: "upload", label: "Uploads" },
  { value: "analysis", label: "Analyses" },
  { value: "version", label: "Rewrites" },
];

const typeConfig = {
  upload: {
    icon: UploadCloud,
    color: "text-chart-3",
    bg: "bg-chart-3/10",
    label: "Upload",
  },
  analysis: {
    icon: BarChart3,
    color: "text-chart-1",
    bg: "bg-chart-1/10",
    label: "Analysis",
  },
  version: {
    icon: Sparkles,
    color: "text-primary",
    bg: "bg-primary/10",
    label: "AI rewrite",
  },
};

function HistorySkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-9 w-64" />
      </div>
      <Skeleton className="h-[52px] rounded-xl" />
      <div className="space-y-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-[80px] rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

function groupEvents(events) {
  const groups = new Map();
  for (const event of events) {
    const date = new Date(event.timestamp);
    const key = date.toISOString().slice(0, 10);
    if (!groups.has(key)) {
      groups.set(key, { key, date, events: [] });
    }
    groups.get(key).events.push(event);
  }
  return [...groups.values()];
}

export default function HistoryPage() {
  const [type, setType] = React.useState("all");
  const { data, isLoading, isError, error, refetch, isFetching } = useHistory({
    type,
    limit: 100,
  });

  if (isLoading) return <HistorySkeleton />;

  if (isError) {
    return (
      <Card className="mx-auto mt-10 max-w-xl p-8 text-center">
        <p className="font-display text-xl font-semibold">Could not load history</p>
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

  const events = data?.events || [];
  const groups = groupEvents(events);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Audit trail
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            A record of every move.
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">
            Uploads, ATS analyses and accepted rewrites, in one chronological timeline.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => refetch()}
            disabled={isFetching}
            aria-label="Refresh history"
            title="Refresh"
          >
            <RefreshCw className={cn("size-4", isFetching && "animate-spin")} />
          </Button>
          <Link to="/dashboard?upload=1">
            <Button>
              <UploadCloud className="size-4" />
              Upload resume
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1 rounded-xl border border-border bg-muted/40 p-1">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => setType(filter.value)}
            className={cn(
              "h-8 rounded-lg px-3 text-xs font-medium transition-all",
              type === filter.value
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {filter.label}
          </button>
        ))}
        <span className="ml-auto hidden pr-2 text-[10px] text-muted-foreground sm:block">
          {events.length} event{events.length === 1 ? "" : "s"}
        </span>
      </div>

      {events.length === 0 ? (
        <Card className="grid min-h-[320px] place-items-center p-8 text-center">
          <div className="max-w-sm">
            <History className="mx-auto size-9 text-muted-foreground/50" />
            <p className="mt-3 font-display text-xl font-semibold">No events yet</p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              Upload a resume and run an analysis. Every action will appear here with a timestamp.
            </p>
            <Link to="/dashboard?upload=1">
              <Button className="mt-4" size="sm">
                <UploadCloud className="size-3.5" />
                Upload a resume
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        <div className="space-y-6">
          {groups.map((group) => (
            <section key={group.key}>
              <div className="mb-2 flex items-center gap-2 px-1">
                <CalendarDays className="size-3.5 text-muted-foreground" />
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {formatDate(group.date, {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </h2>
                <span className="h-px flex-1 bg-border" />
                <Badge variant="neutral">{group.events.length}</Badge>
              </div>

              <Card className="overflow-hidden p-0">
                <div className="relative">
                  <div className="absolute bottom-5 left-[31px] top-5 w-px bg-border" />
                  {group.events.map((event) => {
                    const config = typeConfig[event.type] || typeConfig.version;
                    const Icon = config.icon;
                    const href =
                      event.type === "analysis"
                        ? `/resumes/${event.resumeId}?versionId=${event.versionId}&tab=analysis`
                        : `/resumes/${event.resumeId}?versionId=${event.versionId}&tab=resume`;
                    return (
                      <Link
                        key={event.id}
                        to={href}
                        className="group relative flex items-start gap-3 border-b border-border/60 p-3.5 pl-4 pr-4 transition-colors last:border-0 hover:bg-secondary/30 sm:items-center"
                      >
                        <span
                          className={cn(
                            "relative z-10 grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-card",
                            config.color,
                          )}
                        >
                          <Icon className="size-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold">{event.title}</span>
                            <span
                              className={cn(
                                "rounded px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide",
                                config.bg,
                                config.color,
                              )}
                            >
                              {config.label}
                            </span>
                            {event.score !== null && event.score !== undefined && (
                              <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[9px] font-bold text-primary">
                                {event.score}/100
                              </span>
                            )}
                          </span>
                          <span className="mt-0.5 block truncate text-[10.5px] text-muted-foreground">
                            {event.subtitle}
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center gap-1.5 self-start pt-0.5 text-[9.5px] text-muted-foreground sm:self-auto sm:pt-0">
                          <Clock3 className="size-3" />
                          {relativeTime(event.timestamp)}
                          <ArrowRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </Card>
            </section>
          ))}
        </div>
      )}

      {isFetching && !isLoading && (
        <p className="text-center text-[10px] text-muted-foreground">Refreshing timeline…</p>
      )}
    </div>
  );
}
