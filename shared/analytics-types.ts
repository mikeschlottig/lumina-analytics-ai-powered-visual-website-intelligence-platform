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
export interface DashboardStats {
  metrics: MetricItem[];
  history: ChartPoint[];
  insights: Insight[];
  browsers: BrowserStat[];
  countries: CountryStat[];
  devices: DeviceStat[];
  newVsReturning: { name: string; value: number }[];
}