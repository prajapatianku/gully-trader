import { PerformanceChart } from "@/components/dashboard/performance-chart";
import { MetricCard } from "@/components/dashboard/metric-card";
import { StrategyTable } from "@/components/dashboard/strategy-table";
import { dashboardMetrics } from "@/lib/site";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <>
      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="section-grid overflow-hidden">
          <CardHeader>
            <CardTitle className="text-3xl">Global dashboard</CardTitle>
            <CardDescription>
              Combined journals view with range filters, profit factors, charges, and drawdown analysis.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {dashboardMetrics.map((metric) => (
              <MetricCard key={metric.label} {...metric} />
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Active filters</CardTitle>
            <CardDescription>Weekly, monthly, quarterly, six months, yearly, or custom date range.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {["Monthly", "Quarterly", "Six months", "Yearly", "Custom range"].map((filter) => (
              <div className="rounded-2xl border border-border/70 bg-white/70 px-4 py-3 text-sm" key={filter}>
                {filter}
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <PerformanceChart />
        <StrategyTable />
      </div>
    </>
  );
}

