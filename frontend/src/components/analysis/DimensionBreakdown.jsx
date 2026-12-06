import { LayoutTemplate, MessageSquareText, Search, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const meta = [
  {
    key: "keywords",
    label: "Keywords",
    icon: Search,
    description: "Role and stack overlap",
    color: "var(--chart-1)",
  },
  {
    key: "formatting",
    label: "Formatting",
    icon: LayoutTemplate,
    description: "ATS parseability",
    color: "var(--chart-2)",
  },
  {
    key: "impact",
    label: "Impact",
    icon: TrendingUp,
    description: "Metrics and ownership",
    color: "var(--chart-3)",
  },
  {
    key: "clarity",
    label: "Clarity",
    icon: MessageSquareText,
    description: "Specific, tight writing",
    color: "var(--chart-4)",
  },
];

export default function DimensionBreakdown({ dimensions }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Dimension breakdown</CardTitle>
        <CardDescription>25 points per dimension, 100 total</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {meta.map((item) => {
            const value = dimensions?.[item.key] ?? 0;
            return (
              <div key={item.key} className="rounded-xl border border-border bg-background/40 p-4">
                <div className="flex items-start justify-between">
                  <span
                    className="grid size-8 place-items-center rounded-lg"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${item.color} 12%, transparent)`,
                      color: item.color,
                    }}
                  >
                    <item.icon className="size-4" />
                  </span>
                  <span className="font-display text-lg font-semibold tabular-nums">
                    {value}
                    <span className="text-[10px] font-normal text-muted-foreground">/25</span>
                  </span>
                </div>
                <p className="mt-3 text-xs font-semibold">{item.label}</p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">{item.description}</p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full transition-[width] duration-700"
                    style={{
                      width: `${(value / 25) * 100}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
