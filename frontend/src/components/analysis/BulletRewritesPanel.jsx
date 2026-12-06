import * as React from "react";
import { Check, LoaderCircle, Sparkles, Wand2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function BulletRewritesPanel({ analysis, onApply, isApplying }) {
  const [selected, setSelected] = React.useState(new Set());
  const rewrites = analysis?.bulletRewrites || [];

  React.useEffect(() => {
    setSelected(new Set());
  }, [analysis?.id]);

  const toggle = (id) => {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const allSelected = rewrites.length > 0 && selected.size === rewrites.length;

  const toggleAll = () => {
    setSelected(allSelected ? new Set() : new Set(rewrites.map((rewrite) => rewrite.id)));
  };

  if (!analysis) {
    return (
      <Card className="grid min-h-[320px] place-items-center p-8 text-center">
        <div>
          <Wand2 className="mx-auto size-8 text-muted-foreground/50" />
          <p className="mt-3 text-sm font-medium">No rewrites yet</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Run an ATS analysis to generate bullet-level recommendations.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>Bullet rewrites</CardTitle>
          <CardDescription>
            Accept only what is true. Each accepted bullet creates a new immutable version.
          </CardDescription>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Badge variant="success">{rewrites.length} ready</Badge>
          <Button variant="ghost" size="sm" onClick={toggleAll}>
            {allSelected ? "Clear all" : "Select all"}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {rewrites.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
            No bullet rewrites were returned for this version.
          </p>
        ) : (
          rewrites.map((rewrite, index) => {
            const checked = selected.has(rewrite.id);
            return (
              <label
                key={rewrite.id || index}
                className={cn(
                  "block cursor-pointer rounded-xl border p-4 transition-all",
                  checked
                    ? "border-primary/35 bg-primary/4 shadow-[inset_0_0_0_1px_var(--primary)]"
                    : "border-border bg-background/40 hover:border-primary/20",
                )}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={cn(
                      "mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border transition-colors",
                      checked
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-input bg-card",
                    )}
                  >
                    {checked && <Check className="size-3" />}
                  </span>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(rewrite.id)}
                    className="sr-only"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="neutral">{rewrite.section}</Badge>
                      <span className="text-[10px] text-muted-foreground">
                        Entry {rewrite.entryIndex + 1} · Bullet {rewrite.bulletIndex + 1}
                      </span>
                    </div>

                    <div className="mt-3 grid gap-2 lg:grid-cols-2">
                      <div className="rounded-lg border border-border bg-muted/30 p-3">
                        <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                          Original
                        </p>
                        <p className="text-[11.5px] leading-relaxed text-muted-foreground line-through decoration-destructive/40">
                          {rewrite.original}
                        </p>
                      </div>
                      <div className="rounded-lg border border-success/20 bg-success/4 p-3">
                        <p className="mb-1 flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-success">
                          <Sparkles className="size-2.5" />
                          Rewritten
                        </p>
                        <p className="text-[11.5px] font-medium leading-relaxed">{rewrite.rewritten}</p>
                      </div>
                    </div>

                    <p className="mt-2 text-[10.5px] leading-relaxed text-muted-foreground">
                      <span className="font-semibold text-foreground/70">Why: </span>
                      {rewrite.rationale}
                    </p>
                  </div>
                </div>
              </label>
            );
          })
        )}
      </CardContent>

      <div className="sticky bottom-0 flex flex-col gap-3 border-t border-border bg-card/95 px-5 py-3.5 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] text-muted-foreground">
          <span className="font-semibold text-foreground">{selected.size}</span> selected ·{" "}
          {rewrites.length} available
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            variant="outline"
            size="sm"
            disabled={selected.size === 0 || isApplying}
            onClick={() => onApply({ selectedRewriteIds: [...selected] })}
          >
            {isApplying && <LoaderCircle className="size-3.5 animate-spin" />}
            Apply selected ({selected.size})
          </Button>
          <Button
            size="sm"
            disabled={!rewrites.length || isApplying}
            onClick={() => onApply({ applyAll: true })}
          >
            {isApplying ? <LoaderCircle className="size-3.5 animate-spin" /> : <Wand2 className="size-3.5" />}
            Apply all {rewrites.length}
          </Button>
        </div>
      </div>
    </Card>
  );
}
