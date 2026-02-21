import React from "react";
import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel
} from "@/components/ui/sidebar";
import { 
  LayoutDashboard, 
  Zap, 
  MousePointer2, 
  PlayCircle, 
  Users, 
  Settings, 
  Bell, 
  Search, 
  UserCircle,
  Globe,
  Target,
  BarChart3,
  TrendingUp,
  ShieldAlert
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ThemeToggle";
const coreNavigation = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/" },
  { name: "Real-time", icon: Zap, href: "/real-time" },
  { name: "Heatmaps", icon: MousePointer2, href: "/heatmaps" },
  { name: "Recordings", icon: PlayCircle, href: "/recordings" },
];
const intelligenceNavigation = [
  { name: "My Domains", icon: Globe, href: "/my-domains" },
  { name: "SEO Core", icon: TrendingUp, href: "/seo-core-stats" },
  { name: "Keyword SERP", icon: Search, href: "/keywords-serp-analytics" },
  { name: "Competitors", icon: Target, href: "/competitors" },
  { name: "Market Depth", icon: BarChart3, href: "/competitor-domains" },
];
const accountNavigation = [
  { name: "Audience", icon: Users, href: "/audience" },
  { name: "Settings", icon: Settings, href: "/settings" },
];
export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const renderNavItems = (items: typeof coreNavigation) => (
    items.map((item) => (
      <SidebarMenuItem key={item.name} className="mb-1">
        <SidebarMenuButton
          asChild
          isActive={location.pathname === item.href}
          className={cn(
            "h-10 px-3 transition-all duration-200 rounded-lg",
            location.pathname === item.href
              ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300 shadow-sm"
              : "hover:bg-accent text-muted-foreground hover:text-foreground"
          )}
        >
          <Link to={item.href}>
            <item.icon className={cn("h-5 w-5", location.pathname === item.href ? "text-indigo-600 dark:text-indigo-400" : "")} />
            <span className="font-medium">{item.name}</span>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    ))
  );
  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar variant="inset" className="border-r-0">
        <SidebarHeader className="h-16 flex items-center px-6">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
              <Zap className="h-5 w-5 fill-current" />
            </div>
            <span className="font-bold text-xl tracking-tight text-foreground font-display">Lumina</span>
          </Link>
        </SidebarHeader>
        <SidebarContent className="px-3">
          <SidebarGroup>
            <SidebarGroupLabel>Analytics</SidebarGroupLabel>
            <SidebarMenu>{renderNavItems(coreNavigation)}</SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Intelligence</SidebarGroupLabel>
            <SidebarMenu>{renderNavItems(intelligenceNavigation)}</SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>{renderNavItems(accountNavigation)}</SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="p-4">
          <div className="rounded-xl bg-gradient-to-br from-indigo-600 to-violet-700 p-4 text-white shadow-lg">
            <p className="text-xs font-semibold uppercase tracking-wider opacity-80">Pro Plan</p>
            <p className="mt-1 text-sm font-medium">1.2M / 2.5M Events</p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-white/20">
              <div className="h-full w-1/2 rounded-full bg-white" />
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="bg-slate-50/50 dark:bg-background/95">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="lg:hidden" />
            <div className="hidden md:flex items-center gap-2 bg-secondary rounded-full px-3 py-1.5 border">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search analytics..."
                className="bg-transparent border-none outline-none text-sm w-48 placeholder:text-muted-foreground"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle className="static" />
            <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 border-2 border-background" />
            </button>
            <div className="h-8 w-px bg-border mx-1" />
            <div className="flex items-center gap-2 pl-1 cursor-pointer hover:opacity-80 transition-opacity">
              <UserCircle className="h-8 w-8 text-indigo-600" />
              <div className="hidden sm:block text-left">
                <p className="text-xs font-semibold leading-none">Alex Rivera</p>
                <p className="text-[10px] text-muted-foreground">Admin</p>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            {children}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}