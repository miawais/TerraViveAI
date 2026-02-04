/**
 * Budget calculator logic — native vs conventional, multi-year, savings, ecosystem value, labor, turf conversion.
 * Derived from Streamlit app.py render_budget_calculator and tabs.
 */

export const CLIMATE_ZONES = [
  "Humid Continental",
  "Humid Subtropical",
  "Mediterranean",
  "Semi-Arid",
  "Arid Desert",
] as const;

const WATER_MULTIPLIERS: Record<string, number> = {
  "Humid Continental": 0.7,
  "Humid Subtropical": 0.8,
  Mediterranean: 1.2,
  "Semi-Arid": 1.5,
  "Arid Desert": 2.0,
};

export interface CostComparisonParams {
  projectSizeSqft: number;
  nativePercent: number;
  climateZone: string;
  projectionYears: number;
}

export interface CostComparisonResult {
  years: number[];
  conventionalCumulative: number[];
  nativeCumulative: number[];
  blendCumulative: number[];
  breakEvenYear: number | null;
  conventionalTotal: number;
  nativeTotal: number;
  savings: number;
  roiPercent: number;
}

function getAnnualMaintenance(
  year: number,
  nativePct: number,
  waterMult: number
): { native: number; conv: number } {
  const native_install_sqft = 15;
  const native_maint_yr1_sqft = 1.8;
  const native_maint_yr3_sqft = 0.8;
  const native_maint_mature_sqft = 0.35;
  const conv_install_sqft = 12;
  const conv_maint_yr1_sqft = 2.5 * waterMult;
  const conv_maint_mature_sqft = 1.8 * waterMult;

  let nativeCost: number;
  if (year === 1) nativeCost = native_maint_yr1_sqft;
  else if (year <= 3)
    nativeCost =
      native_maint_yr1_sqft -
      ((native_maint_yr1_sqft - native_maint_yr3_sqft) * (year - 1)) / 2;
  else {
    const declineYears = Math.min(year - 3, 7);
    nativeCost =
      native_maint_yr3_sqft -
      (declineYears * (native_maint_yr3_sqft - native_maint_mature_sqft)) / 7;
  }
  const convCost = year <= 2 ? conv_maint_yr1_sqft : conv_maint_mature_sqft;

  const nativeFrac = nativePct / 100;
  const convFrac = 1 - nativeFrac;
  return {
    native: nativeCost,
    conv: convCost,
  };
}

export function calculateCostComparison(p: CostComparisonParams): CostComparisonResult {
  const waterMult = WATER_MULTIPLIERS[p.climateZone] ?? 1;
  const native_install_sqft = 15;
  const conv_install_sqft = 12;
  const blendInstall =
    (p.nativePercent / 100) * native_install_sqft +
    ((100 - p.nativePercent) / 100) * conv_install_sqft;

  const years = Array.from({ length: p.projectionYears }, (_, i) => i + 1);
  const nativeCumulative: number[] = [p.projectSizeSqft * native_install_sqft];
  const convCumulative: number[] = [p.projectSizeSqft * conv_install_sqft];
  const blendCumulative: number[] = [p.projectSizeSqft * blendInstall];

  for (const yr of years) {
    const m = getAnnualMaintenance(yr, 100, waterMult);
    nativeCumulative.push(
      nativeCumulative[nativeCumulative.length - 1] + p.projectSizeSqft * m.native
    );
    const mConv = getAnnualMaintenance(yr, 0, waterMult);
    convCumulative.push(
      convCumulative[convCumulative.length - 1] + p.projectSizeSqft * mConv.conv
    );
    const mBlend = getAnnualMaintenance(yr, p.nativePercent, waterMult);
    const blendAnnual =
      (p.nativePercent / 100) * mBlend.native + (1 - p.nativePercent / 100) * mBlend.conv;
    blendCumulative.push(
      blendCumulative[blendCumulative.length - 1] + p.projectSizeSqft * blendAnnual
    );
  }

  let breakEvenYear: number | null = null;
  for (let i = 1; i < nativeCumulative.length; i++) {
    if (nativeCumulative[i] < convCumulative[i]) {
      breakEvenYear = years[i - 1];
      break;
    }
  }

  const conventionalTotal = convCumulative[convCumulative.length - 1];
  const nativeTotal = nativeCumulative[nativeCumulative.length - 1];
  const savings = conventionalTotal - nativeTotal;
  const roiPercent =
    p.projectSizeSqft * native_install_sqft > 0
      ? (savings / (p.projectSizeSqft * native_install_sqft)) * 100
      : 0;

  return {
    years: [0, ...years],
    conventionalCumulative: convCumulative,
    nativeCumulative: nativeCumulative,
    blendCumulative: blendCumulative,
    breakEvenYear,
    conventionalTotal,
    nativeTotal,
    savings,
    roiPercent,
  };
}

export interface ResourceSavingsParams {
  projectSizeSqft: number;
  waterRatePer1000Gal: number;
  baselineApproach: string;
  targetApproach: string;
}

const BASELINES: Record<string, { water_gal_sqft: number; fertilizer_lb_sqft: number; pesticide_oz_sqft: number; herbicide_oz_sqft: number }> = {
  "Conventional Turf-Heavy": { water_gal_sqft: 45, fertilizer_lb_sqft: 0.004, pesticide_oz_sqft: 0.002, herbicide_oz_sqft: 0.003 },
  "Mixed Traditional": { water_gal_sqft: 30, fertilizer_lb_sqft: 0.002, pesticide_oz_sqft: 0.001, herbicide_oz_sqft: 0.002 },
  "Partially Native": { water_gal_sqft: 18, fertilizer_lb_sqft: 0.001, pesticide_oz_sqft: 0.0005, herbicide_oz_sqft: 0.001 },
};

const TARGETS: Record<string, { water_gal_sqft: number; fertilizer_lb_sqft: number; pesticide_oz_sqft: number; herbicide_oz_sqft: number }> = {
  "75% Native Landscape": { water_gal_sqft: 10, fertilizer_lb_sqft: 0.0003, pesticide_oz_sqft: 0, herbicide_oz_sqft: 0.0003 },
  "100% Native Ecological": { water_gal_sqft: 5, fertilizer_lb_sqft: 0, pesticide_oz_sqft: 0, herbicide_oz_sqft: 0.0001 },
  "Regenerative Food Forest": { water_gal_sqft: 3, fertilizer_lb_sqft: 0, pesticide_oz_sqft: 0, herbicide_oz_sqft: 0 },
};

export function calculateResourceSavings(p: ResourceSavingsParams) {
  const baseline = BASELINES[p.baselineApproach] ?? BASELINES["Conventional Turf-Heavy"];
  const target = TARGETS[p.targetApproach] ?? TARGETS["100% Native Ecological"];

  const waterSavedGal = (baseline.water_gal_sqft - target.water_gal_sqft) * p.projectSizeSqft;
  const waterSavedDollars = (waterSavedGal / 1000) * p.waterRatePer1000Gal;
  const waterReductionPct =
    baseline.water_gal_sqft > 0
      ? ((baseline.water_gal_sqft - target.water_gal_sqft) / baseline.water_gal_sqft) * 100
      : 0;

  const fertilizerSaved = (baseline.fertilizer_lb_sqft - target.fertilizer_lb_sqft) * p.projectSizeSqft;
  const fertilizerSavedDollars = fertilizerSaved * 0.5;
  const pesticideSaved = (baseline.pesticide_oz_sqft - target.pesticide_oz_sqft) * p.projectSizeSqft;
  const pesticideSavedDollars = pesticideSaved * 0.35;
  const herbicideSaved = (baseline.herbicide_oz_sqft - target.herbicide_oz_sqft) * p.projectSizeSqft;
  const herbicideSavedDollars = herbicideSaved * 0.4;

  const totalAnnualSavings =
    waterSavedDollars + fertilizerSavedDollars + pesticideSavedDollars + herbicideSavedDollars;

  return {
    waterSavedGal,
    waterSavedDollars,
    waterReductionPct,
    fertilizerSaved,
    fertilizerSavedDollars,
    pesticideSaved,
    herbicideSaved,
    chemicalSavedDollars: pesticideSavedDollars + herbicideSavedDollars,
    totalAnnualSavings,
    tenYearSavings: totalAnnualSavings * 10,
  };
}

export const BASELINE_OPTIONS = Object.keys(BASELINES);
export const TARGET_OPTIONS = Object.keys(TARGETS);

export function getResourceSavingsChartData(p: ResourceSavingsParams) {
  const baseline = BASELINES[p.baselineApproach] ?? BASELINES["Conventional Turf-Heavy"];
  const target = TARGETS[p.targetApproach] ?? TARGETS["100% Native Ecological"];
  return [
    {
      name: "Water ($)",
      Baseline: (baseline.water_gal_sqft * p.projectSizeSqft) / 1000 * p.waterRatePer1000Gal,
      Target: (target.water_gal_sqft * p.projectSizeSqft) / 1000 * p.waterRatePer1000Gal,
    },
    {
      name: "Fertilizer ($)",
      Baseline: baseline.fertilizer_lb_sqft * p.projectSizeSqft * 0.5,
      Target: target.fertilizer_lb_sqft * p.projectSizeSqft * 0.5,
    },
    {
      name: "Pesticides ($)",
      Baseline: baseline.pesticide_oz_sqft * p.projectSizeSqft * 0.35,
      Target: target.pesticide_oz_sqft * p.projectSizeSqft * 0.35,
    },
    {
      name: "Herbicides ($)",
      Baseline: baseline.herbicide_oz_sqft * p.projectSizeSqft * 0.4,
      Target: target.herbicide_oz_sqft * p.projectSizeSqft * 0.4,
    },
  ];
}

export interface EcosystemValueParams {
  treeCount: number;
  nativeMeadowSqft: number;
  rainGardenSqft: number;
  pollinatorHabitatSqft: number;
  foodForestSqft: number;
}

export function calculateEcosystemValue(p: EcosystemValueParams) {
  const treeCarbon = p.treeCount * 23.5;
  const treeStormwater = p.treeCount * 45;
  const treeAirQuality = p.treeCount * 18;
  const treeEnergy = p.treeCount * 35;
  const treeProperty = p.treeCount * 75;
  const meadowPollinator = p.nativeMeadowSqft * 0.02;
  const meadowCarbon = p.nativeMeadowSqft * 0.008;
  const meadowHabitat = p.nativeMeadowSqft * 0.015;
  const rainStormwater = p.rainGardenSqft * 0.45;
  const rainWaterQuality = p.rainGardenSqft * 0.25;
  const pollinatorCrop = p.pollinatorHabitatSqft * 0.035;
  const foodValue = p.foodForestSqft * 0.5;

  const services: Record<string, number> = {
    "Carbon Sequestration": treeCarbon + meadowCarbon,
    "Stormwater Management": treeStormwater + rainStormwater,
    "Air Quality": treeAirQuality,
    "Energy Savings": treeEnergy,
    "Property Value": treeProperty,
    "Pollinator Services": meadowPollinator + pollinatorCrop,
    "Habitat/Biodiversity": meadowHabitat,
    "Water Quality": rainWaterQuality,
    "Food Production": foodValue,
  };
  const totalAnnual = Object.values(services).reduce((a, b) => a + b, 0);
  return { services: Object.entries(services).filter(([, v]) => v > 0), totalAnnual, tenYear: totalAnnual * 10 };
}

export interface LaborBreakdownParams {
  projectSizeSqft: number;
  turfPercent: number;
  nativePercent: number;
  ediblePercent: number;
  laborRate: number;
}

const LABOR_CATEGORIES: Array<{
  name: string;
  hoursPer1000: number;
  freqPerYear: number;
  appliesTo: "turf" | "native" | "edible" | "other" | "total" | "total70" | "nativeAndOther";
}> = [
  { name: "Mowing & Edging", hoursPer1000: 0.5, freqPerYear: 28, appliesTo: "turf" },
  { name: "String Trimming", hoursPer1000: 0.15, freqPerYear: 28, appliesTo: "turf" },
  { name: "Irrigation Checks", hoursPer1000: 0.02, freqPerYear: 24, appliesTo: "total70" },
  { name: "Native Meadow Mowing", hoursPer1000: 0.3, freqPerYear: 2, appliesTo: "native" },
  { name: "Weeding (Establishment)", hoursPer1000: 0.4, freqPerYear: 8, appliesTo: "native" },
  { name: "Mulch Application", hoursPer1000: 0.6, freqPerYear: 1, appliesTo: "nativeAndOther" },
  { name: "Pruning & Training", hoursPer1000: 0.3, freqPerYear: 2, appliesTo: "nativeAndOther" },
  { name: "Food Garden Care", hoursPer1000: 2, freqPerYear: 20, appliesTo: "edible" },
  { name: "Pest Monitoring", hoursPer1000: 0.05, freqPerYear: 12, appliesTo: "total" },
  { name: "Leaf/Debris Cleanup", hoursPer1000: 0.15, freqPerYear: 6, appliesTo: "total" },
];

export function calculateLaborBreakdown(p: LaborBreakdownParams) {
  const otherPercent = Math.max(0, 100 - p.turfPercent - p.nativePercent - p.ediblePercent);
  const turfSqft = (p.projectSizeSqft * p.turfPercent) / 100;
  const nativeSqft = (p.projectSizeSqft * p.nativePercent) / 100;
  const edibleSqft = (p.projectSizeSqft * p.ediblePercent) / 100;
  const otherSqft = (p.projectSizeSqft * otherPercent) / 100;

  const getAppliesTo = (key: string) => {
    switch (key) {
      case "turf": return turfSqft;
      case "native": return nativeSqft;
      case "edible": return edibleSqft;
      case "other": return otherSqft;
      case "nativeAndOther": return nativeSqft + otherSqft;
      case "total70": return p.projectSizeSqft * 0.7;
      case "total": return p.projectSizeSqft;
      default: return 0;
    }
  };

  const rows = LABOR_CATEGORIES.map((cat) => {
    const area = getAppliesTo(cat.appliesTo);
    const hours = (area / 1000) * cat.hoursPer1000 * cat.freqPerYear;
    const cost = hours * p.laborRate;
    return { category: cat.name, hours, cost };
  }).filter((r) => r.hours > 0);

  const totalHours = rows.reduce((s, r) => s + r.hours, 0);
  const totalCost = rows.reduce((s, r) => s + r.cost, 0);
  return {
    rows: rows.map((r) => ({ ...r, pctOfTotal: totalHours > 0 ? (r.hours / totalHours) * 100 : 0 })),
    totalHours,
    totalCost,
    hoursPerWeek: totalHours / 52,
  };
}

export interface TurfConversionParams {
  turfAreaSqft: number;
  conversionPercent: number;
  laborRate: number;
  waterCostPer1000Gal: number;
}

export function calculateTurfConversionROI(p: TurfConversionParams) {
  const convertArea = (p.turfAreaSqft * p.conversionPercent) / 100;
  const remainingTurf = p.turfAreaSqft - convertArea;

  const turfMowingCost = (p.turfAreaSqft / 1000) * 0.5 * 28 * p.laborRate;
  const turfWaterCost = (p.turfAreaSqft * 40) / 1000 * p.waterCostPer1000Gal;
  const turfFertilizerCost = p.turfAreaSqft * 0.004 * 25;
  const turfPesticideCost = p.turfAreaSqft * 0.002 * 15;
  const turfTotalAnnual = turfMowingCost + turfWaterCost + turfFertilizerCost + turfPesticideCost;

  const nativeMowingCost = (remainingTurf / 1000) * 0.3 * 2 * p.laborRate;
  const nativeWaterCost = (convertArea * 8 + remainingTurf * 40) / 1000 * p.waterCostPer1000Gal;
  const nativeTotalAnnual = nativeMowingCost + nativeWaterCost + convertArea * 0.1;

  const conversionCostOneTime = convertArea * 3;
  const annualSavings = turfTotalAnnual - nativeTotalAnnual;
  const paybackYears = annualSavings > 0 ? conversionCostOneTime / annualSavings : 0;

  return {
    turfTotalAnnual,
    nativeTotalAnnual,
    annualSavings,
    conversionCostOneTime,
    paybackYears,
    waterSavedGal: (p.turfAreaSqft * 40 - (convertArea * 8 + remainingTurf * 40)),
  };
}
