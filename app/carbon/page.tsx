"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  EMBODIED_CARBON_DATABASE,
  TREE_SEQUESTRATION_RATES,
  SOIL_CARBON_RATES,
  getCategories,
  getEmbodiedCarbonByCategory,
  getTreeSequestrationOverTime,
  calculateEmbodiedCarbon,
  calculateProjectCarbonBalance,
  type MaterialQuantity,
} from "@/lib/data/carbon";
import { TreePine, Flame, Scale } from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function CarbonSequestrationPage() {
  const [category, setCategory] = useState<string>("all");
  const [selectedTree, setSelectedTree] = useState(TREE_SEQUESTRATION_RATES[0]?.vegetationType ?? "");
  const [materialSelections, setMaterialSelections] = useState<MaterialQuantity[]>([
    { itemName: "Concrete Pavers", quantity: 100 },
    { itemName: "Steel Edging", quantity: 50 },
  ]);
  const [treeCounts, setTreeCounts] = useState<Record<string, number>>({
    "White Oak (mature)": 2,
    "Red Maple (mature)": 3,
    "Eastern Redbud": 5,
  });
  const [meadowSqM, setMeadowSqM] = useState(50);

  const categories = getCategories();
  const embodied =
    category === "all"
      ? EMBODIED_CARBON_DATABASE
      : getEmbodiedCarbonByCategory(category);

  const chartData = TREE_SEQUESTRATION_RATES.map((r) => ({
    name: r.vegetationType,
    kgCo2: r.kgCo2PerUnitPerYear,
  }));

  const treeGrowthData = useMemo(
    () => (selectedTree ? getTreeSequestrationOverTime(selectedTree, 50) : []),
    [selectedTree]
  );

  const materialTotal = useMemo(
    () => calculateEmbodiedCarbon(materialSelections),
    [materialSelections]
  );

  const balance = useMemo(
    () =>
      calculateProjectCarbonBalance({
        materialQuantities: materialSelections,
        treeCounts: Object.entries(treeCounts)
          .filter(([, c]) => c > 0)
          .map(([vegetationType, count]) => ({ vegetationType, count })),
        nativeMeadowSqM: meadowSqM,
      }),
    [materialSelections, treeCounts, meadowSqM]
  );

  const updateMaterialQty = (name: string, qty: number) => {
    setMaterialSelections((prev) => {
      const i = prev.findIndex((m) => m.itemName === name);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], quantity: qty };
        return next;
      }
      return [...prev, { itemName: name, quantity: qty }];
    });
  };

  const availableToAdd = EMBODIED_CARBON_DATABASE.filter(
    (i) => !materialSelections.some((m) => m.itemName === i.name)
  );
  const addMaterial = (name: string) => {
    if (name && !materialSelections.some((m) => m.itemName === name))
      setMaterialSelections((prev) => [...prev, { itemName: name, quantity: 10 }]);
  };

  return (
    <div className="min-h-screen p-8">
      <header className="mb-8 border-b border-slate-700/50 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Carbon & Sequestration</h1>
        <p className="mt-1 text-sm text-slate-400">
          Project carbon balance, tree growth over time, and material comparison
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card className="border-slate-700/60 bg-slate-800/50">
          <CardHeader>
            <h2 className="text-lg font-semibold text-slate-100">Project carbon balance</h2>
            <p className="text-sm text-slate-400">Embodied (materials) vs sequestration (trees + meadow).</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400">Native meadow (sq m)</label>
              <input
                type="number"
                min={0}
                value={meadowSqM}
                onChange={(e) => setMeadowSqM(Number(e.target.value) || 0)}
                className="mt-1 w-full max-w-[200px] rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-200"
              />
            </div>
            <div>
              <h4 className="text-sm font-medium text-slate-400">Tree counts</h4>
              <div className="mt-2 space-y-2">
                {TREE_SEQUESTRATION_RATES.filter((r) => r.unit === "tree").map((r) => (
                  <div key={r.vegetationType} className="flex items-center justify-between gap-4">
                    <span className="text-sm text-slate-300">{r.vegetationType}</span>
                    <input
                      type="number"
                      min={0}
                      value={treeCounts[r.vegetationType] ?? 0}
                      onChange={(e) =>
                        setTreeCounts((prev) => ({
                          ...prev,
                          [r.vegetationType]: Number(e.target.value) || 0,
                        }))
                      }
                      className="w-20 rounded border border-slate-600 bg-slate-800 px-2 py-1 text-slate-200"
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-lg border border-slate-700 bg-slate-800/80 p-3">
                <div className="flex items-center gap-2 text-slate-500">
                  <Flame className="h-4 w-4" />
                  <span className="text-xs">Embodied</span>
                </div>
                <div className="text-xl font-bold text-amber-400">{balance.embodiedKg.toFixed(0)} kg CO2e</div>
              </div>
              <div className="rounded-lg border border-slate-700 bg-slate-800/80 p-3">
                <div className="flex items-center gap-2 text-slate-500">
                  <TreePine className="h-4 w-4 text-[var(--terravive-green)]" />
                  <span className="text-xs">Sequestration/yr</span>
                </div>
                <div className="text-xl font-bold text-[var(--terravive-green)]">{balance.sequestrationKgPerYear.toFixed(0)} kg/yr</div>
              </div>
              <div className="rounded-lg border border-slate-700 bg-slate-800/80 p-3">
                <div className="flex items-center gap-2 text-slate-500">
                  <Scale className="h-4 w-4" />
                  <span className="text-xs">Years to neutral</span>
                </div>
                <div className="text-xl font-bold text-slate-200">
                  {balance.sequestrationKgPerYear > 0 ? balance.yearsToNeutral.toFixed(1) : "—"} yrs
                </div>
              </div>
              <div className="rounded-lg border border-slate-700 bg-slate-800/80 p-3">
                <div className="text-xs text-slate-500">Ecosystem value</div>
                <div className="text-lg font-bold text-sky-400">${balance.ecosystemValueDollarsPerYear.toFixed(0)}/yr</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-700/60 bg-slate-800/50">
          <CardHeader>
            <h2 className="text-lg font-semibold text-slate-100">Tree sequestration over time</h2>
            <p className="text-sm text-slate-400">kg CO2 per year (single tree) — select species.</p>
            <select
              value={selectedTree}
              onChange={(e) => setSelectedTree(e.target.value)}
              className="mt-2 max-w-xs rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-200"
            >
              {TREE_SEQUESTRATION_RATES.filter((r) => r.unit === "tree").map((r) => (
                <option key={r.vegetationType} value={r.vegetationType}>{r.vegetationType}</option>
              ))}
            </select>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={treeGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="year" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                  <Line type="monotone" dataKey="kgCo2PerYear" stroke="var(--terravive-green)" strokeWidth={2} name="kg CO2/yr" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <Card className="border-slate-700/60 bg-slate-800/50">
          <CardHeader>
            <h2 className="text-lg font-semibold text-slate-100">Material comparison</h2>
            <p className="text-sm text-slate-400">Add materials and quantities. Total embodied carbon below.</p>
          </CardHeader>
          <CardContent className="space-y-3">
            {materialSelections.map((m) => (
              <div key={m.itemName} className="flex items-center justify-between gap-4 rounded-lg border border-slate-700 bg-slate-800/80 p-3">
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-slate-100">{m.itemName}</div>
                  <div className="text-xs text-slate-500">
                    {EMBODIED_CARBON_DATABASE.find((i) => i.name === m.itemName)?.unit}
                  </div>
                </div>
                <input
                  type="number"
                  min={0}
                  value={m.quantity}
                  onChange={(e) => updateMaterialQty(m.itemName, Number(e.target.value) || 0)}
                  className="w-24 rounded border border-slate-600 bg-slate-800 px-2 py-1.5 text-slate-200"
                />
                <div className="text-right text-sm">
                  <span className="text-[var(--terravive-green)]">
                    {((EMBODIED_CARBON_DATABASE.find((i) => i.name === m.itemName)?.kgCo2ePerUnit ?? 0) * m.quantity).toFixed(0)} kg
                  </span>
                </div>
              </div>
            ))}
            {availableToAdd.length > 0 && (
              <div className="flex gap-2">
                <select
                  id="add-material"
                  className="flex-1 rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-200"
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v) addMaterial(v);
                    e.target.value = "";
                  }}
                >
                  <option value="">+ Add material</option>
                  {availableToAdd.map((i) => (
                    <option key={i.name} value={i.name}>{i.name}</option>
                  ))}
                </select>
              </div>
            )}
            <div className="border-t border-slate-700 pt-3 text-right">
              <span className="text-slate-500">Total: </span>
              <span className="text-xl font-bold text-amber-400">{materialTotal.toFixed(0)} kg CO2e</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-700/60 bg-slate-800/50">
          <CardHeader>
            <h2 className="text-lg font-semibold text-slate-100">Embodied carbon (reference)</h2>
            <p className="text-sm text-slate-400">kg CO2e per unit. Filter by category.</p>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-2 max-w-xs rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-300"
            >
              <option value="all">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {embodied.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800/80 p-3"
                >
                  <div>
                    <div className="font-medium text-slate-100">{item.name}</div>
                    <div className="text-xs text-slate-500">{item.category} · {item.unit}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-[var(--terravive-green)]">{item.kgCo2ePerUnit}</div>
                    <div className="text-xs text-slate-500">kg CO2e/{item.unit}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <Card className="border-slate-700/60 bg-slate-800/50">
          <CardHeader>
            <h2 className="text-lg font-semibold text-slate-100">Sequestration rates (vegetation)</h2>
            <p className="text-sm text-slate-400">kg CO2 per unit per year at maturity.</p>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#94a3b8" }} />
                  <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} />
                  <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }} />
                  <Bar dataKey="kgCo2" fill="var(--terravive-green)" name="kg CO2/yr" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <Card className="border-slate-700/60 bg-slate-800/50">
          <CardHeader>
            <h2 className="text-lg font-semibold text-slate-100">Soil carbon (practices)</h2>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-4">
            {SOIL_CARBON_RATES.map((s) => (
              <div key={s.practice} className="flex justify-between gap-4 rounded-lg border border-slate-700 px-4 py-2 text-sm">
                <span className="text-slate-300">{s.practice}</span>
                <span className="text-[var(--terravive-green)]">{s.kgCo2PerAcrePerYear} kg/acre/yr</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
