import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const heroStats = [
  { label: "Journals", value: "Unlimited", icon: Sparkles },
  { label: "Markets", value: "Stocks, F&O, Forex, Crypto", icon: TrendingUp },
  { label: "Security", value: "Supabase + RLS", icon: ShieldCheck }
];

export function Hero() {
  return (
    <section className="section-grid overflow-hidden rounded-[40px] border border-white/60 px-6 py-14 shadow-panel sm:px-10 lg:px-14">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center">
        <div>
          <Badge>MVP Foundation</Badge>
          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">
            India&apos;s free trading journal for stocks, options, forex, and crypto traders.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Gully Trader helps traders import trades, review risk, study discipline, and generate reports without
            juggling spreadsheets across multiple trading styles.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link className={buttonVariants({ size: "lg" })} href="/dashboard">
              Explore the product shell
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link className={buttonVariants({ size: "lg", variant: "outline" })} href="/journals/new">
              Configure a journal
            </Link>
          </div>
        </div>

        <Card className="relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-br from-secondary/30 via-primary/20 to-accent/20" />
          <CardContent className="relative space-y-6 pt-10">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Global dashboard</p>
                <h2 className="mt-1 text-3xl font-semibold">₹2.84L</h2>
                <p className="text-sm text-primary">Net profit across active journals</p>
              </div>
              <div className="rounded-2xl bg-primary px-4 py-3 text-right text-primary-foreground">
                <p className="text-xs uppercase tracking-[0.22em]">Win rate</p>
                <p className="text-2xl font-black">58.4%</p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {heroStats.map(({ icon: Icon, label, value }) => (
                <div className="rounded-3xl border border-border/70 bg-white/75 p-4" key={label}>
                  <Icon className="h-5 w-5 text-primary" />
                  <p className="mt-3 text-xs uppercase tracking-[0.22em] text-muted-foreground">{label}</p>
                  <p className="mt-1 text-sm font-semibold">{value}</p>
                </div>
              ))}
            </div>

            <div className="rounded-[28px] bg-slate-950 p-5 text-slate-50">
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Daily review prompt</p>
              <p className="mt-3 text-lg font-medium">
                Did I respect my risk cap and exit plan, or did execution drift after entry?
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
