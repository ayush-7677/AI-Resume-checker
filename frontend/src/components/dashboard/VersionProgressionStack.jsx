import { ArrowRight, FileStack, GitBranch } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { scoreColor, relativeTime } from "@/lib/utils";

export default function VersionProgressionStack({ data = [] }) {
  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>Version progression</CardTitle>
          <CardDescription>How far each resume has come</CardDescription>
        </div>
        <Link
          to="/versions"
          className="flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
        >
          View archive
          <ArrowRight className="size-3" />
        </Link>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <div className="grid h-52 place-items-center rounded-xl border border-dashed border-border bg-muted/20">
            <div className="text-center">
              <FileStack className="mx-auto size-6 text-muted-foreground/60" />
              <p className="mt-2 text-sm font-medium">No resumes yet</p>
              <p className="mt-1 text-xs text-muted-foreground">Your version stacks will appear here.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            {data.slice(0, 5).map((resume) => {
              const score = resume.latestScore ?? resume.bestScore;
              return (
                <Link
                  key={resume._id}
                  to={`/resumes/${resume._id}`}
                  className="group flex items-center gap-3 rounded-xl border border-transparent p-2.5 transition-colors hover:border-border hover:bg-secondary/40"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground">
                    <GitBranch className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold">{resume.title}</p>
                    <div className="mt-1 flex items-center gap-2 text-[10px] text-muted-foreground">
                      <span>{resume.versionsCount} version{resume.versionsCount === 1 ? "" : "s"}</span>
                      <span>·</span>
                      <span>{relativeTime(resume.updatedAt)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(resume.versionsCount, 6) }).map((_, index) => (
                      <span
                        key={index}
                        className="size-1.5 rounded-full"
                        style={{
                          backgroundColor:
                            index === Math.min(resume.versionsCount, 6) - 1
                              ? "var(--primary)"
                              : "var(--border)",
                        }}
                      />
                    ))}
                  </div>
                  <span
                    className="w-8 text-right font-display text-sm font-semibold tabular-nums"
                    style={{ color: scoreColor(score) }}
                  >
                    {score ?? "—"}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
