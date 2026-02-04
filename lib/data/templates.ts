/**
 * Rapid deployment templates: quick-start scenarios with estimated impact, time, and cost.
 */

export interface DeploymentTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  estimatedWeeks: number;
  estimatedCostMin: number;
  estimatedCostMax: number;
  scale: string;
  impactSummary: string[];
  bestFor: string[];
  keySteps: string[];
  linkToTools: string[];
}

export const DEPLOYMENT_TEMPLATES: DeploymentTemplate[] = [
  {
    id: "lawn_conversion",
    name: "Lawn to Native Meadow",
    description: "Convert conventional turf to a low-mow native meadow or prairie patch. Reduces water, fertilizer, and mowing while supporting pollinators and birds.",
    category: "Lawn conversion",
    estimatedWeeks: 4,
    estimatedCostMin: 3,
    estimatedCostMax: 8,
    scale: "500 sq ft – 1 acre",
    impactSummary: [
      "60–80% reduction in water use after establishment",
      "Eliminate fertilizer and herbicide inputs",
      "Carbon sequestration from deep-rooted grasses",
      "Pollinator and bird habitat creation",
    ],
    bestFor: ["Residential yards", "Commercial edges", "Parkway strips", "School grounds"],
    keySteps: [
      "Site assessment and soil test",
      "Turf removal (smother, strip, or organic herbicide)",
      "Seed or plug selection for your ecoregion",
      "Seedbed prep and seeding/planting",
      "First-year weed management and irrigation",
      "Year 2+ prescribed burn or mow (optional)",
    ],
    linkToTools: ["Site Analysis", "Plant Database", "Budget Calculator", "LCA (turf grading)"],
  },
  {
    id: "pollinator_garden",
    name: "Pollinator Garden (Small Scale)",
    description: "A focused planting of native forbs and shrubs that provide nectar and host plants for bees, butterflies, and other pollinators. Ideal for yards and rain gardens.",
    category: "Pollinator support",
    estimatedWeeks: 2,
    estimatedCostMin: 0.5,
    estimatedCostMax: 2,
    scale: "50–500 sq ft",
    impactSummary: [
      "Season-long bloom sequence for pollinators",
      "Monarch and other butterfly host plants",
      "Low water once established",
      "Educational and aesthetic value",
    ],
    bestFor: ["Residential", "Schools", "Community gardens", "Park edges"],
    keySteps: [
      "Choose sun exposure (full sun best for most pollinator plants)",
      "Select 8–15 species for staggered bloom (spring–fall)",
      "Include host plants (e.g. milkweed for monarchs)",
      "Prepare soil, plant plugs or seed",
      "Mulch and water through first season",
    ],
    linkToTools: ["Plant Database", "Guilds", "Site Analysis"],
  },
  {
    id: "rain_garden",
    name: "Rain Garden / Bioswale",
    description: "A depressional planting that captures runoff, reduces flooding, and filters pollutants. Uses water-loving natives adapted to wet-dry cycles.",
    category: "Stormwater",
    estimatedWeeks: 3,
    estimatedCostMin: 2,
    estimatedCostMax: 6,
    scale: "100–1,000 sq ft typical",
    impactSummary: [
      "Stormwater capture and infiltration",
      "Reduced runoff and nutrient loading",
      "Groundwater recharge",
      "Habitat for wetland-adapted species",
    ],
    bestFor: ["Downspout outlets", "Driveway edges", "Street bioswales", "Parking lot margins"],
    keySteps: [
      "Identify drainage area and soil type",
      "Size basin (typically 5–10% of drainage area)",
      "Select species for wet bottom and dry edges",
      "Excavate and amend if needed",
      "Plant and mulch; establish overflow path",
    ],
    linkToTools: ["Site Analysis", "Plant Database", "Location (ecoregion)"],
  },
  {
    id: "hedgerow",
    name: "Native Hedgerow / Windbreak",
    description: "A linear planting of native shrubs and small trees that provides wildlife corridor, windbreak, and visual screening. Replaces invasive or high-maintenance hedges.",
    category: "Habitat corridor",
    estimatedWeeks: 2,
    estimatedCostMin: 1,
    estimatedCostMax: 4,
    scale: "50–300 linear ft",
    impactSummary: [
      "Wildlife corridor and bird nesting",
      "Wind reduction and microclimate",
      "Carbon and biodiversity per linear foot",
      "Low maintenance vs. sheared hedge",
    ],
    bestFor: ["Farm edges", "Residential boundaries", "Road buffers", "Agricultural riparian"],
    keySteps: [
      "Map line and sun/soil conditions",
      "Choose mix of shrubs/small trees (thorny for security if desired)",
      "Stagger species for structure and bloom",
      "Plant at recommended spacing",
      "Weed and water year one; minimal care after",
    ],
    linkToTools: ["Plant Database", "Guilds", "LCA (plant alternatives)"],
  },
  {
    id: "container_quick",
    name: "Container Garden (Seasonal)",
    description: "Thriller-filler-spiller container design for patio or entrance. One-season setup with option to rotate by season.",
    category: "Containers",
    estimatedWeeks: 1,
    estimatedCostMin: 0.04,
    estimatedCostMax: 0.1,
    scale: "1–5 containers",
    impactSummary: [
      "Immediate color and interest",
      "Pollinator plants in small space",
      "Edible options (herbs, small veg)",
      "Low commitment, easy to change",
    ],
    bestFor: ["Apartments", "Small patios", "Entryways", "Events"],
    keySteps: [
      "Pick container size and sun exposure",
      "Choose recipe by season (spring/summer/fall)",
      "Select thriller, filler, spiller plants",
      "Pot with quality soil, plant, water",
    ],
    linkToTools: ["Containers"],
  },
  {
    id: "turf_alternative",
    name: "Turf Alternative (No-Mow / Low-Mow)",
    description: "Replace high-input turf with fine fescue blend, buffalo grass, or sedge lawn. Keeps a lawn look with minimal mowing and no chemicals.",
    category: "Lawn conversion",
    estimatedWeeks: 2,
    estimatedCostMin: 1,
    estimatedCostMax: 3,
    scale: "500–5,000 sq ft",
    impactSummary: [
      "1–4 mows per year vs. 20+",
      "No fertilizer or herbicide",
      "50–90% less water",
      "Lower carbon footprint",
    ],
    bestFor: ["Residential lawns", "Office parks", "Low-traffic areas"],
    keySteps: [
      "Assess sun and soil (match species to site)",
      "Kill or strip existing turf",
      "Prepare seedbed; seed or sod",
      "Irrigate through establishment",
      "Optional mow 1–3x/year for tidiness",
    ],
    linkToTools: ["LCA (turf grading)", "Budget Calculator", "Site Analysis"],
  },
];

export function getTemplatesByCategory(category: string): DeploymentTemplate[] {
  return DEPLOYMENT_TEMPLATES.filter((t) => t.category === category);
}

export function getTemplateById(id: string): DeploymentTemplate | undefined {
  return DEPLOYMENT_TEMPLATES.find((t) => t.id === id);
}

export function getCategories(): string[] {
  return Array.from(new Set(DEPLOYMENT_TEMPLATES.map((t) => t.category)));
}
