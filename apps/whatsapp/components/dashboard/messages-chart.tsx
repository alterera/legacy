"use client";

import { useState } from "react";
import { format, parseISO } from "date-fns";
import { ChartBarIcon, TableIcon } from "@phosphor-icons/react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Skeleton } from "@/components/ui/skeleton";
import { numberFormat } from "@/lib/format";
import type { StatsOverview } from "@/lib/types";

/*
 * Series colors come from --chart-1 / --chart-2, which were checked with the
 * dataviz palette validator for both light (#fff) and dark (#141a2e) cards.
 * Identity never relies on color alone: there is a legend and a table view.
 */
const chartConfig = {
  inbound: { label: "Received", color: "var(--chart-1)" },
  outbound: { label: "Sent", color: "var(--chart-2)" },
} satisfies ChartConfig;

export function MessagesChart({ series }: { series: StatsOverview["series"] | undefined }) {
  const [view, setView] = useState<"chart" | "table">("chart");
  const data = (series ?? []).map((point) => ({
    ...point,
    label: format(parseISO(point.date), "EEE d"),
    fullLabel: format(parseISO(point.date), "EEEE, d MMMM"),
  }));
  const total = data.reduce((sum, d) => sum + d.inbound + d.outbound, 0);

  return (
    <Card className="gap-4">
      <CardHeader>
        <CardTitle className="font-heading text-sm">Messages, last 7 days</CardTitle>
        <CardDescription>
          {series ? `${numberFormat.format(total)} messages sent and received` : "Loading…"}
        </CardDescription>
        <CardAction>
          <div className="flex border" role="group" aria-label="Chart or table view">
            <Button
              size="icon-sm"
              variant={view === "chart" ? "secondary" : "ghost"}
              aria-pressed={view === "chart"}
              aria-label="Show chart"
              onClick={() => setView("chart")}
            >
              <ChartBarIcon />
            </Button>
            <Button
              size="icon-sm"
              variant={view === "table" ? "secondary" : "ghost"}
              aria-pressed={view === "table"}
              aria-label="Show table"
              onClick={() => setView("table")}
            >
              <TableIcon />
            </Button>
          </div>
        </CardAction>
      </CardHeader>

      <CardContent>
        {!series ? (
          <Skeleton className="h-64 w-full" />
        ) : view === "chart" ? (
          <ChartContainer config={chartConfig} className="aspect-auto h-64 w-full">
            <BarChart data={data} barCategoryGap="28%" barGap={2} margin={{ left: -12, right: 4 }}>
              <CartesianGrid vertical={false} strokeDasharray="0" />
              <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={10} />
              <YAxis
                allowDecimals={false}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                width={44}
              />
              <ChartTooltip
                cursor={{ fillOpacity: 0.6 }}
                content={
                  <ChartTooltipContent
                    labelFormatter={(_label, payload) => payload?.[0]?.payload?.fullLabel ?? ""}
                  />
                }
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="inbound" fill="var(--color-inbound)" radius={[4, 4, 0, 0]} maxBarSize={28} />
              <Bar dataKey="outbound" fill="var(--color-outbound)" radius={[4, 4, 0, 0]} maxBarSize={28} />
            </BarChart>
          </ChartContainer>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <caption className="sr-only">Messages received and sent per day</caption>
              <thead>
                <tr className="border-b text-left font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                  <th className="py-2 font-medium">Day</th>
                  <th className="py-2 text-right font-medium">Received</th>
                  <th className="py-2 text-right font-medium">Sent</th>
                  <th className="py-2 text-right font-medium">Total</th>
                </tr>
              </thead>
              <tbody className="font-mono tabular-nums">
                {data.map((d) => (
                  <tr key={d.date} className="border-b last:border-0">
                    <td className="py-2 font-sans">{d.fullLabel}</td>
                    <td className="py-2 text-right">{numberFormat.format(d.inbound)}</td>
                    <td className="py-2 text-right">{numberFormat.format(d.outbound)}</td>
                    <td className="py-2 text-right font-semibold">
                      {numberFormat.format(d.inbound + d.outbound)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
