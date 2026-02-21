import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Info, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Insight } from "@shared/analytics-types";
import { cn } from "@/lib/utils";
interface AiInsightCardProps {
  insights: Insight[];
}
export function AiInsightCard({ insights }: AiInsightCardProps) {
  return (
    <Card className="border-none shadow-soft bg-gradient-to-br from-indigo-50/50 to-violet-50/50 dark:from-indigo-950/20 dark:to-violet-950/20 border-indigo-100/50 dark:border-indigo-900/30">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <div className="rounded-full bg-indigo-600 p-1.5">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <CardTitle className="text-lg font-bold text-indigo-900 dark:text-indigo-200">AI Analyst</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {insights.map((insight) => (
          <div 
            key={insight.id} 
            className="flex gap-4 rounded-xl bg-white/60 dark:bg-black/20 p-4 border border-indigo-100/30 dark:border-indigo-900/20 shadow-sm transition-all hover:translate-x-1"
          >
            <div className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
              insight.type === 'warning' ? "bg-amber-100 text-amber-600 dark:bg-amber-900/30" :
              insight.type === 'success' ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30" :
              "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30"
            )}>
              {insight.type === 'warning' ? <AlertTriangle className="h-5 w-5" /> :
               insight.type === 'success' ? <CheckCircle2 className="h-5 w-5" /> :
               <Info className="h-5 w-5" />}
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-foreground leading-none">{insight.text}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {insight.description}
              </p>
            </div>
          </div>
        ))}
        <button className="w-full rounded-lg border border-indigo-200 dark:border-indigo-800 bg-white/40 dark:bg-transparent py-2.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:bg-white/80 dark:hover:bg-indigo-900/20 transition-colors">
          View All Insights
        </button>
      </CardContent>
    </Card>
  );
}