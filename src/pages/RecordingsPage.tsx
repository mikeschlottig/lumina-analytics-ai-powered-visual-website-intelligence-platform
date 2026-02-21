import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { api } from "@/lib/api-client";
import { SessionRecording } from "@shared/analytics-types";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlayCircle, Monitor, Smartphone, Tablet, Search, Filter, Play } from "lucide-react";
import { format } from "date-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
export function RecordingsPage() {
  const [selectedRecording, setSelectedRecording] = useState<SessionRecording | null>(null);
  const { data: recordings, isLoading } = useQuery<SessionRecording[]>({
    queryKey: ["recordings"],
    queryFn: () => api<SessionRecording[]>("/api/analytics/recordings"),
  });
  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'Mobile': return <Smartphone className="h-4 w-4" />;
      case 'Tablet': return <Tablet className="h-4 w-4" />;
      default: return <Monitor className="h-4 w-4" />;
    }
  };
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Recordings</h1>
            <p className="text-muted-foreground">Watch real user sessions to identify friction points.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="h-4 w-4" /> Filter
            </Button>
          </div>
        </header>
        <div className="bg-white dark:bg-card rounded-xl border shadow-soft overflow-hidden">
          <div className="p-4 border-b bg-muted/20 flex items-center justify-between">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search users..." 
                className="w-full bg-background border rounded-lg pl-9 pr-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
            <p className="text-xs text-muted-foreground font-medium">{recordings?.length || 0} sessions found</p>
          </div>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-12"></TableHead>
                <TableHead>User / Location</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Events</TableHead>
                <TableHead>Device</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell colSpan={7} className="h-16 animate-pulse bg-muted/20" />
                  </TableRow>
                ))
              ) : (
                recordings?.map((rec) => (
                  <TableRow key={rec.id} className="cursor-pointer group" onClick={() => setSelectedRecording(rec)}>
                    <TableCell>
                      {rec.isNew && <div className="h-2 w-2 rounded-full bg-indigo-500" />}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-bold text-sm">{rec.user}</span>
                        <span className="text-xs text-muted-foreground">{rec.location}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm font-medium">{rec.duration}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="font-mono text-[10px]">{rec.eventsCount} events</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        {getPlatformIcon(rec.platform)}
                        <span className="text-xs">{rec.platform}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {format(new Date(rec.timestamp), "MMM d, HH:mm")}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" className="group-hover:text-indigo-600">
                        <Play className="h-4 w-4 fill-current" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        <Dialog open={!!selectedRecording} onOpenChange={() => setSelectedRecording(null)}>
          <DialogContent className="max-w-4xl p-0 overflow-hidden bg-slate-900 border-slate-800">
            <DialogHeader className="p-4 border-b border-white/10 flex flex-row items-center justify-between">
              <DialogTitle className="text-white flex items-center gap-2">
                <PlayCircle className="h-5 w-5 text-indigo-400" />
                Session Playback: {selectedRecording?.user}
              </DialogTitle>
            </DialogHeader>
            <div className="aspect-video bg-slate-950 flex items-center justify-center relative">
               <div className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-indigo-600/20 flex items-center justify-center mx-auto border border-indigo-500/30">
                    <Play className="h-8 w-8 text-indigo-400 fill-current" />
                  </div>
                  <p className="text-slate-400 text-sm font-medium">Buffering behavioral recording stream...</p>
               </div>
               <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="h-1.5 w-full bg-white/20 rounded-full mb-4 relative overflow-hidden">
                    <div className="absolute inset-0 bg-indigo-500 w-1/3" />
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div key={i} className="absolute h-full w-0.5 bg-white/40" style={{ left: `${15 + i * 10}%` }} />
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-white text-xs font-mono">
                    <span>01:12 / {selectedRecording?.duration}</span>
                    <div className="flex gap-4">
                      <span>1x Speed</span>
                      <span>1080p</span>
                    </div>
                  </div>
               </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}