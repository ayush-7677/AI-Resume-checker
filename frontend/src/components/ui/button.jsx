import * as React from "react";
import { cn } from "@/lib/utils";

const variants = {
  default:
    "bg-primary text-primary-foreground shadow-[0_8px_24px_-12px_var(--primary)] hover:opacity-90",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/75",
  outline:
    "border border-border bg-transparent text-foreground hover:bg-secondary/70 hover:text-secondary-foreground",
  ghost: "text-foreground hover:bg-secondary/70",
  destructive:
    "bg-destructive text-destructive-foreground shadow-[0_8px_24px_-12px_var(--destructive)] hover:opacity-90",
  soft: "bg-accent text-accent-foreground hover:bg-accent/75",
  link: "text-primary underline-offset-4 hover:underline",
};

const sizes = {
  sm: "h-8 rounded-lg px-3 text-xs gap-1.5",
  default: "h-10 rounded-xl px-4 text-sm gap-2",
  lg: "h-12 rounded-xl px-6 text-sm gap-2",
  icon: "h-9 w-9 rounded-xl",
  "icon-sm": "h-7 w-7 rounded-lg",
};

export function buttonVariants({ variant = "default", size = "default", className } = {}) {
  return cn(
    "inline-flex shrink-0 items-center justify-center whitespace-nowrap font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
    variants[variant],
    sizes[size],
    className,
  );
}

export const Button = React.forwardRef(function Button(
  { className, variant = "default", size = "default", type = "button", ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
});
