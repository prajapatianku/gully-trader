import { PerformanceChart } from "@/components/dashboard/performance-chart";
import { StrategyTable } from "@/components/dashboard/strategy-table";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <PerformanceChart />
      <StrategyTable />
    </div>
  );
}

