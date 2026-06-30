import { FeatureGrid } from "@/components/marketing/feature-grid";
import { Hero } from "@/components/marketing/hero";
import { SiteHeader } from "@/components/layout/site-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const modules = [
  "Global and journal dashboards",
  "Trade entry with charges and notes",
  "CSV imports with audit logs",
  "Strategy and symbol analytics",
  "Reports in CSV, Excel, and PDF",
  "Risk, psychology, and SEO surfaces"
];

export default function HomePage() {
  return (
    <main className="pb-20">
      <SiteHeader />

      <div className="container space-y-12 py-10">
        <Hero />

        <section id="features" className="space-y-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">Product direction</p>
            <h2 className="mt-3 text-3xl font-semibold">A web-first trading OS for journaling, review, and discipline.</h2>
          </div>
          <FeatureGrid />
        </section>

        <section id="mvp" className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <Card>
            <CardHeader>
              <CardTitle>MVP modules</CardTitle>
              <CardDescription>The scaffold already includes dedicated routes for each major area.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {modules.map((module) => (
                <div className="rounded-2xl border border-border/70 bg-white/70 px-4 py-3 text-sm" key={module}>
                  {module}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Positioning</CardTitle>
              <CardDescription>Clear product language that can feed landing pages, SEO pages, and investor decks.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                Gully Trader is positioned as India&apos;s free trading journal for stocks, options, forex, and crypto
                traders, with enough flexibility to support global traders who prefer USD-based journals.
              </p>
              <p>
                The starter includes the app shell, visual direction, and database contract we need to begin wiring
                authentication, Supabase data access, broker imports, and advanced analytics in future iterations.
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}

