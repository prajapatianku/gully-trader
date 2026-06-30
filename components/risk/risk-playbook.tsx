import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const riskModules = [
  "Capital tracking by journal and base currency",
  "Position size calculator with account risk caps",
  "Open position tracking for active exposure",
  "Daily loss limits and stop trading alerts",
  "Drawdown monitoring for discipline resets"
];

export function RiskPlaybook() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <Card>
        <CardHeader>
          <CardTitle>Risk management module</CardTitle>
          <CardDescription>Core guardrails for traders who need consistency, not just more trades.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {riskModules.map((item) => (
            <div className="rounded-2xl border border-border/70 bg-white/70 px-4 py-3 text-sm" key={item}>
              {item}
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Position size example</CardTitle>
          <CardDescription>Illustrates how the calculator can anchor size to risk before execution.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-border/70 bg-white/70 p-5">
            <p className="text-sm text-muted-foreground">Account capital</p>
            <p className="mt-2 text-3xl font-semibold">₹3,00,000</p>
          </div>
          <div className="rounded-3xl border border-border/70 bg-white/70 p-5">
            <p className="text-sm text-muted-foreground">Risk per trade</p>
            <p className="mt-2 text-3xl font-semibold">1%</p>
          </div>
          <div className="rounded-3xl border border-border/70 bg-white/70 p-5">
            <p className="text-sm text-muted-foreground">Risk amount</p>
            <p className="mt-2 text-3xl font-semibold">₹3,000</p>
          </div>
          <div className="rounded-3xl border border-primary/20 bg-primary/5 p-5">
            <p className="text-sm text-muted-foreground">Suggested size</p>
            <p className="mt-2 text-3xl font-semibold text-primary">75 qty</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

