import { AlertCircle, AlertTriangle, CircleAlert, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const severity = {
  high: {
    label: "High",
    variant: "danger",
    icon: CircleAlert,
    card: "border-destructive/20 bg-destructive/4",
    color: "text-destructive",
  },
  medium: {
    label: "Medium",
    variant: "warning",
    icon: AlertTriangle,
    card: "border-warning/20 bg-warning/4",
    color: "text-warning",
  },
  low: {
    label: "Low",
    variant: "neutral",
    icon: AlertCircle,
    card: "border-border bg-background/40",
    color: "text-muted-foreground",
  },
};

export default function IssuesList({ issues = [] }) {
  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>Issues to fix</CardTitle>
          <CardDescription>Ordered by ATS and recruiter impact</CardDescription>
        </div>
        <Badge variant="danger">{issues.length} findings</Badge>
      </CardHeader>
      <CardContent className="space-y-3">
        {issues.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
            No issues returned.
          </p>
        ) : (
          issues.map((issue, index) => {
            const config = severity[issue.severity] || severity.low;
            const Icon = config.icon;
            return (
              <div key={`${issue.title}-${index}`} className={`rounded-xl border p-4 ${config.card}`}>
                <div className="flex items-start gap-3">
                  <span className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-background/70 ${config.color}`}>
                    <Icon className="size-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-[13px] font-semibold">{issue.title}</p>
                      <Badge variant={config.variant}>{config.label}</Badge>
                    </div>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
                      {issue.description}
                    </p>
                    <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-border/70 bg-card/60 px-3 py-2">
                      <Wrench className="mt-0.5 size-3 shrink-0 text-primary" />
                      <p className="text-[11px] leading-relaxed text-foreground/80">
                        <span className="font-semibold">Fix: </span>
                        {issue.fix}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </CardContent>
    </Card>
  );
}
