import React from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MetricsGrid } from "@/components/dashboard/MetricsGrid";
import { TrafficChart } from "@/components/dashboard/TrafficChart";
import { AiInsightCard } from "@/components/dashboard/AiInsightCard";
import { Demographics } from "@/components/dashboard/Demographics";
import { api } from "@/lib/api-client";
import type { DashboardStats } from "@shared/analytics-types";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar as CalendarIcon, Download, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
export function DashboardPage() {
  const { data, isLoading, refetch, isRefetching } = useQuery<DashboardStats>({
    queryKey: ["dashboard-stats"],
    queryFn: () => api<DashboardStats>("/api/analytics/dashboard"),
  });
  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="space-y-8 animate-pulse">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <Skeleton className="h-[450px] lg:col-span-8 rounded-xl" />
            <Skeleton className="h-[450px] lg:col-span-4 rounded-xl" />
          </div>
        </div>
      </DashboardLayout>
    );
  }
  if (!data) return null;
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
            <p className="text-muted-foreground">Showing performance for the last 24 hours.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2 shadow-sm">
              <CalendarIcon className="h-4 w-4" /> Last 24 Hours
            </Button>
            <Button variant="outline" size="sm" className="gap-2 shadow-sm">
              <Download className="h-4 w-4" /> Export
            </Button>
            <Button 
              size="sm" 
              onClick={() => refetch()} 
              disabled={isRefetching}
              className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white shadow-md"
            >
              <RefreshCw className={cn("h-4 w-4", isRefetching && "animate-spin")} />
              Sync
            </Button>
          </div>
        </div>
        <MetricsGrid metrics={data.metrics} />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <TrafficChart data={data.history} />
          </div>
          <div className="lg:col-span-4">
            <AiInsightCard insights={data.insights} />
          </div>
        </div>
        <Demographics 
          browsers={data.browsers} 
          countries={data.countries} 
          newVsReturning={data.newVsReturning} 
        />
      </div>
    </DashboardLayout>
  );
}
// Utility imported for Button icon animation
import { cn } from "@/lib/utils";