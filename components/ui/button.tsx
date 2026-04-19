import * as React from "react";
import { cn } from "@/lib/utils";

const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "default" | "ghost" | "outline";
  }
>(
  ({ className, variant = "default", ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50";
    const variants: Record<string, string> = {
      default:
        "bg-brand text-brand-foreground shadow hover:bg-brand/90",
      ghost:
        "hover:bg-muted hover:text-brand-foreground",
      outline:
        "border border-border bg-background shadow-sm hover:bg-muted hover:text-brand-foreground",
    };
    return (
      <button
        className={cn(base, variants[variant], className)}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
