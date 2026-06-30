import { featureHighlights, importSteps, reviewPrompts } from "@/lib/site";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function FeatureGrid() {
  return (
    <section className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
      <div className="grid gap-6 md:grid-cols-2">
        {featureHighlights.map((feature) => (
          <Card key={feature.title}>
            <CardHeader>
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="grid gap-6">
        <Card id="modules">
          <CardHeader>
            <CardTitle>CSV import flow</CardTitle>
            <CardDescription>Mapped directly to the import wizard routes and database logs.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {importSteps.map((step, index) => (
              <div className="flex gap-4" key={step}>
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {index + 1}
                </span>
                <p className="text-sm text-muted-foreground">{step}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Psychology review prompts</CardTitle>
            <CardDescription>Daily review and discipline scoring matter as much as raw profitability.</CardDescription>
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
    </section>
  );
}

