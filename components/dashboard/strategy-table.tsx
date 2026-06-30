import { strategyBreakdown } from "@/lib/site";
import { formatPercent } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function StrategyTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Strategy performance</CardTitle>
        <CardDescription>View what works best before scaling capital or size.</CardDescription>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-muted-foreground">
            <tr>
              <th className="pb-3 font-medium">Strategy</th>
              <th className="pb-3 font-medium">Trades</th>
              <th className="pb-3 font-medium">Win rate</th>
              <th className="pb-3 font-medium">P&L</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/70">
            {strategyBreakdown.map((row) => (
              <tr key={row.strategy}>
                <td className="py-4 font-medium">{row.strategy}</td>
                <td className="py-4 text-muted-foreground">{row.trades}</td>
                <td className="py-4 text-muted-foreground">{formatPercent(row.winRate)}</td>
                <td className="py-4 text-primary">₹{row.pnl.toLocaleString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}

