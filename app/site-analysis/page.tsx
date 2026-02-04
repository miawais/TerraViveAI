"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ECOREGION_IDS, getEcoregionById, getClimateZonesForEcoregion } from "@/lib/data/locations";
import { PLANT_DATABASE, getRecommendedForSite, type SiteContext } from "@/lib/data/plants";
import { useSiteStore } from "@/lib/store/site-store";
import { MapPin, Leaf, Sun, Droplets, Sprout, ArrowRight } from "lucide-react";

function parseSiteSizeAcres(input: string): number {
  const s = input.trim().toLowerCase();
  if (!s) return 0;
  const num = parseFloat(s.replace(/[^0-9.]/g, ""));
  if (s.includes("acre")) return num;
  if (s.includes("sq") || s.includes("ft") || s.includes("sf")) return num / 43560;
  return num <= 10 ? num : num / 43560;
}

function carryingCapacity(acres: number): { trees: number; shrubs: number; perennials: number } {
  if (acres <= 0) return { trees: 0, shrubs: 0, perennials: 0 };
  const sqft = acres * 43560;
  return {
    trees: Math.floor(sqft / 800),
    shrubs: Math.floor(sqft / 80),
    perennials: Math.floor(sqft / 15),
  };
}

const CLIMATE_RESILIENCE: Record<string, { score: number; label: string }> = {
  "Southeastern Coastal Plain": { score: 6, label: "Moderate–High (heat, hurricane exposure)" },
  Piedmont: { score: 7, label: "High (drought and heat resilient species)" },
  "Northern Lakes and Forests": { score: 5, label: "Moderate (cold-adapted, shorter season)" },
};

export default function SiteAnalysisPage() {
  const [address, setAddress] = useState("");
  const [ecoregion, setEcoregion] = useState("");
  const [siteSize, setSiteSize] = useState("");
  const [sunExposure, setSunExposure] = useState("");
  const [soilType, setSoilType] = useState("");
  const [waterRegime, setWaterRegime] = useState("");

  useEffect(() => {
    const s = useSiteStore.getState();
    setAddress(s.address ?? "");
    setEcoregion(s.ecoregionId ?? "");
    setSiteSize(s.siteSize ?? "");
    setSunExposure(s.sunExposure ?? "");
    setSoilType(s.soilType?.[0] ?? "");
    setWaterRegime(s.waterRegime ?? "");
  }, []);

  useEffect(() => {
    useSiteStore.getState().setSite({
      address,
      siteSize,
      ecoregionId: ecoregion || undefined,
      climateZones: ecoregion ? getClimateZonesForEcoregion(ecoregion) : undefined,
      sunExposure: sunExposure || undefined,
      soilType: soilType ? [soilType] : undefined,
      waterRegime: waterRegime || undefined,
    });
  }, [address, ecoregion, siteSize, sunExposure, soilType, waterRegime]);

  const ecoregionData = ecoregion ? getEcoregionById(ecoregion) : null;
  const acres = parseSiteSizeAcres(siteSize);
  const capacity = carryingCapacity(acres);
  const siteContext: SiteContext | null =
    ecoregion || sunExposure || soilType || waterRegime
      ? {
          ecoregionId: ecoregion || undefined,
          climateZones: ecoregion ? getClimateZonesForEcoregion(ecoregion) : undefined,
          sunExposure: sunExposure || undefined,
          soilType: soilType ? [soilType] : undefined,
          waterRegime: waterRegime || undefined,
        }
      : null;
  const recommendedPlants = siteContext ? getRecommendedForSite(PLANT_DATABASE, siteContext) : [];
  const resilience = ecoregion ? CLIMATE_RESILIENCE[ecoregion] ?? { score: 6, label: "Moderate" } : null;

  const inputBase =
    "w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-2.5 text-slate-200 placeholder:text-slate-500 focus:border-[var(--terravive-green)] focus:outline-none";

  return (
    <div className="min-h-screen p-8">
      <header className="mb-8 border-b border-slate-700/50 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Site Analysis</h1>
        <p className="mt-1 text-sm text-slate-400">
          Analyze your site — location, soils, hydrology, and get plant recommendations
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card className="border-slate-700/60 bg-slate-800/50">
          <CardHeader>
            <h2 className="text-lg font-semibold text-slate-100">Site inputs</h2>
            <p className="text-sm text-slate-400">Enter project location and conditions. Data is saved for plant recommendations.</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="mb-1 block text-sm text-slate-400">Address / location</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. Atlanta, GA"
                className={inputBase}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-slate-400">Ecoregion</label>
              <select
                value={ecoregion}
                onChange={(e) => setEcoregion(e.target.value)}
                className={inputBase}
              >
                <option value="">Select ecoregion</option>
                {ECOREGION_IDS.map((id) => (
                  <option key={id} value={id}>{id}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm text-slate-400">Site size (acres or sq ft)</label>
              <input
                type="text"
                value={siteSize}
                onChange={(e) => setSiteSize(e.target.value)}
                placeholder="e.g. 0.5 acres or 22000 sq ft"
                className={inputBase}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-slate-400">Sun exposure</label>
              <select value={sunExposure} onChange={(e) => setSunExposure(e.target.value)} className={inputBase}>
                <option value="">Select</option>
                <option value="Full Sun">Full sun</option>
                <option value="Partial Shade">Partial shade</option>
                <option value="Shade">Shade</option>
                <option value="Full Sun to Partial Shade">Mixed</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm text-slate-400">Soil type</label>
              <select value={soilType} onChange={(e) => setSoilType(e.target.value)} className={inputBase}>
                <option value="">Select</option>
                <option value="Clay">Clay</option>
                <option value="Loam">Loam</option>
                <option value="Sandy">Sandy</option>
                <option value="Rocky">Rocky</option>
                <option value="Mixed">Mixed</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm text-slate-400">Water regime</label>
              <select value={waterRegime} onChange={(e) => setWaterRegime(e.target.value)} className={inputBase}>
                <option value="">Select</option>
                <option value="dry">Dry / xeric</option>
                <option value="moderate">Moderate</option>
                <option value="moist">Moist</option>
                <option value="wet">Wet / riparian</option>
              </select>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {ecoregionData && (
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardHeader className="flex flex-row items-center gap-2">
                <MapPin className="h-5 w-5 text-[var(--terravive-green)]" />
                <h2 className="text-lg font-semibold text-slate-100">{ecoregionData.name}</h2>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <p className="text-slate-300">{ecoregionData.description}</p>
                <div>
                  <span className="text-slate-500">States:</span>{" "}
                  <span className="text-slate-300">{ecoregionData.states.join(", ")}</span>
                </div>
                <div>
                  <span className="text-slate-500">Climate:</span>{" "}
                  <span className="text-slate-300">{ecoregionData.climateNotes}</span>
                </div>
                <div>
                  <span className="text-slate-500">Soils:</span>{" "}
                  <span className="text-slate-300">{ecoregionData.soilNotes}</span>
                </div>
                <div>
                  <span className="text-slate-500">Hydrology:</span>{" "}
                  <span className="text-slate-300">{ecoregionData.hydrologyNotes}</span>
                </div>
                <div>
                  <h4 className="font-medium text-slate-400">Keystone species</h4>
                  <ul className="mt-1 list-inside list-disc text-slate-300">
                    {ecoregionData.keystoneSpecies.slice(0, 5).map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-slate-400">Restoration priorities</h4>
                  <ul className="mt-1 list-inside list-disc text-slate-300">
                    {ecoregionData.restorationPriorities.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}

          {(ecoregion || siteSize || sunExposure || soilType || waterRegime) && (
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardHeader>
                <h2 className="text-lg font-semibold text-slate-100">Your site profile</h2>
                <p className="text-sm text-slate-400">Summary and capacity</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-4 text-sm">
                  {ecoregion && (
                    <div className="flex items-center gap-2 text-slate-300">
                      <MapPin className="h-4 w-4 text-slate-500" />
                      {ecoregion}
                    </div>
                  )}
                  {sunExposure && (
                    <div className="flex items-center gap-2 text-slate-300">
                      <Sun className="h-4 w-4 text-slate-500" />
                      {sunExposure}
                    </div>
                  )}
                  {soilType && (
                    <div className="flex items-center gap-2 text-slate-300">
                      <Leaf className="h-4 w-4 text-slate-500" />
                      {soilType}
                    </div>
                  )}
                  {waterRegime && (
                    <div className="flex items-center gap-2 text-slate-300">
                      <Droplets className="h-4 w-4 text-slate-500" />
                      {waterRegime}
                    </div>
                  )}
                </div>
                {acres > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-slate-400">Estimated carrying capacity</h4>
                    <p className="mt-1 text-slate-300">
                      ~{capacity.trees} trees · ~{capacity.shrubs} shrubs · ~{capacity.perennials} perennials
                      {acres > 0 && (
                        <span className="ml-1 text-slate-500">
                          ({acres.toFixed(2)} acres)
                        </span>
                      )}
                    </p>
                  </div>
                )}
                {resilience && (
                  <div>
                    <h4 className="text-sm font-medium text-slate-400">Climate resilience</h4>
                    <p className="mt-1 text-slate-300">
                      {resilience.score}/10 — {resilience.label}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {siteContext && recommendedPlants.length > 0 && (
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardHeader>
                <h2 className="text-lg font-semibold text-slate-100">Recommended plants for your site</h2>
                <p className="text-sm text-slate-400">
                  {recommendedPlants.length} species match your ecoregion, sun, soil, and water. View full list in Plant Database.
                </p>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {recommendedPlants.slice(0, 12).map((p) => (
                    <span
                      key={p.id}
                      className="rounded-md bg-slate-700/80 px-2.5 py-1 text-sm text-slate-200"
                    >
                      {p.commonName}
                    </span>
                  ))}
                  {recommendedPlants.length > 12 && (
                    <span className="rounded-md bg-slate-700/50 px-2.5 py-1 text-sm text-slate-500">
                      +{recommendedPlants.length - 12} more
                    </span>
                  )}
                </div>
                <Link
                  href="/plants"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--terravive-green)] hover:underline"
                >
                  Open Plant Database
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          )}

          {!ecoregion && !siteContext && (
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Leaf className="h-12 w-12 text-slate-600" />
                <p className="mt-2 text-sm text-slate-500">Select an ecoregion and site conditions to view context and recommendations.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
