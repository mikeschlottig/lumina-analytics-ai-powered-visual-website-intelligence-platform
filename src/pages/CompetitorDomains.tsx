import React from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { api } from "@/lib/api-client";
import { CompetitorMetric } from "@shared/analytics-types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Search, Globe, Filter, ExternalLink } from "lucide-react";
export function CompetitorDomains() {
  const { data: competitors, isLoading } = useQuery<CompetitorMetric[]>({
    queryKey: ["competitor-stats"],
    queryFn: () => api<CompetitorMetric[]>("/api/seo/competitors"),
  });
  const trafficChannelData = [
    { name: "Vivid Analytics", organic: 65, paid: 12, social: 15, referral: 8 },
    { name: "InsightFlow", organic: 45, paid: 25, social: 10, referral: 20 },
    { name: "DataDash", organic: 30, paid: 40, social: 25, referral: 5 },
    { name: "WebPulse", organic: 55, paid: 15, social: 20, referral: 10 },
  ];
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Market Depth</h1>
            <p className="text-muted-foreground">In-depth traffic sources and top-page analysis of competitors.</p>
          </div>
        </header>
        <Card className="border-none shadow-soft">
          <CardHeader>
            <CardTitle>Marketing Channels Comparison</CardTitle>
            <CardDescription>Breakdown of acquisition sources across top competitors.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trafficChannelData} margin={{ left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                  <Tooltip cursor={{ fill: 'transparent' }} />
                  <Legend />
                  <Bar dataKey="organic" stackId="a" fill="#4f46e5" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="paid" stackId="a" fill="#818cf8" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="social" stackId="a" fill="#c7d2fe" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="referral" stackId="a" fill="#e0e7ff" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {isLoading ? (
             <div className="h-64 animate-pulse bg-muted rounded-xl" />
          ) : (
            competitors?.slice(0, 2).map((comp) => (
              <Card key={comp.id} className="border-none shadow-soft">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-indigo-500" /> {comp.domain}
                    </CardTitle>
                    <CardDescription>Top Estimated Traffic Pages</CardDescription>
                  </div>
                  <Badge variant="outline">Top Competitor</Badge>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { path: "/features", traffic: "24.5k", share: "12%" },
                      { path: "/blog/analytics-tips", traffic: "18.2k", share: "9%" },
                      { path: "/pricing", traffic: "15.1k", share: "7%" },
                      { path: "/docs/api", traffic: "12.4k", share: "6%" },
                      { path: "/", traffic: "8.2k", share: "4%" }
                    ].map((page) => (
                      <div key={page.path} className="flex items-center justify-between group">
                        <div className="flex items-center gap-2 overflow-hidden">
                          <span className="text-sm font-medium truncate">{page.path}</span>
                          <ExternalLink className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <div className="flex items-center gap-4 shrink-0">
                           <span className="text-xs font-mono font-bold">{page.traffic}</span>
                           <span className="text-[10px] text-muted-foreground bg-secondary px-1.5 py-0.5 rounded">{page.share}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}