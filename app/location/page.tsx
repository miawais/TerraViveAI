"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { getAllEcoregions, type EcoregionKnowledge } from "@/lib/data/locations";
import { MapPin, Leaf, TreePine, Droplets, Sun, Heart, Target, AlertCircle } from "lucide-react";

const KEYSTONE_WHY =
  "Keystone species have outsized effects on their ecosystem; their presence supports many other species and shapes the whole community. Restoring them is often the first step in ecological recovery.";

export default function LocationIntelligencePage() {
  const ecoregions = getAllEcoregions();
  const [selected, setSelected] = useState<EcoregionKnowledge | null>(null);

  return (
    <div className="min-h-screen p-8">
      <header className="mb-8 border-b border-slate-700/50 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Location Intelligence</h1>
        <p className="mt-1 text-sm text-slate-400">
          Ecoregion explorer — climate, soils, keystone species, restoration priorities, and cultural context
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <h2 className="mb-4 text-sm font-medium uppercase tracking-wider text-slate-500">Ecoregions</h2>
          <div className="space-y-3">
            {ecoregions.map((region) => (
              <Card
                key={region.name}
                className={`cursor-pointer transition-all duration-150 ${
                  selected?.name === region.name
                    ? "border-[var(--terravive-green)] ring-2 ring-[var(--terravive-green)]/20"
                    : "border-slate-700/60 hover:border-slate-600"
                }`}
                onClick={() => setSelected(region)}
              >
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-terravive-green/10">
                    <MapPin className="h-5 w-5 text-[var(--terravive-green)]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-slate-100">{region.name}</h3>
                    <p className="text-xs text-slate-500">{region.states.join(", ")}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          {selected ? (
            <div className="space-y-6">
              <Card className="border-slate-700/60 bg-slate-800/50">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-[var(--terravive-green)]" />
                    <h2 className="text-xl font-semibold text-slate-100">{selected.name}</h2>
                  </div>
                  <p className="text-slate-300">{selected.description}</p>
                  <p className="text-sm text-slate-500">States: {selected.states.join(", ")}</p>
                </CardHeader>
              </Card>

              <div className="grid gap-6 sm:grid-cols-2">
                <Card className="border-slate-700/60 bg-slate-800/50">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Sun className="h-4 w-4" />
                      <h3 className="text-sm font-semibold">Climate</h3>
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-300">{selected.climateNotes}</CardContent>
                </Card>
                <Card className="border-slate-700/60 bg-slate-800/50">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Leaf className="h-4 w-4" />
                      <h3 className="text-sm font-semibold">Soils</h3>
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-300">{selected.soilNotes}</CardContent>
                </Card>
              </div>

              <Card className="border-slate-700/60 bg-slate-800/50">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Droplets className="h-4 w-4" />
                    <h3 className="text-sm font-semibold">Hydrology</h3>
                  </div>
                </CardHeader>
                <CardContent className="text-sm text-slate-300">{selected.hydrologyNotes}</CardContent>
              </Card>

              <Card className="border-slate-700/60 bg-slate-800/50">
                <CardHeader>
                  <div className="flex items-center gap-2 text-slate-400">
                    <TreePine className="h-4 w-4" />
                    <h3 className="text-sm font-semibold">Keystone species</h3>
                  </div>
                  <p className="mt-1 text-xs italic text-slate-500">{KEYSTONE_WHY}</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <ul className="list-inside list-disc space-y-1 text-sm text-slate-300">
                    {selected.keystoneSpecies.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <div>
                    <h4 className="text-xs font-medium uppercase text-slate-500">Indicator species</h4>
                    <p className="mt-1 text-sm text-slate-400">{selected.indicatorSpecies.join(" · ")}</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-700/60 bg-slate-800/50">
                <CardHeader>
                  <h3 className="text-sm font-semibold text-slate-300">Native plant communities</h3>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {selected.nativePlantCommunities.map((c) => (
                      <span
                        key={c}
                        className="rounded-md bg-slate-700/60 px-2.5 py-1 text-sm text-slate-300"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-700/60 bg-slate-800/50">
                <CardHeader>
                  <div className="flex items-center gap-2 text-slate-400">
                    <Target className="h-4 w-4" />
                    <h3 className="text-sm font-semibold">Restoration priorities</h3>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="list-inside list-disc space-y-1 text-sm text-slate-300">
                    {selected.restorationPriorities.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <div className="mt-3">
                    <h4 className="text-xs font-medium uppercase text-slate-500">Conservation targets</h4>
                    <p className="mt-1 text-sm text-slate-400">{selected.conservationTargets.join(" · ")}</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-700/60 bg-slate-800/50">
                <CardHeader>
                  <div className="flex items-center gap-2 text-slate-400">
                    <Heart className="h-4 w-4" />
                    <h3 className="text-sm font-semibold">Cultural context & land</h3>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Acknowledging the Indigenous and cultural communities who have stewarded this region supports respectful design and partnership.
                  </p>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <h4 className="text-xs font-medium uppercase text-slate-500">Cultural communities</h4>
                    <p className="mt-1 text-slate-300">{selected.culturalCommunities.join(" · ")}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-medium uppercase text-slate-500">Food traditions</h4>
                    <p className="mt-1 text-slate-300">{selected.foodTraditions.join(" · ")}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-medium uppercase text-slate-500">Heritage crops</h4>
                    <p className="mt-1 text-slate-300">{selected.heritageCrops.join(" · ")}</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-700/60 bg-slate-800/50">
                <CardHeader>
                  <div className="flex items-center gap-2 text-slate-400">
                    <AlertCircle className="h-4 w-4" />
                    <h3 className="text-sm font-semibold">Challenges & climate context</h3>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">Key pressures and projected trends for the region.</p>
                </CardHeader>
                <CardContent>
                  <ul className="list-inside list-disc space-y-1 text-sm text-slate-300">
                    {selected.localChallenges.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  <div className="mt-3">
                    <h4 className="text-xs font-medium uppercase text-slate-500">Opportunities</h4>
                    <p className="mt-1 text-sm text-slate-400">{selected.ecologicalOpportunities.join(" · ")}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card className="flex flex-col items-center justify-center border-slate-700/60 bg-slate-800/30 py-24">
              <MapPin className="h-14 w-14 text-slate-600" />
              <p className="mt-4 text-slate-500">Select an ecoregion to view details</p>
              <p className="mt-1 text-sm text-slate-600">Keystone species, restoration priorities, and cultural context.</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
