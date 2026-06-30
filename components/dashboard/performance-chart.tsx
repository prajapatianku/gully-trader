"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { performanceCurve } from "@/lib/site";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function PerformanceChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Equity and drawdown curve</CardTitle>
        <CardDescription>Journal analytics preview using the dashboard dataset for the current MVP shell.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer height="100%" width="100%">
            <AreaChart data={performanceCurve}>
              <defs>
                <linearGradient id="equityFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#0f766e" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#0f766e" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="drawdownFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#ea580c" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#ea580c" stopOpacity={0.04} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis axisLine={false} dataKey="label" tickLine={false} />
              <YAxis axisLine={false} tickLine={false} width={42} />
              <Tooltip />
              <Area dataKey="equity" fill="url(#equityFill)" stroke="#0f766e" strokeWidth={2.5} type="monotone" />
              <Area
                dataKey="drawdown"
                fill="url(#drawdownFill)"
                stroke="#ea580c"
                strokeWidth={2}
                type="monotone"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

