import type { Plant } from "@/lib/types/plant";

function toPlant(p: {
  id: number;
  common_name: string;
  scientific_name: string;
  type: string;
  mature_height_ft: number;
  mature_spread_ft: number;
  growth_rate: string;
  climate_zones: string[];
  water_needs: string;
  sun_exposure: string;
  soil_type: string[];
  maintenance_level: string;
  ecological_benefits: string[];
  therapeutic_score: number;
  biodiversity_value: string;
  installation_cost: number;
  annual_maintenance_cost: number;
  survivorship_rate_5yr: number;
  native_regions: string[];
  fall_color: string;
  flowering: boolean;
  drought_tolerance: string;
  edible_parts?: string[];
  harvest_season?: string;
  ornamental_value?: string;
}): Plant {
  return {
    id: p.id,
    commonName: p.common_name,
    scientificName: p.scientific_name,
    type: p.type as Plant["type"],
    matureHeightFt: p.mature_height_ft,
    matureSpreadFt: p.mature_spread_ft,
    growthRate: p.growth_rate as Plant["growthRate"],
    climateZones: p.climate_zones,
    waterNeeds: p.water_needs as Plant["waterNeeds"],
    sunExposure: p.sun_exposure,
    soilType: p.soil_type,
    maintenanceLevel: p.maintenance_level as Plant["maintenanceLevel"],
    ecologicalBenefits: p.ecological_benefits,
    therapeuticScore: p.therapeutic_score,
    biodiversityValue: p.biodiversity_value as Plant["biodiversityValue"],
    installationCost: p.installation_cost,
    annualMaintenanceCost: p.annual_maintenance_cost,
    survivorshipRate5yr: p.survivorship_rate_5yr,
    nativeRegions: p.native_regions,
    fallColor: p.fall_color,
    flowering: p.flowering,
    droughtTolerance: p.drought_tolerance as Plant["droughtTolerance"],
    ...(p.edible_parts && { edibleParts: p.edible_parts }),
    ...(p.harvest_season && { harvestSeason: p.harvest_season }),
    ...(p.ornamental_value && { ornamentalValue: p.ornamental_value }),
  };
}

const RAW_PLANTS = [
  { id: 1, common_name: "Red Maple", scientific_name: "Acer rubrum", type: "Tree", mature_height_ft: 60, mature_spread_ft: 40, growth_rate: "Fast", climate_zones: ["4","5","6","7","8","9"], water_needs: "Medium", sun_exposure: "Full Sun to Partial Shade", soil_type: ["Clay","Loam","Sandy"], maintenance_level: "Low", ecological_benefits: ["Carbon Sequestration","Wildlife Habitat","Erosion Control"], therapeutic_score: 8, biodiversity_value: "High", installation_cost: 850, annual_maintenance_cost: 45, survivorship_rate_5yr: 0.92, native_regions: ["Eastern North America"], fall_color: "Red/Orange", flowering: false, drought_tolerance: "Medium" },
  { id: 2, common_name: "Eastern Redbud", scientific_name: "Cercis canadensis", type: "Tree", mature_height_ft: 30, mature_spread_ft: 35, growth_rate: "Medium", climate_zones: ["4","5","6","7","8","9"], water_needs: "Medium", sun_exposure: "Full Sun to Partial Shade", soil_type: ["Clay","Loam"], maintenance_level: "Low", ecological_benefits: ["Pollinator Support","Wildlife Habitat"], therapeutic_score: 9, biodiversity_value: "High", installation_cost: 450, annual_maintenance_cost: 30, survivorship_rate_5yr: 0.88, native_regions: ["Eastern North America"], fall_color: "Yellow", flowering: true, drought_tolerance: "High" },
  { id: 3, common_name: "Lavender", scientific_name: "Lavandula angustifolia", type: "Shrub", mature_height_ft: 2, mature_spread_ft: 3, growth_rate: "Medium", climate_zones: ["5","6","7","8","9"], water_needs: "Low", sun_exposure: "Full Sun", soil_type: ["Sandy","Loam"], maintenance_level: "Low", ecological_benefits: ["Pollinator Support","Aromatherapy"], therapeutic_score: 10, biodiversity_value: "Medium", installation_cost: 18, annual_maintenance_cost: 8, survivorship_rate_5yr: 0.85, native_regions: ["Mediterranean"], fall_color: "None", flowering: true, drought_tolerance: "High" },
  { id: 4, common_name: "Black-Eyed Susan", scientific_name: "Rudbeckia hirta", type: "Perennial", mature_height_ft: 3, mature_spread_ft: 2, growth_rate: "Fast", climate_zones: ["3","4","5","6","7","8","9"], water_needs: "Low", sun_exposure: "Full Sun", soil_type: ["Clay","Loam","Sandy"], maintenance_level: "Low", ecological_benefits: ["Pollinator Support","Wildlife Habitat","Native Plant"], therapeutic_score: 8, biodiversity_value: "High", installation_cost: 12, annual_maintenance_cost: 5, survivorship_rate_5yr: 0.9, native_regions: ["North America"], fall_color: "None", flowering: true, drought_tolerance: "High" },
  { id: 5, common_name: "Japanese Maple", scientific_name: "Acer palmatum", type: "Tree", mature_height_ft: 25, mature_spread_ft: 25, growth_rate: "Slow", climate_zones: ["5","6","7","8"], water_needs: "Medium", sun_exposure: "Partial Shade", soil_type: ["Loam"], maintenance_level: "Medium", ecological_benefits: ["Wildlife Habitat","Aesthetic Value"], therapeutic_score: 10, biodiversity_value: "Medium", installation_cost: 1200, annual_maintenance_cost: 75, survivorship_rate_5yr: 0.82, native_regions: ["Japan","Korea","China"], fall_color: "Red/Purple", flowering: false, drought_tolerance: "Low" },
  { id: 6, common_name: "Switchgrass", scientific_name: "Panicum virgatum", type: "Ornamental Grass", mature_height_ft: 5, mature_spread_ft: 3, growth_rate: "Fast", climate_zones: ["4","5","6","7","8","9"], water_needs: "Low", sun_exposure: "Full Sun", soil_type: ["Clay","Loam","Sandy"], maintenance_level: "Low", ecological_benefits: ["Erosion Control","Wildlife Habitat","Carbon Sequestration","Native Plant"], therapeutic_score: 6, biodiversity_value: "High", installation_cost: 15, annual_maintenance_cost: 10, survivorship_rate_5yr: 0.95, native_regions: ["North America"], fall_color: "Yellow/Bronze", flowering: false, drought_tolerance: "High" },
  { id: 7, common_name: "White Oak", scientific_name: "Quercus alba", type: "Tree", mature_height_ft: 80, mature_spread_ft: 80, growth_rate: "Slow", climate_zones: ["3","4","5","6","7","8","9"], water_needs: "Medium", sun_exposure: "Full Sun", soil_type: ["Loam","Clay"], maintenance_level: "Low", ecological_benefits: ["Carbon Sequestration","Wildlife Habitat","Erosion Control","Native Plant"], therapeutic_score: 9, biodiversity_value: "Very High", installation_cost: 1500, annual_maintenance_cost: 60, survivorship_rate_5yr: 0.88, native_regions: ["Eastern North America"], fall_color: "Red/Purple", flowering: false, drought_tolerance: "Medium" },
  { id: 8, common_name: "Coneflower", scientific_name: "Echinacea purpurea", type: "Perennial", mature_height_ft: 4, mature_spread_ft: 2, growth_rate: "Medium", climate_zones: ["3","4","5","6","7","8","9"], water_needs: "Low", sun_exposure: "Full Sun to Partial Shade", soil_type: ["Loam","Sandy"], maintenance_level: "Low", ecological_benefits: ["Pollinator Support","Medicinal","Wildlife Habitat","Native Plant"], therapeutic_score: 9, biodiversity_value: "High", installation_cost: 14, annual_maintenance_cost: 6, survivorship_rate_5yr: 0.88, native_regions: ["Eastern North America"], fall_color: "None", flowering: true, drought_tolerance: "High" },
  { id: 9, common_name: "Blue Fescue", scientific_name: "Festuca glauca", type: "Ornamental Grass", mature_height_ft: 1, mature_spread_ft: 1, growth_rate: "Medium", climate_zones: ["4","5","6","7","8"], water_needs: "Low", sun_exposure: "Full Sun", soil_type: ["Sandy","Loam"], maintenance_level: "Low", ecological_benefits: ["Erosion Control","Aesthetic Value"], therapeutic_score: 7, biodiversity_value: "Low", installation_cost: 10, annual_maintenance_cost: 5, survivorship_rate_5yr: 0.82, native_regions: ["Europe"], fall_color: "None", flowering: false, drought_tolerance: "High" },
  { id: 10, common_name: "Butterfly Bush", scientific_name: "Buddleja davidii", type: "Shrub", mature_height_ft: 10, mature_spread_ft: 10, growth_rate: "Fast", climate_zones: ["5","6","7","8","9"], water_needs: "Medium", sun_exposure: "Full Sun", soil_type: ["Loam","Sandy"], maintenance_level: "Medium", ecological_benefits: ["Pollinator Support","Butterfly Attraction"], therapeutic_score: 8, biodiversity_value: "Medium", installation_cost: 35, annual_maintenance_cost: 20, survivorship_rate_5yr: 0.9, native_regions: ["China"], fall_color: "None", flowering: true, drought_tolerance: "Medium" },
  { id: 11, common_name: "River Birch", scientific_name: "Betula nigra", type: "Tree", mature_height_ft: 50, mature_spread_ft: 40, growth_rate: "Fast", climate_zones: ["4","5","6","7","8","9"], water_needs: "High", sun_exposure: "Full Sun to Partial Shade", soil_type: ["Clay","Loam"], maintenance_level: "Low", ecological_benefits: ["Wildlife Habitat","Erosion Control","Native Plant"], therapeutic_score: 8, biodiversity_value: "High", installation_cost: 750, annual_maintenance_cost: 40, survivorship_rate_5yr: 0.9, native_regions: ["Eastern North America"], fall_color: "Yellow", flowering: false, drought_tolerance: "Low" },
  { id: 12, common_name: "Hydrangea", scientific_name: "Hydrangea macrophylla", type: "Shrub", mature_height_ft: 6, mature_spread_ft: 6, growth_rate: "Medium", climate_zones: ["5","6","7","8","9"], water_needs: "High", sun_exposure: "Partial Shade", soil_type: ["Loam"], maintenance_level: "Medium", ecological_benefits: ["Aesthetic Value","Pollinator Support"], therapeutic_score: 9, biodiversity_value: "Medium", installation_cost: 45, annual_maintenance_cost: 25, survivorship_rate_5yr: 0.85, native_regions: ["Japan"], fall_color: "None", flowering: true, drought_tolerance: "Low" },
  { id: 13, common_name: "Native Milkweed", scientific_name: "Asclepias tuberosa", type: "Perennial", mature_height_ft: 2, mature_spread_ft: 2, growth_rate: "Medium", climate_zones: ["3","4","5","6","7","8","9"], water_needs: "Low", sun_exposure: "Full Sun", soil_type: ["Sandy","Loam"], maintenance_level: "Low", ecological_benefits: ["Monarch Butterfly Host","Pollinator Support","Native Plant"], therapeutic_score: 8, biodiversity_value: "Very High", installation_cost: 16, annual_maintenance_cost: 5, survivorship_rate_5yr: 0.85, native_regions: ["North America"], fall_color: "None", flowering: true, drought_tolerance: "High" },
  { id: 14, common_name: "Colorado Blue Spruce", scientific_name: "Picea pungens", type: "Tree", mature_height_ft: 60, mature_spread_ft: 20, growth_rate: "Medium", climate_zones: ["2","3","4","5","6","7"], water_needs: "Medium", sun_exposure: "Full Sun", soil_type: ["Loam","Clay"], maintenance_level: "Low", ecological_benefits: ["Wildlife Habitat","Windbreak","Evergreen Screen"], therapeutic_score: 7, biodiversity_value: "Medium", installation_cost: 950, annual_maintenance_cost: 35, survivorship_rate_5yr: 0.85, native_regions: ["Rocky Mountains"], fall_color: "Evergreen", flowering: false, drought_tolerance: "Medium" },
  { id: 15, common_name: "Sedum", scientific_name: "Sedum spectabile", type: "Perennial", mature_height_ft: 2, mature_spread_ft: 2, growth_rate: "Slow", climate_zones: ["3","4","5","6","7","8","9"], water_needs: "Low", sun_exposure: "Full Sun", soil_type: ["Sandy","Rocky"], maintenance_level: "Low", ecological_benefits: ["Pollinator Support","Green Roof Compatible","Drought Resistant"], therapeutic_score: 6, biodiversity_value: "Medium", installation_cost: 10, annual_maintenance_cost: 3, survivorship_rate_5yr: 0.95, native_regions: ["Asia"], fall_color: "None", flowering: true, drought_tolerance: "Very High" },
  { id: 16, common_name: "Serviceberry", scientific_name: "Amelanchier canadensis", type: "Tree", mature_height_ft: 25, mature_spread_ft: 20, growth_rate: "Medium", climate_zones: ["3","4","5","6","7","8"], water_needs: "Medium", sun_exposure: "Full Sun to Partial Shade", soil_type: ["Loam","Sandy"], maintenance_level: "Low", ecological_benefits: ["Edible Fruit","Wildlife Food Source","Pollinator Support","Native Plant"], therapeutic_score: 9, biodiversity_value: "Very High", installation_cost: 550, annual_maintenance_cost: 35, survivorship_rate_5yr: 0.9, native_regions: ["Eastern North America"], fall_color: "Orange/Red", flowering: true, drought_tolerance: "Medium" },
  { id: 17, common_name: "Highbush Blueberry", scientific_name: "Vaccinium corymbosum", type: "Edible Shrub", mature_height_ft: 6, mature_spread_ft: 4, growth_rate: "Medium", climate_zones: ["3","4","5","6","7"], water_needs: "Medium", sun_exposure: "Full Sun to Partial Shade", soil_type: ["Loam","Sandy"], maintenance_level: "Low", ecological_benefits: ["Edible Berries","Wildlife Food","Pollinator Support","Native Plant"], therapeutic_score: 9, biodiversity_value: "Very High", installation_cost: 35, annual_maintenance_cost: 15, survivorship_rate_5yr: 0.9, native_regions: ["Eastern North America"], fall_color: "Red/Orange", flowering: true, drought_tolerance: "Low", edible_parts: ["berries"], harvest_season: "Summer", ornamental_value: "White bell flowers, brilliant fall color" },
  { id: 18, common_name: "Native Bluestem", scientific_name: "Andropogon gerardii", type: "Ornamental Grass", mature_height_ft: 7, mature_spread_ft: 3, growth_rate: "Medium", climate_zones: ["3","4","5","6","7","8","9"], water_needs: "Low", sun_exposure: "Full Sun", soil_type: ["Clay","Loam","Sandy"], maintenance_level: "Low", ecological_benefits: ["Prairie Restoration","Wildlife Habitat","Erosion Control","Native Plant"], therapeutic_score: 7, biodiversity_value: "Very High", installation_cost: 12, annual_maintenance_cost: 5, survivorship_rate_5yr: 0.95, native_regions: ["North American Prairie"], fall_color: "Bronze/Purple", flowering: false, drought_tolerance: "Very High" },
  { id: 19, common_name: "Creeping Thyme", scientific_name: "Thymus serpyllum", type: "Groundcover", mature_height_ft: 0.25, mature_spread_ft: 2, growth_rate: "Medium", climate_zones: ["4","5","6","7","8","9"], water_needs: "Low", sun_exposure: "Full Sun", soil_type: ["Sandy","Rocky"], maintenance_level: "Low", ecological_benefits: ["Pollinator Support","Lawn Alternative","Aromatherapy"], therapeutic_score: 8, biodiversity_value: "Medium", installation_cost: 8, annual_maintenance_cost: 3, survivorship_rate_5yr: 0.88, native_regions: ["Europe"], fall_color: "None", flowering: true, drought_tolerance: "High" },
  { id: 20, common_name: "Rosemary", scientific_name: "Salvia rosmarinus", type: "Edible Shrub", mature_height_ft: 4, mature_spread_ft: 4, growth_rate: "Medium", climate_zones: ["8","9","10"], water_needs: "Low", sun_exposure: "Full Sun", soil_type: ["Sandy","Rocky"], maintenance_level: "Low", ecological_benefits: ["Culinary Herb","Pollinator Support","Pest Deterrent","Aromatherapy"], therapeutic_score: 10, biodiversity_value: "Medium", installation_cost: 12, annual_maintenance_cost: 8, survivorship_rate_5yr: 0.88, native_regions: ["Mediterranean"], fall_color: "Evergreen", flowering: true, drought_tolerance: "High", edible_parts: ["leaves","flowers"], harvest_season: "Year-round", ornamental_value: "Evergreen, fragrant, blue flowers" },
];

export const PLANT_DATABASE: Plant[] = RAW_PLANTS.map(toPlant);

export const CLIMATE_ZONES: Record<string, { name: string; minTemp: number; maxTemp: number; description: string }> = {
  "2": { name: "Zone 2", minTemp: -50, maxTemp: -40, description: "Very Cold" },
  "3": { name: "Zone 3", minTemp: -40, maxTemp: -30, description: "Cold" },
  "4": { name: "Zone 4", minTemp: -30, maxTemp: -20, description: "Cold" },
  "5": { name: "Zone 5", minTemp: -20, maxTemp: -10, description: "Moderate Cold" },
  "6": { name: "Zone 6", minTemp: -10, maxTemp: 0, description: "Moderate" },
  "7": { name: "Zone 7", minTemp: 0, maxTemp: 10, description: "Moderate Warm" },
  "8": { name: "Zone 8", minTemp: 10, maxTemp: 20, description: "Warm" },
  "9": { name: "Zone 9", minTemp: 20, maxTemp: 30, description: "Very Warm" },
  "10": { name: "Zone 10", minTemp: 30, maxTemp: 40, description: "Hot" },
};

export const NURSERIES = [
  { id: 1, name: "Heritage Oak Nursery", location: "Portland, OR", specialization: "Native Trees", leadTimeWeeks: 4 },
  { id: 2, name: "Prairie Moon Nursery", location: "Winona, MN", specialization: "Native Perennials & Grasses", leadTimeWeeks: 2 },
  { id: 3, name: "Monrovia Growers", location: "Azusa, CA", specialization: "Premium Shrubs", leadTimeWeeks: 3 },
  { id: 4, name: "Midwest Groundcovers", location: "St. Charles, IL", specialization: "Groundcovers & Perennials", leadTimeWeeks: 2 },
  { id: 5, name: "J. Frank Schmidt & Son", location: "Boring, OR", specialization: "Shade Trees", leadTimeWeeks: 6 },
  { id: 6, name: "North Creek Nurseries", location: "Landenberg, PA", specialization: "Native Plants", leadTimeWeeks: 3 },
];

export const MATERIALS = [
  { id: 1, name: "Mulch - Hardwood", unit: "cubic yard", price: 45, supplier: "Local Landscape Supply" },
  { id: 2, name: "Mulch - Pine Bark", unit: "cubic yard", price: 55, supplier: "Local Landscape Supply" },
  { id: 3, name: "Topsoil - Premium Blend", unit: "cubic yard", price: 38, supplier: "SoilWorks Inc." },
  { id: 4, name: "Compost - Organic", unit: "cubic yard", price: 65, supplier: "GreenCycle Organics" },
  { id: 5, name: "Pea Gravel", unit: "ton", price: 42, supplier: "Regional Aggregate" },
  { id: 6, name: "River Rock", unit: "ton", price: 85, supplier: "Regional Aggregate" },
  { id: 7, name: "Flagstone - Natural", unit: "sq ft", price: 8, supplier: "Stone Depot" },
  { id: 8, name: "Pavers - Concrete", unit: "sq ft", price: 5, supplier: "Belgard" },
  { id: 9, name: "Edging - Steel", unit: "linear ft", price: 4, supplier: "ProEdge" },
  { id: 10, name: "Irrigation Drip System", unit: "zone", price: 350, supplier: "Rainbird" },
];

export function getPlantsByType(type: Plant["type"]): Plant[] {
  return PLANT_DATABASE.filter((p) => p.type === type);
}

export function getPlantsByZone(zone: string): Plant[] {
  return PLANT_DATABASE.filter((p) => p.climateZones.includes(zone));
}

export function searchPlants(query: string): Plant[] {
  const q = query.toLowerCase();
  return PLANT_DATABASE.filter(
    (p) =>
      p.commonName.toLowerCase().includes(q) ||
      p.scientificName.toLowerCase().includes(q) ||
      p.ecologicalBenefits.some((b) => b.toLowerCase().includes(q))
  );
}

export function getPlantById(id: number): Plant | undefined {
  return PLANT_DATABASE.find((p) => p.id === id);
}

/** Beauty-Biodiversity Index: ecological 40%, aesthetic 30%, wildlife 20%, seasonal 10%. Returns 0-100. */
export function getBeautyBiodiversityScore(plant: Plant): number {
  const biodiversityScore = { Low: 25, Medium: 50, High: 75, "Very High": 100 }[plant.biodiversityValue] ?? 50;
  const aestheticScore = plant.therapeuticScore * 10; // 0-100
  const wildlifeScore = plant.ecologicalBenefits.some((b) =>
    /wildlife|pollinator|habitat|butterfly|bird/i.test(b)
  )
    ? 80
    : plant.ecologicalBenefits.length * 15;
  const seasonalScore =
    (plant.fallColor && plant.fallColor !== "None" && plant.fallColor !== "Evergreen" ? 30 : 0) +
    (plant.flowering ? 40 : 0) +
    (plant.ecologicalBenefits.some((b) => /native|restoration/i.test(b)) ? 30 : 0);
  const seasonal = Math.min(100, seasonalScore);
  return Math.round(
    0.4 * biodiversityScore + 0.3 * aestheticScore + 0.2 * Math.min(100, wildlifeScore) + 0.1 * seasonal
  );
}

const NATIVE_NA_REGIONS = [
  "North America",
  "Eastern North America",
  "North American Prairie",
  "Rocky Mountains",
];

export function isNorthAmericanNative(plant: Plant): boolean {
  return plant.nativeRegions.some((r) =>
    NATIVE_NA_REGIONS.some((na) => r.toLowerCase().includes(na.toLowerCase()))
  );
}

export function hasPollinatorSupport(plant: Plant): boolean {
  return plant.ecologicalBenefits.some((b) =>
    /pollinator|butterfly|bee|nectar|monarch/i.test(b)
  );
}

export type PlantSortOption =
  | "biodiversity"
  | "carbon"
  | "cost"
  | "survivorship"
  | "name"
  | "beautyBiodiversity";

export function sortPlants(plants: Plant[], sortBy: PlantSortOption): Plant[] {
  const copy = [...plants];
  switch (sortBy) {
    case "biodiversity": {
      const order = { Low: 0, Medium: 1, High: 2, "Very High": 3 };
      return copy.sort(
        (a, b) => (order[b.biodiversityValue] ?? 0) - (order[a.biodiversityValue] ?? 0)
      );
    }
    case "carbon":
      return copy.sort((a, b) => {
        const carbonA = a.ecologicalBenefits.includes("Carbon Sequestration") ? 1 : 0;
        const carbonB = b.ecologicalBenefits.includes("Carbon Sequestration") ? 1 : 0;
        if (carbonB !== carbonA) return carbonB - carbonA;
        return (b.matureHeightFt ?? 0) - (a.matureHeightFt ?? 0);
      });
    case "cost":
      return copy.sort((a, b) => a.installationCost - b.installationCost);
    case "survivorship":
      return copy.sort((a, b) => b.survivorshipRate5yr - a.survivorshipRate5yr);
    case "beautyBiodiversity":
      return copy.sort(
        (a, b) => getBeautyBiodiversityScore(b) - getBeautyBiodiversityScore(a)
      );
    case "name":
    default:
      return copy.sort((a, b) => a.commonName.localeCompare(b.commonName));
  }
}

export function filterPlantsByBenefit(plants: Plant[], benefit: string): Plant[] {
  if (!benefit) return plants;
  return plants.filter((p) =>
    p.ecologicalBenefits.some((b) => b.toLowerCase().includes(benefit.toLowerCase()))
  );
}

export function filterPlantsByDrought(plants: Plant[], minLevel: Plant["droughtTolerance"] | "any"): Plant[] {
  if (minLevel === "any") return plants;
  const order: Plant["droughtTolerance"][] = ["Low", "Medium", "High", "Very High"];
  const minIdx = order.indexOf(minLevel);
  return plants.filter((p) => order.indexOf(p.droughtTolerance) >= minIdx);
}

/** Site context for "Recommended for your site" — optional, from site store. */
export interface SiteContext {
  ecoregionId?: string;
  climateZones?: string[];
  sunExposure?: string;
  soilType?: string[];
  waterRegime?: string;
}

export function getRecommendedForSite(plants: Plant[], site: SiteContext | null): Plant[] {
  if (!site || (!site.climateZones?.length && !site.sunExposure && !site.soilType?.length)) return plants;
  return plants.filter((p) => {
    if (site.climateZones?.length && !p.climateZones.some((z) => site.climateZones!.includes(z))) return false;
    if (site.sunExposure) {
      const sun = site.sunExposure.toLowerCase();
      const plantSun = p.sunExposure.toLowerCase();
      if (sun.includes("full") && !plantSun.includes("full") && !plantSun.includes("partial")) return false;
      if (sun.includes("shade") && !plantSun.includes("shade") && !plantSun.includes("partial")) return false;
    }
    if (site.soilType?.length && !p.soilType.some((s) => site.soilType!.some((t) => s.toLowerCase().includes(t.toLowerCase())))) return false;
    if (site.waterRegime) {
      const w = site.waterRegime.toLowerCase();
      if (w.includes("dry") && p.waterNeeds === "High") return false;
      if (w.includes("wet") && p.waterNeeds === "Low") return false;
    }
    return true;
  });
}
