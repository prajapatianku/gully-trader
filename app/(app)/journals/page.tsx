import Link from "next/link";
import { journals } from "@/lib/site";
import { formatCurrency, formatPercent } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function JournalsPage() {
  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <CardTitle>Journals</CardTitle>
          <CardDescription>Create unlimited journals and recover soft-deleted journals for 30 days.</CardDescription>
        </div>
        <Link className={buttonVariants()} href="/journals/new">
          New journal
        </Link>
      </CardHeader>
      <CardContent className="grid gap-4">
        {journals.map((journal) => (
          <div className="rounded-[28px] border border-border/70 bg-white/70 p-5" key={journal.id}>
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <h2 className="text-xl font-semibold">{journal.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {journal.marketType} · {journal.tradingStyle} · {journal.defaultBroker}
                </p>
              </div>
              <div className="rounded-2xl bg-primary px-4 py-3 text-primary-foreground">
                <p className="text-xs uppercase tracking-[0.22em]">Net profit</p>
                <p className="text-xl font-semibold">{formatCurrency(journal.netProfit, journal.baseCurrency)}</p>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-border/70 bg-white px-4 py-3 text-sm">
                Starting capital: {formatCurrency(journal.startingCapital, journal.baseCurrency)}
              </div>
              <div className="rounded-2xl border border-border/70 bg-white px-4 py-3 text-sm">
                Win rate: {formatPercent(journal.winRate)}
              </div>
              <div className="rounded-2xl border border-border/70 bg-white px-4 py-3 text-sm">
                Total trades: {journal.totalTrades}
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
