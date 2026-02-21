export interface MetricItem {
  label: string;
  value: string;
  change: number;
  trend: 'up' | 'down' | 'neutral';
}
export interface ChartPoint {
  timestamp: string;
  visitors: number;
  pageviews: number;
}
export interface Insight {
  id: string;
  type: 'info' | 'warning' | 'success';
  text: string;
  description: string;
}
export interface BrowserStat {
  name: string;
  value: number;
  percentage: number;
}
export interface CountryStat {
  code: string;
  name: string;
  value: number;
}
export interface DeviceStat {
  name: string;
  value: number;
}
export interface RealTimeEvent {
  id: string;
  type: 'pageview' | 'click' | 'conversion' | 'exit';
  page: string;
  timestamp: string;
  location: string;
  device: string;
}
export interface SessionRecording {
  id: string;
  user: string;
  duration: string;
  eventsCount: number;
  platform: 'Desktop' | 'Mobile' | 'Tablet';
  timestamp: string;
  location: string;
  isNew: boolean;
}
export interface HeatmapPoint {
  x: number;
  y: number;
  intensity: number;
}
export interface RealTimeStats {
  activeUsers: number;
  topPages: { path: string; visitors: number }[];
  recentEvents: RealTimeEvent[];
}
// SEO & Competitor Specific Types
export interface DomainMetric {
  id: string;
  domain: string;
  authorityScore: number;
  organicTraffic: number;
  backlinks: number;
  keywords: number;
  trend: number[]; // 7-day mini sparkline data
}
export interface CompetitorMetric {
  id: string;
  name: string;
  domain: string;
  overlapPercent: number;
  trafficShare: number;
  commonKeywords: number;
  threatLevel: 'low' | 'medium' | 'high';
}
export interface KeywordRanking {
  id: string;
  keyword: string;
  position: number;
  change: number;
  volume: number;
  difficulty: number;
  url: string;
}
export interface SeoCoreStats {
  domainAuthority: number;
  totalBacklinks: number;
  referringDomains: number;
  healthyLinks: number;
  brokenLinks: number;
  searchVisibility: number;
  visibilityHistory: { date: string; score: number }[];
}
export interface DashboardStats {
  metrics: MetricItem[];
  history: ChartPoint[];
  insights: Insight[];
  browsers: BrowserStat[];
  countries: CountryStat[];
  devices: DeviceStat[];
  newVsReturning: { name: string; value: number }[];
  realTime?: RealTimeStats;
  recordings?: SessionRecording[];
  seo?: SeoCoreStats;
  competitors?: CompetitorMetric[];
}