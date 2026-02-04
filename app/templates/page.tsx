"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  DEPLOYMENT_TEMPLATES,
  getCategories,
  type DeploymentTemplate,
} from "@/lib/data/templates";
import { Rocket, Clock, DollarSign, Target, ListChecks } from "lucide-react";

function formatCost(min: number, max: number): string {
  if (max < 1) return `$${(min * 1000).toFixed(0)}–$${(max * 1000).toFixed(0)}`;
  return `$${(min * 1000).toLocaleString()}–$${(max * 1000).toLocaleString()}`;
}

export default function RapidDeploymentPage() {
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [selected, setSelected] = useState<DeploymentTemplate | null>(null);

  const categories = useMemo(() => ["All", ...getCategories()], []);
  const filtered = useMemo(() => {
    if (categoryFilter === "All") return DEPLOYMENT_TEMPLATES;
    return DEPLOYMENT_TEMPLATES.filter((t) => t.category === categoryFilter);
  }, [categoryFilter]);

  const inputBase =
    "rounded-lg border border-slate-600 bg-slate-800/80 py-2 px-3 text-sm text-slate-200 focus:border-[var(--terravive-green)] focus:outline-none";

  return (
    <div className="min-h-screen p-8">
      <header className="mb-8 border-b border-slate-700/50 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Rapid Deployment</h1>
        <p className="mt-1 text-sm text-slate-400">
          Quick-start templates by scenario — estimated time, cost, impact, and key steps
        </p>
      </header>

      <div className="mb-6">
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className={inputBase}
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-3">
          {filtered.map((t) => (
            <Card
              key={t.id}
              className={`cursor-pointer border-slate-700 transition ${
                selected?.id === t.id
                  ? "border-[var(--terravive-green)] ring-2 ring-[var(--terravive-green)]/20"
                  : "hover:border-slate-600"
              }`}
              onClick={() => setSelected(t)}
            >
              <CardContent className="flex items-start gap-4 p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-terravive-green/10">
                  <Rocket className="h-6 w-6 text-[var(--terravive-green)]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-slate-100">{t.name}</h3>
                    <span className="rounded bg-slate-700/80 px-2 py-0.5 text-xs text-slate-400">
                      {t.category}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-400 line-clamp-2">{t.description}</p>
                  <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {t.estimatedWeeks} weeks
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="h-3.5 w-3.5" />
                      {formatCost(t.estimatedCostMin, t.estimatedCostMax)}
                    </span>
                    <span>{t.scale}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="lg:col-span-1">
          {selected ? (
            <Card className="sticky top-8 border-slate-600/80 bg-slate-800/60">
              <CardHeader className="pb-2">
                <h3 className="text-lg font-semibold text-slate-100">{selected.name}</h3>
                <p className="text-sm text-slate-500">{selected.category}</p>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <p className="text-slate-300">{selected.description}</p>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-slate-500">Time</span>
                    <p className="text-slate-200">{selected.estimatedWeeks} weeks</p>
                  </div>
                  <div>
                    <span className="text-slate-500">Cost (est.)</span>
                    <p className="text-slate-200">{formatCost(selected.estimatedCostMin, selected.estimatedCostMax)}</p>
                  </div>
                  <div className="col-span-2">
                    <span className="text-slate-500">Scale</span>
                    <p className="text-slate-200">{selected.scale}</p>
                  </div>
                </div>
                <div>
                  <span className="flex items-center gap-1 font-medium text-slate-300">
                    <Target className="h-4 w-4" />
                    Impact
                  </span>
                  <ul className="mt-1 list-inside list-disc text-slate-400">
                    {selected.impactSummary.map((i, idx) => (
                      <li key={idx}>{i}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="font-medium text-slate-300">Best for</span>
                  <p className="mt-1 text-slate-400">{selected.bestFor.join(", ")}</p>
                </div>
                <div>
                  <span className="flex items-center gap-1 font-medium text-slate-300">
                    <ListChecks className="h-4 w-4" />
                    Key steps
                  </span>
                  <ol className="mt-1 list-inside list-decimal text-slate-400">
                    {selected.keySteps.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ol>
                </div>
                <div>
                  <span className="text-slate-500">Use tools:</span>{" "}
                  <span className="text-[var(--terravive-green)]">{selected.linkToTools.join(", ")}</span>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="sticky top-8 border-slate-700/60 bg-slate-800/30">
              <CardContent className="py-8 text-center text-sm text-slate-500">
                Select a template to view impact, steps, and linked tools
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
