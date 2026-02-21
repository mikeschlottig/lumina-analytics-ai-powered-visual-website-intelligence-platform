import React from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { api } from "@/lib/api-client";
import { SeoCoreStats as SeoStats } from "@shared/analytics-types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { ShieldCheck, Link2, Search, AlertCircle, TrendingUp, Network } from "lucide-react";
export function SEOCoreStats() {
  const { data: stats, isLoading } = useQuery<SeoStats>({
    queryKey: ["seo-core"],
    queryFn: () => api<SeoStats>("/api/seo/core"),
  });
  if (isLoading || !stats) return null;
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <header>
          <h1 className="text-3xl font-bold tracking-tight">SEO Core Health</h1>
          <p className="text-muted-foreground">Technical authority and backlink profile analysis.</p>
        </header>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-none shadow-soft text-center p-6 bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-950/20 dark:to-background">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg mb-4">
              <span className="text-2xl font-bold">{stats.domainAuthority}</span>
            </div>
            <h4 className="font-bold text-sm uppercase tracking-wider">Domain Authority</h4>
            <p className="text-xs text-muted-foreground mt-1">Lumina Score: 8.2/10</p>
          </Card>
          <Card className="border-none shadow-soft p-6">
             <div className="flex items-center gap-3 mb-4">
               <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600">
                 <Link2 className="h-5 w-5" />
               </div>
               <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Total Backlinks</h4>
             </div>
             <p className="text-3xl font-bold">{stats.totalBacklinks.toLocaleString()}</p>
             <p className="text-xs text-emerald-600 font-medium mt-1">+1.2% this week</p>
          </Card>
          <Card className="border-none shadow-soft p-6">
             <div className="flex items-center gap-3 mb-4">
               <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600">
                 <Network className="h-5 w-5" />
               </div>
               <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Referring Domains</h4>
             </div>
             <p className="text-3xl font-bold">{stats.referringDomains.toLocaleString()}</p>
             <p className="text-xs text-indigo-600 font-medium mt-1">42 High Quality</p>
          </Card>
          <Card className="border-none shadow-soft p-6">
             <div className="flex items-center gap-3 mb-4">
               <div className="p-2 rounded-lg bg-amber-100 text-amber-600">
                 <AlertCircle className="h-5 w-5" />
               </div>
               <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Broken Links</h4>
             </div>
             <p className="text-3xl font-bold">{stats.brokenLinks.toLocaleString()}</p>
             <p className="text-xs text-rose-600 font-medium mt-1">Action required</p>
          </Card>
        </div>
        <Card className="border-none shadow-soft">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Search Visibility Index</CardTitle>
                <CardDescription>Estimated presence in SERPs based on ranking distribution.</CardDescription>
              </div>
              <div className="flex items-center gap-2 text-indigo-600">
                <TrendingUp className="h-5 w-5" />
                <span className="text-xl font-bold">{stats.searchVisibility}%</span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.visibilityHistory} margin={{ left: -20 }}>
                  <defs>
                    <linearGradient id="colorVis" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={3} fill="url(#colorVis)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}