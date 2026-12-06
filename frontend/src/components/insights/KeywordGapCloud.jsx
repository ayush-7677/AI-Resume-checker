import { Search, Sparkles, X } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

function KeywordColumn({ title, description, keywords, variant, icon: Icon }) {
  const max = Math.max(...keywords.map((item) => item.count), 1);
  return (
    <div className="min-w-0">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`grid size-7 place-items-center rounded-lg ${
              variant === "warning" ? "bg-warning/10 text-warning" : "bg-success/10 text-success"
            }`}
          >
            <Icon className="size-3.5" />
          </span>
          <div>
            <p className="text-xs font-semibold">{title}</p>
            <p className="text-[10px] text-muted-foreground">{description}</p>
          </div>
        </div>
        <Badge variant={variant}>{keywords.length}</Badge>
      </div>

      {keywords.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border p-4 text-center text-[11px] text-muted-foreground">
          Nothing to show yet.
        </p>
      ) : (
        <div className="space-y-2">
          {keywords.map((item) => (
            <div key={item.keyword} className="rounded-lg border border-border bg-background/40 p-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-[11px] font-medium">{item.keyword}</span>
                <span className="shrink-0 text-[9px] tabular-nums text-muted-foreground">
                  {item.count}×
                </span>
              </div>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full ${
                    variant === "warning" ? "bg-warning" : "bg-success"
                  }`}
                  style={{ width: `${Math.max((item.count / max) * 100, 8)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function KeywordGapCloud({ missedKeywords = [], keywordAnchors = [] }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Keyword coverage</CardTitle>
        <CardDescription>
          Missing terms are only worth adding if they are genuinely true.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5 md:grid-cols-2">
        <KeywordColumn
          title="Missed keywords"
          description="Frequently absent from your resumes"
          keywords={missedKeywords}
          variant="warning"
          icon={X}
        />
        <KeywordColumn
          title="Anchored keywords"
          description="Already backed by evidence"
          keywords={keywordAnchors}
          variant="success"
          icon={Sparkles}
        />
      </CardContent>
    </Card>
  );
}
