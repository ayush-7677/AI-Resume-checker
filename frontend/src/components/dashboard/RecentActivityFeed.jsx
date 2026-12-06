import {
  ArrowRight,
  BarChart3,
  Clock3,
  FileStack,
  Sparkles,
  Upload,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { relativeTime } from "@/lib/utils";

const icons = {
  upload: Upload,
  analysis: BarChart3,
  version: Sparkles,
};

export default function RecentActivityFeed({ events = [] }) {
  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>Recent activity</CardTitle>
          <CardDescription>Uploads, analyses and rewrites</CardDescription>
        </div>
        <Link
          to="/history"
          className="flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
        >
          Full history
          <ArrowRight className="size-3" />
        </Link>
      </CardHeader>
      <CardContent>
        {events.length === 0 ? (
          <div className="grid h-52 place-items-center rounded-xl border border-dashed border-border bg-muted/20">
            <div className="text-center">
              <Clock3 className="mx-auto size-6 text-muted-foreground/60" />
              <p className="mt-2 text-sm font-medium">Nothing here yet</p>
              <p className="mt-1 text-xs text-muted-foreground">Upload and analyze a resume to begin.</p>
            </div>
          </div>
        ) : (
          <div className="relative space-y-1">
            <div className="absolute bottom-4 left-[17px] top-4 w-px bg-border" />
            {events.slice(0, 6).map((event) => {
              const Icon = icons[event.type] || FileStack;
              return (
                <Link
                  key={event.id}
                  to={
                    event.type === "analysis"
                      ? `/resumes/${event.resumeId}?versionId=${event.versionId}&tab=analysis`
                      : `/resumes/${event.resumeId}?versionId=${event.versionId}`
                  }
                  className="relative flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-secondary/40"
                >
                  <span className="relative z-10 mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-border bg-card text-muted-foreground">
                    <Icon className="size-3.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="truncate text-xs font-medium">{event.title}</span>
                      {event.score !== null && event.score !== undefined && (
                        <span className="rounded bg-primary/10 px-1 py-0.5 text-[9px] font-bold text-primary">
                          {event.score}
                        </span>
                      )}
                    </span>
                    <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">
                      {event.subtitle}
                    </span>
                  </span>
                  <span className="shrink-0 pt-0.5 text-[9px] text-muted-foreground">
                    {relativeTime(event.timestamp)}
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
