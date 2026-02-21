import { IndexedEntity } from "./core-utils";
import type { DashboardStats, ChartPoint, Insight } from "@shared/analytics-types";
export class AnalyticsEntity extends IndexedEntity<{ id: string }> {
  static readonly entityName = "analytics";
  static readonly indexName = "analytics_idx";
  static readonly initialState = { id: "global" };
  async getDashboardStats(): Promise<DashboardStats> {
    // Generate deterministic mock data based on current time
    const now = new Date();
    const history: ChartPoint[] = [];
    for (let i = 24; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 3600000);
      const hour = d.getHours();
      // Sine wave with some noise for realistic traffic patterns
      const base = 100 + Math.sin((hour / 24) * Math.PI * 2) * 50;
      const noise = Math.random() * 20;
      history.push({
        timestamp: d.toISOString(),
        visitors: Math.floor(base + noise),
        pageviews: Math.floor((base + noise) * 2.4)
      });
    }
    const metrics = [
      { label: "Total Visitors", value: "12,482", change: 12.5, trend: "up" as const },
      { label: "Pageviews", value: "48,902", change: 8.2, trend: "up" as const },
      { label: "Bounce Rate", value: "42.3%", change: -2.1, trend: "down" as const },
      { label: "Avg. Session", value: "3m 42s", change: 5.4, trend: "up" as const },
      { label: "Active Users", value: "142", change: 18.0, trend: "up" as const },
      { label: "New Users", value: "8,291", change: 14.2, trend: "up" as const },
      { label: "Conversion", value: "3.2%", change: -0.5, trend: "down" as const },
      { label: "Goal Completions", value: "412", change: 22.1, trend: "up" as const }
    ];
    const insights: Insight[] = [
      {
        id: "1",
        type: "info",
        text: "Traffic Spike Detected",
        description: "Mobile traffic from California increased by 25% in the last 2 hours."
      },
      {
        id: "2",
        type: "success",
        text: "Conversion Improvement",
        description: "The new checkout flow has improved conversion rate by 0.8%."
      },
      {
        id: "3",
        type: "warning",
        text: "High Bounce Rate",
        description: "Landing page '/pricing' has a 65% bounce rate on Safari browsers."
      }
    ];
    return {
      metrics,
      history,
      insights,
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
}