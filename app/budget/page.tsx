"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  CLIMATE_ZONES,
  BASELINE_OPTIONS,
  TARGET_OPTIONS,
  calculateCostComparison,
  calculateResourceSavings,
  getResourceSavingsChartData,
  calculateEcosystemValue,
  calculateLaborBreakdown,
  calculateTurfConversionROI,
} from "@/lib/data/budget";
import { Calculator, TrendingDown, Droplets, Leaf, Wrench, RefreshCw } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const TABS = [
  { id: "comparison", label: "Cost comparison", icon: Calculator },
  { id: "multiyear", label: "Multi-year projection", icon: TrendingDown },
  { id: "savings", label: "Resource savings", icon: Droplets },
  { id: "ecosystem", label: "Ecosystem value", icon: Leaf },
  { id: "labor", label: "Labor breakdown", icon: Wrench },
  { id: "turf", label: "Turf conversion", icon: RefreshCw },
];

const CHART_COLORS = { conventional: "#ef4444", native: "#22c55e", blend: "#3b82f6" };

export default function BudgetCalculatorPage() {
  const [activeTab, setActiveTab] = useState("comparison");

  const [projectSizeSqft, setProjectSizeSqft] = useState(10000);
  const [nativePercent, setNativePercent] = useState(75);
  const [climateZone, setClimateZone] = useState<string>(CLIMATE_ZONES[0]);
  const [projectionYears, setProjectionYears] = useState(10);

  const [resourceSize, setResourceSize] = useState(25000);
  const [waterRate, setWaterRate] = useState(6.5);
  const [baselineApproach, setBaselineApproach] = useState(BASELINE_OPTIONS[0]);
  const [targetApproach, setTargetApproach] = useState(TARGET_OPTIONS[1]);

  const [treeCount, setTreeCount] = useState(12);
  const [nativeMeadowSqft, setNativeMeadowSqft] = useState(5000);
  const [rainGardenSqft, setRainGardenSqft] = useState(500);
  const [pollinatorSqft, setPollinatorSqft] = useState(2000);
  const [foodForestSqft, setFoodForestSqft] = useState(1000);

  const [laborSize, setLaborSize] = useState(20000);
  const [turfPercent, setTurfPercent] = useState(30);
  const [nativeLaborPercent, setNativeLaborPercent] = useState(50);
  const [ediblePercent, setEdiblePercent] = useState(10);
  const [laborRate, setLaborRate] = useState(55);

  const [turfArea, setTurfArea] = useState(10000);
  const [conversionPercent, setConversionPercent] = useState(50);
  const [turfWaterCost, setTurfWaterCost] = useState(6.5);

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

  const comparisonChartData = useMemo(
    () =>
      comparison.years.map((y, i) => ({
        year: y,
        Conventional: Math.round(comparison.conventionalCumulative[i]),
        Native: Math.round(comparison.nativeCumulative[i]),
        "Your design": Math.round(comparison.blendCumulative[i]),
      })),
    [comparison]
  );

  const savings = useMemo(
    () =>
      calculateResourceSavings({
        projectSizeSqft: resourceSize,
        waterRatePer1000Gal: waterRate,
        baselineApproach,
        targetApproach,
      }),
    [resourceSize, waterRate, baselineApproach, targetApproach]
  );

  const resourceBarData = useMemo(
    () =>
      getResourceSavingsChartData({
        projectSizeSqft: resourceSize,
        waterRatePer1000Gal: waterRate,
        baselineApproach,
        targetApproach,
      }),
    [resourceSize, waterRate, baselineApproach, targetApproach]
  );

  const ecosystem = useMemo(
    () =>
      calculateEcosystemValue({
        treeCount,
        nativeMeadowSqft,
        rainGardenSqft,
        pollinatorHabitatSqft: pollinatorSqft,
        foodForestSqft,
      }),
    [treeCount, nativeMeadowSqft, rainGardenSqft, pollinatorSqft, foodForestSqft]
  );

  const ecosystemPieData = useMemo(
    () =>
      ecosystem.services.map(([name, value]) => ({ name, value })).filter((d) => d.value > 0),
    [ecosystem.services]
  );

  const labor = useMemo(
    () =>
      calculateLaborBreakdown({
        projectSizeSqft: laborSize,
        turfPercent,
        nativePercent: nativeLaborPercent,
        ediblePercent,
        laborRate,
      }),
    [laborSize, turfPercent, nativeLaborPercent, ediblePercent, laborRate]
  );

  const laborBarData = useMemo(
    () => labor.rows.map((r) => ({ name: r.category, hours: Math.round(r.hours) })),
    [labor.rows]
  );

  const turfROI = useMemo(
    () =>
      calculateTurfConversionROI({
        turfAreaSqft: turfArea,
        conversionPercent,
        laborRate,
        waterCostPer1000Gal: turfWaterCost,
      }),
    [turfArea, conversionPercent, laborRate, turfWaterCost]
  );

  return (
    <div className="min-h-screen p-8">
      <header className="mb-8 border-b border-slate-700/50 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Budget Calculator</h1>
        <p className="mt-1 text-sm text-slate-400">
          Native vs conventional ROI — 10-year projections, resource savings, labor, turf conversion
        </p>
      </header>

      <div className="mb-6 flex flex-wrap gap-2 border-b border-slate-700 pb-4">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
              activeTab === tab.id
                ? "bg-[var(--terravive-green)]/20 text-[var(--terravive-green)]"
                : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "comparison" && (
        <div className="space-y-6">
          <Card className="border-slate-700/60 bg-slate-800/50">
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-100">Project parameters</h2>
              <p className="text-sm text-slate-400">Adjust sliders to see impact on 10-year cost.</p>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-sm text-slate-400">Project area (sq ft)</label>
                <input
                  type="number"
                  min={100}
                  max={1000000}
                  value={projectSizeSqft}
                  onChange={(e) => setProjectSizeSqft(Number(e.target.value) || 1000)}
                  className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400">Native % — {nativePercent}%</label>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={nativePercent}
                  onChange={(e) => setNativePercent(Number(e.target.value))}
                  className="mt-1 w-full accent-[var(--terravive-green)]"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400">Climate zone</label>
                <select
                  value={climateZone}
                  onChange={(e) => setClimateZone(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200"
                >
                  {CLIMATE_ZONES.map((z) => (
                    <option key={z} value={z}>{z}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400">Analysis period — {projectionYears} years</label>
                <input
                  type="range"
                  min={5}
                  max={30}
                  value={projectionYears}
                  onChange={(e) => setProjectionYears(Number(e.target.value))}
                  className="mt-1 w-full accent-[var(--terravive-green)]"
                />
              </div>
            </CardContent>
          </Card>
          <Card className="border-slate-700/60 bg-slate-800/50">
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-100">Cumulative cost comparison</h2>
              {comparison.breakEvenYear != null && (
                <p className="text-sm text-[var(--terravive-green)]">
                  Break-even: native becomes cheaper in year {comparison.breakEvenYear}.
                </p>
              )}
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={comparisonChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="year" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" tickFormatter={(v) => `$${v / 1000}k`} />
                    <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, ""]} labelFormatter={(l) => `Year ${l}`} contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                    <Legend />
                    <Line type="monotone" dataKey="Conventional" stroke={CHART_COLORS.conventional} strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="Your design" stroke={CHART_COLORS.blend} strokeWidth={2} strokeDasharray="5 5" dot={false} />
                    <Line type="monotone" dataKey="Native" stroke={CHART_COLORS.native} strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-red-400">${comparison.conventionalTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                <div className="text-xs text-slate-500">Conventional {projectionYears}-yr total</div>
              </CardContent>
            </Card>
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-[var(--terravive-green)]">${comparison.nativeTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                <div className="text-xs text-slate-500">Native {projectionYears}-yr total</div>
              </CardContent>
            </Card>
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-amber-400">${comparison.savings.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                <div className="text-xs text-slate-500">Lifetime savings (native)</div>
              </CardContent>
            </Card>
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-violet-400">{comparison.roiPercent.toFixed(0)}%</div>
                <div className="text-xs text-slate-500">Return on investment</div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {activeTab === "multiyear" && (
        <Card className="border-slate-700/60 bg-slate-800/50">
          <CardHeader>
            <h2 className="text-lg font-semibold text-slate-100">Multi-year projection</h2>
            <p className="text-sm text-slate-400">Native landscapes have higher upfront cost (establishment) and lower ongoing cost. Conventional turf costs rise over time.</p>
          </CardHeader>
          <CardContent>
            <p className="text-slate-300">
              Use the <strong>Cost comparison</strong> tab to see the full {projectionYears}-year cumulative chart. Break-even typically occurs in years 3–5; after that, native generates significant savings as the ecosystem matures and requires fewer inputs.
            </p>
          </CardContent>
        </Card>
      )}

      {activeTab === "savings" && (
        <div className="space-y-6">
          <Card className="border-slate-700/60 bg-slate-800/50">
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-100">Resource savings</h2>
              <p className="text-sm text-slate-400">Baseline vs target approach. Adjust area and water rate.</p>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-sm text-slate-400">Landscape area (sq ft)</label>
                <input type="number" min={1000} max={500000} value={resourceSize} onChange={(e) => setResourceSize(Number(e.target.value) || 1000)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200" />
              </div>
              <div>
                <label className="block text-sm text-slate-400">Water cost ($/1000 gal)</label>
                <input type="number" min={1} max={20} step={0.5} value={waterRate} onChange={(e) => setWaterRate(Number(e.target.value) || 5)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200" />
              </div>
              <div>
                <label className="block text-sm text-slate-400">Baseline</label>
                <select value={baselineApproach} onChange={(e) => setBaselineApproach(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200">
                  {BASELINE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400">Target</label>
                <select value={targetApproach} onChange={(e) => setTargetApproach(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200">
                  {TARGET_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            </CardContent>
          </Card>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={resourceBarData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                <Legend />
                <Bar dataKey="Baseline" fill="#ef4444" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Target" fill="#22c55e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-sky-400">{savings.waterSavedGal.toLocaleString(undefined, { maximumFractionDigits: 0 })} gal</div>
                <div className="text-xs text-slate-500">Water saved/year ({savings.waterReductionPct.toFixed(0)}% reduction)</div>
              </CardContent>
            </Card>
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-amber-400">{savings.fertilizerSaved.toFixed(1)} lbs</div>
                <div className="text-xs text-slate-500">Fertilizer eliminated — ${savings.fertilizerSavedDollars.toFixed(0)}/yr</div>
              </CardContent>
            </Card>
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-[var(--terravive-green)]">${savings.totalAnnualSavings.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                <div className="text-xs text-slate-500">Total annual savings</div>
              </CardContent>
            </Card>
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-slate-200">${savings.tenYearSavings.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                <div className="text-xs text-slate-500">Over 10 years</div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {activeTab === "ecosystem" && (
        <div className="space-y-6">
          <Card className="border-slate-700/60 bg-slate-800/50">
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-100">Ecosystem value</h2>
              <p className="text-sm text-slate-400">Value your landscape generates (pollination, stormwater, carbon, habitat).</p>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <label className="block text-sm text-slate-400">Mature trees</label>
                <input type="number" min={0} max={500} value={treeCount} onChange={(e) => setTreeCount(Number(e.target.value) || 0)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200" />
              </div>
              <div>
                <label className="block text-sm text-slate-400">Native meadow (sq ft)</label>
                <input type="number" min={0} max={100000} value={nativeMeadowSqft} onChange={(e) => setNativeMeadowSqft(Number(e.target.value) || 0)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200" />
              </div>
              <div>
                <label className="block text-sm text-slate-400">Rain gardens (sq ft)</label>
                <input type="number" min={0} max={10000} value={rainGardenSqft} onChange={(e) => setRainGardenSqft(Number(e.target.value) || 0)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200" />
              </div>
              <div>
                <label className="block text-sm text-slate-400">Pollinator habitat (sq ft)</label>
                <input type="number" min={0} max={50000} value={pollinatorSqft} onChange={(e) => setPollinatorSqft(Number(e.target.value) || 0)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200" />
              </div>
              <div>
                <label className="block text-sm text-slate-400">Food forest (sq ft)</label>
                <input type="number" min={0} max={20000} value={foodForestSqft} onChange={(e) => setFoodForestSqft(Number(e.target.value) || 0)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200" />
              </div>
            </CardContent>
          </Card>
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardContent className="pt-4">
                <div className="mb-4 text-center text-2xl font-bold text-[var(--terravive-green)]">${ecosystem.totalAnnual.toLocaleString(undefined, { maximumFractionDigits: 0 })}/yr</div>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={ecosystemPieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={2} label={({ name }) => name}>
                        {ecosystemPieData.map((_, i) => (
                          <Cell key={i} fill={["#166534", "#3b82f6", "#6b7280", "#f59e0b", "#7c3aed", "#b8f27d", "#22c55e", "#0ea5e9"][i % 8]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, ""]} contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <div className="space-y-4">
              <Card className="border-slate-700/60 bg-slate-800/50">
                <CardContent className="pt-4">
                  <div className="text-2xl font-bold text-slate-100">${ecosystem.tenYear.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                  <div className="text-sm text-slate-500">10-year ecosystem value</div>
                </CardContent>
              </Card>
              <ul className="space-y-2 text-sm text-slate-300">
                {ecosystem.services.map(([name, value]) => (
                  <li key={name} className="flex justify-between">
                    <span>{name}</span>
                    <span className="text-[var(--terravive-green)]">${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}/yr</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {activeTab === "labor" && (
        <div className="space-y-6">
          <Card className="border-slate-700/60 bg-slate-800/50">
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-100">Labor breakdown</h2>
              <p className="text-sm text-slate-400">Hours and cost by category. Turf % drives mowing/trimming.</p>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <label className="block text-sm text-slate-400">Total area (sq ft)</label>
                <input type="number" min={1000} max={500000} value={laborSize} onChange={(e) => setLaborSize(Number(e.target.value) || 1000)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200" />
              </div>
              <div>
                <label className="block text-sm text-slate-400">Turf % — {turfPercent}%</label>
                <input type="range" min={0} max={100} value={turfPercent} onChange={(e) => setTurfPercent(Number(e.target.value))} className="mt-1 w-full accent-[var(--terravive-green)]" />
              </div>
              <div>
                <label className="block text-sm text-slate-400">Native % — {nativeLaborPercent}%</label>
                <input type="range" min={0} max={100} value={nativeLaborPercent} onChange={(e) => setNativeLaborPercent(Number(e.target.value))} className="mt-1 w-full accent-[var(--terravive-green)]" />
              </div>
              <div>
                <label className="block text-sm text-slate-400">Edible % — {ediblePercent}%</label>
                <input type="range" min={0} max={100} value={ediblePercent} onChange={(e) => setEdiblePercent(Number(e.target.value))} className="mt-1 w-full accent-[var(--terravive-green)]" />
              </div>
              <div>
                <label className="block text-sm text-slate-400">Labor rate ($/hr)</label>
                <input type="number" min={25} max={150} value={laborRate} onChange={(e) => setLaborRate(Number(e.target.value) || 55)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200" />
              </div>
            </CardContent>
          </Card>
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-slate-100">{labor.totalHours.toFixed(0)}</div>
                <div className="text-sm text-slate-500">Total annual hours</div>
              </CardContent>
            </Card>
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-[var(--terravive-green)]">${labor.totalCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                <div className="text-sm text-slate-500">Total annual cost</div>
              </CardContent>
            </Card>
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-slate-200">{labor.hoursPerWeek.toFixed(1)}</div>
                <div className="text-sm text-slate-500">Avg hours/week</div>
              </CardContent>
            </Card>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={laborBarData} layout="vertical" margin={{ left: 120 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis type="number" stroke="#94a3b8" />
                <YAxis type="category" dataKey="name" stroke="#94a3b8" width={110} />
                <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                <Bar dataKey="hours" fill="var(--terravive-green)" radius={[0, 4, 4, 0]} name="Hours/yr" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <Card className="border-slate-700/60 bg-slate-800/50">
            <CardHeader>
              <h3 className="text-base font-semibold text-slate-100">By category</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {labor.rows.map((r) => (
                  <div key={r.category} className="flex items-center justify-between rounded-lg border border-slate-700 p-3">
                    <span className="text-slate-200">{r.category}</span>
                    <span className="text-sm text-slate-400">{r.hours.toFixed(1)} hrs · <span className="text-[var(--terravive-green)]">${r.cost.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span></span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "turf" && (
        <div className="space-y-6">
          <Card className="border-slate-700/60 bg-slate-800/50">
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-100">Turf conversion ROI</h2>
              <p className="text-sm text-slate-400">Convert turf to native meadow — payback from water and labor savings.</p>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="block text-sm text-slate-400">Turf area (sq ft)</label>
                <input type="number" min={500} max={500000} value={turfArea} onChange={(e) => setTurfArea(Number(e.target.value) || 1000)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200" />
              </div>
              <div>
                <label className="block text-sm text-slate-400">% to convert — {conversionPercent}%</label>
                <input type="range" min={25} max={100} value={conversionPercent} onChange={(e) => setConversionPercent(Number(e.target.value))} className="mt-1 w-full accent-[var(--terravive-green)]" />
              </div>
              <div>
                <label className="block text-sm text-slate-400">Labor rate ($/hr)</label>
                <input type="number" min={25} max={150} value={laborRate} onChange={(e) => setLaborRate(Number(e.target.value) || 55)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200" />
              </div>
              <div>
                <label className="block text-sm text-slate-400">Water ($/1000 gal)</label>
                <input type="number" min={2} max={20} step={0.5} value={turfWaterCost} onChange={(e) => setTurfWaterCost(Number(e.target.value) || 5)} className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200" />
              </div>
            </CardContent>
          </Card>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-red-400">${turfROI.turfTotalAnnual.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                <div className="text-xs text-slate-500">Current turf annual cost</div>
              </CardContent>
            </Card>
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-[var(--terravive-green)]">${turfROI.nativeTotalAnnual.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                <div className="text-xs text-slate-500">After conversion (annual)</div>
              </CardContent>
            </Card>
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-amber-400">${turfROI.annualSavings.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
                <div className="text-xs text-slate-500">Annual savings</div>
              </CardContent>
            </Card>
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardContent className="pt-4">
                <div className="text-2xl font-bold text-violet-400">{turfROI.paybackYears.toFixed(1)} yrs</div>
                <div className="text-xs text-slate-500">Payback (one-time conversion cost)</div>
              </CardContent>
            </Card>
          </div>
          <Card className="border-slate-700/60 bg-slate-800/50">
            <CardContent className="pt-4">
              <p className="text-slate-300">
                One-time conversion cost: <strong>${turfROI.conversionCostOneTime.toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong>.
                Water saved: <strong>{turfROI.waterSavedGal.toLocaleString(undefined, { maximumFractionDigits: 0 })} gal/year</strong>.
                Payback typically 3–7 years depending on water costs and labor rates.
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
