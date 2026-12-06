import { ArrowDownRight, ArrowRight, ArrowUpRight, FileStack, Minus } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn, relativeTime, scoreColor } from "@/lib/utils";

function Delta({ value }) {
  if (value === null || value === undefined) {
    return <span className="text-[10px] text-muted-foreground">—</span>;
  }
  if (value === 0) {
    return (
      <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-muted-foreground">
        <Minus className="size-3" />0
      </span>
    );
  }
  const positive = value > 0;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[10px] font-semibold",
        positive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive",
      )}
    >
      {positive ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
      {positive ? "+" : ""}
      {value}
    </span>
  );
}

export default function ResumePerformanceTable({ resumes = [] }) {
  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>Resume performance</CardTitle>
          <CardDescription>Compare score movement per resume</CardDescription>
        </div>
        <Link
          to="/versions"
          className="flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
        >
          Version archive
          <ArrowRight className="size-3" />
        </Link>
      </CardHeader>
      <CardContent>
        {resumes.length === 0 ? (
          <div className="grid h-40 place-items-center rounded-xl border border-dashed border-border bg-muted/20 text-center">
            <div>
              <FileStack className="mx-auto size-6 text-muted-foreground/60" />
              <p className="mt-2 text-sm font-medium">No resumes yet</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Upload a resume to start comparing performance.
              </p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                  <th className="pb-2 pl-1 font-semibold">Resume</th>
                  <th className="pb-2 text-center font-semibold">Versions</th>
                  <th className="pb-2 text-center font-semibold">Latest</th>
                  <th className="pb-2 text-center font-semibold">Best</th>
                  <th className="pb-2 text-center font-semibold">Change</th>
                  <th className="pb-2 pr-1 text-right font-semibold">Updated</th>
                </tr>
              </thead>
              <tbody>
                {resumes.map((resume) => (
                  <tr
                    key={resume.resumeId}
                    className="group border-b border-border/60 last:border-0"
                  >
                    <td className="py-3 pl-1">
                      <Link
                        to={`/resumes/${resume.resumeId}`}
                        className="block max-w-[300px] truncate text-xs font-semibold transition-colors group-hover:text-primary"
                      >
                        {resume.title}
                      </Link>
                      <p className="mt-0.5 text-[9.5px] text-muted-foreground">
                        V{resume.versionsCount} · {relativeTime(resume.updatedAt)}
                      </p>
                    </td>
                    <td className="py-3 text-center">
                      <Badge variant="neutral">{resume.versionsCount}</Badge>
                    </td>
                    <td className="py-3 text-center">
                      <span
                        className="font-display text-sm font-semibold tabular-nums"
                        style={{ color: scoreColor(resume.latestScore) }}
                      >
                        {resume.latestScore ?? "—"}
                      </span>
                    </td>
                    <td className="py-3 text-center">
                      <span
                        className="font-display text-sm font-semibold tabular-nums"
                        style={{ color: scoreColor(resume.bestScore) }}
                      >
                        {resume.bestScore ?? "—"}
                      </span>
                    </td>
                    <td className="py-3 text-center">
                      <Delta value={resume.delta} />
                    </td>
                    <td className="py-3 pr-1 text-right text-[10px] text-muted-foreground">
                      {relativeTime(resume.updatedAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
