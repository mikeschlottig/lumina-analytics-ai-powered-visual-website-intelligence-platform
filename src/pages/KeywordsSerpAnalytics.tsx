import React from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { api } from "@/lib/api-client";
import { KeywordRanking } from "@shared/analytics-types";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ArrowDownRight, Minus, Search, ExternalLink, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
export function KeywordsSerpAnalytics() {
  const { data: keywords, isLoading } = useQuery<KeywordRanking[]>({
    queryKey: ["keywords-serp"],
    queryFn: () => api<KeywordRanking[]>("/api/seo/keywords"),
  });
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Keyword SERP Monitor</h1>
            <p className="text-muted-foreground">Tracking search positions for your core business terms.</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 bg-white dark:bg-card border px-4 py-2 rounded-lg text-sm font-medium shadow-sm hover:bg-muted transition-colors">
              <Filter className="h-4 w-4" /> Advanced Filter
            </button>
          </div>
        </header>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="border-none shadow-soft text-center p-6 bg-indigo-600 text-white">
            <p className="text-xs font-bold uppercase tracking-widest opacity-80">Top 3 Rankings</p>
            <p className="text-4xl font-bold mt-2">12</p>
            <p className="text-xs mt-1">+2 from last week</p>
          </Card>
          <Card className="border-none shadow-soft text-center p-6 bg-slate-900 text-white">
            <p className="text-xs font-bold uppercase tracking-widest opacity-80">Top 10 Rankings</p>
            <p className="text-4xl font-bold mt-2">45</p>
            <p className="text-xs mt-1">+8 from last week</p>
          </Card>
          <Card className="border-none shadow-soft text-center p-6 bg-white dark:bg-card">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Average Position</p>
            <p className="text-4xl font-bold mt-2">14.2</p>
            <p className="text-xs text-emerald-500 font-medium mt-1">-0.5 (Improving)</p>
          </Card>
        </div>
        <div className="bg-white dark:bg-card rounded-xl border shadow-soft overflow-hidden">
          <div className="p-4 border-b bg-muted/10 flex items-center gap-4">
             <div className="relative flex-1 max-w-sm">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
               <input type="text" placeholder="Search keywords..." className="w-full bg-background border rounded-lg pl-9 pr-3 py-2 text-sm outline-none" />
             </div>
             <Badge variant="outline" className="px-3">Google.com (US)</Badge>
             <Badge variant="outline" className="px-3">Desktop</Badge>
          </div>
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30">
                <TableHead>Keyword</TableHead>
                <TableHead>Position</TableHead>
                <TableHead>Change</TableHead>
                <TableHead>Volume</TableHead>
                <TableHead>Difficulty</TableHead>
                <TableHead>Destination URL</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => <TableRow key={i}><TableCell colSpan={6} className="h-16 animate-pulse" /></TableRow>)
              ) : (
                keywords?.map((kw) => (
                  <TableRow key={kw.id} className="hover:bg-muted/10">
                    <TableCell className="font-bold">{kw.keyword}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-lg font-bold text-xs",
                          kw.position <= 3 ? "bg-amber-100 text-amber-700" :
                          kw.position <= 10 ? "bg-indigo-100 text-indigo-700" :
                          "bg-secondary text-muted-foreground"
                        )}>
                          {kw.position}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className={cn(
                        "flex items-center gap-1 text-sm font-bold",
                        kw.change > 0 ? "text-emerald-500" : kw.change < 0 ? "text-rose-500" : "text-muted-foreground"
                      )}>
                        {kw.change > 0 ? <ArrowUpRight className="h-4 w-4" /> :
                         kw.change < 0 ? <ArrowDownRight className="h-4 w-4" /> :
                         <Minus className="h-4 w-4" />}
                        {Math.abs(kw.change)}
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm">{kw.volume.toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-12 rounded-full bg-secondary overflow-hidden">
                          <div className={cn(
                            "h-full rounded-full",
                            kw.difficulty > 70 ? "bg-rose-500" : kw.difficulty > 40 ? "bg-amber-500" : "bg-emerald-500"
                          )} style={{ width: `${kw.difficulty}%` }} />
                        </div>
                        <span className="text-xs font-bold">{kw.difficulty}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-xs text-indigo-600 dark:text-indigo-400">
                        {kw.url} <ExternalLink className="h-3 w-3" />
                      </div>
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