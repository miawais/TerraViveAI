"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CLIMATE_ZONES, calculateCostComparison } from "@/lib/data/budget";
import { BarChart3, DollarSign, TrendingDown, Calendar, Percent } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

const CHART_COLORS = { conventional: "#ef4444", native: "#22c55e", blend: "#3b82f6" };

export default function ProfitabilityDashboardPage() {
  const [projectSizeSqft, setProjectSizeSqft] = useState(10000);
  const [nativePercent, setNativePercent] = useState(75);
  const [climateZone, setClimateZone] = useState<string>(CLIMATE_ZONES[0]);
  const [projectionYears, setProjectionYears] = useState(10);

  const comparison = useMemo(
    () =>
      calculateCostComparison({
        projectSizeSqft,
        nativePercent,
        climateZone,
        projectionYears,
      }),
    [projectSizeSqft, nativePercent, climateZone, projectionYears]
  );

  const chartData = useMemo(() => {
    return comparison.years.map((year, i) => ({
      year: `Y${year}`,
      Conventional: Math.round(comparison.conventionalCumulative[i + 1] ?? 0),
      Native: Math.round(comparison.nativeCumulative[i + 1] ?? 0),
      Blend: Math.round(comparison.blendCumulative[i + 1] ?? 0),
    }));
  }, [comparison]);

  const inputBase =
    "rounded-lg border border-slate-600 bg-slate-800/80 py-2 px-3 text-sm text-slate-200 focus:border-[var(--terravive-green)] focus:outline-none";

  return (
    <div className="min-h-screen p-8">
      <header className="mb-8 border-b border-slate-700/50 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Profitability Dashboard</h1>
        <p className="mt-1 text-sm text-slate-400">
          ROI analysis — cost projections and savings from native vs conventional (demo data)
        </p>
      </header>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block">
          <span className="mb-1 block text-sm text-slate-400">Project size (sq ft)</span>
          <input
            type="number"
            min={1000}
            max={500000}
            step={1000}
            value={projectSizeSqft}
            onChange={(e) => setProjectSizeSqft(Number(e.target.value) || 10000)}
            className={inputBase}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm text-slate-400">Native %</span>
          <input
            type="number"
            min={0}
            max={100}
            value={nativePercent}
            onChange={(e) => setNativePercent(Number(e.target.value) || 0)}
            className={inputBase}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm text-slate-400">Climate zone</span>
          <select
            value={climateZone}
            onChange={(e) => setClimateZone(e.target.value)}
            className={inputBase}
          >
            {CLIMATE_ZONES.map((z) => (
              <option key={z} value={z}>{z}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-sm text-slate-400">Projection years</span>
          <input
            type="number"
            min={5}
            max={30}
            value={projectionYears}
            onChange={(e) => setProjectionYears(Number(e.target.value) || 10)}
            className={inputBase}
          />
        </label>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-slate-700 bg-slate-800/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 text-slate-400">
              <DollarSign className="h-5 w-5" />
              <span className="text-sm">10-yr savings (native)</span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[var(--terravive-green)]">
              ${comparison.savings.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-700 bg-slate-800/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 text-slate-400">
              <Percent className="h-5 w-5" />
              <span className="text-sm">ROI (vs. native install)</span>
            </div>
            <div className="mt-2 text-2xl font-bold text-[var(--terravive-green)]">
              {comparison.roiPercent.toFixed(0)}%
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-700 bg-slate-800/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 text-slate-400">
              <Calendar className="h-5 w-5" />
              <span className="text-sm">Break-even year</span>
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-100">
              {comparison.breakEvenYear != null ? `Year ${comparison.breakEvenYear}` : "—"}
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-700 bg-slate-800/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 text-slate-400">
              <TrendingDown className="h-5 w-5" />
              <span className="text-sm">Conventional total ({projectionYears} yr)</span>
            </div>
            <div className="mt-2 text-2xl font-bold text-slate-300">
              ${comparison.conventionalTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-slate-700 bg-slate-800/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-[var(--terravive-green)]" />
            <h2 className="text-lg font-semibold text-slate-100">Cumulative cost projection</h2>
          </div>
          <p className="text-sm text-slate-400">
            Conventional vs native vs blended approach over {projectionYears} years. Native typically has higher
            install cost but lower maintenance; break-even and savings depend on climate and scale.
          </p>
        </CardHeader>
        <CardContent>
          <div className="h-[360px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="year" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
                  labelStyle={{ color: "#e2e8f0" }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, undefined]}
                  labelFormatter={(label) => `Year ${label.replace("Y", "")}`}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="Conventional"
                  stroke={CHART_COLORS.conventional}
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="Native"
                  stroke={CHART_COLORS.native}
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="Blend"
                  stroke={CHART_COLORS.blend}
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
