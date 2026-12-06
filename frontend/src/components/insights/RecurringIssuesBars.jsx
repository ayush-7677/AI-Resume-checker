import * as React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AlertTriangle, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const severityColors = {
  high: "var(--destructive)",
  medium: "var(--warning)",
  low: "var(--chart-3)",
};

function IssueTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const issue = payload[0].payload;
  return (
    <div className="max-w-64 rounded-xl border border-border bg-popover/95 p-3 text-xs shadow-float backdrop-blur">
      <p className="font-semibold">{issue.title}</p>
      <p className="mt-1 text-[10px] capitalize text-muted-foreground">
        {issue.severity} severity · seen {issue.count} time{issue.count === 1 ? "" : "s"}
      </p>
      {issue.fix && (
        <p className="mt-2 border-t border-border pt-2 text-[10px] leading-relaxed text-muted-foreground">
          {issue.fix}
        </p>
      )}
    </div>
  );
}

export default function RecurringIssuesBars({ issues = [] }) {
  const data = [...issues].slice(0, 8).reverse();

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>Recurring issues</CardTitle>
          <CardDescription>What keeps showing up across analyses</CardDescription>
        </div>
        <span className="grid size-8 place-items-center rounded-lg bg-warning/10 text-warning">
          <AlertTriangle className="size-4" />
        </span>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <div className="grid h-56 place-items-center rounded-xl border border-dashed border-border bg-muted/20 text-center">
            <div>
              <ShieldCheck className="mx-auto size-6 text-muted-foreground/60" />
              <p className="mt-2 text-sm font-medium">No recurring issues</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Analyze a few versions to surface patterns.
              </p>
            </div>
          </div>
        ) : (
          <>
            <div
              className="w-full"
              style={{ height: Math.max(230, data.length * 38) }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data}
                  layout="vertical"
                  margin={{ top: 0, right: 18, left: 0, bottom: 0 }}
                  barCategoryGap={8}
                >
                  <CartesianGrid
                    horizontal={false}
                    strokeDasharray="3 3"
                    stroke="var(--border)"
                  />
                  <XAxis
                    type="number"
                    allowDecimals={false}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 9, fill: "var(--muted-foreground)" }}
                  />
                  <YAxis
                    type="category"
                    dataKey="title"
                    width={146}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 9.5, fill: "var(--foreground)" }}
                    tickFormatter={(value) =>
                      value.length > 24 ? `${value.slice(0, 23)}…` : value
                    }
                  />
                  <Tooltip content={<IssueTooltip />} cursor={{ fill: "var(--muted)" }} />
                  <Bar dataKey="count" radius={[0, 6, 6, 0]} maxBarSize={14}>
                    {data.map((issue, index) => (
                      <Cell
                        key={index}
                        fill={severityColors[issue.severity] || "var(--chart-1)"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 flex flex-wrap gap-3 border-t border-border pt-3 text-[9px] text-muted-foreground">
              {Object.entries(severityColors).map(([severity, color]) => (
                <span key={severity} className="flex items-center gap-1.5 capitalize">
                  <span className="size-1.5 rounded-full" style={{ backgroundColor: color }} />
                  {severity}
                </span>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
