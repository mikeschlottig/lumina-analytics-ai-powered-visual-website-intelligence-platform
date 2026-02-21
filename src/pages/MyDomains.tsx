import React from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { api } from "@/lib/api-client";
import { DomainMetric } from "@shared/analytics-types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Globe, Plus, Search, ExternalLink, ShieldCheck, Activity } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
export function MyDomains() {
  const { data: domains, isLoading } = useQuery<DomainMetric[]>({
    queryKey: ["my-domains"],
    queryFn: () => api<DomainMetric[]>("/api/seo/domains"),
  });
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">My Domains</h1>
            <p className="text-muted-foreground">Portfolio performance and authority health.</p>
          </div>
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2 shadow-md">
            <Plus className="h-4 w-4" /> Add Domain
          </Button>
        </header>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="border-none shadow-soft bg-indigo-50/50 dark:bg-indigo-950/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 text-indigo-600 dark:text-indigo-400">
                <ShieldCheck className="h-5 w-5" />
                <span className="text-sm font-bold uppercase tracking-wider">Avg. Authority</span>
              </div>
              <p className="mt-2 text-3xl font-bold">54</p>
              <p className="text-xs text-muted-foreground mt-1">+2 points this month</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-soft bg-emerald-50/50 dark:bg-emerald-950/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400">
                <Activity className="h-5 w-5" />
                <span className="text-sm font-bold uppercase tracking-wider">Organic Reach</span>
              </div>
              <p className="mt-2 text-3xl font-bold">66.4K</p>
              <p className="text-xs text-muted-foreground mt-1">Total monthly visitors</p>
            </CardContent>
          </Card>
          <Card className="border-none shadow-soft bg-amber-50/50 dark:bg-amber-950/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 text-amber-600 dark:text-amber-400">
                <Globe className="h-5 w-5" />
                <span className="text-sm font-bold uppercase tracking-wider">Keywords</span>
              </div>
              <p className="mt-2 text-3xl font-bold">12,500</p>
              <p className="text-xs text-muted-foreground mt-1">Ranking in top 100</p>
            </CardContent>
          </Card>
        </div>
        <div className="bg-white dark:bg-card rounded-xl border shadow-soft overflow-hidden">
          <div className="p-4 border-b bg-muted/10 flex items-center justify-between">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Filter domains..."
                className="w-full bg-background border rounded-lg pl-9 pr-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs font-medium text-muted-foreground">Auto-refreshing daily</span>
            </div>
          </div>
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30">
                <TableHead>Domain</TableHead>
                <TableHead>Authority</TableHead>
                <TableHead>Traffic</TableHead>
                <TableHead>Backlinks</TableHead>
                <TableHead>Keywords</TableHead>
                <TableHead>Trend</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <TableRow key={i}><TableCell colSpan={7} className="h-16 animate-pulse" /></TableRow>
                ))
              ) : (
                domains?.map((domain) => (
                  <TableRow key={domain.id} className="hover:bg-muted/20">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{domain.domain}</span>
                        <ExternalLink className="h-3 w-3 text-muted-foreground" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
                        {domain.authorityScore}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{domain.organicTraffic.toLocaleString()}</TableCell>
                    <TableCell className="font-mono text-sm">{domain.backlinks.toLocaleString()}</TableCell>
                    <TableCell className="font-mono text-sm">{domain.keywords.toLocaleString()}</TableCell>
                    <TableCell className="w-[120px]">
                      <div className="h-8">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={domain.trend.map((v, i) => ({ v, i }))}>
                            <Area type="monotone" dataKey="v" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.1} strokeWidth={2} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">Details</Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </DashboardLayout>
  );
}