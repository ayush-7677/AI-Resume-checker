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
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

function EvolutionTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;
  return (
    <div className="rounded-xl border border-border bg-popover/95 p-3 text-xs shadow-float backdrop-blur">
      <p className="font-semibold">
        {data.score}/100 · V{data.versionNumber || "?"}
      </p>
      <p className="mt-0.5 max-w-48 truncate text-muted-foreground">{data.resumeTitle}</p>
      <p className="mt-1 text-[10px] text-muted-foreground">{formatDate(data.date)}</p>
    </div>
  );
}

export default function ScoreEvolutionChart({ data = [] }) {
  const gradientId = React.useId().replace(/:/g, "");

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>Score evolution</CardTitle>
          <CardDescription>Every analysis, in chronological order</CardDescription>
        </div>
        <Badge variant="neutral" className="mt-0.5">
          <Activity className="size-3" />
          {data.length} point{data.length === 1 ? "" : "s"}
        </Badge>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <div className="grid h-[260px] place-items-center rounded-xl border border-dashed border-border bg-muted/20">
            <div className="text-center">
              <Activity className="mx-auto size-6 text-muted-foreground/60" />
              <p className="mt-2 text-sm font-medium">No score history yet</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Analyze your first version to start the chart.
              </p>
              <Link to="/dashboard?upload=1" className="mt-3 inline-block text-xs font-semibold text-primary">
                Upload a resume
              </Link>
            </div>
          </div>
        ) : (
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id={`score-area-${gradientId}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--border)"
                  vertical={false}
                  opacity={0.8}
                />
                <XAxis
                  dataKey="date"
                  tickFormatter={(value) =>
                    new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric" })
                  }
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                  minTickGap={22}
                />
                <YAxis
                  domain={[0, 100]}
                  ticks={[0, 25, 50, 75, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
                  width={42}
                />
                <Tooltip content={<EvolutionTooltip />} cursor={{ stroke: "var(--border)" }} />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="var(--chart-1)"
                  strokeWidth={2.5}
                  fill={`url(#score-area-${gradientId})`}
                  activeDot={{
                    r: 4,
                    stroke: "var(--card)",
                    strokeWidth: 2,
                    fill: "var(--chart-1)",
                  }}
                  dot={false}
                  animationDuration={900}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
