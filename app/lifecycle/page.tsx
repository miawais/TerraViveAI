"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  TURF_CARBON_DATA,
  MATERIALS_LCA,
  getProblematicPlants,
  getRecommendedPlants,
  type TurfGrade,
  type TurfData,
  type MaterialLCA,
  type PlantLCA,
} from "@/lib/data/lifecycle";
import { RefreshCw, AlertTriangle, CheckCircle, Leaf, Package } from "lucide-react";

const GRADE_COLORS: Record<TurfGrade, string> = {
  A: "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
  B: "bg-green-500/20 text-green-400 border-green-500/40",
  C: "bg-amber-500/20 text-amber-400 border-amber-500/40",
  D: "bg-orange-500/20 text-orange-400 border-orange-500/40",
  F: "bg-red-500/20 text-red-400 border-red-500/40",
};

type TabId = "turf" | "materials" | "plants";

export default function LifecycleAnalysisPage() {
  const [tab, setTab] = useState<TabId>("turf");
  const [selectedTurf, setSelectedTurf] = useState<TurfData | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialLCA | null>(null);
  const [selectedPlant, setSelectedPlant] = useState<PlantLCA | null>(null);

  const problematicPlants = getProblematicPlants();
  const recommendedPlants = getRecommendedPlants();

  const inputBase =
    "rounded-lg border border-slate-600 bg-slate-800/80 py-2 px-3 text-sm text-slate-200 focus:border-[var(--terravive-green)] focus:outline-none";

  return (
    <div className="min-h-screen p-8">
      <header className="mb-8 border-b border-slate-700/50 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Life Cycle Analysis</h1>
        <p className="mt-1 text-sm text-slate-400">
          Turf grading (A–F), materials LCA, and plant alternatives — LEED-aligned
        </p>
      </header>

      <div className="mb-6 flex gap-2 border-b border-slate-700 pb-2">
        {(
          [
            { id: "turf" as TabId, label: "Turf grading", icon: Leaf },
            { id: "materials" as TabId, label: "Materials", icon: Package },
            { id: "plants" as TabId, label: "Plant alternatives", icon: RefreshCw },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
              tab === id
                ? "bg-[var(--terravive-green)]/20 text-[var(--terravive-green)]"
                : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {tab === "turf" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card className="border-slate-700 bg-slate-800/50">
              <CardHeader>
                <h2 className="text-lg font-semibold text-slate-100">Turf grass grades (A–F)</h2>
                <p className="text-sm text-slate-400">
                  Graded by mowing frequency, fertilizer/herbicide use, water demand, and carbon impact. Grade A
                  approaches native grass performance.
                </p>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-600 text-left text-slate-400">
                        <th className="pb-2 pr-4">Turf type</th>
                        <th className="pb-2 pr-4">Grade</th>
                        <th className="pb-2 pr-4">Mowing</th>
                        <th className="pb-2 pr-4">Fert. (lbs/1k)</th>
                        <th className="pb-2 pr-4">Water (gal/1k)</th>
                        <th className="pb-2 pr-4">CO2 (kg/1k)</th>
                        <th className="pb-2">Cost/1k sqft</th>
                      </tr>
                    </thead>
                    <tbody>
                      {TURF_CARBON_DATA.map((t) => (
                        <tr
                          key={t.key}
                          className={`cursor-pointer border-b border-slate-700/50 transition ${
                            selectedTurf?.key === t.key ? "bg-slate-700/50" : "hover:bg-slate-800/50"
                          }`}
                          onClick={() => setSelectedTurf(t)}
                        >
                          <td className="py-2 pr-4 font-medium text-slate-200">{t.commonName}</td>
                          <td className="py-2 pr-4">
                            <span
                              className={`inline-flex rounded border px-2 py-0.5 text-xs font-bold ${GRADE_COLORS[t.grade]}`}
                            >
                              {t.grade}
                            </span>
                          </td>
                          <td className="py-2 pr-4 text-slate-400">{t.mowingFrequency.split(" ").slice(0, 4).join(" ")}...</td>
                          <td className="py-2 pr-4 text-slate-300">{t.annualFertilizerLbsPer1000Sqft}</td>
                          <td className="py-2 pr-4 text-slate-300">
                            {(t.annualWaterGallonsPer1000Sqft / 1000).toFixed(1)}k
                          </td>
                          <td className="py-2 pr-4 text-slate-300">{t.annualCarbonKgPer1000Sqft}</td>
                          <td className="py-2 text-slate-300">${t.annualCostPer1000Sqft}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
          <div>
            {selectedTurf ? (
              <Card className="border-slate-600/80 bg-slate-800/60">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded border px-2 py-0.5 text-sm font-bold ${GRADE_COLORS[selectedTurf.grade]}`}
                    >
                      Grade {selectedTurf.grade}
                    </span>
                    <h3 className="text-lg font-semibold text-slate-100">{selectedTurf.commonName}</h3>
                  </div>
                  <p className="text-sm text-slate-500">{selectedTurf.description}</p>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <span className="text-slate-500">Groundwater risk:</span>{" "}
                    <span className="text-slate-300">{selectedTurf.groundwaterRisk}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Mowing:</span>{" "}
                    <span className="text-slate-300">{selectedTurf.mowingFrequency}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Notes</span>
                    <ul className="mt-1 list-inside list-disc text-slate-400">
                      {selectedTurf.notes.map((n, i) => (
                        <li key={i}>{n}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-slate-700/60 bg-slate-800/30">
                <CardContent className="py-8 text-center text-sm text-slate-500">
                  Select a turf type to view details
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}

      {tab === "materials" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card className="border-slate-700 bg-slate-800/50">
              <CardHeader>
                <h2 className="text-lg font-semibold text-slate-100">Materials LCA</h2>
                <p className="text-sm text-slate-400">
                  Embodied carbon, permeability, and Terravive score. Lower carbon and higher permeability score
                  better.
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {MATERIALS_LCA.map((m) => (
                    <div
                      key={m.key}
                      className={`flex cursor-pointer items-center justify-between rounded-lg border p-3 transition ${
                        selectedMaterial?.key === m.key
                          ? "border-[var(--terravive-green)] bg-slate-700/50"
                          : "border-slate-700 hover:border-slate-600 hover:bg-slate-800/50"
                      }`}
                      onClick={() => setSelectedMaterial(m)}
                    >
                      <div>
                        <span className="font-medium text-slate-200">{m.materialName}</span>
                        <span className="ml-2 text-xs text-slate-500">{m.category}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-slate-400">
                          {m.embodiedCarbonKgPerUnit} kg CO2/{m.unitOfMeasure}
                        </span>
                        <span
                          className={`rounded px-2 py-0.5 text-xs font-medium ${
                            m.terraviveScore >= 70
                              ? "bg-emerald-500/20 text-emerald-400"
                              : m.terraviveScore >= 50
                                ? "bg-amber-500/20 text-amber-400"
                                : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          Score {m.terraviveScore}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          <div>
            {selectedMaterial ? (
              <Card className="border-slate-600/80 bg-slate-800/60">
                <CardHeader className="pb-2">
                  <h3 className="text-lg font-semibold text-slate-100">{selectedMaterial.materialName}</h3>
                  <p className="text-sm text-slate-500">{selectedMaterial.category}</p>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Terravive score</span>
                    <span className="font-medium text-[var(--terravive-green)]">{selectedMaterial.terraviveScore}/100</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Embodied carbon:</span>{" "}
                    <span className="text-slate-300">
                      {selectedMaterial.embodiedCarbonKgPerUnit} kg CO2/{selectedMaterial.unitOfMeasure}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">Water permeability:</span>{" "}
                    <span className="text-slate-300">{selectedMaterial.waterPermeability}%</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Heat island:</span>{" "}
                    <span className="text-slate-300">{selectedMaterial.heatIslandContribution}</span>
                  </div>
                  {selectedMaterial.sustainableAlternatives.length > 0 && (
                    <div>
                      <span className="text-slate-500">Alternatives:</span>
                      <ul className="mt-1 list-inside list-disc text-slate-400">
                        {selectedMaterial.sustainableAlternatives.map((a, i) => (
                          <li key={i}>{a}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {selectedMaterial.redFlags.length > 0 && (
                    <div>
                      <span className="text-amber-400">Red flags</span>
                      <ul className="mt-1 list-inside list-disc text-slate-400">
                        {selectedMaterial.redFlags.map((f, i) => (
                          <li key={i}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            ) : (
              <Card className="border-slate-700/60 bg-slate-800/30">
                <CardContent className="py-8 text-center text-sm text-slate-500">
                  Select a material to view details
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}

      {tab === "plants" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-slate-700 bg-slate-800/50">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-400" />
                  <h2 className="text-lg font-semibold text-slate-100">Problematic plants (high maintenance / invasive)</h2>
                </div>
                <p className="text-sm text-slate-400">
                  Sheared hedges, invasive species, and high chemical-input plants. Replace with native alternatives.
                </p>
              </CardHeader>
              <CardContent className="space-y-2">
                {problematicPlants.map((p) => (
                  <div
                    key={p.id}
                    className={`flex cursor-pointer items-center justify-between rounded-lg border border-slate-700 p-3 transition hover:border-slate-600 ${
                      selectedPlant?.id === p.id ? "border-amber-500/50 bg-slate-700/50" : ""
                    }`}
                    onClick={() => setSelectedPlant(p)}
                  >
                    <div>
                      <span className="font-medium text-slate-200">{p.commonName}</span>
                      <span className="ml-2 text-xs italic text-slate-500">{p.speciesName}</span>
                    </div>
                    <span className="rounded bg-red-500/20 px-2 py-0.5 text-xs font-medium text-red-400">
                      Score {p.terraviveScore}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card className="border-slate-700 bg-slate-800/50">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-emerald-400" />
                  <h2 className="text-lg font-semibold text-slate-100">Recommended alternatives</h2>
                </div>
                <p className="text-sm text-slate-400">
                  Native, low-maintenance options with wildlife value and carbon sequestration.
                </p>
              </CardHeader>
              <CardContent className="space-y-2">
                {recommendedPlants.map((p) => (
                  <div
                    key={p.id}
                    className={`flex cursor-pointer items-center justify-between rounded-lg border border-slate-700 p-3 transition hover:border-slate-600 ${
                      selectedPlant?.id === p.id ? "border-[var(--terravive-green)]/50 bg-slate-700/50" : ""
                    }`}
                    onClick={() => setSelectedPlant(p)}
                  >
                    <div>
                      <span className="font-medium text-slate-200">{p.commonName}</span>
                      <span className="ml-2 text-xs italic text-slate-500">{p.speciesName}</span>
                    </div>
                    <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-xs font-medium text-emerald-400">
                      Score {p.terraviveScore}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
          <div>
            {selectedPlant ? (
              <Card className="border-slate-600/80 bg-slate-800/60">
                <CardHeader className="pb-2">
                  <h3 className="text-lg font-semibold text-slate-100">{selectedPlant.commonName}</h3>
                  <p className="text-sm italic text-slate-500">{selectedPlant.speciesName}</p>
                  <div
                    className={`inline-flex w-fit rounded px-2 py-0.5 text-sm font-medium ${
                      selectedPlant.isRecommended ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    Terravive score: {selectedPlant.terraviveScore}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Annual maintenance</span>
                    <span className="text-slate-300">${selectedPlant.annualMaintenanceCost}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Lifetime cost (est.)</span>
                    <span className="text-slate-300">${selectedPlant.totalLifetimeCost.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Carbon sequestration</span>
                    <span className="text-slate-300">{selectedPlant.carbonSequestrationKgPerYear} kg/yr</span>
                  </div>
                  {selectedPlant.redFlags.length > 0 && (
                    <div>
                      <span className="text-amber-400">Red flags</span>
                      <ul className="mt-1 list-inside list-disc text-slate-400">
                        {selectedPlant.redFlags.map((f, i) => (
                          <li key={i}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {selectedPlant.recommendations.length > 0 && (
                    <div>
                      <span className="text-[var(--terravive-green)]">Recommendations</span>
                      <ul className="mt-1 list-inside list-disc text-slate-400">
                        {selectedPlant.recommendations.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            ) : (
              <Card className="border-slate-700/60 bg-slate-800/30">
                <CardContent className="py-8 text-center text-sm text-slate-500">
                  Select a plant to view details
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
