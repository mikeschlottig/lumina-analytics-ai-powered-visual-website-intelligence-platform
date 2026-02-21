import React from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { api } from "@/lib/api-client";
import { CompetitorMetric } from "@shared/analytics-types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Target, TrendingUp, Users, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
const COLORS = ['#4f46e5', '#818cf8', '#c7d2fe', '#e0e7ff', '#f5f3ff'];
export function Competitors() {
  const { data: competitors, isLoading } = useQuery<CompetitorMetric[]>({
    queryKey: ["competitor-stats"],
    queryFn: () => api<CompetitorMetric[]>("/api/seo/competitors"),
  });
  if (isLoading || !competitors) return null;
  const marketData = competitors.map(c => ({ name: c.name, value: c.trafficShare }));
  const myData = { name: "Lumina", value: 27 }; // Simulated user share
  marketData.push(myData);
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <header>
          <h1 className="text-3xl font-bold tracking-tight">Competitor Intelligence</h1>
          <p className="text-muted-foreground">Market positioning and direct threat analysis.</p>
        </header>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="border-none shadow-soft">
            <CardHeader>
              <CardTitle>Market Traffic Share</CardTitle>
              <CardDescription>Distribution of estimated organic traffic across key players.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={marketData} innerRadius={80} outerRadius={110} paddingAngle={5} dataKey="value">
                      {marketData.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                {marketData.map((item, index) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                    <span className="text-xs font-medium">{item.name}</span>
                    <span className="text-xs text-muted-foreground ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="border-none shadow-soft">
            <CardHeader>
              <CardTitle>Keyword Overlap</CardTitle>
              <CardDescription>Number of search terms shared between you and competitors.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={competitors} margin={{ left: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                    <Tooltip cursor={{ fill: 'transparent' }} />
                    <Bar dataKey="commonKeywords" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {competitors.map((comp) => (
            <Card key={comp.id} className="border-none shadow-soft hover:shadow-md transition-all">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-4 w-full sm:w-1/3">
                    <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center font-bold text-indigo-600">
                      {comp.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg leading-tight">{comp.name}</h4>
                      <p className="text-sm text-muted-foreground">{comp.domain}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-8 flex-1">
                    <div className="text-center sm:text-left">
                      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Overlap</p>
                      <p className="text-lg font-bold">{comp.overlapPercent}%</p>
                    </div>
                    <div className="text-center sm:text-left">
                      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Common KWs</p>
                      <p className="text-lg font-bold">{comp.commonKeywords.toLocaleString()}</p>
                    </div>
                    <div className="text-center sm:text-left">
                      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Traffic Share</p>
                      <p className="text-lg font-bold">{comp.trafficShare}%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <Badge className={cn(
                      "font-bold px-3 py-1 rounded-full",
                      comp.threatLevel === 'high' ? "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300" :
                      comp.threatLevel === 'medium' ? "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300" :
                      "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
                    )}>
                      {comp.threatLevel.toUpperCase()} THREAT
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}