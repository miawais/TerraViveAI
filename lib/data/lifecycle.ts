/**
 * Life Cycle Analysis: turf grading (A-F), materials LCA, plant alternatives.
 * Aligned with LEED USGBC protocols.
 */

export type TurfGrade = "A" | "B" | "C" | "D" | "F";

export interface TurfData {
  key: string;
  commonName: string;
  grade: TurfGrade;
  gradeDescription: string;
  description: string;
  annualMowingHoursPer1000Sqft: number;
  annualFertilizerLbsPer1000Sqft: number;
  annualHerbicideApplications: number;
  annualWaterGallonsPer1000Sqft: number;
  annualCarbonKgPer1000Sqft: number;
  annualCostPer1000Sqft: number;
  groundwaterRisk: string;
  mowingFrequency: string;
  notes: string[];
}

export interface MaterialLCA {
  key: string;
  materialName: string;
  category: string;
  embodiedCarbonKgPerUnit: number;
  unitOfMeasure: string;
  expectedLifespanYears: number;
  recyclabilityPercent: number;
  recycledContentPercent: number;
  localAvailability: boolean;
  transportDistanceMiles: number;
  terraviveScore: number;
  waterPermeability: number;
  heatIslandContribution: string;
  sustainableAlternatives: string[];
  redFlags: string[];
}

export interface PlantLCA {
  id: string;
  commonName: string;
  speciesName: string;
  terraviveScore: number;
  annualMaintenanceCost: number;
  totalLifetimeCost: number;
  carbonSequestrationKgPerYear: number;
  redFlags: string[];
  recommendations: string[];
  isRecommended: boolean;
}

const TURF_GRADE_ORDER: TurfGrade[] = ["A", "B", "C", "D", "F"];

export const TURF_CARBON_DATA: TurfData[] = [
  {
    key: "no_mow_fescue",
    commonName: "No-Mow Fine Fescue",
    grade: "A",
    gradeDescription: "Grade A - Minimal Impact (No-Mow, Low-Input)",
    description: "Ultra-low maintenance fescue blend requiring minimal to no mowing",
    annualMowingHoursPer1000Sqft: 3,
    annualFertilizerLbsPer1000Sqft: 0,
    annualHerbicideApplications: 0,
    annualWaterGallonsPer1000Sqft: 10400,
    annualCarbonKgPer1000Sqft: 15,
    annualCostPer1000Sqft: 50,
    groundwaterRisk: "MINIMAL - No chemical inputs",
    mowingFrequency: "1-3 times per year (optional)",
    notes: [
      "Grows to 4-6 inches, then lays over gracefully",
      "Deep roots provide drought tolerance and carbon storage",
      "No fertilizer, herbicide, or regular irrigation needed",
    ],
  },
  {
    key: "buffalograss_turf",
    commonName: "Buffalo Grass (Native)",
    grade: "A",
    gradeDescription: "Grade A - Minimal Impact",
    description: "Native warm-season grass with exceptional drought tolerance",
    annualMowingHoursPer1000Sqft: 4,
    annualFertilizerLbsPer1000Sqft: 0,
    annualHerbicideApplications: 0,
    annualWaterGallonsPer1000Sqft: 5200,
    annualCarbonKgPer1000Sqft: 8,
    annualCostPer1000Sqft: 40,
    groundwaterRisk: "NONE - No chemical inputs, deep native roots",
    mowingFrequency: "2-4 times per year (optional)",
    notes: [
      "Native to Great Plains - evolved for drought",
      "Deep roots (4-6 feet) sequester carbon",
      "Supports native insect populations",
    ],
  },
  {
    key: "microclover_lawn",
    commonName: "Microclover + Fine Fescue Blend",
    grade: "A",
    gradeDescription: "Grade A - Minimal Impact",
    description: "Self-fertilizing lawn alternative with pollinator benefits",
    annualMowingHoursPer1000Sqft: 6,
    annualFertilizerLbsPer1000Sqft: 0,
    annualHerbicideApplications: 0,
    annualWaterGallonsPer1000Sqft: 10400,
    annualCarbonKgPer1000Sqft: 20,
    annualCostPer1000Sqft: 45,
    groundwaterRisk: "NONE - Nitrogen fixing reduces fertilizer pollution",
    mowingFrequency: "Monthly or as desired (6-10 times/year)",
    notes: [
      "Microclover fixes 2-4 lbs nitrogen per 1000 sq ft annually",
      "White flowers support bees and beneficial insects",
      "Self-sustaining - improves soil over time",
    ],
  },
  {
    key: "fine_fescue",
    commonName: "Fine Fescue Blend",
    grade: "B",
    gradeDescription: "Grade B - Low Impact",
    description: "Low-input cool-season grass blend requiring minimal maintenance",
    annualMowingHoursPer1000Sqft: 12,
    annualFertilizerLbsPer1000Sqft: 1,
    annualHerbicideApplications: 0,
    annualWaterGallonsPer1000Sqft: 20800,
    annualCarbonKgPer1000Sqft: 45,
    annualCostPer1000Sqft: 150,
    groundwaterRisk: "LOW - Minimal chemical inputs",
    mowingFrequency: "Every 2-3 weeks (10-12 times/year)",
    notes: ["Excellent shade tolerance", "Naturally outcompetes weeds when established"],
  },
  {
    key: "eco_lawn_blend",
    commonName: "Eco-Lawn / Low-Mow Blend",
    grade: "B",
    gradeDescription: "Grade B - Low Impact",
    description: "Commercial low-maintenance lawn alternative blend",
    annualMowingHoursPer1000Sqft: 8,
    annualFertilizerLbsPer1000Sqft: 0.5,
    annualHerbicideApplications: 0,
    annualWaterGallonsPer1000Sqft: 15600,
    annualCarbonKgPer1000Sqft: 35,
    annualCostPer1000Sqft: 120,
    groundwaterRisk: "LOW - Minimal inputs after establishment",
    mowingFrequency: "Monthly or less (6-8 times/year)",
    notes: ["Typically fine fescue + white clover", "Clover fixes nitrogen"],
  },
  {
    key: "tall_fescue",
    commonName: "Tall Fescue",
    grade: "C",
    gradeDescription: "Grade C - Moderate Impact",
    description: "Deep-rooted cool-season grass with improved drought tolerance",
    annualMowingHoursPer1000Sqft: 20,
    annualFertilizerLbsPer1000Sqft: 2.5,
    annualHerbicideApplications: 1,
    annualWaterGallonsPer1000Sqft: 41600,
    annualCarbonKgPer1000Sqft: 85,
    annualCostPer1000Sqft: 250,
    groundwaterRisk: "MODERATE - Reduced but still present chemical inputs",
    mowingFrequency: "Every 10-14 days (18-20 times/year)",
    notes: ["Deep root system", "Good transition zone grass (zones 5-7)"],
  },
  {
    key: "st_augustine_grass",
    commonName: "St. Augustine Grass",
    grade: "C",
    gradeDescription: "Grade C - Moderate Impact",
    description: "Shade-tolerant warm-season grass",
    annualMowingHoursPer1000Sqft: 18,
    annualFertilizerLbsPer1000Sqft: 2.5,
    annualHerbicideApplications: 1,
    annualWaterGallonsPer1000Sqft: 46800,
    annualCarbonKgPer1000Sqft: 80,
    annualCostPer1000Sqft: 260,
    groundwaterRisk: "MODERATE - Coastal adaptations reduce some inputs",
    mowingFrequency: "Every 7-14 days (18-22 times/year)",
    notes: ["Best shade tolerance of warm-season grasses", "Salt tolerant for coastal areas"],
  },
  {
    key: "zoysia_grass",
    commonName: "Zoysia Grass",
    grade: "D",
    gradeDescription: "Grade D - High Impact",
    description: "Warm-season grass with moderate-high maintenance needs",
    annualMowingHoursPer1000Sqft: 20,
    annualFertilizerLbsPer1000Sqft: 3,
    annualHerbicideApplications: 2,
    annualWaterGallonsPer1000Sqft: 41600,
    annualCarbonKgPer1000Sqft: 95,
    annualCostPer1000Sqft: 300,
    groundwaterRisk: "MODERATE-HIGH - Regular chemical inputs",
    mowingFrequency: "Weekly during growing season (20-24 times/year)",
    notes: ["Slow to establish", "Brown dormancy period in cooler climates"],
  },
  {
    key: "perennial_ryegrass",
    commonName: "Perennial Ryegrass",
    grade: "D",
    gradeDescription: "Grade D - High Impact",
    description: "Quick-establishing cool-season grass",
    annualMowingHoursPer1000Sqft: 24,
    annualFertilizerLbsPer1000Sqft: 3.5,
    annualHerbicideApplications: 1,
    annualWaterGallonsPer1000Sqft: 52000,
    annualCarbonKgPer1000Sqft: 105,
    annualCostPer1000Sqft: 280,
    groundwaterRisk: "MODERATE-HIGH - Significant fertilizer requirement",
    mowingFrequency: "Weekly during growing season (24 times/year)",
    notes: ["Fast establishment from seed", "Requires consistent moisture"],
  },
  {
    key: "kentucky_bluegrass",
    commonName: "Kentucky Bluegrass",
    grade: "F",
    gradeDescription: "Grade F - Severe Impact",
    description: "High-maintenance cool-season grass requiring intensive care",
    annualMowingHoursPer1000Sqft: 26,
    annualFertilizerLbsPer1000Sqft: 4,
    annualHerbicideApplications: 2,
    annualWaterGallonsPer1000Sqft: 62400,
    annualCarbonKgPer1000Sqft: 125,
    annualCostPer1000Sqft: 350,
    groundwaterRisk: "HIGH - Fertilizer runoff, herbicide leaching",
    mowingFrequency: "Weekly during growing season (26+ times/year)",
    notes: [
      "Requires consistent irrigation even in moderate climates",
      "Shallow root system provides minimal carbon sequestration",
      "Primary source of residential lawn chemical runoff",
    ],
  },
  {
    key: "bermuda_grass",
    commonName: "Bermuda Grass",
    grade: "F",
    gradeDescription: "Grade F - Severe Impact",
    description: "Aggressive warm-season grass with high maintenance demands",
    annualMowingHoursPer1000Sqft: 32,
    annualFertilizerLbsPer1000Sqft: 5,
    annualHerbicideApplications: 3,
    annualWaterGallonsPer1000Sqft: 52000,
    annualCarbonKgPer1000Sqft: 145,
    annualCostPer1000Sqft: 400,
    groundwaterRisk: "SEVERE - Heavy chemical inputs, high runoff potential",
    mowingFrequency: "Every 5-7 days (30+ times/year)",
    notes: [
      "Invasive - spreads into garden beds and natural areas",
      "Heavy thatch buildup requires annual dethatching",
    ],
  },
];

export const MATERIALS_LCA: MaterialLCA[] = [
  {
    key: "gravel_stabilized",
    materialName: "Stabilized Gravel Path",
    category: "Paving",
    embodiedCarbonKgPerUnit: 5,
    unitOfMeasure: "sq ft",
    expectedLifespanYears: 15,
    recyclabilityPercent: 100,
    recycledContentPercent: 0,
    localAvailability: true,
    transportDistanceMiles: 25,
    terraviveScore: 92,
    waterPermeability: 100,
    heatIslandContribution: "Reduces - high albedo, full permeability",
    sustainableAlternatives: [],
    redFlags: [],
  },
  {
    key: "black_locust_fence",
    materialName: "Black Locust Wood Fence",
    category: "Fencing",
    embodiedCarbonKgPerUnit: 3,
    unitOfMeasure: "linear ft",
    expectedLifespanYears: 50,
    recyclabilityPercent: 100,
    recycledContentPercent: 0,
    localAvailability: true,
    transportDistanceMiles: 100,
    terraviveScore: 95,
    waterPermeability: 100,
    heatIslandContribution: "Reduces - natural material",
    sustainableAlternatives: [],
    redFlags: [],
  },
  {
    key: "natural_stone_local",
    materialName: "Local Natural Stone",
    category: "Paving",
    embodiedCarbonKgPerUnit: 8,
    unitOfMeasure: "sq ft",
    expectedLifespanYears: 100,
    recyclabilityPercent: 100,
    recycledContentPercent: 0,
    localAvailability: true,
    transportDistanceMiles: 50,
    terraviveScore: 88,
    waterPermeability: 80,
    heatIslandContribution: "Reduces - natural material, joints allow infiltration",
    sustainableAlternatives: [],
    redFlags: [],
  },
  {
    key: "permeable_pavers",
    materialName: "Permeable Concrete Pavers",
    category: "Paving",
    embodiedCarbonKgPerUnit: 18,
    unitOfMeasure: "sq ft",
    expectedLifespanYears: 25,
    recyclabilityPercent: 85,
    recycledContentPercent: 25,
    localAvailability: true,
    transportDistanceMiles: 75,
    terraviveScore: 78,
    waterPermeability: 95,
    heatIslandContribution: "Reduces - allows evaporation",
    sustainableAlternatives: [],
    redFlags: [],
  },
  {
    key: "recycled_plastic_lumber",
    materialName: "Recycled Plastic Lumber",
    category: "Structures",
    embodiedCarbonKgPerUnit: 12,
    unitOfMeasure: "board ft",
    expectedLifespanYears: 50,
    recyclabilityPercent: 100,
    recycledContentPercent: 95,
    localAvailability: true,
    transportDistanceMiles: 200,
    terraviveScore: 72,
    waterPermeability: 0,
    heatIslandContribution: "Neutral",
    sustainableAlternatives: [],
    redFlags: [],
  },
  {
    key: "concrete_standard",
    materialName: "Standard Concrete Paving",
    category: "Paving",
    embodiedCarbonKgPerUnit: 25,
    unitOfMeasure: "sq ft",
    expectedLifespanYears: 30,
    recyclabilityPercent: 75,
    recycledContentPercent: 0,
    localAvailability: true,
    transportDistanceMiles: 50,
    terraviveScore: 35,
    waterPermeability: 0,
    heatIslandContribution: "Increases - absorbs and radiates heat",
    sustainableAlternatives: ["Permeable pavers", "Gravel with stabilizer", "Decomposed granite"],
    redFlags: [
      "ZERO WATER PERMEABILITY: Contributes to stormwater runoff",
      "HEAT ISLAND EFFECT: Increases local temperatures",
      "HIGH EMBODIED CARBON: 25 kg CO2/sq ft",
    ],
  },
  {
    key: "vinyl_fencing",
    materialName: "Vinyl/PVC Fencing",
    category: "Fencing",
    embodiedCarbonKgPerUnit: 15,
    unitOfMeasure: "linear ft",
    expectedLifespanYears: 25,
    recyclabilityPercent: 20,
    recycledContentPercent: 0,
    localAvailability: true,
    transportDistanceMiles: 200,
    terraviveScore: 25,
    waterPermeability: 0,
    heatIslandContribution: "Neutral",
    sustainableAlternatives: ["Black locust wood fence", "Living fence (hedge)"],
    redFlags: [
      "PETROLEUM-BASED: Made from fossil fuels",
      "LOW RECYCLABILITY: Most ends up in landfill",
      "MICROPLASTIC SHEDDING: Degrades into environment",
    ],
  },
  {
    key: "pressure_treated_lumber",
    materialName: "Pressure-Treated Lumber",
    category: "Structures",
    embodiedCarbonKgPerUnit: 8,
    unitOfMeasure: "board ft",
    expectedLifespanYears: 20,
    recyclabilityPercent: 0,
    recycledContentPercent: 0,
    localAvailability: true,
    transportDistanceMiles: 150,
    terraviveScore: 20,
    waterPermeability: 0,
    heatIslandContribution: "Neutral",
    sustainableAlternatives: ["Black locust", "White oak", "Recycled plastic lumber"],
    redFlags: [
      "TOXIC CHEMICALS: Contains copper, arsenic compounds",
      "HAZARDOUS DISPOSAL: Cannot be burned or composted",
      "SOIL/WATER CONTAMINATION: Leaches chemicals",
    ],
  },
  {
    key: "imported_stone",
    materialName: "Imported Stone (Quarried overseas)",
    category: "Paving",
    embodiedCarbonKgPerUnit: 45,
    unitOfMeasure: "sq ft",
    expectedLifespanYears: 100,
    recyclabilityPercent: 100,
    recycledContentPercent: 0,
    localAvailability: false,
    transportDistanceMiles: 5000,
    terraviveScore: 40,
    waterPermeability: 80,
    heatIslandContribution: "Reduces",
    sustainableAlternatives: ["Local natural stone", "Salvaged stone", "Recycled concrete pavers"],
    redFlags: [
      "EXTREME TRANSPORT CARBON: 5000+ mile shipping distance",
      "LOCAL ALTERNATIVE EXISTS: Use regional stone instead",
    ],
  },
];

export const PLANT_LCA_COMPARISON: PlantLCA[] = [
  {
    id: "boxwood_hedge",
    commonName: "Common Boxwood (as sheared hedge)",
    speciesName: "Buxus sempervirens",
    terraviveScore: 15,
    annualMaintenanceCost: 497,
    totalLifetimeCost: 24895,
    carbonSequestrationKgPerYear: 2.5,
    redFlags: [
      "SHEARING REQUIRED: Constant manipulation harms plant health",
      "DISEASE-PRONE: Boxwood blight is devastating and spreading",
      "HIGH CHEMICAL INPUT: Requires regular pesticide/fungicide applications",
      "POOR ECOLOGICAL VALUE: Provides minimal wildlife benefit",
    ],
    recommendations: [
      "REPLACE WITH: Ilex glabra 'Shamrock' (Inkberry) - native, disease-resistant",
      "REPLACE WITH: Myrica pensylvanica (Bayberry) - native, nitrogen-fixing",
    ],
    isRecommended: false,
  },
  {
    id: "privet_hedge",
    commonName: "Privet (as sheared hedge)",
    speciesName: "Ligustrum spp.",
    terraviveScore: 10,
    annualMaintenanceCost: 568,
    totalLifetimeCost: 22720,
    carbonSequestrationKgPerYear: 3,
    redFlags: [
      "INVASIVE SPECIES: Privet is invasive in most of eastern North America",
      "EXTREMELY HIGH MAINTENANCE: Requires 6-8 shearings per year",
      "ECOLOGICAL HARM: Displaces native species",
    ],
    recommendations: [
      "REMOVE ENTIRELY: Replace with native alternatives",
      "REPLACE WITH: Viburnum dentatum (Arrowwood) - native, wildlife value",
      "REPLACE WITH: Clethra alnifolia (Summersweet) - native, pollinator-friendly",
    ],
    isRecommended: false,
  },
  {
    id: "inkberry",
    commonName: "Inkberry Holly",
    speciesName: "Ilex glabra",
    terraviveScore: 92,
    annualMaintenanceCost: 25,
    totalLifetimeCost: 1305,
    carbonSequestrationKgPerYear: 8.5,
    redFlags: [],
    recommendations: [
      "Excellent native alternative to boxwood",
      "Provides winter berries for wildlife",
      "Tolerates wet and dry conditions",
    ],
    isRecommended: true,
  },
  {
    id: "winterberry",
    commonName: "Winterberry Holly",
    speciesName: "Ilex verticillata",
    terraviveScore: 95,
    annualMaintenanceCost: 12,
    totalLifetimeCost: 525,
    carbonSequestrationKgPerYear: 6.5,
    redFlags: [],
    recommendations: [
      "Outstanding wildlife value - berries persist into winter",
      "Native to eastern North America",
      "Excellent for wet sites, rain gardens",
    ],
    isRecommended: true,
  },
  {
    id: "little_bluestem",
    commonName: "Little Bluestem",
    speciesName: "Schizachyrium scoparium",
    terraviveScore: 98,
    annualMaintenanceCost: 5,
    totalLifetimeCost: 87,
    carbonSequestrationKgPerYear: 4,
    redFlags: [],
    recommendations: [
      "EXCELLENT TURF ALTERNATIVE: Deep roots, no mowing",
      "Native prairie grass with exceptional fall color",
      "Drought tolerant once established",
      "Carbon sequestering: Deep root system stores carbon",
    ],
    isRecommended: true,
  },
];

export function getTurfByGrade(grade: TurfGrade): TurfData[] {
  return TURF_CARBON_DATA.filter((t) => t.grade === grade);
}

export function getMaterialsByCategory(category: string): MaterialLCA[] {
  return MATERIALS_LCA.filter((m) => m.category === category);
}

export function getMaterialCategories(): string[] {
  return Array.from(new Set(MATERIALS_LCA.map((m) => m.category)));
}

export function getProblematicPlants(): PlantLCA[] {
  return PLANT_LCA_COMPARISON.filter((p) => !p.isRecommended);
}

export function getRecommendedPlants(): PlantLCA[] {
  return PLANT_LCA_COMPARISON.filter((p) => p.isRecommended);
}
