import * as React from "react";
import { cn } from "@/lib/utils";

export const inputClassName =
  "h-11 w-full rounded-2xl border border-border bg-white/70 px-4 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return <input className={cn(inputClassName, className)} ref={ref} {...props} />;
  }
);

Input.displayName = "Input";

export { Input };

