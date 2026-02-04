"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  PRIORITY_SEED_SPECIES,
  NO_REGRETS_BY_ECOREGION,
  REFERENCE_ECOSYSTEMS,
  BOTANIC_GARDEN_COLLECTIONS,
  getEcoregionsForNoRegrets,
  getNoRegretsForEcoregion,
  type PrioritySeedSpecies,
  type NoRegretsSpecies,
  type ReferenceEcosystem,
  type ConservationPriority,
} from "@/lib/data/seeds";
import { Sprout, MapPin, BookOpen, Building2, AlertCircle } from "lucide-react";

const CONSERVATION_BADGE: Record<ConservationPriority, string> = {
  Critical: "bg-red-500/20 text-red-400 border-red-500/40",
  High: "bg-amber-500/20 text-amber-400 border-amber-500/40",
  Moderate: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40",
  Standard: "bg-slate-500/20 text-slate-400 border-slate-500/40",
  Secure: "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
};

type TabId = "priority" | "no-regrets" | "reference" | "botanic";

export default function SeedBankingPage() {
  const [tab, setTab] = useState<TabId>("priority");
  const [priorityFilter, setPriorityFilter] = useState<ConservationPriority | "All">("All");
  const [ecoregionFilter, setEcoregionFilter] = useState<string>("");
  const [selectedPriority, setSelectedPriority] = useState<PrioritySeedSpecies | null>(null);
  const [selectedNoRegrets, setSelectedNoRegrets] = useState<NoRegretsSpecies | null>(null);
  const [selectedRef, setSelectedRef] = useState<ReferenceEcosystem | null>(null);

  const ecoregions = useMemo(() => getEcoregionsForNoRegrets(), []);
  const noRegretsList = useMemo(
    () => (ecoregionFilter ? getNoRegretsForEcoregion(ecoregionFilter) : []),
    [ecoregionFilter]
  );

  const filteredPriority = useMemo(() => {
    if (priorityFilter === "All") return PRIORITY_SEED_SPECIES;
    return PRIORITY_SEED_SPECIES.filter((s) => s.conservationPriority === priorityFilter);
  }, [priorityFilter]);

  const inputBase =
    "rounded-lg border border-slate-600 bg-slate-800/80 py-2 px-3 text-sm text-slate-200 focus:border-[var(--terravive-green)] focus:outline-none";

  return (
    <div className="min-h-screen p-8">
      <header className="mb-8 border-b border-slate-700/50 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Seed Banking</h1>
        <p className="mt-1 text-sm text-slate-400">
          Priority species, no-regrets lists by ecoregion, reference ecosystems, and botanic garden collections
        </p>
      </header>

      <div className="mb-6 flex flex-wrap items-center gap-2 border-b border-slate-700 pb-2">
        {(
          [
            { id: "priority" as TabId, label: "Priority species", icon: AlertCircle },
            { id: "no-regrets" as TabId, label: "No-regrets lists", icon: MapPin },
            { id: "reference" as TabId, label: "Reference ecosystems", icon: BookOpen },
            { id: "botanic" as TabId, label: "Botanic collections", icon: Building2 },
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

      {tab === "priority" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="mb-4">
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value as ConservationPriority | "All")}
                className={inputBase}
              >
                <option value="All">All conservation priorities</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Moderate">Moderate</option>
                <option value="Standard">Standard</option>
                <option value="Secure">Secure</option>
              </select>
            </div>
            <div className="space-y-2">
              {filteredPriority.map((s) => (
                <Card
                  key={s.id}
                  className={`cursor-pointer border-slate-700 transition ${
                    selectedPriority?.id === s.id ? "border-[var(--terravive-green)] ring-2 ring-[var(--terravive-green)]/20" : "hover:border-slate-600"
                  }`}
                  onClick={() => setSelectedPriority(s)}
                >
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-terravive-green/10">
                      <Sprout className="h-5 w-5 text-[var(--terravive-green)]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-slate-100">{s.commonName}</span>
                        <span
                          className={`rounded border px-2 py-0.5 text-xs font-medium ${CONSERVATION_BADGE[s.conservationPriority]}`}
                        >
                          {s.conservationPriority}
                        </span>
                      </div>
                      <p className="text-sm italic text-slate-500">{s.speciesName}</p>
                      <p className="mt-1 text-xs text-slate-400">{s.ecoregion} · {s.collectionWindow}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <div>
            {selectedPriority ? (
              <Card className="border-slate-600/80 bg-slate-800/60">
                <CardHeader className="pb-2">
                  <h3 className="text-lg font-semibold text-slate-100">{selectedPriority.commonName}</h3>
                  <p className="text-sm italic text-slate-500">{selectedPriority.speciesName}</p>
                  <span
                    className={`inline-flex w-fit rounded border px-2 py-0.5 text-xs font-medium ${CONSERVATION_BADGE[selectedPriority.conservationPriority]}`}
                  >
                    {selectedPriority.conservationPriority}
                  </span>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <span className="text-slate-500">Ecoregion:</span>{" "}
                    <span className="text-slate-300">{selectedPriority.ecoregion}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Storage:</span>{" "}
                    <span className="text-slate-300">{selectedPriority.storageType}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Collection window:</span>{" "}
                    <span className="text-slate-300">{selectedPriority.collectionWindow}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Current range:</span>{" "}
                    <span className="text-slate-300">{selectedPriority.currentRange}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">2050 projection:</span>{" "}
                    <span className="text-slate-300">{selectedPriority.projectedRange2050}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Restoration potential:</span>{" "}
                    <span className="text-slate-300">{selectedPriority.restorationPotential}</span>
                  </div>
                  {selectedPriority.culturalSignificance && (
                    <div>
                      <span className="text-slate-500">Cultural significance:</span>{" "}
                      <span className="text-slate-300">{selectedPriority.culturalSignificance}</span>
                    </div>
                  )}
                  <div>
                    <span className="text-slate-500">Existing collections:</span>{" "}
                    <span className="text-slate-300">{selectedPriority.existingCollections.join(", ")}</span>
                  </div>
                  {selectedPriority.collectionGaps.length > 0 && (
                    <div>
                      <span className="text-amber-400">Collection gaps:</span>
                      <ul className="mt-1 list-inside list-disc text-slate-400">
                        {selectedPriority.collectionGaps.map((g, i) => (
                          <li key={i}>{g}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>
            ) : (
              <Card className="border-slate-700/60 bg-slate-800/30">
                <CardContent className="py-8 text-center text-sm text-slate-500">
                  Select a species to view details
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}

      {tab === "no-regrets" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="mb-4">
              <select
                value={ecoregionFilter}
                onChange={(e) => {
                  setEcoregionFilter(e.target.value);
                  setSelectedNoRegrets(null);
                }}
                className={inputBase}
              >
                <option value="">Select ecoregion</option>
                {ecoregions.map((e) => (
                  <option key={e} value={e}>{e}</option>
                ))}
              </select>
            </div>
            {ecoregionFilter && (
              <div className="space-y-2">
                {noRegretsList.map((s) => (
                  <Card
                    key={s.id}
                    className={`cursor-pointer border-slate-700 transition ${
                      selectedNoRegrets?.id === s.id ? "border-[var(--terravive-green)] ring-2 ring-[var(--terravive-green)]/20" : "hover:border-slate-600"
                    }`}
                    onClick={() => setSelectedNoRegrets(s)}
                  >
                    <CardContent className="flex items-center justify-between p-4">
                      <div>
                        <span className="font-semibold text-slate-100">{s.commonName}</span>
                        <p className="text-sm italic text-slate-500">{s.speciesName}</p>
                      </div>
                      <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-sm font-medium text-emerald-400">
                        Resilience {s.climateResilienceScore}
                      </span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
            {!ecoregionFilter && (
              <Card className="border-slate-700 bg-slate-800/30">
                <CardContent className="py-12 text-center text-slate-500">
                  Select an ecoregion to view no-regrets species. These species perform well under both current and projected future climate.
                </CardContent>
              </Card>
            )}
          </div>
          <div>
            {selectedNoRegrets ? (
              <Card className="border-slate-600/80 bg-slate-800/60">
                <CardHeader className="pb-2">
                  <h3 className="text-lg font-semibold text-slate-100">{selectedNoRegrets.commonName}</h3>
                  <p className="text-sm italic text-slate-500">{selectedNoRegrets.speciesName}</p>
                  <span className="text-[var(--terravive-green)]">
                    Climate resilience: {selectedNoRegrets.climateResilienceScore}/100
                  </span>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <span className="text-slate-500">Future suitability:</span>{" "}
                    <span className="text-slate-300">{selectedNoRegrets.futureSuitability}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Current range:</span>{" "}
                    <span className="text-slate-300">{selectedNoRegrets.currentRange}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">No-regrets rationale:</span>{" "}
                    <span className="text-slate-300">{selectedNoRegrets.noRegretsRationale}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Companion species:</span>{" "}
                    <span className="text-slate-300">{selectedNoRegrets.companionSpecies.join(", ")}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Avoid with:</span>{" "}
                    <span className="text-slate-300">{selectedNoRegrets.avoidWith.join("; ")}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Source recommendations:</span>
                    <ul className="mt-1 list-inside list-disc text-slate-400">
                      {selectedNoRegrets.sourceRecommendations.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-slate-700/60 bg-slate-800/30">
                <CardContent className="py-8 text-center text-sm text-slate-500">
                  Select a species to view details
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}

      {tab === "reference" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-2">
            {REFERENCE_ECOSYSTEMS.map((ref) => (
              <Card
                key={ref.id}
                className={`cursor-pointer border-slate-700 transition ${
                  selectedRef?.id === ref.id ? "border-[var(--terravive-green)] ring-2 ring-[var(--terravive-green)]/20" : "hover:border-slate-600"
                }`}
                onClick={() => setSelectedRef(ref)}
              >
                <CardContent className="p-4">
                  <h3 className="font-semibold text-slate-100">{ref.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{ref.targetEcoregion}</p>
                  <p className="mt-2 text-sm text-slate-400 line-clamp-2">{ref.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div>
            {selectedRef ? (
              <Card className="border-slate-600/80 bg-slate-800/60">
                <CardHeader className="pb-2">
                  <h3 className="text-lg font-semibold text-slate-100">{selectedRef.name}</h3>
                  <p className="text-sm text-slate-500">{selectedRef.targetEcoregion}</p>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <p className="text-slate-300">{selectedRef.description}</p>
                  <div>
                    <span className="text-slate-500">Climate analog:</span>{" "}
                    <span className="text-slate-300">{selectedRef.climateAnalogLocation}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Size:</span>{" "}
                    <span className="text-slate-300">{selectedRef.sizeRequirements}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Design principles</span>
                    <ul className="mt-1 list-inside list-disc text-slate-400">
                      {selectedRef.designPrinciples.map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="text-slate-500">Management</span>
                    <ul className="mt-1 list-inside list-disc text-slate-400">
                      {selectedRef.managementRequirements.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="text-slate-500">Replication guidance:</span>{" "}
                    <span className="text-slate-300">{selectedRef.replicationGuidance}</span>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-slate-700/60 bg-slate-800/30">
                <CardContent className="py-8 text-center text-sm text-slate-500">
                  Select a reference ecosystem to view details
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}

      {tab === "botanic" && (
        <div className="space-y-4">
          {BOTANIC_GARDEN_COLLECTIONS.map((c) => (
            <Card key={c.id} className="border-slate-700 bg-slate-800/50">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-[var(--terravive-green)]" />
                  <h3 className="text-lg font-semibold text-slate-100">{c.collectionName}</h3>
                </div>
                <p className="text-sm text-slate-400">{c.purpose}</p>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div>
                  <span className="text-slate-500">Target scenario:</span>{" "}
                  <span className="text-slate-300">{c.targetClimateScenario}</span>
                </div>
                <div>
                  <span className="text-slate-500">Priority genera:</span>{" "}
                  <span className="text-slate-300">{c.priorityGenera.join(", ")}</span>
                </div>
                <div>
                  <span className="text-slate-500">Space:</span>{" "}
                  <span className="text-slate-300">{c.spaceRequirements}</span>
                </div>
                <div>
                  <span className="text-slate-500">Management:</span>{" "}
                  <span className="text-slate-300">{c.managementIntensity}</span>
                </div>
                <div>
                  <span className="text-slate-500">Seed distribution:</span>{" "}
                  <span className="text-slate-300">{c.seedDistributionPotential}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
