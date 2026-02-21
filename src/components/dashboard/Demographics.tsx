import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { BrowserStat, CountryStat } from "@shared/analytics-types";
interface DemographicsProps {
  browsers: BrowserStat[];
  countries: CountryStat[];
  newVsReturning: { name: string; value: number }[];
}
const COLORS = ['#4f46e5', '#818cf8', '#c7d2fe', '#e0e7ff', '#f5f3ff'];
export function Demographics({ browsers, countries, newVsReturning }: DemographicsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Browsers */}
      <Card className="border-none shadow-soft bg-white dark:bg-card">
        <CardHeader>
          <CardTitle className="text-base font-bold">Top Browsers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {browsers.map((browser) => (
              <div key={browser.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span>{browser.name}</span>
                  <span className="text-muted-foreground">{browser.percentage}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-secondary">
                  <div 
                    className="h-full rounded-full bg-indigo-600" 
                    style={{ width: `${browser.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      {/* Countries */}
      <Card className="border-none shadow-soft bg-white dark:bg-card">
        <CardHeader>
          <CardTitle className="text-base font-bold">Top Countries</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {countries.map((country) => (
              <div key={country.code} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-lg">{getFlagEmoji(country.code)}</span>
                  <span className="text-sm font-medium">{country.name}</span>
                </div>
                <span className="text-sm font-bold">{country.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      {/* New vs Returning */}
      <Card className="border-none shadow-soft bg-white dark:bg-card">
        <CardHeader>
          <CardTitle className="text-base font-bold">User Loyalty</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center">
          <div className="h-[180px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={newVsReturning}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {newVsReturning.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex gap-6">
            {newVsReturning.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                <span className="text-xs font-medium text-muted-foreground">{item.name}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
function getFlagEmoji(countryCode: string) {
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}