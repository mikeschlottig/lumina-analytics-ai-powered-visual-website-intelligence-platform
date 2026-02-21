import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { api } from "@/lib/api-client";
import { HeatmapPoint } from "@shared/analytics-types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HeatmapOverlay } from "@/components/heatmaps/HeatmapOverlay";
import { MousePointer2, Layout, Eye, Layers, Loader2 } from "lucide-react";
const MOCK_PAGES = [
  { id: "home", name: "Landing Page", url: "/" },
  { id: "pricing", name: "Pricing Plans", url: "/pricing" },
  { id: "docs", name: "API Documentation", url: "/docs" }
];
export function HeatmapsPage() {
  const [selectedPage, setSelectedPage] = useState(MOCK_PAGES[0]);
  const { data: points, isLoading, isFetching } = useQuery<HeatmapPoint[]>({
    queryKey: ["heatmap", selectedPage.id],
    queryFn: () => api<HeatmapPoint[]>(`/api/analytics/heatmaps/${selectedPage.id}`),
  });
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Heatmaps</h1>
            <p className="text-muted-foreground">Visualizing user click density across your site.</p>
          </div>
          <div className="flex items-center gap-2 bg-muted p-1 rounded-lg">
            {MOCK_PAGES.map((page) => (
              <Button
                key={page.id}
                variant={selectedPage.id === page.id ? "secondary" : "ghost"}
                size="sm"
                onClick={() => setSelectedPage(page)}
                className={selectedPage.id === page.id ? "bg-background shadow-sm font-semibold" : "text-muted-foreground"}
              >
                {page.name}
              </Button>
            ))}
          </div>
        </header>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          <div className="lg:col-span-3">
            <Card className="relative overflow-hidden border-none shadow-soft bg-white dark:bg-slate-900 aspect-[16/10] min-h-[500px]">
              {/* Simulated Page Background */}
              <div className="absolute inset-0 flex flex-col p-8 opacity-40 select-none">
                <header className="flex justify-between items-center mb-12">
                  <div className="h-8 w-32 bg-slate-200 dark:bg-slate-800 rounded" />
                  <div className="flex gap-4">
                    <div className="h-4 w-16 bg-slate-100 dark:bg-slate-800 rounded" />
                    <div className="h-4 w-16 bg-slate-100 dark:bg-slate-800 rounded" />
                  </div>
                </header>
                <div className="flex flex-col items-center gap-6 mt-12">
                  <div className="h-12 w-3/4 bg-slate-200 dark:bg-slate-800 rounded-lg" />
                  <div className="h-6 w-1/2 bg-slate-100 dark:bg-slate-800 rounded" />
                  <div className="h-14 w-40 bg-indigo-500 rounded-full mt-4" />
                </div>
                <div className="grid grid-cols-3 gap-8 mt-24">
                  <div className="h-32 bg-slate-100 dark:bg-slate-800 rounded-xl" />
                  <div className="h-32 bg-slate-100 dark:bg-slate-800 rounded-xl" />
                  <div className="h-32 bg-slate-100 dark:bg-slate-800 rounded-xl" />
                </div>
              </div>
              {/* Heatmap Layer */}
              {isLoading ? (
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-background/10 backdrop-blur-[2px]">
                   <div className="flex flex-col items-center gap-3 bg-background/80 px-6 py-4 rounded-xl border shadow-lg">
                      <Loader2 className="h-8 w-8 text-indigo-600 animate-spin" />
                      <p className="text-sm font-bold text-foreground">Processing Clicks...</p>
                   </div>
                </div>
              ) : (
                <HeatmapOverlay points={points || []} />
              )}
              {/* Data Freshness Indicator */}
              {isFetching && !isLoading && (
                <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-2">
                  <Loader2 className="h-3 w-3 animate-spin" /> REFRESHING DATA
                </div>
              )}
              <div className="absolute bottom-4 left-4 flex gap-2 z-30">
                <div className="flex items-center gap-2 bg-background/80 backdrop-blur-md border px-3 py-1.5 rounded-full text-xs font-medium shadow-sm">
                  <MousePointer2 className="h-3 w-3 text-indigo-500" /> Clicks
                </div>
                <div className="flex items-center gap-2 bg-background/80 backdrop-blur-md border px-3 py-1.5 rounded-full text-xs font-medium shadow-sm">
                  <Eye className="h-3 w-3 text-indigo-500" /> 1,242 Views
                </div>
              </div>
            </Card>
          </div>
          <div className="space-y-6">
            <Card className="border-none shadow-soft overflow-hidden">
              <CardContent className="p-6 space-y-4">
                <h3 className="font-bold text-xs uppercase tracking-widest text-muted-foreground border-b pb-2">Engagement Scores</h3>
                <div className="space-y-5">
                  {[
                    { label: "Hero CTA Button", value: 42, color: "bg-indigo-500" },
                    { label: "Navbar: Pricing", value: 28, color: "bg-indigo-400" },
                    { label: "Footer: Newsletter", value: 15, color: "bg-indigo-300" },
                    { label: "Logo Home Link", value: 10, color: "bg-indigo-200" },
                  ].map((item) => (
                    <div key={item.label} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-bold">
                        <span>{item.label}</span>
                        <span className="text-muted-foreground">{item.value}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                        <div className={`h-full rounded-full transition-all duration-1000 ${item.color}`} style={{ width: isLoading ? '0%' : `${item.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="border-none shadow-soft bg-gradient-to-br from-indigo-600 to-violet-700 text-white">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="bg-white/20 p-1.5 rounded-lg backdrop-blur-md">
                    <Layers className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Smart Recommendation</h4>
                    <p className="mt-2 text-xs text-indigo-50 leading-relaxed font-medium">
                      User intent is high around the feature image. We recommend adding an interactive tour or demo trigger there to boost session depth.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}