import { Check, Search, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

function KeywordGroup({ title, description, keywords, variant, icon: Icon }) {
  return (
    <div className="rounded-xl border border-border bg-background/40 p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            className={`grid size-7 place-items-center rounded-lg ${
              variant === "success" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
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
      <div className="mt-3 flex flex-wrap gap-1.5">
        {keywords.length === 0 ? (
          <p className="text-[11px] text-muted-foreground">None returned.</p>
        ) : (
          keywords.map((keyword) => (
            <span
              key={keyword}
              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                variant === "success"
                  ? "border-success/20 bg-success/6 text-success"
                  : "border-warning/20 bg-warning/6 text-warning"
              }`}
            >
              {keyword}
            </span>
          ))
        )}
      </div>
    </div>
  );
}

export default function KeywordChips({ keywords, targetRole }) {
  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>Keyword coverage</CardTitle>
          <CardDescription>
            {targetRole ? `Matched against ${targetRole}` : "Role-relevant terms found in the resume"}
          </CardDescription>
        </div>
        <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary">
          <Search className="size-4" />
        </span>
      </CardHeader>
      <CardContent className="grid gap-3 md:grid-cols-2">
        <KeywordGroup
          title="Present"
          description="Already showing up"
          keywords={keywords?.present || []}
          variant="success"
          icon={Check}
        />
        <KeywordGroup
          title="Missing"
          description="Consider adding only if true"
          keywords={keywords?.missing || []}
          variant="warning"
          icon={X}
        />
      </CardContent>
    </Card>
  );
}
