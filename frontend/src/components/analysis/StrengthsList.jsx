import { CheckCircle2, Quote } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function StrengthsList({ strengths = [] }) {
  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>What already works</CardTitle>
          <CardDescription>Keep these signals intact when editing</CardDescription>
        </div>
        <span className="grid size-8 place-items-center rounded-lg bg-success/10 text-success">
          <CheckCircle2 className="size-4" />
        </span>
      </CardHeader>
      <CardContent className="space-y-3">
        {strengths.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
            No strengths returned.
          </p>
        ) : (
          strengths.map((strength, index) => (
            <div
              key={`${strength.title}-${index}`}
              className="rounded-xl border border-border bg-background/40 p-3.5"
            >
              <p className="flex items-center gap-2 text-[12.5px] font-semibold">
                <CheckCircle2 className="size-3.5 shrink-0 text-success" />
                {strength.title}
              </p>
              <div className="mt-1.5 flex items-start gap-2 pl-5.5 text-[11px] leading-relaxed text-muted-foreground">
                <Quote className="mt-0.5 size-2.5 shrink-0 rotate-180" />
                {strength.evidence}
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
