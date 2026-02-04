"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  GUILD_LAYERS,
  GUILD_PLANTS,
  getCentralPlantOptions,
  buildGuildAroundCentral,
  calculateGuildStats,
} from "@/lib/data/guilds";
import type { Guild, GuildPlant } from "@/lib/types/guild";
import {
  Box,
  Layers,
  Copy,
  Check,
  Leaf,
  TreeDeciduous,
  Eye,
  EyeOff,
  RotateCcw,
  Move3D,
  Grid3X3,
  Maximize2,
  ZoomIn,
  ZoomOut,
  Flower2,
  TreePine,
  Shrub,
  Sprout,
  Carrot,
} from "lucide-react";

// Layer height mapping for 3D visualization
const LAYER_HEIGHTS: Record<string, { min: number; max: number; color: string }> = {
  "Canopy Layer (40-100+ ft)": { min: 280, max: 320, color: "#166534" },
  "Overstory (20-40 ft)": { min: 200, max: 260, color: "#15803d" },
  "Midstory (8-20 ft)": { min: 140, max: 180, color: "#16a34a" },
  "Shrub Layer (3-8 ft)": { min: 90, max: 120, color: "#22c55e" },
  "Herbaceous Layer (1-3 ft)": { min: 50, max: 80, color: "#4ade80" },
  "Ground Cover (<1 ft)": { min: 20, max: 40, color: "#86efac" },
  "Vine/Climber Layer (vertical)": { min: 100, max: 280, color: "#059669" },
  "Root/Tuber Layer (underground)": { min: -40, max: 0, color: "#a16207" },
};

// Plant icons by layer
function getPlantIcon(layer: string) {
  if (layer.includes("Canopy") || layer.includes("Overstory")) return TreeDeciduous;
  if (layer.includes("Midstory")) return TreePine;
  if (layer.includes("Shrub")) return Shrub;
  if (layer.includes("Herbaceous")) return Flower2;
  if (layer.includes("Ground")) return Sprout;
  if (layer.includes("Vine")) return Leaf;
  if (layer.includes("Root")) return Carrot;
  return Leaf;
}

// 3D Isometric Scene Component
function IsometricGuildView({
  guild,
  visibleLayers,
  rotation,
  zoom,
}: {
  guild: Guild;
  visibleLayers: Record<string, boolean>;
  rotation: number;
  zoom: number;
}) {
  const byLayer = useMemo(() => {
    const map: Record<string, GuildPlant[]> = {};
    for (const layer of GUILD_LAYERS) {
      map[layer] = guild.plants.filter((p) => p.layer === layer);
    }
    return map;
  }, [guild.plants]);

  // Generate random but consistent positions for plants
  const plantPositions = useMemo(() => {
    const positions: Record<string, { x: number; y: number }[]> = {};
    let seed = 12345;
    const random = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };

    for (const layer of GUILD_LAYERS) {
      const plants = byLayer[layer] ?? [];
      positions[layer] = plants.map((_, i) => ({
        x: 80 + random() * 240 + (i % 3) * 60,
        y: 60 + random() * 160 + Math.floor(i / 3) * 40,
      }));
    }
    return positions;
  }, [byLayer]);

  return (
    <div
      className="relative h-[500px] w-full overflow-hidden rounded-xl border border-slate-700 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900"
      style={{ perspective: "1200px" }}
    >
      {/* Sky gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-900/20 via-transparent to-emerald-900/10 pointer-events-none" />
      
      {/* 3D Scene Container */}
      <div
        className="absolute inset-0 transition-transform duration-500"
        style={{
          transform: `rotateX(55deg) rotateZ(${rotation}deg) scale(${zoom})`,
          transformStyle: "preserve-3d",
          transformOrigin: "center center",
        }}
      >
        {/* Ground Plane */}
        <div
          className="absolute rounded-xl"
          style={{
            width: "400px",
            height: "300px",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%) translateZ(-50px)",
            background: "linear-gradient(135deg, #365314 0%, #3f6212 50%, #4d7c0f 100%)",
            boxShadow: "0 0 60px rgba(34, 197, 94, 0.3)",
          }}
        >
          {/* Grid lines */}
          <svg className="absolute inset-0 w-full h-full opacity-20">
            {Array.from({ length: 11 }).map((_, i) => (
              <line
                key={`h-${i}`}
                x1="0"
                y1={`${i * 10}%`}
                x2="100%"
                y2={`${i * 10}%`}
                stroke="#ffffff"
                strokeWidth="0.5"
              />
            ))}
            {Array.from({ length: 11 }).map((_, i) => (
              <line
                key={`v-${i}`}
                x1={`${i * 10}%`}
                y1="0"
                x2={`${i * 10}%`}
                y2="100%"
                stroke="#ffffff"
                strokeWidth="0.5"
              />
            ))}
          </svg>
        </div>

        {/* Underground layer */}
        {visibleLayers["Root/Tuber Layer (underground)"] && (
          <div
            className="absolute rounded-xl opacity-60"
            style={{
              width: "380px",
              height: "280px",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%) translateZ(-80px)",
              background: "linear-gradient(135deg, #78350f 0%, #92400e 50%, #a16207 100%)",
            }}
          >
            {(byLayer["Root/Tuber Layer (underground)"] ?? []).map((plant, idx) => {
              const pos = plantPositions["Root/Tuber Layer (underground)"]?.[idx] ?? { x: 100, y: 100 };
              return (
                <div
                  key={plant.commonName}
                  className="absolute group"
                  style={{
                    left: pos.x - 100,
                    top: pos.y - 50,
                    transform: "translateZ(10px)",
                  }}
                >
                  <div className="relative">
                    <div className="h-8 w-8 rounded-full bg-amber-700 border-2 border-amber-600 shadow-lg flex items-center justify-center">
                      <Carrot className="h-4 w-4 text-amber-200" />
                    </div>
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] font-medium text-amber-300 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900/80 px-1.5 py-0.5 rounded">
                      {plant.commonName}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Render each layer */}
        {GUILD_LAYERS.filter((l) => l !== "Root/Tuber Layer (underground)").map((layer) => {
          if (!visibleLayers[layer]) return null;
          const plants = byLayer[layer] ?? [];
          if (plants.length === 0) return null;

          const layerConfig = LAYER_HEIGHTS[layer];
          const Icon = getPlantIcon(layer);
          const zOffset = (layerConfig.min + layerConfig.max) / 2;

          return (
            <div key={layer} className="absolute" style={{ width: "400px", height: "300px", left: "50%", top: "50%" }}>
              {plants.map((plant, idx) => {
                const pos = plantPositions[layer]?.[idx] ?? { x: 150, y: 100 };
                const size = layer.includes("Canopy")
                  ? 48
                  : layer.includes("Overstory")
                  ? 40
                  : layer.includes("Midstory")
                  ? 32
                  : layer.includes("Shrub")
                  ? 28
                  : layer.includes("Vine")
                  ? 24
                  : 20;

                return (
                  <div
                    key={plant.commonName}
                    className="absolute group cursor-pointer transition-all duration-300 hover:scale-110"
                    style={{
                      left: pos.x - 200,
                      top: pos.y - 150,
                      transform: `translate(-50%, -50%) translateZ(${zOffset}px)`,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    {/* Tree trunk for tall plants */}
                    {(layer.includes("Canopy") || layer.includes("Overstory") || layer.includes("Midstory")) && (
                      <div
                        className="absolute left-1/2 -translate-x-1/2 rounded-sm"
                        style={{
                          width: size / 4,
                          height: zOffset * 0.3,
                          bottom: size / 2,
                          background: "linear-gradient(to right, #78350f, #92400e, #78350f)",
                          transform: "translateZ(-10px)",
                        }}
                      />
                    )}
                    
                    {/* Plant canopy/body */}
                    <div
                      className="rounded-full flex items-center justify-center shadow-xl transition-all duration-300"
                      style={{
                        width: size,
                        height: size,
                        background: `radial-gradient(circle at 30% 30%, ${layerConfig.color}, ${layerConfig.color}dd, ${layerConfig.color}99)`,
                        boxShadow: `0 ${size / 4}px ${size / 2}px rgba(0,0,0,0.3), inset 0 -${size / 6}px ${size / 3}px rgba(0,0,0,0.2)`,
                      }}
                    >
                      <Icon className="text-white/80" style={{ width: size * 0.4, height: size * 0.4 }} />
                    </div>

                    {/* Hover tooltip */}
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none">
                      <div className="bg-slate-900/95 border border-slate-600 rounded-lg px-3 py-2 shadow-xl">
                        <p className="text-xs font-semibold text-white">{plant.commonName}</p>
                        <p className="text-[10px] text-slate-400 italic">{plant.botanicalName}</p>
                        <p className="text-[9px] text-emerald-400 mt-1">{plant.layer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Layer Height Scale */}
      <div className="absolute right-4 top-4 bottom-4 w-16 flex flex-col justify-between">
        <div className="text-[10px] text-slate-400 text-center">100+ ft</div>
        <div className="flex-1 relative mx-auto w-2 bg-gradient-to-b from-green-900 via-green-600 to-amber-700 rounded-full opacity-60">
          {GUILD_LAYERS.slice(0, -1).map((layer, i) => (
            <div
              key={layer}
              className="absolute left-4 whitespace-nowrap text-[8px] text-slate-500"
              style={{ top: `${(i / 7) * 100}%` }}
            >
              {layer.split(" ")[0]}
            </div>
          ))}
        </div>
        <div className="text-[10px] text-slate-400 text-center">Ground</div>
      </div>

      {/* Stats overlay */}
      <div className="absolute left-4 bottom-4 bg-slate-900/90 border border-slate-700 rounded-lg p-3 backdrop-blur-sm">
        <div className="text-xs text-slate-400 mb-1">Guild Composition</div>
        <div className="text-lg font-bold text-white">{guild.plants.length} Plants</div>
        <div className="text-xs text-emerald-400">{new Set(guild.plants.map((p) => p.layer)).size} Layers Active</div>
      </div>
    </div>
  );
}

// 2D Plan View Component
function PlanView({ guild, visibleLayers }: { guild: Guild; visibleLayers: Record<string, boolean> }) {
  const byLayer = useMemo(() => {
    const map: Record<string, GuildPlant[]> = {};
    for (const layer of GUILD_LAYERS) {
      map[layer] = guild.plants.filter((p) => p.layer === layer);
    }
    return map;
  }, [guild.plants]);

  // Generate consistent positions
  const plantPositions = useMemo(() => {
    const positions: { plant: GuildPlant; x: number; y: number }[] = [];
    let seed = 54321;
    const random = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };

    GUILD_LAYERS.forEach((layer, layerIdx) => {
      (byLayer[layer] ?? []).forEach((plant, plantIdx) => {
        const angle = (layerIdx * 45 + plantIdx * 137.5) * (Math.PI / 180);
        const radius = 80 + layerIdx * 25 + random() * 40;
        positions.push({
          plant,
          x: 200 + Math.cos(angle) * radius,
          y: 200 + Math.sin(angle) * radius,
        });
      });
    });

    return positions;
  }, [byLayer]);

  return (
    <div className="relative h-[400px] w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-900">
      <svg className="w-full h-full">
        {/* Background pattern */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#334155" strokeWidth="0.5" />
          </pattern>
          <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22c55e" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
          </radialGradient>
        </defs>
        
        <rect width="100%" height="100%" fill="url(#grid)" />
        <circle cx="200" cy="200" r="180" fill="url(#centerGlow)" />

        {/* Concentric rings for layers */}
        {GUILD_LAYERS.map((_, i) => (
          <circle
            key={i}
            cx="200"
            cy="200"
            r={60 + i * 20}
            fill="none"
            stroke="#334155"
            strokeWidth="1"
            strokeDasharray="4 4"
            opacity="0.5"
          />
        ))}

        {/* Plants */}
        {plantPositions.map(({ plant, x, y }) => {
          if (!visibleLayers[plant.layer]) return null;
          const layerConfig = LAYER_HEIGHTS[plant.layer];
          const size =
            plant.layer.includes("Canopy")
              ? 24
              : plant.layer.includes("Overstory")
              ? 20
              : plant.layer.includes("Midstory")
              ? 16
              : plant.layer.includes("Shrub")
              ? 14
              : 10;

          return (
            <g key={plant.commonName}>
              <circle
                cx={x}
                cy={y}
                r={size}
                fill={layerConfig.color}
                opacity="0.8"
                stroke="#fff"
                strokeWidth="1"
                className="cursor-pointer hover:opacity-100 transition-opacity"
              />
              <text
                x={x}
                y={y + size + 12}
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="8"
                className="pointer-events-none"
              >
                {plant.commonName.length > 12 ? plant.commonName.slice(0, 10) + "..." : plant.commonName}
              </text>
            </g>
          );
        })}

        {/* Center label */}
        <text x="200" y="200" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">
          {guild.name}
        </text>
      </svg>
    </div>
  );
}

// Layer Controls Panel
function LayerControls({
  visibleLayers,
  toggleLayer,
  showAll,
  hideAll,
}: {
  visibleLayers: Record<string, boolean>;
  toggleLayer: (layer: string) => void;
  showAll: () => void;
  hideAll: () => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Layer Visibility</span>
        <div className="flex gap-1">
          <button
            onClick={showAll}
            className="px-2 py-1 text-[10px] rounded bg-slate-700 text-slate-300 hover:bg-slate-600 transition"
          >
            Show All
          </button>
          <button
            onClick={hideAll}
            className="px-2 py-1 text-[10px] rounded bg-slate-700 text-slate-300 hover:bg-slate-600 transition"
          >
            Hide All
          </button>
        </div>
      </div>
      {GUILD_LAYERS.map((layer) => {
        const config = LAYER_HEIGHTS[layer];
        const Icon = getPlantIcon(layer);
        return (
          <button
            key={layer}
            onClick={() => toggleLayer(layer)}
            className={`w-full flex items-center gap-3 rounded-lg px-3 py-2 text-left transition ${
              visibleLayers[layer]
                ? "bg-slate-700/50 text-white"
                : "bg-slate-800/30 text-slate-500"
            }`}
          >
            <div
              className="h-6 w-6 rounded-md flex items-center justify-center"
              style={{ backgroundColor: visibleLayers[layer] ? config.color : "#334155" }}
            >
              <Icon className="h-3.5 w-3.5 text-white" />
            </div>
            <span className="flex-1 text-xs truncate">{layer}</span>
            {visibleLayers[layer] ? (
              <Eye className="h-4 w-4 text-emerald-400" />
            ) : (
              <EyeOff className="h-4 w-4 text-slate-600" />
            )}
          </button>
        );
      })}
    </div>
  );
}

// Export Button
function ExportPlantListButton({ guild }: { guild: Guild }) {
  const [copied, setCopied] = useState(false);
  const text = useMemo(() => {
    const lines = [
      `${guild.name}`,
      "═".repeat(40),
      "",
      ...GUILD_LAYERS.map((layer) => {
        const plants = guild.plants.filter((p) => p.layer === layer);
        if (plants.length === 0) return null;
        return [
          `▸ ${layer}`,
          ...plants.map((p) => `  • ${p.commonName} (${p.botanicalName})`),
          "",
        ].join("\n");
      }).filter(Boolean),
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
      className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 text-sm text-slate-300 transition hover:border-[var(--terravive-green)] hover:bg-slate-700"
    >
      {copied ? <Check className="h-4 w-4 text-[var(--terravive-green)]" /> : <Copy className="h-4 w-4" />}
      {copied ? "Copied!" : "Export Plant List"}
    </button>
  );
}

export default function DesignStudioPage() {
  const [centralPlant, setCentralPlant] = useState<string>("");
  const [viewMode, setViewMode] = useState<"3d" | "2d" | "split">("split");
  const [rotation, setRotation] = useState(-45);
  const [zoom, setZoom] = useState(0.8);
  const [visibleLayers, setVisibleLayers] = useState<Record<string, boolean>>(() =>
    GUILD_LAYERS.reduce((acc, layer) => ({ ...acc, [layer]: true }), {})
  );

  const centralOptions = useMemo(() => getCentralPlantOptions(), []);
  const guild = useMemo(() => {
    if (!centralPlant) return null;
    return buildGuildAroundCentral(centralPlant);
  }, [centralPlant]);
  const stats = guild ? calculateGuildStats(guild.plants) : null;

  const toggleLayer = (layer: string) => {
    setVisibleLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  };

  const showAllLayers = () => {
    setVisibleLayers(GUILD_LAYERS.reduce((acc, layer) => ({ ...acc, [layer]: true }), {}));
  };

  const hideAllLayers = () => {
    setVisibleLayers(GUILD_LAYERS.reduce((acc, layer) => ({ ...acc, [layer]: false }), {}));
  };

  return (
    <div className="min-h-screen p-6 lg:p-8">
      {/* Header */}
      <header className="mb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 shadow-lg shadow-violet-500/20">
            <Move3D className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">3D Design Studio</h1>
            <p className="text-sm text-slate-400">
              Interactive guild visualization with layer controls
            </p>
          </div>
        </div>
      </header>

      {/* Plant Selector */}
      <Card className="mb-6 border-slate-700 bg-slate-900/50">
        <CardContent className="p-4">
          <div className="flex flex-wrap items-end gap-4">
            <div className="flex-1 min-w-[200px]">
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Central Plant
              </label>
              <select
                value={centralPlant}
                onChange={(e) => setCentralPlant(e.target.value)}
                className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2.5 text-sm text-slate-200 focus:border-[var(--terravive-green)] focus:outline-none focus:ring-2 focus:ring-[var(--terravive-green)]/20"
              >
                <option value="">Select a central plant to build guild...</option>
                {centralOptions.map((p) => (
                  <option key={p.commonName} value={p.commonName}>
                    {p.commonName} — {p.layer}
                  </option>
                ))}
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex rounded-lg border border-slate-700 p-1">
              <button
                onClick={() => setViewMode("3d")}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  viewMode === "3d" ? "bg-violet-500 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                <Box className="h-3.5 w-3.5" />
                3D
              </button>
              <button
                onClick={() => setViewMode("split")}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  viewMode === "split" ? "bg-violet-500 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Split
              </button>
              <button
                onClick={() => setViewMode("2d")}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  viewMode === "2d" ? "bg-violet-500 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                <Grid3X3 className="h-3.5 w-3.5" />
                2D
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {guild ? (
        <>
          {/* Stats Bar */}
          {stats && (
            <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
              <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4 text-center">
                <div className="text-2xl font-bold text-[var(--terravive-green)]">{stats.plantCount}</div>
                <div className="text-xs text-slate-500">Plants</div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4 text-center">
                <div className="text-2xl font-bold text-emerald-400">{stats.layerCount}</div>
                <div className="text-xs text-slate-500">Layers</div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4 text-center">
                <div className="text-2xl font-bold text-sky-400">{stats.carbonSequestrationLbsYear}</div>
                <div className="text-xs text-slate-500">Carbon (lbs/yr)</div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4 text-center">
                <div className="text-2xl font-bold text-amber-400">{stats.nitrogenFixationLbsYear}</div>
                <div className="text-xs text-slate-500">N-fix (lbs/yr)</div>
              </div>
              <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4 text-center">
                <div className="text-2xl font-bold text-violet-400">{stats.biodiversityScore}</div>
                <div className="text-xs text-slate-500">Biodiversity</div>
              </div>
            </div>
          )}

          {/* Main Content */}
          <div className="grid gap-6 lg:grid-cols-4">
            {/* Visualization Area */}
            <div className={viewMode === "split" ? "lg:col-span-2" : "lg:col-span-3"}>
              {(viewMode === "3d" || viewMode === "split") && (
                <div className="mb-4">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-white">3D Isometric View</h3>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setRotation((r) => r - 15)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-700 hover:text-white transition"
                        title="Rotate Left"
                      >
                        <RotateCcw className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setZoom((z) => Math.min(z + 0.1, 1.2))}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-700 hover:text-white transition"
                        title="Zoom In"
                      >
                        <ZoomIn className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setZoom((z) => Math.max(z - 0.1, 0.5))}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-700 hover:text-white transition"
                        title="Zoom Out"
                      >
                        <ZoomOut className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => {
                          setRotation(-45);
                          setZoom(0.8);
                        }}
                        className="rounded-lg px-2 py-1.5 text-xs text-slate-400 hover:bg-slate-700 hover:text-white transition"
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                  <IsometricGuildView
                    guild={guild}
                    visibleLayers={visibleLayers}
                    rotation={rotation}
                    zoom={zoom}
                  />
                </div>
              )}

              {(viewMode === "2d" || viewMode === "split") && (
                <div>
                  <h3 className="mb-2 text-sm font-semibold text-white">2D Plan View</h3>
                  <PlanView guild={guild} visibleLayers={visibleLayers} />
                </div>
              )}
            </div>

            {/* Side Panel */}
            <div className={viewMode === "split" ? "lg:col-span-2" : "lg:col-span-1"}>
              <Card className="border-slate-700 bg-slate-900/50">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-violet-400" />
                    <h3 className="font-semibold text-white">Layer Controls</h3>
                  </div>
                </CardHeader>
                <CardContent>
                  <LayerControls
                    visibleLayers={visibleLayers}
                    toggleLayer={toggleLayer}
                    showAll={showAllLayers}
                    hideAll={hideAllLayers}
                  />
                </CardContent>
              </Card>

              {/* Plant List */}
              <Card className="mt-4 border-slate-700 bg-slate-900/50">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Leaf className="h-4 w-4 text-emerald-400" />
                      <h3 className="font-semibold text-white">Plant List</h3>
                    </div>
                    <ExportPlantListButton guild={guild} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="max-h-[300px] overflow-y-auto space-y-1 pr-2">
                    {guild.plants.map((plant) => {
                      const config = LAYER_HEIGHTS[plant.layer];
                      const Icon = getPlantIcon(plant.layer);
                      return (
                        <div
                          key={plant.commonName}
                          className={`flex items-center gap-2 rounded-lg px-2 py-1.5 transition ${
                            visibleLayers[plant.layer]
                              ? "bg-slate-800/50"
                              : "opacity-40"
                          }`}
                        >
                          <div
                            className="h-5 w-5 rounded flex items-center justify-center"
                            style={{ backgroundColor: config.color }}
                          >
                            <Icon className="h-3 w-3 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-white truncate">{plant.commonName}</p>
                            <p className="text-[10px] text-slate-500 truncate italic">{plant.botanicalName}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </>
      ) : (
        /* Empty State */
        <Card className="border-slate-700/60 bg-slate-900/30">
          <CardContent className="py-16 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-purple-500/20">
              <Move3D className="h-10 w-10 text-violet-400" />
            </div>
            <h3 className="text-lg font-semibold text-white">Select a Central Plant</h3>
            <p className="mt-2 max-w-md mx-auto text-sm text-slate-500">
              Choose a central plant from the dropdown above to generate an interactive 3D guild visualization with companion plants arranged by vertical layers.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {centralOptions.slice(0, 4).map((plant) => (
                <button
                  key={plant.commonName}
                  onClick={() => setCentralPlant(plant.commonName)}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-2 text-xs text-slate-300 transition hover:border-violet-500/50 hover:bg-slate-800"
                >
                  <TreeDeciduous className="h-3.5 w-3.5 text-emerald-500" />
                  {plant.commonName}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
