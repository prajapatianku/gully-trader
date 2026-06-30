import * as React from "react";
import { cn } from "@/lib/utils";
import { inputClassName } from "@/components/ui/input";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => {
    return <textarea className={cn(inputClassName, "min-h-28 py-3", className)} ref={ref} {...props} />;
  }
);

Textarea.displayName = "Textarea";

export { Textarea };

