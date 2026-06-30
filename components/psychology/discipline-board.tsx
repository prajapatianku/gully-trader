import { reviewPrompts } from "@/lib/site";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function DisciplineBoard() {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
      <Card>
        <CardHeader>
          <CardTitle>Rule book and violations</CardTitle>
          <CardDescription>Track process quality alongside profitability.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-3xl border border-border/70 bg-white/75 p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Discipline score</p>
            <p className="mt-2 text-4xl font-black text-primary">82 / 100</p>
            <p className="mt-2 text-sm text-muted-foreground">Two violations this week, both related to late exits.</p>
          </div>
          <div className="grid gap-3">
            <div className="rounded-2xl border border-border/70 bg-white/70 p-4">
              <p className="font-medium">Rule: Trade only A-grade setups</p>
              <p className="mt-1 text-sm text-muted-foreground">Violation count: 1</p>
            </div>
            <div className="rounded-2xl border border-border/70 bg-white/70 p-4">
              <p className="font-medium">Rule: Never move stop loss further away</p>
              <p className="mt-1 text-sm text-muted-foreground">Violation count: 1</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Daily review notes</CardTitle>
          <CardDescription>Simple prompts to keep reflection lightweight and repeatable.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {reviewPrompts.map((prompt) => (
            <div className="rounded-2xl border border-border/70 bg-white/70 px-4 py-3 text-sm" key={prompt}>
              {prompt}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

