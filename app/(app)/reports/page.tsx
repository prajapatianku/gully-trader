import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const reports = ["Journal Report", "Strategy Report", "Tax Report", "Charges Report", "Monthly Review"];
const exportsList = ["CSV", "Excel", "PDF"];

export default function ReportsPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <Card>
        <CardHeader>
          <CardTitle>Reports</CardTitle>
          <CardDescription>Export-ready review surfaces for traders, accountants, and social sharing.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          {reports.map((report) => (
            <div className="rounded-2xl border border-border/70 bg-white/70 px-4 py-3 text-sm" key={report}>
              {report}
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Formats</CardTitle>
          <CardDescription>Matches the product brief and future background export jobs.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {exportsList.map((format) => (
            <div className="rounded-2xl border border-border/70 bg-white/70 px-4 py-3 text-sm" key={format}>
              {format}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

