import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { api } from "@/lib/api-client";
import { HeatmapPoint } from "@shared/analytics-types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HeatmapOverlay } from "@/components/heatmaps/HeatmapOverlay";
import { MousePointer2, Layout, Eye, Layers } from "lucide-react";
const MOCK_PAGES = [
  { id: "home", name: "Landing Page", url: "/" },
  { id: "pricing", name: "Pricing Plans", url: "/pricing" },
  { id: "docs", name: "API Documentation", url: "/docs" }
];
export function HeatmapsPage() {
  const [selectedPage, setSelectedPage] = useState(MOCK_PAGES[0]);
  const { data: points, isLoading } = useQuery<HeatmapPoint[]>({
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
                className={selectedPage.id === page.id ? "bg-background shadow-sm" : ""}
              >
                {page.name}
              </Button>
            ))}
          </div>
        </header>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          <div className="lg:col-span-3">
            <Card className="relative overflow-hidden border-none shadow-soft bg-white dark:bg-slate-900 aspect-[16/10] min-h-[500px]">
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
              <HeatmapOverlay points={points || []} />
              <div className="absolute bottom-4 left-4 flex gap-2">
                <div className="flex items-center gap-2 bg-background/80 backdrop-blur-md border px-3 py-1.5 rounded-full text-xs font-medium shadow-sm">
                  <MousePointer2 className="h-3 w-3" /> Clicks
                </div>
                <div className="flex items-center gap-2 bg-background/80 backdrop-blur-md border px-3 py-1.5 rounded-full text-xs font-medium shadow-sm">
                  <Eye className="h-3 w-3" /> 1,242 Views
                </div>
              </div>
            </Card>
          </div>
          <div className="space-y-6">
            <Card className="border-none shadow-soft">
              <CardContent className="p-6 space-y-4">
                <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Element Engagement</h3>
                <div className="space-y-4">
                  {[
                    { label: "Hero CTA Button", value: 42, color: "bg-indigo-500" },
                    { label: "Navbar: Pricing", value: 28, color: "bg-indigo-400" },
                    { label: "Footer: Newsletter", value: 15, color: "bg-indigo-300" },
                    { label: "Logo Home Link", value: 10, color: "bg-indigo-200" },
                  ].map((item) => (
                    <div key={item.label} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-medium">
                        <span>{item.label}</span>
                        <span>{item.value}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-secondary rounded-full">
                        <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="border-none shadow-soft bg-indigo-600 text-white">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <Layers className="h-5 w-5 opacity-80" />
                  <div>
                    <h4 className="font-bold text-sm">AI Insight</h4>
                    <p className="mt-1 text-xs text-white/80 leading-relaxed">
                      Users are clicking on the main feature image expecting it to be interactive. Consider adding a video demo popup there.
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