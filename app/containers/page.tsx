"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  SEASONAL_CONTAINER_RECIPES,
  CONTAINER_SIZES,
  CONTAINER_CARE_TIPS,
  getCareGuide,
  calculateContainerCost,
  type ContainerDesign,
  type Season,
  type ContainerStyle,
} from "@/lib/data/containers";
import { Flower2, Droplets, Sun, Leaf, Layers, DollarSign } from "lucide-react";

const SEASONS: Season[] = ["Spring", "Summer", "Fall", "Winter"];
const STYLES: ContainerStyle[] = [
  "Classic Elegance",
  "Tropical Paradise",
  "Pollinator Haven",
  "Shade Tolerant",
  "Edible Beauty",
  "Drought Smart",
  "Fall/Winter Interest",
];

function ThrillerFillerSpillerDiagram({ design }: { design: ContainerDesign }) {
  const thrillers = design.plants.filter((p) => p.role === "Thriller");
  const fillers = design.plants.filter((p) => p.role === "Filler");
  const spillers = design.plants.filter((p) => p.role === "Spiller");

  return (
    <div className="flex flex-col gap-1">
      {thrillers.length > 0 && (
        <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2">
          <span className="text-xs font-medium uppercase text-amber-400">Thriller</span>
          {thrillers.map((p) => (
            <div key={p.name} className="text-sm text-slate-200">
              {p.name} ({p.bloomColor}) × {p.quantity}
            </div>
          ))}
        </div>
      )}
      {fillers.length > 0 && (
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2">
          <span className="text-xs font-medium uppercase text-emerald-400">Filler</span>
          {fillers.map((p) => (
            <div key={p.name} className="text-sm text-slate-200">
              {p.name} ({p.bloomColor}) × {p.quantity}
            </div>
          ))}
        </div>
      )}
      {spillers.length > 0 && (
        <div className="rounded-lg border border-sky-500/40 bg-sky-500/10 px-3 py-2">
          <span className="text-xs font-medium uppercase text-sky-400">Spiller</span>
          {spillers.map((p) => (
            <div key={p.name} className="text-sm text-slate-200">
              {p.name} ({p.bloomColor}) × {p.quantity}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ContainerGardensPage() {
  const [seasonFilter, setSeasonFilter] = useState<Season | "All">("All");
  const [styleFilter, setStyleFilter] = useState<ContainerStyle | "All">("All");
  const [selected, setSelected] = useState<ContainerDesign | null>(SEASONAL_CONTAINER_RECIPES[0]);

  const filtered = useMemo(() => {
    let list = SEASONAL_CONTAINER_RECIPES;
    if (seasonFilter !== "All") list = list.filter((r) => r.season === seasonFilter);
    if (styleFilter !== "All") list = list.filter((r) => r.style === styleFilter);
    return list;
  }, [seasonFilter, styleFilter]);

  const costBreakdown = selected ? calculateContainerCost(selected) : null;
  const careGuide = selected ? getCareGuide(selected) : null;
  const sizeInfo = selected ? CONTAINER_SIZES[selected.containerSize] : null;

  const inputBase =
    "rounded-lg border border-slate-600 bg-slate-800/80 py-2 px-3 text-sm text-slate-200 focus:border-[var(--terravive-green)] focus:outline-none focus:ring-1 focus:ring-[var(--terravive-green)]/20";

  return (
    <div className="min-h-screen p-8">
      <header className="mb-8 border-b border-slate-700/50 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Container Gardens</h1>
        <p className="mt-1 text-sm text-slate-400">
          Seasonal designs — Thriller/Filler/Spiller methodology, care guides, and rotation plans
        </p>
      </header>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <select
          value={seasonFilter}
          onChange={(e) => setSeasonFilter(e.target.value as Season | "All")}
          className={inputBase}
        >
          <option value="All">All seasons</option>
          {SEASONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select
          value={styleFilter}
          onChange={(e) => setStyleFilter(e.target.value as ContainerStyle | "All")}
          className={inputBase}
        >
          <option value="All">All styles</option>
          {STYLES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-3">
          {filtered.map((recipe) => (
            <Card
              key={recipe.id}
              className={`cursor-pointer transition-all duration-150 ${
                selected?.id === recipe.id
                  ? "border-[var(--terravive-green)] ring-2 ring-[var(--terravive-green)]/20"
                  : "border-slate-700 hover:border-slate-600"
              }`}
              onClick={() => setSelected(recipe)}
            >
              <CardContent className="flex items-center gap-4 p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-terravive-green/10">
                  <Flower2 className="h-6 w-6 text-[var(--terravive-green)]" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-slate-100">{recipe.name}</h3>
                  <p className="text-sm text-slate-500">
                    {recipe.season} · {recipe.style}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {recipe.sunExposure} · {recipe.maintenanceLevel} · {recipe.plants.length} plant types
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-medium text-[var(--terravive-green)]">
                    ${recipe.estimatedCost}
                  </span>
                  <span className="text-slate-500 text-xs"> est.</span>
                </div>
              </CardContent>
            </Card>
          ))}
          {filtered.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-600 bg-slate-800/30 py-12 text-center">
              <p className="text-sm text-slate-500">No recipes match your filters.</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-1 space-y-4">
          {selected && (
            <>
              <Card className="border-slate-600/80 bg-slate-800/60">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <Layers className="h-5 w-5 text-[var(--terravive-green)]" />
                    <h3 className="text-lg font-semibold text-slate-100">{selected.name}</h3>
                  </div>
                  <p className="text-sm text-slate-500">
                    {selected.season} · {selected.style}
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-300">{selected.designNotes}</p>
                  <div>
                    <h4 className="mb-2 text-xs font-medium uppercase text-slate-400">
                      Thriller / Filler / Spiller
                    </h4>
                    <ThrillerFillerSpillerDiagram design={selected} />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selected.colorPalette.map((c) => (
                      <span
                        key={c}
                        className="rounded-full bg-slate-700/80 px-2 py-0.5 text-xs text-slate-300"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Sun className="h-4 w-4" />
                      {selected.sunExposure}
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Droplets className="h-4 w-4" />
                      {selected.waterFrequency}
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Leaf className="h-4 w-4" />
                      {selected.maintenanceLevel}
                    </div>
                    {sizeInfo && (
                      <div className="text-slate-400">
                        Container: {sizeInfo.diameter ?? sizeInfo.dimensions} ({sizeInfo.plants} plants)
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {costBreakdown && (
                <Card className="border-slate-600/80 bg-slate-800/60">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-[var(--terravive-green)]" />
                      <h3 className="text-lg font-semibold text-slate-100">Cost breakdown</h3>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Plants</span>
                      <span className="text-slate-200">${costBreakdown.plants.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Soil & amendments</span>
                      <span className="text-slate-200">${costBreakdown.soil_and_amendments.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-700 pt-2 font-medium text-[var(--terravive-green)]">
                      <span>Total (excl. pot)</span>
                      <span>${costBreakdown.total.toFixed(2)}</span>
                    </div>
                  </CardContent>
                </Card>
              )}

              {careGuide && (
                <Card className="border-slate-600/80 bg-slate-800/60">
                  <CardHeader className="pb-2">
                    <h3 className="text-lg font-semibold text-slate-100">Care guide</h3>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm">
                    {Object.entries(careGuide).map(([key, tips]) => (
                      <div key={key}>
                        <h4 className="mb-1 font-medium capitalize text-slate-300">
                          {key.replace("_", " ")}
                        </h4>
                        <ul className="list-inside list-disc space-y-0.5 text-slate-400">
                          {tips.map((t, i) => (
                            <li key={i}>{t}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
