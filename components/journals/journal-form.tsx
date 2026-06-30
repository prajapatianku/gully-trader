import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const selectClassName =
  "h-11 w-full rounded-2xl border border-border bg-white/70 px-4 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";

const currencyOptions = ["INR", "USD"];
const marketOptions = ["Options", "Equity", "Futures", "Forex", "Crypto"];
const styleOptions = ["Scalping", "Intraday", "Swing", "Positional"];

export function JournalForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Create a journal</CardTitle>
        <CardDescription>Matches the MVP journal configuration fields from the product brief.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="grid gap-5 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium">Journal name</span>
            <Input placeholder="Bank Nifty Scalping" />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium">Base currency</span>
            <select className={selectClassName} defaultValue="INR">
              {currencyOptions.map((currency) => (
                <option key={currency}>{currency}</option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium">Market type</span>
            <select className={selectClassName} defaultValue="Options">
              {marketOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium">Trading style</span>
            <select className={selectClassName} defaultValue="Scalping">
              {styleOptions.map((style) => (
                <option key={style}>{style}</option>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium">Starting capital</span>
            <Input placeholder="300000" type="number" />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium">Default broker</span>
            <Input placeholder="Zerodha" />
          </label>

          <div className="md:col-span-2">
            <Button type="button">Save journal shell</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

