import React from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { api } from "@/lib/api-client";
import { DashboardStats } from "@shared/analytics-types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ComposedChart, 
  Bar, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { Monitor, Smartphone, Tablet, Globe2, Layers, ShieldCheck } from "lucide-react";
export function AudiencePage() {
  const { data, isLoading } = useQuery<DashboardStats>({
    queryKey: ["dashboard-stats"],
    queryFn: () => api<DashboardStats>("/api/analytics/dashboard"),
  });
  const cohortData = [
    { name: "Week 1", retention: 100, users: 4000 },
    { name: "Week 2", retention: 78, users: 3200 },
    { name: "Week 3", retention: 62, users: 2800 },
    { name: "Week 4", retention: 55, users: 2500 },
    { name: "Week 5", retention: 48, users: 2100 },
    { name: "Week 6", retention: 42, users: 1900 },
  ];
  if (isLoading || !data) return null;
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <header>
          <h1 className="text-3xl font-bold tracking-tight">Audience Insights</h1>
          <p className="text-muted-foreground">Demographics and technical specifications of your users.</p>
        </header>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="border-none shadow-soft">
            <CardHeader className="flex flex-row items-center gap-3">
              <Globe2 className="h-5 w-5 text-indigo-500" />
              <CardTitle className="text-base font-bold">Top Countries</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {data.countries.map((c) => (
                <div key={c.code} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium">
                    <span>{c.name}</span>
                    <span>{c.value.toLocaleString()}</span>
                  </div>
                  <div className="h-1.5 w-full bg-secondary rounded-full">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${(c.value / 5240) * 100}%` }} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card className="border-none shadow-soft">
            <CardHeader className="flex flex-row items-center gap-3">
              <Monitor className="h-5 w-5 text-indigo-500" />
              <CardTitle className="text-base font-bold">Device Split</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { label: "Desktop", value: 7240, icon: Monitor },
                { label: "Mobile", value: 4820, icon: Smartphone },
                { label: "Tablet", value: 422, icon: Tablet },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <item.icon className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-bold">{(item.value / 12482 * 100).toFixed(1)}%</span>
                    <span className="text-[10px] text-muted-foreground">{item.value.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card className="border-none shadow-soft">
            <CardHeader className="flex flex-row items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-indigo-500" />
              <CardTitle className="text-base font-bold">Browser Versions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {data.browsers.map((b) => (
                <div key={b.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-indigo-400" />
                    <span className="text-sm font-medium">{b.name}</span>
                  </div>
                  <span className="text-xs font-bold text-muted-foreground">{b.percentage}%</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
        <Card className="border-none shadow-soft">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-indigo-500" />
              <CardTitle className="text-lg font-bold">Retention Cohorts</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={cohortData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="users" fill="#e0e7ff" radius={[4, 4, 0, 0]} barSize={40} />
                  <Line type="monotone" dataKey="retention" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4, fill: "#4f46e5", strokeWidth: 0 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}