import type { Guild, GuildPlant } from "@/lib/types/guild";

export const GUILD_LAYERS: GuildPlant["layer"][] = [
  "Canopy Layer (40-100+ ft)",
  "Overstory (20-40 ft)",
  "Midstory (8-20 ft)",
  "Shrub Layer (3-8 ft)",
  "Herbaceous Layer (1-3 ft)",
  "Ground Cover (<1 ft)",
  "Vine/Climber Layer (vertical)",
  "Root/Tuber Layer (underground)",
];

const CANOPY = "Canopy Layer (40-100+ ft)" as const;
const OVERSTORY = "Overstory (20-40 ft)" as const;
const MIDSTORY = "Midstory (8-20 ft)" as const;
const SHRUB = "Shrub Layer (3-8 ft)" as const;
const HERBACEOUS = "Herbaceous Layer (1-3 ft)" as const;
const GROUND = "Ground Cover (<1 ft)" as const;
const VINE = "Vine/Climber Layer (vertical)" as const;
const ROOT = "Root/Tuber Layer (underground)" as const;

export const GUILD_PLANTS: GuildPlant[] = [
  { commonName: "White Oak", botanicalName: "Quercus alba", layer: CANOPY, rootDepth: "Deep (36-72 inches)", edibleParts: [], edibleYieldLbsYear: 0, carbonSequestrationLbsYear: 48, nitrogenFixationLbsYear: 0, pollinatorValue: 5, wildlifeValue: 10, waterNeeds: "Moderate", droughtTolerance: 6, climateZones: ["3","4","5","6","7","8","9"], companionRoles: ["Shade Provider", "Wildlife Habitat"], companionsWellWith: ["serviceberry", "hazelnut", "violet"], aestheticValue: "Majestic canopy. Red-purple fall color.", culturalSignificance: "Keystone species. Supports hundreds of insect species." },
  { commonName: "Pawpaw", botanicalName: "Asimina triloba", layer: OVERSTORY, rootDepth: "Moderate (12-36 inches)", edibleParts: ["Fruit"], edibleYieldLbsYear: 25, carbonSequestrationLbsYear: 35, nitrogenFixationLbsYear: 0, pollinatorValue: 7, wildlifeValue: 8, waterNeeds: "Moderate to High", droughtTolerance: 4, climateZones: ["5","6","7","8","9"], companionRoles: ["Shade Provider", "Pollinator Attractor"], companionsWellWith: ["serviceberry", "hazelnut", "elderberry"], aestheticValue: "Large tropical-looking leaves. Maroon flowers in spring.", culturalSignificance: "Traditional Indigenous fruit. Appalachian banana." },
  { commonName: "Serviceberry", botanicalName: "Amelanchier spp.", layer: OVERSTORY, rootDepth: "Moderate (12-36 inches)", edibleParts: ["Fruit"], edibleYieldLbsYear: 15, carbonSequestrationLbsYear: 28, nitrogenFixationLbsYear: 0, pollinatorValue: 9, wildlifeValue: 10, waterNeeds: "Moderate", droughtTolerance: 6, climateZones: ["3","4","5","6","7","8"], companionRoles: ["Pollinator Attractor", "Beneficial Insect Host"], companionsWellWith: ["pawpaw", "hazelnut", "blueberry"], aestheticValue: "White cloud-like flowers in early spring. Brilliant fall color.", culturalSignificance: "Important Indigenous food source." },
  { commonName: "American Elderberry", botanicalName: "Sambucus canadensis", layer: MIDSTORY, rootDepth: "Shallow (0-12 inches)", edibleParts: ["Flowers", "Berries"], edibleYieldLbsYear: 20, carbonSequestrationLbsYear: 18, nitrogenFixationLbsYear: 0, pollinatorValue: 10, wildlifeValue: 10, waterNeeds: "Moderate to High", droughtTolerance: 5, climateZones: ["3","4","5","6","7","8","9"], companionRoles: ["Pollinator Attractor", "Dynamic Accumulator"], companionsWellWith: ["pawpaw", "serviceberry", "comfrey"], aestheticValue: "Large white flower heads. Deep purple berry clusters.", culturalSignificance: "Pan-cultural medicine plant." },
  { commonName: "American Hazelnut", botanicalName: "Corylus americana", layer: SHRUB, rootDepth: "Moderate (12-36 inches)", edibleParts: ["Nuts"], edibleYieldLbsYear: 10, carbonSequestrationLbsYear: 12, nitrogenFixationLbsYear: 0, pollinatorValue: 6, wildlifeValue: 10, waterNeeds: "Moderate", droughtTolerance: 7, climateZones: ["4","5","6","7","8"], companionRoles: ["Wind Break", "Wildlife Food"], companionsWellWith: ["pawpaw", "serviceberry", "comfrey"], aestheticValue: "Catkins in early spring. Yellow fall color.", culturalSignificance: "Native nut crop." },
  { commonName: "Comfrey", botanicalName: "Symphytum officinale", layer: HERBACEOUS, rootDepth: "Deep (36-72 inches)", edibleParts: [], edibleYieldLbsYear: 0, carbonSequestrationLbsYear: 5, nitrogenFixationLbsYear: 0, pollinatorValue: 8, wildlifeValue: 5, waterNeeds: "Moderate", droughtTolerance: 6, climateZones: ["4","5","6","7","8"], companionRoles: ["Dynamic Accumulator", "Mulch Producer"], companionsWellWith: ["fruit trees", "elderberry", "yarrow"], aestheticValue: "Large hairy leaves, bell flowers.", culturalSignificance: "Traditional medicinal herb." },
  { commonName: "Violet", botanicalName: "Viola sororia", layer: GROUND, rootDepth: "Shallow (0-12 inches)", edibleParts: ["Flowers", "Leaves"], edibleYieldLbsYear: 0, carbonSequestrationLbsYear: 1, nitrogenFixationLbsYear: 0, pollinatorValue: 7, wildlifeValue: 6, waterNeeds: "Moderate", droughtTolerance: 5, climateZones: ["3","4","5","6","7","8"], companionRoles: ["Ground Cover", "Pollinator Attractor"], companionsWellWith: ["pawpaw", "understory trees"], aestheticValue: "Purple spring flowers, heart-shaped leaves.", culturalSignificance: "Native ground cover." },
  { commonName: "American Groundnut", botanicalName: "Apios americana", layer: VINE, rootDepth: "Root/Tuber (underground)", edibleParts: ["Tubers", "Flowers"], edibleYieldLbsYear: 8, carbonSequestrationLbsYear: 3, nitrogenFixationLbsYear: 5, pollinatorValue: 8, wildlifeValue: 6, waterNeeds: "Moderate", droughtTolerance: 5, climateZones: ["3","4","5","6","7","8","9"], companionRoles: ["Nitrogen Fixer", "Edible Vine"], companionsWellWith: ["pawpaw", "serviceberry", "elderberry"], aestheticValue: "Fragrant purple flowers. Climbs trees.", culturalSignificance: "Indigenous food source." },
  { commonName: "Sunchoke", botanicalName: "Helianthus tuberosus", layer: ROOT, rootDepth: "Root/Tuber (underground)", edibleParts: ["Tubers"], edibleYieldLbsYear: 15, carbonSequestrationLbsYear: 4, nitrogenFixationLbsYear: 0, pollinatorValue: 9, wildlifeValue: 5, waterNeeds: "Moderate", droughtTolerance: 7, climateZones: ["3","4","5","6","7","8","9"], companionRoles: ["Dynamic Accumulator", "Edible Root"], companionsWellWith: ["comfrey", "elderberry", "grasses"], aestheticValue: "Tall yellow sunflowers in fall.", culturalSignificance: "Native perennial food crop." },
];

export function getGuildPlantsByLayer(layer: GuildPlant["layer"]): GuildPlant[] {
  return GUILD_PLANTS.filter((p) => p.layer === layer);
}

export interface GuildStats {
  carbonSequestrationLbsYear: number;
  nitrogenFixationLbsYear: number;
  biodiversityScore: number;
  layerCount: number;
  plantCount: number;
}

export function calculateGuildStats(plants: GuildPlant[]): GuildStats {
  const carbon = plants.reduce((s, p) => s + p.carbonSequestrationLbsYear, 0);
  const nitrogen = plants.reduce((s, p) => s + p.nitrogenFixationLbsYear, 0);
  const layers = new Set(plants.map((p) => p.layer)).size;
  const pollinatorAvg = plants.length ? plants.reduce((s, p) => s + p.pollinatorValue, 0) / plants.length : 0;
  const wildlifeAvg = plants.length ? plants.reduce((s, p) => s + p.wildlifeValue, 0) / plants.length : 0;
  const biodiversityScore = Math.round(
    Math.min(100, (layers / 8) * 30 + pollinatorAvg * 4 + wildlifeAvg * 3)
  );
  return {
    carbonSequestrationLbsYear: carbon,
    nitrogenFixationLbsYear: nitrogen,
    biodiversityScore,
    layerCount: layers,
    plantCount: plants.length,
  };
}

function normalizeName(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "");
}

/** Get companion plants suggested for a central plant (by common name). */
export function getCompanionSuggestions(centralPlantCommonName: string): GuildPlant[] {
  const key = normalizeName(centralPlantCommonName);
  const central = GUILD_PLANTS.find((p) => normalizeName(p.commonName) === key);
  if (!central) return [];
  const companionNames = new Set(central.companionsWellWith);
  const suggested = GUILD_PLANTS.filter((p) => {
    const name = normalizeName(p.commonName);
    if (name === key) return false;
    if (companionNames.has(name)) return true;
    return p.companionsWellWith.some((c) => normalizeName(c) === key);
  });
  const byLayer = GUILD_LAYERS.map((layer) => suggested.filter((p) => p.layer === layer)).flat();
  return byLayer.length ? byLayer : suggested;
}

/** Build a dynamic guild around a central plant. */
export function buildGuildAroundCentral(centralPlantCommonName: string): Guild {
  const central = GUILD_PLANTS.find((p) => normalizeName(p.commonName) === normalizeName(centralPlantCommonName));
  const companions = central ? getCompanionSuggestions(centralPlantCommonName) : [];
  const plants = central ? [central, ...companions] : companions;
  const stats = calculateGuildStats(plants);
  return {
    id: `guild-${normalizeName(centralPlantCommonName)}`,
    name: central ? `${central.commonName} Guild` : "Companion Guild",
    plants,
    biodiversityScore: stats.biodiversityScore,
    carbonSequestrationLbsYear: stats.carbonSequestrationLbsYear,
    establishmentYears: central ? 3 : 2,
  };
}

export function getCentralPlantOptions(): GuildPlant[] {
  return GUILD_PLANTS.filter((p) =>
    ["Overstory (20-40 ft)", "Midstory (8-20 ft)", "Shrub Layer (3-8 ft)", "Canopy Layer (40-100+ ft)"].includes(p.layer)
  );
}

export function getSampleGuilds(): Guild[] {
  return [
    {
      id: "temperate-food-forest",
      name: "Temperate Food Forest Guild",
      plants: GUILD_PLANTS,
      biodiversityScore: calculateGuildStats(GUILD_PLANTS).biodiversityScore,
      carbonSequestrationLbsYear: calculateGuildStats(GUILD_PLANTS).carbonSequestrationLbsYear,
      establishmentYears: 3,
    },
    {
      id: "pollinator-meadow",
      name: "Pollinator Meadow Guild",
      plants: GUILD_PLANTS.filter((p) => p.layer === HERBACEOUS || p.layer === GROUND),
      biodiversityScore: 92,
      carbonSequestrationLbsYear: 15,
      establishmentYears: 2,
    },
    ...getCentralPlantOptions().slice(0, 3).map((p) => buildGuildAroundCentral(p.commonName)),
  ];
}
