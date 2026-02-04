export type GuildLayer =
  | "Canopy Layer (40-100+ ft)"
  | "Overstory (20-40 ft)"
  | "Midstory (8-20 ft)"
  | "Shrub Layer (3-8 ft)"
  | "Herbaceous Layer (1-3 ft)"
  | "Ground Cover (<1 ft)"
  | "Root/Tuber Layer (underground)"
  | "Vine/Climber Layer (vertical)";

export interface GuildPlant {
  commonName: string;
  botanicalName: string;
  layer: GuildLayer;
  rootDepth: string;
  edibleParts: string[];
  edibleYieldLbsYear: number;
  carbonSequestrationLbsYear: number;
  nitrogenFixationLbsYear: number;
  pollinatorValue: number;
  wildlifeValue: number;
  waterNeeds: string;
  droughtTolerance: number;
  climateZones: string[];
  companionRoles: string[];
  companionsWellWith: string[];
  aestheticValue: string;
  culturalSignificance: string;
}

export interface Guild {
  id: string;
  name: string;
  plants: GuildPlant[];
  biodiversityScore: number;
  carbonSequestrationLbsYear: number;
  establishmentYears: number;
}
