import React from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { api } from "@/lib/api-client";
import { RealTimeStats } from "@shared/analytics-types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin, Monitor, Clock, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip as ReTooltip } from "recharts";
import { format } from "date-fns";
export function RealTimePage() {
  const { data, isLoading } = useQuery<RealTimeStats>({
    queryKey: ["realtime-stats"],
    queryFn: () => api<RealTimeStats>("/api/analytics/realtime"),
    refetchInterval: 5000,
  });
  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <Skeleton className="h-32 w-full rounded-xl" />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <Skeleton className="h-[400px] lg:col-span-8 rounded-xl" />
            <Skeleton className="h-[400px] lg:col-span-4 rounded-xl" />
          </div>
        </div>
      </DashboardLayout>
    );
  }
  if (!data) return null;
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <header className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Real-time Monitor</h1>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-extrabold text-foreground tabular-nums">{data.activeUsers}</span>
            <span className="text-lg font-medium text-muted-foreground">active users right now</span>
          </div>
        </header>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            <Card className="border-none shadow-soft">
              <CardHeader>
                <CardTitle className="text-lg font-bold">Top Active Pages</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.topPages} layout="vertical" margin={{ left: 40, right: 20 }}>
                      <XAxis type="number" hide />
                      <YAxis 
                        dataKey="path" 
                        type="category" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} 
                      />
                      <ReTooltip cursor={{ fill: 'transparent' }} />
                      <Bar dataKey="visitors" fill="#4f46e5" radius={[0, 4, 4, 0]} barSize={20} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card className="border-none shadow-soft">
              <CardHeader>
                <CardTitle className="text-lg font-bold">Global Traffic Feed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {data.recentEvents.slice(0, 5).map((event) => (
                    <div key={event.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border/50">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-full bg-background border">
                          <MapPin className="h-4 w-4 text-indigo-500" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{event.location}</p>
                          <p className="text-xs text-muted-foreground">{event.page}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-medium">{event.device}</p>
                        <p className="text-[10px] text-muted-foreground">{format(new Date(event.timestamp), "HH:mm:ss")}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-4">
            <Card className="h-full border-none shadow-soft overflow-hidden flex flex-col">
              <CardHeader className="border-b bg-secondary/20 py-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    <Zap className="h-4 w-4 text-amber-500 fill-amber-500" /> Live Activity
                  </CardTitle>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground bg-background px-2 py-0.5 rounded border">Live</span>
                </div>
              </CardHeader>
              <CardContent className="p-0 flex-1 overflow-y-auto max-h-[700px]">
                <div className="divide-y">
                  <AnimatePresence initial={false}>
                    {data.recentEvents.map((event) => (
                      <motion.div
                        key={event.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="p-4 flex gap-3 hover:bg-muted/50 transition-colors"
                      >
                        <div className="mt-1 h-2 w-2 rounded-full bg-indigo-500 shrink-0" />
                        <div className="space-y-1">
                          <p className="text-xs font-bold leading-none">
                            {event.type === 'conversion' ? 'New Conversion!' : event.type === 'click' ? 'Click Event' : 'Page View'}
                          </p>
                          <p className="text-[11px] text-muted-foreground">
                            Visitor from <span className="text-foreground font-medium">{event.location.split(',')[0]}</span> viewed <span className="text-indigo-600 dark:text-indigo-400 font-medium">{event.page}</span>
                          </p>
                          <div className="flex items-center gap-2 pt-1">
                            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                              <Clock className="h-3 w-3" /> {format(new Date(event.timestamp), "HH:mm:ss")}
                            </span>
                            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                              <Monitor className="h-3 w-3" /> {event.device.split('/')[0]}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}