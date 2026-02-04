export type PlantType =
  | "Tree"
  | "Shrub"
  | "Perennial"
  | "Ornamental Grass"
  | "Groundcover"
  | "Edible Ornamental"
  | "Edible Shrub"
  | "Edible Groundcover"
  | "Annual";

export type GrowthRate = "Fast" | "Medium" | "Slow";
export type WaterNeeds = "Low" | "Medium" | "High";
export type MaintenanceLevel = "Low" | "Medium" | "High";
export type BiodiversityValue = "Low" | "Medium" | "High" | "Very High";
export type DroughtTolerance = "Low" | "Medium" | "High" | "Very High";

export interface Plant {
  id: number;
  commonName: string;
  scientificName: string;
  type: PlantType;
  matureHeightFt: number;
  matureSpreadFt: number;
  growthRate: GrowthRate;
  climateZones: string[];
  waterNeeds: WaterNeeds;
  sunExposure: string;
  soilType: string[];
  maintenanceLevel: MaintenanceLevel;
  ecologicalBenefits: string[];
  therapeuticScore: number;
  biodiversityValue: BiodiversityValue;
  installationCost: number;
  annualMaintenanceCost: number;
  survivorshipRate5yr: number;
  nativeRegions: string[];
  fallColor: string;
  flowering: boolean;
  droughtTolerance: DroughtTolerance;
  edibleParts?: string[];
  harvestSeason?: string;
  ornamentalValue?: string;
}
