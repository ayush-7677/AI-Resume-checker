import { cn } from "@/lib/utils";

export function Progress({ value = 0, max = 100, className, indicatorClassName }) {
  const percent = Math.min(100, Math.max(0, (Number(value) / max) * 100));
  return (
    <div
      className={cn("h-2 w-full overflow-hidden rounded-full bg-secondary", className)}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      <div
        className={cn("h-full rounded-full bg-primary transition-[width] duration-700", indicatorClassName)}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

export function Separator({ className, orientation = "horizontal" }) {
  return (
    <div
      role="separator"
      className={cn(
        "shrink-0 bg-border",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        className,
      )}
    />
  );
}

export function Skeleton({ className }) {
  return <div className={cn("animate-pulse rounded-xl bg-muted", className)} />;
}
