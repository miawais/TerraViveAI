/**
 * Container garden data: Thriller/Filler/Spiller methodology and seasonal recipes.
 */

export type ContainerRole = "Thriller" | "Filler" | "Spiller";
export type Season = "Spring" | "Summer" | "Fall" | "Winter";
export type ContainerStyle =
  | "Classic Elegance"
  | "Tropical Paradise"
  | "Cottage Garden"
  | "Modern Minimalist"
  | "Pollinator Haven"
  | "Edible Beauty"
  | "Shade Tolerant"
  | "Drought Smart"
  | "Fall/Winter Interest";

export interface ContainerPlant {
  name: string;
  scientificName: string;
  role: ContainerRole;
  bloomColor: string;
  heightInches: number;
  spreadInches: number;
  sunRequirement: string;
  waterNeeds: string;
  seasonalInterest: string[];
  quantity: number;
}

export interface ContainerDesign {
  id: string;
  name: string;
  style: ContainerStyle;
  season: Season;
  containerSize: string;
  sunExposure: string;
  plants: ContainerPlant[];
  colorPalette: string[];
  designNotes: string;
  maintenanceLevel: string;
  estimatedCost: number;
  waterFrequency: string;
}

export interface ContainerSizeInfo {
  diameter?: string;
  dimensions?: string;
  volumeGal: number;
  plants: number;
}

export const CONTAINER_SIZES: Record<string, ContainerSizeInfo> = {
  small: { diameter: "10-12 inches", volumeGal: 2, plants: 3 },
  medium: { diameter: "14-18 inches", volumeGal: 5, plants: 5 },
  large: { diameter: "20-24 inches", volumeGal: 10, plants: 7 },
  extra_large: { diameter: "26-36 inches", volumeGal: 20, plants: 12 },
  trough: { dimensions: "36-48 x 12-16 inches", volumeGal: 15, plants: 10 },
};

export const SEASONAL_CONTAINER_RECIPES: ContainerDesign[] = [
  {
    id: "spring_classic",
    name: "Spring Elegance",
    style: "Classic Elegance",
    season: "Spring",
    containerSize: "large",
    sunExposure: "Full Sun",
    plants: [
      {
        name: "Calliope Geranium",
        scientificName: "Pelargonium interspecific",
        role: "Thriller",
        bloomColor: "Red",
        heightInches: 18,
        spreadInches: 18,
        sunRequirement: "Full Sun",
        waterNeeds: "Medium",
        seasonalInterest: ["Spring", "Summer", "Fall"],
        quantity: 1,
      },
      {
        name: "Diamond Frost Euphorbia",
        scientificName: "Euphorbia hybrid",
        role: "Filler",
        bloomColor: "White",
        heightInches: 18,
        spreadInches: 24,
        sunRequirement: "Full Sun",
        waterNeeds: "Low",
        seasonalInterest: ["Spring", "Summer", "Fall"],
        quantity: 2,
      },
      {
        name: "Supertunia Vista Bubblegum",
        scientificName: "Petunia hybrid",
        role: "Spiller",
        bloomColor: "Pink",
        heightInches: 18,
        spreadInches: 36,
        sunRequirement: "Full Sun",
        waterNeeds: "Medium",
        seasonalInterest: ["Spring", "Summer", "Fall"],
        quantity: 2,
      },
    ],
    colorPalette: ["Red", "White", "Pink"],
    designNotes:
      "Classic red, white, and pink combination. Heat tolerant and long-blooming.",
    maintenanceLevel: "Low",
    estimatedCost: 45,
    waterFrequency: "Every 2-3 days",
  },
  {
    id: "summer_tropical",
    name: "Tropical Sunset",
    style: "Tropical Paradise",
    season: "Summer",
    containerSize: "extra_large",
    sunExposure: "Full Sun",
    plants: [
      {
        name: "Purple Fountain Grass",
        scientificName: "Pennisetum setaceum 'Rubrum'",
        role: "Thriller",
        bloomColor: "Burgundy",
        heightInches: 48,
        spreadInches: 36,
        sunRequirement: "Full Sun",
        waterNeeds: "Medium",
        seasonalInterest: ["Summer", "Fall"],
        quantity: 1,
      },
      {
        name: "ColorBlaze Coleus",
        scientificName: "Solenostemon hybrid",
        role: "Filler",
        bloomColor: "Red/Orange",
        heightInches: 24,
        spreadInches: 18,
        sunRequirement: "Full Sun to Part Shade",
        waterNeeds: "Medium",
        seasonalInterest: ["Summer", "Fall"],
        quantity: 3,
      },
      {
        name: "Sweet Caroline Sweet Potato Vine",
        scientificName: "Ipomoea batatas",
        role: "Spiller",
        bloomColor: "Chartreuse",
        heightInches: 6,
        spreadInches: 48,
        sunRequirement: "Full Sun",
        waterNeeds: "Medium",
        seasonalInterest: ["Summer", "Fall"],
        quantity: 2,
      },
    ],
    colorPalette: ["Burgundy", "Orange", "Chartreuse"],
    designNotes:
      "Bold tropical feel with dramatic texture and color contrast. Architectural interest.",
    maintenanceLevel: "Low",
    estimatedCost: 65,
    waterFrequency: "Daily in heat",
  },
  {
    id: "summer_pollinator",
    name: "Pollinator Paradise",
    style: "Pollinator Haven",
    season: "Summer",
    containerSize: "large",
    sunExposure: "Full Sun",
    plants: [
      {
        name: "Angelonia",
        scientificName: "Angelonia angustifolia",
        role: "Thriller",
        bloomColor: "Purple",
        heightInches: 24,
        spreadInches: 12,
        sunRequirement: "Full Sun",
        waterNeeds: "Low",
        seasonalInterest: ["Summer", "Fall"],
        quantity: 1,
      },
      {
        name: "Superbells Calibrachoa",
        scientificName: "Calibrachoa hybrid",
        role: "Filler",
        bloomColor: "Coral",
        heightInches: 9,
        spreadInches: 24,
        sunRequirement: "Full Sun",
        waterNeeds: "Medium",
        seasonalInterest: ["Spring", "Summer", "Fall"],
        quantity: 2,
      },
      {
        name: "Goldilocks Rocks Bidens",
        scientificName: "Bidens ferulifolia",
        role: "Spiller",
        bloomColor: "Yellow",
        heightInches: 12,
        spreadInches: 30,
        sunRequirement: "Full Sun",
        waterNeeds: "Medium",
        seasonalInterest: ["Spring", "Summer", "Fall"],
        quantity: 2,
      },
    ],
    colorPalette: ["Purple", "Coral", "Yellow"],
    designNotes:
      "Attracts butterflies, hummingbirds, and bees. Continuous nectar source all season.",
    maintenanceLevel: "Low",
    estimatedCost: 52,
    waterFrequency: "Every 2-3 days",
  },
  {
    id: "shade_elegant",
    name: "Shady Sophistication",
    style: "Shade Tolerant",
    season: "Summer",
    containerSize: "medium",
    sunExposure: "Partial Shade",
    plants: [
      {
        name: "New Guinea Impatiens",
        scientificName: "Impatiens hawkeri",
        role: "Thriller",
        bloomColor: "Pink",
        heightInches: 18,
        spreadInches: 18,
        sunRequirement: "Partial Shade",
        waterNeeds: "High",
        seasonalInterest: ["Spring", "Summer", "Fall"],
        quantity: 1,
      },
      {
        name: "ColorBlaze Coleus",
        scientificName: "Solenostemon hybrid",
        role: "Filler",
        bloomColor: "Burgundy/Green",
        heightInches: 24,
        spreadInches: 18,
        sunRequirement: "Partial Shade",
        waterNeeds: "Medium",
        seasonalInterest: ["Summer", "Fall"],
        quantity: 2,
      },
      {
        name: "Creeping Jenny",
        scientificName: "Lysimachia nummularia",
        role: "Spiller",
        bloomColor: "Chartreuse",
        heightInches: 3,
        spreadInches: 24,
        sunRequirement: "Partial Shade",
        waterNeeds: "Medium",
        seasonalInterest: ["Spring", "Summer", "Fall"],
        quantity: 2,
      },
    ],
    colorPalette: ["Pink", "Burgundy", "Chartreuse"],
    designNotes:
      "Perfect for shaded patios and porches. Bright colors illuminate dark areas.",
    maintenanceLevel: "Medium",
    estimatedCost: 48,
    waterFrequency: "Daily",
  },
  {
    id: "fall_harvest",
    name: "Autumn Harvest",
    style: "Fall/Winter Interest",
    season: "Fall",
    containerSize: "large",
    sunExposure: "Full Sun to Part Shade",
    plants: [
      {
        name: "Ornamental Kale",
        scientificName: "Brassica oleracea",
        role: "Thriller",
        bloomColor: "Purple/White",
        heightInches: 12,
        spreadInches: 12,
        sunRequirement: "Full Sun",
        waterNeeds: "Medium",
        seasonalInterest: ["Fall", "Winter"],
        quantity: 1,
      },
      {
        name: "Pansy",
        scientificName: "Viola x wittrockiana",
        role: "Filler",
        bloomColor: "Orange/Purple",
        heightInches: 6,
        spreadInches: 9,
        sunRequirement: "Full Sun to Part Shade",
        waterNeeds: "Medium",
        seasonalInterest: ["Spring", "Fall", "Winter"],
        quantity: 4,
      },
      {
        name: "Dusty Miller",
        scientificName: "Senecio cineraria",
        role: "Filler",
        bloomColor: "Silver",
        heightInches: 12,
        spreadInches: 12,
        sunRequirement: "Full Sun",
        waterNeeds: "Low",
        seasonalInterest: ["Spring", "Summer", "Fall"],
        quantity: 2,
      },
    ],
    colorPalette: ["Purple", "Orange", "Silver"],
    designNotes:
      "Frost-tolerant plants extend seasonal interest. Replant pansies in spring.",
    maintenanceLevel: "Low",
    estimatedCost: 42,
    waterFrequency: "Every 3-4 days",
  },
  {
    id: "winter_evergreen",
    name: "Winter Wonder",
    style: "Fall/Winter Interest",
    season: "Winter",
    containerSize: "large",
    sunExposure: "Full Sun to Part Shade",
    plants: [
      {
        name: "Dwarf Alberta Spruce",
        scientificName: "Picea glauca 'Conica'",
        role: "Thriller",
        bloomColor: "Green",
        heightInches: 24,
        spreadInches: 12,
        sunRequirement: "Full Sun",
        waterNeeds: "Low",
        seasonalInterest: ["Winter"],
        quantity: 1,
      },
      {
        name: "Ornamental Kale",
        scientificName: "Brassica oleracea",
        role: "Filler",
        bloomColor: "Pink/White",
        heightInches: 12,
        spreadInches: 12,
        sunRequirement: "Full Sun",
        waterNeeds: "Medium",
        seasonalInterest: ["Fall", "Winter"],
        quantity: 2,
      },
      {
        name: "Wintergreen",
        scientificName: "Gaultheria procumbens",
        role: "Spiller",
        bloomColor: "Red Berries",
        heightInches: 4,
        spreadInches: 12,
        sunRequirement: "Part Shade",
        waterNeeds: "Medium",
        seasonalInterest: ["Winter"],
        quantity: 2,
      },
    ],
    colorPalette: ["Green", "Pink", "Red"],
    designNotes:
      "Evergreen structure with seasonal color. Add cut branches for extra interest.",
    maintenanceLevel: "Low",
    estimatedCost: 85,
    waterFrequency: "Weekly",
  },
  {
    id: "edible_beauty",
    name: "Kitchen Garden Pot",
    style: "Edible Beauty",
    season: "Summer",
    containerSize: "extra_large",
    sunExposure: "Full Sun",
    plants: [
      {
        name: "Tomato 'Patio Princess'",
        scientificName: "Solanum lycopersicum",
        role: "Thriller",
        bloomColor: "Red Fruit",
        heightInches: 24,
        spreadInches: 18,
        sunRequirement: "Full Sun",
        waterNeeds: "Medium",
        seasonalInterest: ["Summer"],
        quantity: 1,
      },
      {
        name: "Basil 'Genovese'",
        scientificName: "Ocimum basilicum",
        role: "Filler",
        bloomColor: "Green",
        heightInches: 18,
        spreadInches: 12,
        sunRequirement: "Full Sun",
        waterNeeds: "Medium",
        seasonalInterest: ["Summer"],
        quantity: 2,
      },
      {
        name: "Nasturtium",
        scientificName: "Tropaeolum majus",
        role: "Spiller",
        bloomColor: "Orange/Yellow",
        heightInches: 12,
        spreadInches: 36,
        sunRequirement: "Full Sun",
        waterNeeds: "Low",
        seasonalInterest: ["Summer", "Fall"],
        quantity: 3,
      },
    ],
    colorPalette: ["Green", "Red", "Orange"],
    designNotes:
      "Functional and beautiful. All parts edible. Companion planting benefits.",
    maintenanceLevel: "Medium",
    estimatedCost: 38,
    waterFrequency: "Daily",
  },
  {
    id: "drought_smart",
    name: "Mediterranean Dream",
    style: "Drought Smart",
    season: "Summer",
    containerSize: "large",
    sunExposure: "Full Sun",
    plants: [
      {
        name: "Angelonia",
        scientificName: "Angelonia angustifolia",
        role: "Thriller",
        bloomColor: "Purple",
        heightInches: 24,
        spreadInches: 12,
        sunRequirement: "Full Sun",
        waterNeeds: "Low",
        seasonalInterest: ["Summer", "Fall"],
        quantity: 1,
      },
      {
        name: "Dusty Miller",
        scientificName: "Senecio cineraria",
        role: "Filler",
        bloomColor: "Silver",
        heightInches: 12,
        spreadInches: 12,
        sunRequirement: "Full Sun",
        waterNeeds: "Low",
        seasonalInterest: ["Spring", "Summer", "Fall"],
        quantity: 2,
      },
      {
        name: "Portulaca",
        scientificName: "Portulaca grandiflora",
        role: "Spiller",
        bloomColor: "Mixed",
        heightInches: 6,
        spreadInches: 18,
        sunRequirement: "Full Sun",
        waterNeeds: "Low",
        seasonalInterest: ["Summer"],
        quantity: 3,
      },
    ],
    colorPalette: ["Purple", "Silver", "Multi"],
    designNotes:
      "Heat and drought tolerant. Perfect for hot, sunny locations with infrequent watering.",
    maintenanceLevel: "Very Low",
    estimatedCost: 35,
    waterFrequency: "Every 4-5 days",
  },
];

export const CONTAINER_CARE_TIPS: Record<string, string[]> = {
  watering: [
    "Check soil moisture daily in summer - containers dry faster than ground plantings",
    "Water until it drains from bottom holes, ensuring root zone is saturated",
    "Self-watering containers reduce watering frequency by 50%",
    "Morning watering is best - reduces disease risk from wet foliage overnight",
  ],
  fertilizing: [
    "Use slow-release fertilizer at planting for season-long feeding",
    "Supplement with liquid fertilizer every 2-3 weeks during peak bloom",
    "Reduce fertilizing in fall as plants slow growth",
    "Organic fish emulsion provides gentle, consistent nutrition",
  ],
  maintenance: [
    "Deadhead spent blooms weekly to encourage continuous flowering",
    "Pinch back leggy growth to maintain full, bushy shape",
    "Remove yellowing leaves promptly to prevent disease spread",
    "Rotate containers periodically for even sun exposure",
  ],
  winter_care: [
    "Move frost-sensitive containers to protected areas before first frost",
    "Empty and clean terracotta pots before freezing to prevent cracking",
    "Store empty containers upside down to prevent water accumulation",
    "Wrap stationary containers with bubble wrap for insulation",
  ],
};

export function getRecipesForSeason(season: Season): ContainerDesign[] {
  return SEASONAL_CONTAINER_RECIPES.filter((r) => r.season === season);
}

export function getRecipesByStyle(style: ContainerStyle): ContainerDesign[] {
  return SEASONAL_CONTAINER_RECIPES.filter((r) => r.style === style);
}

export function getRecipeById(id: string): ContainerDesign | undefined {
  return SEASONAL_CONTAINER_RECIPES.find((r) => r.id === id);
}

export function calculateContainerCost(
  design: ContainerDesign,
  containerCost: number = 0
): { plants: number; container: number; soil_and_amendments: number; total: number } {
  const info = CONTAINER_SIZES[design.containerSize] ?? CONTAINER_SIZES.medium;
  const soilCost = info.volumeGal * 1.5;
  return {
    plants: design.estimatedCost,
    container: containerCost,
    soil_and_amendments: soilCost,
    total: design.estimatedCost + containerCost + soilCost,
  };
}

export function getCareGuide(design: ContainerDesign): Record<string, string[]> {
  const tips = { ...CONTAINER_CARE_TIPS };
  if (design.maintenanceLevel === "Very Low") {
    tips.watering = [
      "Water when top 2 inches of soil is dry",
      "Drought-tolerant plants forgive missed waterings",
    ];
  } else if (design.maintenanceLevel === "Medium" || design.maintenanceLevel === "High") {
    tips.watering = [
      "This design needs consistent moisture - don't let dry out",
      ...(tips.watering ?? []),
    ];
  }
  return tips;
}
