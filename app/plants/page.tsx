"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  PLANT_DATABASE,
  searchPlants,
  getPlantsByType,
  getPlantsByZone,
  getBeautyBiodiversityScore,
  isNorthAmericanNative,
  hasPollinatorSupport,
  sortPlants,
  filterPlantsByBenefit,
  filterPlantsByDrought,
  getRecommendedForSite,
  type PlantSortOption,
  type SiteContext,
} from "@/lib/data/plants";
import type { Plant } from "@/lib/types/plant";
import { useSiteStore } from "@/lib/store/site-store";
import { Search, Leaf, Filter, Sparkles, Droplets, Bug, Info } from "lucide-react";

const BENEFIT_OPTIONS = [
  "All benefits",
  "Pollinator Support",
  "Wildlife Habitat",
  "Carbon Sequestration",
  "Native Plant",
  "Erosion Control",
  "Drought Resistant",
  "Edible",
];

const SORT_OPTIONS: { value: PlantSortOption; label: string }[] = [
  { value: "beautyBiodiversity", label: "Beauty-Biodiversity Index" },
  { value: "biodiversity", label: "Biodiversity Value" },
  { value: "carbon", label: "Carbon Sequestration" },
  { value: "cost", label: "Install Cost (low first)" },
  { value: "survivorship", label: "5-yr Survivorship" },
  { value: "name", label: "Name A–Z" },
];

const DROUGHT_OPTIONS: { value: "any" | Plant["droughtTolerance"]; label: string }[] = [
  { value: "any", label: "Any drought tolerance" },
  { value: "Low", label: "Low+" },
  { value: "Medium", label: "Medium+" },
  { value: "High", label: "High+" },
  { value: "Very High", label: "Very high" },
];

function NativeBadge({ plant }: { plant: Plant }) {
  const native = isNorthAmericanNative(plant);
  if (!native) return null;
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs font-medium text-emerald-400"
      title="Native to North America. Supports local wildlife and requires fewer inputs."
    >
      Native
      <Info className="h-3 w-3 text-emerald-400/80" />
    </span>
  );
}

function BeautyBiodiversityBadge({ plant }: { plant: Plant }) {
  const score = getBeautyBiodiversityScore(plant);
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full bg-[var(--terravive-green)]/20 px-2 py-0.5 text-xs font-medium text-[var(--terravive-green)]"
      title="Beauty-Biodiversity Index: combines ecological function, aesthetic value, wildlife support, and seasonal interest (0–100)."
    >
      <Sparkles className="h-3 w-3" />
      {score}
    </span>
  );
}

function RecommendedBadge({ recommended }: { recommended: boolean }) {
  if (!recommended) return null;
  return (
    <span className="inline-flex items-center rounded-full bg-amber-500/20 px-2 py-0.5 text-xs font-medium text-amber-400">
      Recommended for your site
    </span>
  );
}

export default function PlantDatabasePage() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [zoneFilter, setZoneFilter] = useState<string>("all");
  const [benefitFilter, setBenefitFilter] = useState<string>("All benefits");
  const [pollinatorOnly, setPollinatorOnly] = useState(false);
  const [droughtFilter, setDroughtFilter] = useState<"any" | Plant["droughtTolerance"]>("any");
  const [sortBy, setSortBy] = useState<PlantSortOption>("beautyBiodiversity");
  const [selected, setSelected] = useState<Plant | null>(null);

  const ecoregionId = useSiteStore((s) => s.ecoregionId);
  const climateZones = useSiteStore((s) => s.climateZones);
  const sunExposure = useSiteStore((s) => s.sunExposure);
  const soilType = useSiteStore((s) => s.soilType);
  const waterRegime = useSiteStore((s) => s.waterRegime);
  const hasSiteDataFlag = useSiteStore((s) => s.hasSiteData?.() ?? false);

  const filtered = useMemo(() => {
    let list = query.trim() ? searchPlants(query) : PLANT_DATABASE;
    if (typeFilter !== "all") list = list.filter((p) => p.type === typeFilter);
    if (zoneFilter !== "all") list = list.filter((p) => p.climateZones.includes(zoneFilter));
    if (benefitFilter !== "All benefits") list = filterPlantsByBenefit(list, benefitFilter);
    if (pollinatorOnly) list = list.filter(hasPollinatorSupport);
    list = filterPlantsByDrought(list, droughtFilter);
    list = sortPlants(list, sortBy);
    return list;
  }, [query, typeFilter, zoneFilter, benefitFilter, pollinatorOnly, droughtFilter, sortBy]);

  const recommendedIds = useMemo(() => {
    const ctx: SiteContext | null = hasSiteDataFlag
      ? {
          ecoregionId,
          climateZones,
          sunExposure,
          soilType,
          waterRegime,
        }
      : null;
    const rec = getRecommendedForSite(PLANT_DATABASE, ctx);
    return new Set(rec.map((p) => p.id));
  }, [hasSiteDataFlag, ecoregionId, climateZones, sunExposure, soilType, waterRegime]);

  const types = useMemo(() => Array.from(new Set(PLANT_DATABASE.map((p) => p.type))), []);
  const zones = useMemo(() => Array.from(new Set(PLANT_DATABASE.flatMap((p) => p.climateZones))).sort(), []);

  const inputBase =
    "rounded-lg border border-slate-600 bg-slate-800/80 py-2.5 text-slate-200 transition placeholder:text-slate-500 focus:border-[var(--terravive-green)] focus:outline-none focus:ring-2 focus:ring-[var(--terravive-green)]/20";

  return (
    <div className="min-h-screen p-8">
      <header className="mb-8 border-b border-slate-700/50 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Plant Database</h1>
        <p className="mt-1 text-sm text-slate-400">
          Right Plant, Right Place — search, filter by type, zone, benefits, and sort by biodiversity or cost
        </p>
      </header>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search by name or benefit..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={`w-full pl-10 pr-4 ${inputBase}`}
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className={`min-w-[140px] px-4 ${inputBase}`}
        >
          <option value="all">All types</option>
          {types.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <select
          value={zoneFilter}
          onChange={(e) => setZoneFilter(e.target.value)}
          className={`min-w-[120px] px-4 ${inputBase}`}
        >
          <option value="all">All zones</option>
          {zones.map((z) => (
            <option key={z} value={z}>Zone {z}</option>
          ))}
        </select>
        <select
          value={benefitFilter}
          onChange={(e) => setBenefitFilter(e.target.value)}
          className={`min-w-[160px] px-4 ${inputBase}`}
        >
          {BENEFIT_OPTIONS.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
        <select
          value={droughtFilter}
          onChange={(e) => setDroughtFilter(e.target.value as typeof droughtFilter)}
          className={`min-w-[160px] px-4 ${inputBase}`}
        >
          {DROUGHT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as PlantSortOption)}
          className={`min-w-[200px] px-4 ${inputBase}`}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-300">
          <input
            type="checkbox"
            checked={pollinatorOnly}
            onChange={(e) => setPollinatorOnly(e.target.checked)}
            className="rounded border-slate-600 bg-slate-800 text-[var(--terravive-green)] focus:ring-[var(--terravive-green)]"
          />
          <Bug className="h-4 w-4 text-slate-500" />
          Pollinator
        </label>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="space-y-3">
            {filtered.map((plant) => (
              <Card
                key={plant.id}
                className={`cursor-pointer transition-all duration-150 ${
                  selected?.id === plant.id
                    ? "border-[var(--terravive-green)] ring-2 ring-[var(--terravive-green)]/20"
                    : "hover:border-slate-600"
                }`}
                onClick={() => setSelected(plant)}
              >
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-terravive-green/10">
                    <Leaf className="h-6 w-6 text-[var(--terravive-green)]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-100">{plant.commonName}</h3>
                      <NativeBadge plant={plant} />
                      <BeautyBiodiversityBadge plant={plant} />
                      {hasSiteDataFlag && <RecommendedBadge recommended={recommendedIds.has(plant.id)} />}
                    </div>
                    <p className="text-sm italic text-slate-500">{plant.scientificName}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      {plant.type} · Zones {plant.climateZones.join(", ")} · {plant.waterNeeds} water
                      {hasPollinatorSupport(plant) && " · Pollinator"}
                    </p>
                  </div>
                  <div className="text-right text-sm">
                    <span className="font-medium text-[var(--terravive-green)]">${plant.installationCost}</span>
                    <span className="text-slate-500"> install</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="rounded-xl border border-dashed border-slate-600 bg-slate-800/30 py-12 text-center">
              <Filter className="mx-auto h-10 w-10 text-slate-600" />
              <p className="mt-2 text-sm text-slate-500">No plants match your filters.</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          {selected ? (
            <Card className="sticky top-8 border-slate-600/80 bg-slate-800/60">
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-semibold text-slate-100">{selected.commonName}</h3>
                  <NativeBadge plant={selected} />
                  <BeautyBiodiversityBadge plant={selected} />
                  {hasSiteDataFlag && <RecommendedBadge recommended={recommendedIds.has(selected.id)} />}
                </div>
                <p className="text-sm italic text-slate-500">{selected.scientificName}</p>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div>
                  <span className="text-slate-500">Beauty-Biodiversity:</span>{" "}
                  <span className="text-[var(--terravive-green)]">{getBeautyBiodiversityScore(selected)}/100</span>
                </div>
                <div>
                  <span className="text-slate-500">Type:</span> <span className="text-slate-300">{selected.type}</span>
                </div>
                <div>
                  <span className="text-slate-500">Size:</span>{" "}
                  <span className="text-slate-300">
                    {selected.matureHeightFt}&apos; × {selected.matureSpreadFt}&apos;
                  </span>
                </div>
                <div>
                  <span className="text-slate-500">Zones:</span>{" "}
                  <span className="text-slate-300">{selected.climateZones.join(", ")}</span>
                </div>
                <div>
                  <span className="text-slate-500">Sun:</span>{" "}
                  <span className="text-slate-300">{selected.sunExposure}</span>
                </div>
                <div>
                  <span className="text-slate-500">Soil:</span>{" "}
                  <span className="text-slate-300">{selected.soilType.join(", ")}</span>
                </div>
                <div>
                  <span className="text-slate-500">Benefits:</span>
                  <ul className="mt-1 list-inside list-disc text-slate-300">
                    {selected.ecologicalBenefits.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex justify-between border-t border-slate-700 pt-3">
                  <span className="text-slate-500">Install:</span>
                  <span className="font-medium text-[var(--terravive-green)]">${selected.installationCost}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Annual maintenance:</span>
                  <span className="text-slate-300">${selected.annualMaintenanceCost}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">5-yr survivorship:</span>
                  <span className="text-slate-300">{(selected.survivorshipRate5yr * 100).toFixed(0)}%</span>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="sticky top-8 border-slate-700/60 bg-slate-800/30">
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <div className="rounded-full bg-slate-700/50 p-4">
                  <Filter className="h-8 w-8 text-slate-500" />
                </div>
                <p className="mt-3 text-sm text-slate-500">Select a plant to view details</p>
                {hasSiteDataFlag && (
                  <p className="mt-1 text-xs text-slate-500">Plants marked &ldquo;Recommended for your site&rdquo; match your Site Analysis.</p>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
