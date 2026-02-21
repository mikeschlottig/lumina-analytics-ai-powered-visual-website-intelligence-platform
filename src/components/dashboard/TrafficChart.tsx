import React from "react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  TooltipProps
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartPoint } from "@shared/analytics-types";
import { format } from "date-fns";
interface TrafficChartProps {
  data: ChartPoint[];
}
const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border bg-background/95 p-3 shadow-xl backdrop-blur-md ring-1 ring-black/5 dark:ring-white/10">
        <p className="mb-2 text-xs font-semibold text-muted-foreground">
          {format(new Date(label), "MMM d, h:mm a")}
        </p>
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-indigo-500" />
              <span className="text-xs font-medium text-foreground">Visitors</span>
            </div>
            <span className="text-xs font-bold text-foreground">{payload[0].value}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-indigo-300" />
              <span className="text-xs font-medium text-foreground">Pageviews</span>
            </div>
            <span className="text-xs font-bold text-foreground">{payload[1].value}</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};
export function TrafficChart({ data }: TrafficChartProps) {
  return (
    <Card className="border-none shadow-soft bg-white dark:bg-card">
      <CardHeader className="flex flex-row items-center justify-between pb-8">
        <div>
          <CardTitle className="text-lg font-bold">Traffic Overview</CardTitle>
          <CardDescription>Real-time visitors and pageviews for the last 24 hours</CardDescription>
        </div>
        <div className="flex gap-2">
          <div className="flex items-center gap-1.5 rounded-md border bg-secondary px-2.5 py-1 text-xs font-medium">
            <span className="h-2 w-2 rounded-full bg-indigo-500" /> Visitors
          </div>
          <div className="flex items-center gap-1.5 rounded-md border bg-secondary px-2.5 py-1 text-xs font-medium">
            <span className="h-2 w-2 rounded-full bg-indigo-300" /> Pageviews
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorPageviews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#818cf8" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
              <XAxis 
                dataKey="timestamp" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
                minTickGap={60}
                tickFormatter={(val) => format(new Date(val), "HH:mm")}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#4f46e5', strokeWidth: 1 }} />
              <Area 
                type="monotone" 
                dataKey="visitors" 
                stroke="#4f46e5" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorVisitors)" 
                activeDot={{ r: 6, strokeWidth: 0, fill: '#4f46e5' }}
              />
              <Area 
                type="monotone" 
                dataKey="pageviews" 
                stroke="#818cf8" 
                strokeWidth={2}
                strokeDasharray="5 5"
                fillOpacity={1} 
                fill="url(#colorPageviews)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}