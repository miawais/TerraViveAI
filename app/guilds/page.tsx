"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  GUILD_LAYERS,
  GUILD_PLANTS,
  getSampleGuilds,
  getGuildPlantsByLayer,
  getCentralPlantOptions,
  buildGuildAroundCentral,
  calculateGuildStats,
  type GuildStats,
} from "@/lib/data/guilds";
import type { Guild, GuildPlant } from "@/lib/types/guild";
import { Network, Layers, Copy, Check, Leaf } from "lucide-react";

function LayerDiagram({ guild }: { guild: Guild }) {
  const byLayer = useMemo(() => {
    const map: Record<string, GuildPlant[]> = {};
    for (const layer of GUILD_LAYERS) {
      map[layer] = guild.plants.filter((p) => p.layer === layer);
    }
    return map;
  }, [guild.plants]);

  return (
    <div className="space-y-1 rounded-xl border border-slate-700/60 bg-slate-800/40 p-4">
      <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-400">
        <Layers className="h-4 w-4" />
        Vertical layers (canopy to root)
      </div>
      {GUILD_LAYERS.map((layer) => {
        const plants = byLayer[layer] ?? [];
        return (
          <div
            key={layer}
            className="flex items-center gap-3 rounded-lg border border-slate-700/50 bg-slate-800/60 py-2 px-3 transition hover:border-slate-600"
          >
            <div className="w-40 shrink-0 text-xs font-medium text-slate-500">{layer}</div>
            <div className="flex flex-wrap gap-2">
              {plants.length ? (
                plants.map((p) => (
                  <span
                    key={p.commonName}
                    className="inline-flex items-center gap-1 rounded-md bg-terravive-green/10 px-2.5 py-1 text-sm text-slate-200"
                    title={`${p.botanicalName}. ${p.companionRoles.join(", ")}. ${p.aestheticValue}`}
                  >
                    <Leaf className="h-3 w-3 text-[var(--terravive-green)]" />
                    {p.commonName}
                  </span>
                ))
              ) : (
                <span className="text-xs italic text-slate-600">—</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function GuildStatsDashboard({ stats }: { stats: GuildStats }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div className="rounded-lg border border-slate-700/60 bg-slate-800/60 p-3 text-center">
        <div className="text-2xl font-bold text-[var(--terravive-green)]">{stats.carbonSequestrationLbsYear}</div>
        <div className="text-xs text-slate-500">Carbon (lbs/yr)</div>
      </div>
      <div className="rounded-lg border border-slate-700/60 bg-slate-800/60 p-3 text-center">
        <div className="text-2xl font-bold text-sky-400">{stats.nitrogenFixationLbsYear}</div>
        <div className="text-xs text-slate-500">N-fix (lbs/yr)</div>
      </div>
      <div className="rounded-lg border border-slate-700/60 bg-slate-800/60 p-3 text-center">
        <div className="text-2xl font-bold text-amber-400">{stats.biodiversityScore}</div>
        <div className="text-xs text-slate-500">Biodiversity</div>
      </div>
      <div className="rounded-lg border border-slate-700/60 bg-slate-800/60 p-3 text-center">
        <div className="text-2xl font-bold text-slate-300">{stats.layerCount}</div>
        <div className="text-xs text-slate-500">Layers</div>
      </div>
    </div>
  );
}

function ExportGuildButton({ guild }: { guild: Guild }) {
  const [copied, setCopied] = useState(false);
  const text = useMemo(() => {
    const lines = [
      `${guild.name}`,
      "—",
      ...guild.plants.map((p) => `${p.commonName} (${p.botanicalName}) — ${p.layer}`),
    ];
    return lines.join("\n");
  }, [guild]);

  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-300 transition hover:border-[var(--terravive-green)] hover:bg-slate-700"
    >
      {copied ? <Check className="h-4 w-4 text-[var(--terravive-green)]" /> : <Copy className="h-4 w-4" />}
      {copied ? "Copied" : "Export plant list"}
    </button>
  );
}

export default function GuildGeneratorPage() {
  const [selectedGuild, setSelectedGuild] = useState<Guild | null>(null);
  const [layerFilter, setLayerFilter] = useState<string>("all");
  const [centralPlant, setCentralPlant] = useState<string>("");

  const sampleGuilds = getSampleGuilds();
  const centralOptions = getCentralPlantOptions();
  const dynamicGuild = centralPlant ? buildGuildAroundCentral(centralPlant) : null;

  const guildStats = selectedGuild ? calculateGuildStats(selectedGuild.plants) : null;

  const plantsToShow =
    layerFilter === "all"
      ? GUILD_PLANTS
      : getGuildPlantsByLayer(layerFilter as GuildPlant["layer"]);

  return (
    <div className="min-h-screen p-8">
      <header className="mb-8 border-b border-slate-700/50 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Guild Generator</h1>
        <p className="mt-1 text-sm text-slate-400">
          Polyculture design — 7-layer visualization, companion suggestions, and guild stats
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card className="border-slate-700/60 bg-slate-800/50">
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-100">Build a guild</h2>
              <p className="text-sm text-slate-400">
                Choose a central tree or shrub to see suggested companions across layers.
              </p>
              <select
                value={centralPlant}
                onChange={(e) => setCentralPlant(e.target.value)}
                className="mt-2 max-w-xs rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-200 focus:border-[var(--terravive-green)] focus:outline-none"
              >
                <option value="">Select central plant</option>
                {centralOptions.map((p) => (
                  <option key={p.commonName} value={p.commonName}>
                    {p.commonName} — {p.layer}
                  </option>
                ))}
              </select>
            </CardHeader>
            {dynamicGuild && (
              <CardContent className="space-y-4">
                <GuildStatsDashboard stats={calculateGuildStats(dynamicGuild.plants)} />
                <LayerDiagram guild={dynamicGuild} />
                <div className="flex flex-wrap items-center gap-2">
                  <ExportGuildButton guild={dynamicGuild} />
                </div>
              </CardContent>
            )}
          </Card>

          <Card className="border-slate-700/60 bg-slate-800/50">
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-100">Sample guilds</h2>
              <p className="text-sm text-slate-400">Select a pre-built guild to view composition and metrics.</p>
            </CardHeader>
            <CardContent className="space-y-3">
              {sampleGuilds.map((guild) => (
                <div
                  key={guild.id}
                  onClick={() => setSelectedGuild(guild)}
                  className={`cursor-pointer rounded-lg border p-4 transition ${
                    selectedGuild?.id === guild.id
                      ? "border-[var(--terravive-green)] bg-slate-800"
                      : "border-slate-700 hover:border-slate-600"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Network className="h-5 w-5 text-[var(--terravive-green)]" />
                      <span className="font-medium text-slate-100">{guild.name}</span>
                    </div>
                    <div className="text-sm text-slate-400">
                      Biodiversity: <span className="text-[var(--terravive-green)]">{guild.biodiversityScore}</span>
                      {" · "}
                      Carbon: {guild.carbonSequestrationLbsYear} lbs/yr
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    {guild.plants.length} species across {new Set(guild.plants.map((p) => p.layer)).size} layers
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          {selectedGuild && (
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardHeader>
                <h2 className="text-lg font-semibold text-slate-100">{selectedGuild.name}</h2>
                {guildStats && <GuildStatsDashboard stats={guildStats} />}
              </CardHeader>
              <CardContent className="space-y-4">
                <LayerDiagram guild={selectedGuild} />
                <div>
                  <h4 className="mb-2 text-sm font-medium text-slate-400">Why these plants work together</h4>
                  <ul className="space-y-1 text-sm text-slate-300">
                    {selectedGuild.plants.slice(0, 6).map((p) => (
                      <li key={p.commonName}>
                        <span className="font-medium text-slate-200">{p.commonName}</span>
                        {" — "}
                        {p.companionRoles.join(", ")}.
                        {p.companionsWellWith.length > 0 && (
                          <> Works well with: {p.companionsWellWith.slice(0, 3).join(", ")}.</>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
                <ExportGuildButton guild={selectedGuild} />
              </CardContent>
            </Card>
          )}
        </div>

        <div>
          <Card className="sticky top-8 border-slate-700/60 bg-slate-800/50">
            <CardHeader>
              <h2 className="text-lg font-semibold text-slate-100">Guild plant library</h2>
              <p className="text-sm text-slate-400">Browse plants by vertical layer.</p>
              <select
                value={layerFilter}
                onChange={(e) => setLayerFilter(e.target.value)}
                className="mt-2 rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-300 focus:border-[var(--terravive-green)] focus:outline-none"
              >
                <option value="all">All layers</option>
                {GUILD_LAYERS.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </CardHeader>
            <CardContent className="max-h-[60vh] space-y-3 overflow-y-auto">
              {plantsToShow.map((plant) => (
                <div
                  key={plant.commonName}
                  className="rounded-lg border border-slate-700 bg-slate-800/80 p-3"
                >
                  <div className="font-medium text-slate-100">{plant.commonName}</div>
                  <div className="text-xs italic text-slate-500">{plant.botanicalName}</div>
                  <div className="mt-2 flex flex-wrap gap-1 text-xs text-slate-400">
                    <span>Carbon: {plant.carbonSequestrationLbsYear} lbs/yr</span>
                    {plant.nitrogenFixationLbsYear > 0 && (
                      <span>· N-fix: {plant.nitrogenFixationLbsYear} lbs/yr</span>
                    )}
                    <span>· Pollinator: {plant.pollinatorValue}/10</span>
                  </div>
                  {plant.companionRoles.length > 0 && (
                    <p className="mt-1 text-xs text-slate-500">Roles: {plant.companionRoles.join(", ")}</p>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mt-10 rounded-xl border border-slate-700/60 bg-slate-800/40 p-6 text-center">
        <p className="text-sm italic text-slate-400">
          &ldquo;In a guild, no plant stands alone. Each supports and is supported by others — nitrogen flows from
          fixers to feeders, aromatics confuse pests, deep roots bring minerals to shallow feeders.&rdquo;
        </p>
      </div>
    </div>
  );
}
