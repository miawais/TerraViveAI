export interface EmbodiedCarbonItem {
  name: string;
  category: string;
  unit: string;
  kgCo2ePerUnit: number;
  dataSource: string;
  confidence: number;
  notes: string;
  alternatives: string[];
}

export interface SequestrationRate {
  vegetationType: string;
  kgCo2PerUnitPerYear: number;
  unit: string;
  maturityYears: number;
  peakYears: [number, number];
  lifetimeYears: number;
  dataSource: string;
}

export const EMBODIED_CARBON_DATABASE: EmbodiedCarbonItem[] = [
  { name: "Steel Edging", category: "Edging & Borders", unit: "linear ft", kgCo2ePerUnit: 2.8, dataSource: "ICE Database v3.0", confidence: 0.95, notes: "High recyclability. 85%+ recycled content reduces by 60%.", alternatives: ["Aluminum Edging (recycled)", "Corten Steel", "Stone Edging"] },
  { name: "Concrete Pavers", category: "Hardscape & Paving", unit: "sq ft", kgCo2ePerUnit: 8.5, dataSource: "ICE Database v3.0", confidence: 0.95, notes: "Portland cement major contributor. Fly ash substitution reduces 25-40%.", alternatives: ["Permeable Pavers", "Reclaimed Brick", "Gravel"] },
  { name: "Wood Edging (Untreated)", category: "Edging & Borders", unit: "linear ft", kgCo2ePerUnit: 0.3, dataSource: "USDA Forest Service", confidence: 0.9, notes: "FSC-certified. Stores carbon while in use.", alternatives: ["Cedar Edging", "Black Locust"] },
  { name: "Permeable Concrete Pavers", category: "Hardscape & Paving", unit: "sq ft", kgCo2ePerUnit: 9.2, dataSource: "ICE Database v3.0", confidence: 0.92, notes: "Higher than standard but improves infiltration.", alternatives: ["Gravel", "Grass Pavers"] },
];

export const TREE_SEQUESTRATION_RATES: SequestrationRate[] = [
  { vegetationType: "White Oak (mature)", kgCo2PerUnitPerYear: 48, unit: "tree", maturityYears: 30, peakYears: [40, 80], lifetimeYears: 200, dataSource: "USDA Forest Service" },
  { vegetationType: "Red Maple (mature)", kgCo2PerUnitPerYear: 32, unit: "tree", maturityYears: 25, peakYears: [30, 60], lifetimeYears: 100, dataSource: "USDA Forest Service" },
  { vegetationType: "Eastern Redbud", kgCo2PerUnitPerYear: 12, unit: "tree", maturityYears: 10, peakYears: [15, 40], lifetimeYears: 50, dataSource: "USDA Forest Service" },
  { vegetationType: "Native grasses (mixed)", kgCo2PerUnitPerYear: 2.5, unit: "sq m", maturityYears: 2, peakYears: [3, 10], lifetimeYears: 25, dataSource: "Peer-reviewed literature" },
];

export const SOIL_CARBON_RATES = [
  { practice: "Native planting (no till)", kgCo2PerAcrePerYear: 0.8, dataSource: "NRCS" },
  { practice: "Compost amendment", kgCo2PerAcrePerYear: 1.2, dataSource: "NRCS" },
  { practice: "Cover cropping", kgCo2PerAcrePerYear: 0.5, dataSource: "NRCS" },
];

export function getEmbodiedCarbonByCategory(category: string): EmbodiedCarbonItem[] {
  return EMBODIED_CARBON_DATABASE.filter((i) => i.category === category);
}

export function getCategories(): string[] {
  return Array.from(new Set(EMBODIED_CARBON_DATABASE.map((i) => i.category)));
}

/** Tree sequestration over years: ramp up to maturity, then plateau. Returns kg CO2 per year for each year 0..maxYears. */
export function getTreeSequestrationOverTime(
  vegetationType: string,
  maxYears: number = 50
): { year: number; kgCo2PerYear: number; cumulative: number }[] {
  const rate = TREE_SEQUESTRATION_RATES.find((r) => r.vegetationType === vegetationType);
  if (!rate) return [];
  const data: { year: number; kgCo2PerYear: number; cumulative: number }[] = [];
  let cumulative = 0;
  for (let y = 0; y <= maxYears; y++) {
    let kgPerYear: number;
    if (y <= rate.maturityYears) {
      kgPerYear = (rate.kgCo2PerUnitPerYear * y) / rate.maturityYears;
    } else if (y <= rate.peakYears[1]) {
      kgPerYear = rate.kgCo2PerUnitPerYear;
    } else {
      kgPerYear = rate.kgCo2PerUnitPerYear * 0.85;
    }
    cumulative += kgPerYear;
    data.push({ year: y, kgCo2PerYear: Math.round(kgPerYear * 10) / 10, cumulative: Math.round(cumulative * 10) / 10 });
  }
  return data;
}

export interface MaterialQuantity {
  itemName: string;
  quantity: number;
}

/** Total embodied carbon (kg CO2e) for a list of materials. */
export function calculateEmbodiedCarbon(items: MaterialQuantity[]): number {
  return items.reduce((sum, { itemName, quantity }) => {
    const item = EMBODIED_CARBON_DATABASE.find((i) => i.name === itemName);
    return sum + (item ? item.kgCo2ePerUnit * quantity : 0);
  }, 0);
}

export interface ProjectCarbonInputs {
  materialQuantities: MaterialQuantity[];
  treeCounts: { vegetationType: string; count: number }[];
  nativeMeadowSqM?: number;
}

/** Project carbon balance: embodied (one-time) vs annual sequestration. */
export function calculateProjectCarbonBalance(p: ProjectCarbonInputs): {
  embodiedKg: number;
  sequestrationKgPerYear: number;
  yearsToNeutral: number;
  ecosystemValueDollarsPerYear: number;
} {
  const embodiedKg = calculateEmbodiedCarbon(p.materialQuantities);
  let sequestrationKgPerYear = 0;
  for (const { vegetationType, count } of p.treeCounts) {
    const rate = TREE_SEQUESTRATION_RATES.find((r) => r.vegetationType === vegetationType);
    if (rate) sequestrationKgPerYear += rate.kgCo2PerUnitPerYear * count;
  }
  const grassRate = TREE_SEQUESTRATION_RATES.find((r) => r.unit === "sq m");
  if (grassRate && (p.nativeMeadowSqM ?? 0) > 0)
    sequestrationKgPerYear += grassRate.kgCo2PerUnitPerYear * (p.nativeMeadowSqM ?? 0);
  const yearsToNeutral = sequestrationKgPerYear > 0 ? embodiedKg / sequestrationKgPerYear : 0;
  const ecosystemValueDollarsPerYear = sequestrationKgPerYear * 0.05;
  return {
    embodiedKg,
    sequestrationKgPerYear,
    yearsToNeutral,
    ecosystemValueDollarsPerYear,
  };
}
