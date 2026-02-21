import { IndexedEntity } from "./core-utils";
import type {
  DashboardStats,
  ChartPoint,
  Insight,
  RealTimeStats,
  RealTimeEvent,
  SessionRecording,
  HeatmapPoint,
  SeoCoreStats,
  DomainMetric,
  CompetitorMetric,
  KeywordRanking
} from "@shared/analytics-types";
export class AnalyticsEntity extends IndexedEntity<{ id: string }> {
  static readonly entityName = "analytics";
  static readonly indexName = "analytics_idx";
  static readonly initialState = { id: "global" };
  async getDashboardStats(): Promise<DashboardStats> {
    const now = new Date();
    const history: ChartPoint[] = [];
    for (let i = 24; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 3600000);
      const hour = d.getHours();
      const base = 100 + Math.sin((hour / 24) * Math.PI * 2) * 50;
      const noise = Math.random() * 20;
      history.push({
        timestamp: d.toISOString(),
        visitors: Math.floor(base + noise),
        pageviews: Math.floor((base + noise) * 2.4)
      });
    }
    return {
      metrics: [
        { label: "Total Visitors", value: "12,482", change: 12.5, trend: "up" },
        { label: "Pageviews", value: "48,902", change: 8.2, trend: "up" },
        { label: "Bounce Rate", value: "42.3%", change: -2.1, trend: "down" },
        { label: "Avg. Session", value: "3m 42s", change: 5.4, trend: "up" },
        { label: "Active Users", value: "142", change: 18.0, trend: "up" },
        { label: "New Users", value: "8,291", change: 14.2, trend: "up" },
        { label: "Conversion", value: "3.2%", change: -0.5, trend: "down" },
        { label: "Goal Completions", value: "412", change: 22.1, trend: "up" }
      ],
      history,
      insights: [
        { id: "1", type: "info", text: "Traffic Spike Detected", description: "Mobile traffic from California increased by 25% in the last 2 hours." },
        { id: "2", type: "success", text: "Conversion Improvement", description: "The new checkout flow has improved conversion rate by 0.8%." },
        { id: "3", type: "warning", text: "High Bounce Rate", description: "Landing page '/pricing' has a 65% bounce rate on Safari browsers." }
      ],
      browsers: [
        { name: "Chrome", value: 6542, percentage: 52 },
        { name: "Safari", value: 3120, percentage: 25 },
        { name: "Firefox", value: 1248, percentage: 10 },
        { name: "Edge", value: 873, percentage: 7 },
        { name: "Others", value: 742, percentage: 6 }
      ],
      countries: [
        { code: "US", name: "United States", value: 5240 },
        { code: "GB", name: "United Kingdom", value: 1210 },
        { code: "DE", name: "Germany", value: 840 },
        { code: "FR", name: "France", value: 620 },
        { code: "JP", name: "Japan", value: 410 }
      ],
      devices: [
        { name: "Desktop", value: 7240 },
        { name: "Mobile", value: 4820 },
        { name: "Tablet", value: 422 }
      ],
      newVsReturning: [
        { name: "New", value: 8291 },
        { name: "Returning", value: 4191 }
      ]
    };
  }
  async getSeoStats(): Promise<SeoCoreStats> {
    const history = [];
    for (let i = 30; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      history.push({
        date: d.toISOString().split('T')[0],
        score: 65 + Math.sin(i / 5) * 5 + Math.random() * 2
      });
    }
    return {
      domainAuthority: 68,
      totalBacklinks: 124500,
      referringDomains: 4200,
      healthyLinks: 118000,
      brokenLinks: 6500,
      searchVisibility: 72.4,
      visibilityHistory: history
    };
  }
  async getDomainAnalytics(): Promise<DomainMetric[]> {
    return [
      { id: "1", domain: "lumina.io", authorityScore: 68, organicTraffic: 45200, backlinks: 124500, keywords: 8200, trend: [40, 42, 41, 44, 43, 45, 46] },
      { id: "2", domain: "blog.lumina.io", authorityScore: 42, organicTraffic: 12800, backlinks: 12000, keywords: 3100, trend: [10, 11, 10, 12, 13, 12, 14] },
      { id: "3", domain: "docs.lumina.io", authorityScore: 35, organicTraffic: 8400, backlinks: 5000, keywords: 1200, trend: [5, 6, 6, 7, 7, 8, 8] }
    ];
  }
  async getCompetitorStats(): Promise<CompetitorMetric[]> {
    return [
      { id: "c1", name: "Vivid Analytics", domain: "vivid.ai", overlapPercent: 65, trafficShare: 28, commonKeywords: 4200, threatLevel: 'high' },
      { id: "c2", name: "InsightFlow", domain: "insightflow.com", overlapPercent: 42, trafficShare: 15, commonKeywords: 2100, threatLevel: 'medium' },
      { id: "c3", name: "DataDash", domain: "datadash.io", overlapPercent: 12, trafficShare: 8, commonKeywords: 850, threatLevel: 'low' },
      { id: "c4", name: "WebPulse", domain: "webpulse.net", overlapPercent: 55, trafficShare: 22, commonKeywords: 3800, threatLevel: 'high' }
    ];
  }
  async getKeywordsSerp(): Promise<KeywordRanking[]> {
    const keywords = ["web analytics", "realtime dashboard", "user behavior tracking", "heatmap tool", "session recording", "seo intelligence", "competitor analysis"];
    return keywords.map((k, i) => ({
      id: `kw-${i}`,
      keyword: k,
      position: Math.floor(Math.random() * 10) + 1,
      change: Math.floor(Math.random() * 5) * (Math.random() > 0.5 ? 1 : -1),
      volume: Math.floor(Math.random() * 50000) + 1000,
      difficulty: Math.floor(Math.random() * 100),
      url: `/features/${k.replace(/\s+/g, '-')}`
    }));
  }
  async getRealTimeStats(): Promise<RealTimeStats> {
    const paths = ["/", "/pricing", "/features", "/blog/how-to-scale", "/docs/api", "/signup"];
    const locations = ["New York, US", "London, UK", "Berlin, DE", "Tokyo, JP", "Paris, FR", "Sydney, AU"];
    const devices = ["Chrome / macOS", "Safari / iPhone", "Edge / Windows", "Firefox / Linux"];
    const recentEvents: RealTimeEvent[] = Array.from({ length: 20 }).map((_, i) => ({
      id: crypto.randomUUID(),
      type: Math.random() > 0.8 ? "conversion" : Math.random() > 0.5 ? "click" : "pageview",
      page: paths[Math.floor(Math.random() * paths.length)],
      timestamp: new Date(Date.now() - i * 15000).toISOString(),
      location: locations[Math.floor(Math.random() * locations.length)],
      device: devices[Math.floor(Math.random() * devices.length)]
    }));
    return {
      activeUsers: 142 + Math.floor(Math.random() * 20),
      topPages: paths.map(p => ({
        path: p,
        visitors: Math.floor(Math.random() * 50) + 10
      })).sort((a, b) => b.visitors - a.visitors),
      recentEvents
    };
  }
  async getRecordings(): Promise<SessionRecording[]> {
    const locations = ["USA", "UK", "Germany", "France", "Japan", "Canada"];
    return Array.from({ length: 15 }).map((_, i) => ({
      id: `rec_${crypto.randomUUID().split('-')[0]}`,
      user: `Visitor ${1000 + i}`,
      duration: `${Math.floor(Math.random() * 5) + 1}m ${Math.floor(Math.random() * 60)}s`,
      eventsCount: Math.floor(Math.random() * 100) + 20,
      platform: (['Desktop', 'Mobile', 'Tablet'] as const)[Math.floor(Math.random() * 3)],
      timestamp: new Date(Date.now() - i * 3600000).toISOString(),
      location: locations[Math.floor(Math.random() * locations.length)],
      isNew: Math.random() > 0.5
    }));
  }
  async getHeatmapData(pageId: string): Promise<HeatmapPoint[]> {
    const points: HeatmapPoint[] = [];
    const buttons = [
      { x: 500, y: 200 }, { x: 200, y: 40 }, { x: 800, y: 40 }, { x: 400, y: 600 }, { x: 600, y: 600 }
    ];
    buttons.forEach(btn => {
      for (let i = 0; i < 50; i++) {
        points.push({
          x: btn.x + (Math.random() - 0.5) * 60,
          y: btn.y + (Math.random() - 0.5) * 40,
          intensity: Math.random() * 0.8 + 0.2
        });
      }
    });
    for (let i = 0; i < 100; i++) {
      points.push({
        x: Math.random() * 1000,
        y: Math.random() * 800,
        intensity: Math.random() * 0.3
      });
    }
    return points;
  }
}