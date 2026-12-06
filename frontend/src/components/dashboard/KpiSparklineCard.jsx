import * as React from "react";
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

function Sparkline({ data, color, id }) {
  if (!data?.length) {
    return <div className="h-11 w-full rounded-lg bg-gradient-to-r from-muted/60 to-transparent" />;
  }

  const width = 132;
  const height = 44;
  const pad = 3;
  const values = data.map((value) => Number(value) || 0);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const points = values.map((value, index) => {
    const x = values.length === 1 ? width / 2 : pad + (index / (values.length - 1)) * (width - pad * 2);
    const y = height - pad - ((value - min) / range) * (height - pad * 2);
    return [x, y];
  });

  const line = points.map(([x, y], index) => `${index === 0 ? "M" : "L"}${x},${y}`).join(" ");
  const area = `${line} L${points[points.length - 1][0]},${height} L${points[0][0]},${height} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-11 w-full overflow-visible">
      <defs>
        <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#spark-${id})`} />
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.length > 0 && (
        <circle
          cx={points[points.length - 1][0]}
          cy={points[points.length - 1][1]}
          r="2.8"
          fill={color}
          stroke="var(--card)"
          strokeWidth="1.5"
        />
      )}
    </svg>
  );
}

export default function KpiSparklineCard({
  label,
  value,
  suffix,
  hint,
  icon: Icon,
  sparkline = [],
  delta,
  accent = "var(--chart-1)",
  className,
}) {
  const id = React.useId().replace(/:/g, "");
  const positive = delta > 0;
  const negative = delta < 0;

  return (
    <div className={cn("surface group rounded-2xl p-5 transition-colors hover:border-primary/20", className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.13em] text-muted-foreground">
            {label}
          </p>
          <div className="mt-2 flex items-end gap-1.5">
            <span className="font-display text-[30px] font-semibold leading-none tracking-tight tabular-nums">
              {value ?? "—"}
            </span>
            {suffix && <span className="pb-0.5 text-xs text-muted-foreground">{suffix}</span>}
          </div>
        </div>
        <span
          className="grid size-9 place-items-center rounded-xl border border-border"
          style={{ backgroundColor: `color-mix(in srgb, ${accent} 12%, transparent)`, color: accent }}
        >
          {Icon ? <Icon className="size-4" /> : null}
        </span>
      </div>

      <div className="mt-4 flex items-end justify-between gap-3">
        <div className="min-w-0">
          {delta !== null && delta !== undefined && (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold",
                positive && "bg-success/10 text-success",
                negative && "bg-destructive/10 text-destructive",
                !positive && !negative && "bg-muted text-muted-foreground",
              )}
            >
              {positive ? (
                <ArrowUpRight className="size-3" />
              ) : negative ? (
                <ArrowDownRight className="size-3" />
              ) : (
                <Minus className="size-3" />
              )}
              {delta > 0 ? "+" : ""}
              {delta}
            </span>
          )}
          <p className="mt-1.5 truncate text-[10px] text-muted-foreground">{hint}</p>
        </div>
        <div className="w-[46%] shrink-0">
          <Sparkline data={sparkline} color={accent} id={id} />
        </div>
      </div>
    </div>
  );
}
