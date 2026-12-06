import * as React from "react";
import {
  ArrowDownUp,
  ArrowRight,
  CalendarDays,
  FileStack,
  GitBranch,
  LoaderCircle,
  RefreshCw,
  Search,
  Sparkles,
  UploadCloud,
  Wand2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/progress";
import { useVersions } from "@/hooks/useAnalytics";
import { cn, formatDateTime, relativeTime } from "@/lib/utils";

function VersionsSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-9 w-64" />
      </div>
      <Skeleton className="h-[72px] rounded-2xl" />
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-[92px] rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

export default function VersionsPage() {
  const [search, setSearch] = React.useState("");
  const [debouncedSearch, setDebouncedSearch] = React.useState("");
  const [source, setSource] = React.useState("");
  const [sort, setSort] = React.useState("newest");

  React.useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  const params = {
    ...(debouncedSearch ? { search: debouncedSearch } : {}),
    ...(source ? { source } : {}),
    sort,
  };

  const { data, isLoading, isError, error, refetch, isFetching } = useVersions(params);
  const versions = data?.versions || [];
  const hasFilters = Boolean(debouncedSearch || source);

  if (isLoading) return <VersionsSkeleton />;

  if (isError) {
    return (
      <Card className="mx-auto mt-10 max-w-xl p-8 text-center">
        <p className="font-display text-xl font-semibold">Could not load versions</p>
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

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Immutable archive
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Every version, on record.
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">
            Uploads and AI rewrites are preserved forever. Open any version to inspect its structured
            resume, analysis or diff.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => refetch()}
            disabled={isFetching}
            aria-label="Refresh versions"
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

      <div className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by resume title or file name…"
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Select
            value={source}
            onChange={(event) => setSource(event.target.value)}
            className="w-full sm:w-40"
            aria-label="Filter by source"
          >
            <option value="">All sources</option>
            <option value="upload">Uploaded</option>
            <option value="ai_rewrite">AI rewrite</option>
          </Select>
          <Select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="w-full sm:w-36"
            aria-label="Sort versions"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </Select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="text-[11px] text-muted-foreground">
          <span className="font-semibold text-foreground">{versions.length}</span> version
          {versions.length === 1 ? "" : "s"}
          {hasFilters ? " matching filters" : " in your archive"}
        </p>
        {hasFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearch("");
              setSource("");
            }}
          >
            Clear filters
          </Button>
        )}
      </div>

      {versions.length === 0 ? (
        <Card className="grid min-h-[320px] place-items-center p-8 text-center">
          <div className="max-w-sm">
            <FileStack className="mx-auto size-9 text-muted-foreground/50" />
            <p className="mt-3 font-display text-xl font-semibold">
              {hasFilters ? "No versions match" : "Your archive is empty"}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {hasFilters
                ? "Try a different keyword or source filter."
                : "Upload a PDF to create V1. Every rewrite after that becomes an immutable new version."}
            </p>
            {hasFilters ? (
              <Button
                variant="outline"
                className="mt-4"
                size="sm"
                onClick={() => {
                  setSearch("");
                  setSource("");
                }}
              >
                Clear filters
              </Button>
            ) : (
              <Link to="/dashboard?upload=1">
                <Button className="mt-4" size="sm">
                  <UploadCloud className="size-3.5" />
                  Upload a resume
                </Button>
              </Link>
            )}
          </div>
        </Card>
      ) : (
        <div className="space-y-2.5">
          {versions.map((version) => (
            <div
              key={version._id}
              className="group surface flex flex-col gap-3 rounded-2xl p-4 transition-all hover:border-primary/25 sm:flex-row sm:items-center"
            >
              <div
                className={cn(
                  "grid size-11 shrink-0 place-items-center rounded-xl text-[11px] font-bold",
                  version.source === "ai_rewrite"
                    ? "bg-primary/10 text-primary"
                    : "bg-muted text-muted-foreground",
                )}
              >
                V{version.versionNumber}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    to={`/resumes/${version.resumeId}?versionId=${version._id}&tab=resume`}
                    className="max-w-[420px] truncate text-sm font-semibold transition-colors group-hover:text-primary"
                  >
                    {version.resumeTitle}
                  </Link>
                  <Badge variant={version.source === "ai_rewrite" ? "default" : "neutral"}>
                    {version.source === "ai_rewrite" ? (
                      <Sparkles className="size-3" />
                    ) : (
                      <GitBranch className="size-3" />
                    )}
                    {version.source === "ai_rewrite" ? "AI rewrite" : "Upload"}
                  </Badge>
                  {version.latestScore !== null && version.latestScore !== undefined && (
                    <Badge variant="success">Score {version.latestScore}</Badge>
                  )}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <CalendarDays className="size-3" />
                    {formatDateTime(version.createdAt)}
                  </span>
                  {version.parentVersionNumber && (
                    <span>Parent V{version.parentVersionNumber}</span>
                  )}
                  {version.appliedRewriteCount > 0 && (
                    <span className="flex items-center gap-1">
                      <Wand2 className="size-3" />
                      {version.appliedRewriteCount} rewrites applied
                    </span>
                  )}
                  <span>{relativeTime(version.createdAt)}</span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 self-end sm:self-auto">
                <Link
                  to={`/resumes/${version.resumeId}?versionId=${version._id}&tab=diff`}
                  className="hidden sm:block"
                >
                  <Button variant="ghost" size="sm">
                    <ArrowDownUp className="size-3.5" />
                    Diff
                  </Button>
                </Link>
                <Link to={`/resumes/${version.resumeId}?versionId=${version._id}&tab=analysis`}>
                  <Button variant="outline" size="sm">
                    Open
                    <ArrowRight className="size-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {isFetching && !isLoading && (
        <div className="flex items-center justify-center gap-2 text-[10px] text-muted-foreground">
          <LoaderCircle className="size-3 animate-spin" />
          Refreshing archive…
        </div>
      )}
    </div>
  );
}
