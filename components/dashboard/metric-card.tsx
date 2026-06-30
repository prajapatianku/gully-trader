import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

export function MetricCard({
  label,
  value,
  change,
  tone
}: {
  label: string;
  value: string;
  change: string;
  tone: "positive" | "negative" | "neutral";
}) {
  return (
    <Card>
      <CardContent className="pt-6">
        <p className="text-sm text-muted-foreground">{label}</p>
        <div className="mt-3 flex items-end justify-between gap-4">
          <p className="text-3xl font-semibold">{value}</p>
          <p
            className={cn("text-sm font-medium", {
              "text-primary": tone === "positive",
              "text-destructive": tone === "negative",
              "text-muted-foreground": tone === "neutral"
            })}
          >
            {change}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

