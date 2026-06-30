import { importSteps } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function ImportFlow() {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
      <Card>
        <CardHeader>
          <CardTitle>Trade import wizard</CardTitle>
          <CardDescription>Designed for broker CSV files and generic imports with duplicate detection.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {importSteps.map((step, index) => (
            <div className="flex items-start gap-4 rounded-3xl border border-border/70 bg-white/70 p-4" key={step}>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                {index + 1}
              </span>
              <div>
                <p className="font-medium">{step}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  This route can later connect to Supabase edge functions for parsing, mapping, and audit logs.
                </p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Duplicate handling</CardTitle>
          <CardDescription>Built around a `dedupe_key` so imports stay safe and reviewable.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-3xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            Trade already exists. Skip or Import Anyway?
          </div>
          <div className="flex flex-col gap-3">
            <Button type="button">Skip duplicate</Button>
            <Button type="button" variant="outline">
              Import anyway
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

