import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const tradeFields = {
  basic: ["Journal", "Trade Date", "Exchange", "Segment", "Symbol", "Direction"],
  details: ["Entry Price", "Exit Price", "Quantity", "Entry Time", "Exit Time", "Trade Status"],
  risk: ["Stop Loss", "Target", "Risk Amount"],
  charges: ["Brokerage", "STT", "GST", "Exchange Charges", "Stamp Duty", "SEBI Charges"],
  notes: ["Strategy Name", "Trade Notes", "Exit Reason", "Lessons Learned"],
  attachments: ["Screenshots", "TradingView Links"]
};

export function TradeCapture() {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      {Object.entries(tradeFields).map(([group, fields]) => (
        <Card key={group}>
          <CardHeader>
            <CardTitle className="capitalize">{group}</CardTitle>
            <CardDescription>Structured trade data for analytics, reports, and discipline tracking.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {fields.map((field) => (
              <div className="rounded-2xl border border-border/70 bg-white/70 px-4 py-3 text-sm" key={field}>
                {field}
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

