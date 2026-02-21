import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { MetricItem } from "@shared/analytics-types";
interface MetricsGridProps {
  metrics: MetricItem[];
}
export function MetricsGrid({ metrics }: MetricsGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.label} className="overflow-hidden border-none shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-md bg-white dark:bg-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">{metric.label}</p>
              <div className={cn(
                "flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold",
                metric.trend === 'up' ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20" : 
                metric.trend === 'down' ? "bg-rose-50 text-rose-600 dark:bg-rose-900/20" : 
                "bg-slate-50 text-slate-600 dark:bg-slate-900/20"
              )}>
                {metric.trend === 'up' ? <TrendingUp className="h-3 w-3" /> : 
                 metric.trend === 'down' ? <TrendingDown className="h-3 w-3" /> : 
                 <Minus className="h-3 w-3" />}
                {Math.abs(metric.change)}%
              </div>
            </div>
            <div className="mt-3">
              <h3 className="text-3xl font-bold tracking-tight text-foreground">{metric.value}</h3>
              <p className="mt-1 text-xs text-muted-foreground">vs last period</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}