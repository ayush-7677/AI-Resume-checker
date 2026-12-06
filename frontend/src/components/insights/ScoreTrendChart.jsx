import * as React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Activity } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

function TrendTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  return (
    <div className="rounded-xl border border-border bg-popover/95 p-3 text-xs shadow-float backdrop-blur">
      <p className="font-semibold">
        {point.score}/100 · V{point.versionNumber ?? "?"}
      </p>
      <p className="mt-0.5 max-w-56 truncate text-muted-foreground">{point.resumeTitle}</p>
      <p className="mt-1 text-[10px] text-muted-foreground">{formatDate(point.date)}</p>
    </div>
  );
}

export default function ScoreTrendChart({ data = [] }) {
  const gradientId = React.useId().replace(/:/g, "");

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div>
          <CardTitle>Score trend</CardTitle>
          <CardDescription>Chronological ATS scores across every resume</CardDescription>
        </div>
        <Badge variant="neutral">
          <Activity className="size-3" />
          {data.length} analyses
        </Badge>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <div className="grid h-[280px] place-items-center rounded-xl border border-dashed border-border bg-muted/20 text-center">
            <div>
              <Activity className="mx-auto size-6 text-muted-foreground/60" />
              <p className="mt-2 text-sm font-medium">No trend yet</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Analyze a version to start building the line.
              </p>
            </div>
          </div>
        ) : (
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 8, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id={`trend-${gradientId}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="date"
                  tickFormatter={(value) =>
                    new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                  }
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                  minTickGap={24}
                />
                <YAxis
                  domain={[0, 100]}
                  ticks={[0, 25, 50, 75, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                  width={44}
                />
                <Tooltip content={<TrendTooltip />} cursor={{ stroke: "var(--border)" }} />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="var(--chart-1)"
                  strokeWidth={2.5}
                  fill={`url(#trend-${gradientId})`}
                  activeDot={{
                    r: 4,
                    stroke: "var(--card)",
                    strokeWidth: 2,
                    fill: "var(--chart-1)",
                  }}
                  dot={false}
                  animationDuration={800}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
