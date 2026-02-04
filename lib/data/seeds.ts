/**
 * Seed banking & future species: priority species, no-regrets lists, reference ecosystems.
 */

export type ConservationPriority = "Critical" | "High" | "Moderate" | "Standard" | "Secure";
export type ClimateTrajectory =
  | "Range Expanding Northward"
  | "Range Expanding Upslope"
  | "Range Contracting"
  | "Range Relatively Stable"
  | "Range Becoming Fragmented"
  | "Trajectory Unknown - Research Needed";
export type StorageType = "Orthodox - Standard Dry Cold" | "Recalcitrant - Cannot Be Dried" | "Intermediate" | "Requires Vegetative" | "Requires Cryopreservation";

export interface PrioritySeedSpecies {
  id: string;
  speciesName: string;
  commonName: string;
  family: string;
  ecoregion: string;
  conservationPriority: ConservationPriority;
  climateTrajectory: ClimateTrajectory;
  ecosystemRoles: string[];
  storageType: StorageType;
  seedViabilityYears: number;
  collectionWindow: string;
  currentRange: string;
  projectedRange2050: string;
  restorationPotential: string;
  culturalSignificance?: string;
  existingCollections: string[];
  collectionGaps: string[];
}

export interface NoRegretsSpecies {
  id: string;
  speciesName: string;
  commonName: string;
  ecoregion: string;
  currentRange: string;
  futureSuitability: string;
  climateResilienceScore: number;
  noRegretsRationale: string;
  companionSpecies: string[];
  avoidWith: string[];
  sourceRecommendations: string[];
}

export interface ReferenceEcosystem {
  id: string;
  name: string;
  description: string;
  targetEcoregion: string;
  climateAnalogLocation: string;
  sizeRequirements: string;
  designPrinciples: string[];
  managementRequirements: string[];
  replicationGuidance: string;
}

export interface BotanicGardenCollection {
  id: string;
  collectionName: string;
  purpose: string;
  targetClimateScenario: string;
  priorityGenera: string[];
  spaceRequirements: string;
  managementIntensity: string;
  seedDistributionPotential: string;
}

export const PRIORITY_SEED_SPECIES: PrioritySeedSpecies[] = [
  {
    id: "quercus_lobata",
    speciesName: "Quercus lobata",
    commonName: "Valley Oak",
    family: "Fagaceae",
    ecoregion: "California Chaparral & Woodlands",
    conservationPriority: "High",
    climateTrajectory: "Range Contracting",
    ecosystemRoles: ["Keystone Species", "Wildlife Food", "Carbon Sink"],
    storageType: "Recalcitrant - Cannot Be Dried",
    seedViabilityYears: 1,
    collectionWindow: "October-November",
    currentRange: "California Central Valley, Coast Ranges, Sierra foothills",
    projectedRange2050: "Range contraction in southern and low-elevation areas; refugia in north-facing slopes",
    restorationPotential: "Critical for valley and foothill restoration; keystone species supporting 300+ wildlife species",
    culturalSignificance: "Sacred to many California tribes; traditional food source (acorns)",
    existingCollections: ["UC Davis Arboretum", "Rancho Santa Ana Botanic Garden"],
    collectionGaps: ["Southern Sierra populations", "Isolated Central Valley remnants"],
  },
  {
    id: "asclepias_tuberosa",
    speciesName: "Asclepias tuberosa",
    commonName: "Butterfly Milkweed",
    family: "Apocynaceae",
    ecoregion: "Tallgrass Prairie",
    conservationPriority: "High",
    climateTrajectory: "Range Relatively Stable",
    ecosystemRoles: ["Critical Pollinator Support", "Ecosystem Health Indicator"],
    storageType: "Orthodox - Standard Dry Cold",
    seedViabilityYears: 3,
    collectionWindow: "September-October",
    currentRange: "Eastern and Central North America",
    projectedRange2050: "Stable with possible northern expansion",
    restorationPotential: "Essential for monarch butterfly conservation; highly visible for public engagement",
    culturalSignificance: "Traditional medicinal use by many tribes",
    existingCollections: ["Missouri Botanical Garden", "Chicago Botanic Garden"],
    collectionGaps: ["Western edge populations", "Southern Great Plains"],
  },
  {
    id: "torreya_taxifolia",
    speciesName: "Torreya taxifolia",
    commonName: "Florida Torreya",
    family: "Taxaceae",
    ecoregion: "Southeastern Coastal Plain",
    conservationPriority: "Critical",
    climateTrajectory: "Range Contracting",
    ecosystemRoles: ["Foundation Species", "Ecosystem Health Indicator"],
    storageType: "Recalcitrant - Cannot Be Dried",
    seedViabilityYears: 1,
    collectionWindow: "September-November",
    currentRange: "Apalachicola River region, Florida/Georgia",
    projectedRange2050: "Functionally extinct in wild without intervention; assisted migration being tested",
    restorationPotential: "Iconic species for climate adaptation discussion; testing assisted migration",
    culturalSignificance: "State endangered species; symbol of climate vulnerability",
    existingCollections: ["Atlanta Botanical Garden", "Torreya Guardians (citizen science)"],
    collectionGaps: ["Wild population nearly collapsed due to fungal disease"],
  },
  {
    id: "pinus_ponderosa",
    speciesName: "Pinus ponderosa",
    commonName: "Ponderosa Pine",
    family: "Pinaceae",
    ecoregion: "Rocky Mountain Forests",
    conservationPriority: "High",
    climateTrajectory: "Range Expanding Upslope",
    ecosystemRoles: ["Foundation Species", "Carbon Sink", "Wildlife Food"],
    storageType: "Orthodox - Standard Dry Cold",
    seedViabilityYears: 5,
    collectionWindow: "August-October",
    currentRange: "Rocky Mountains, Pacific Northwest, Southwest",
    projectedRange2050: "Low-elevation populations stressed; suitable habitat shifting upslope",
    restorationPotential: "Essential for post-fire restoration; major reforestation species",
    culturalSignificance: "Traditional food source (pine nuts) and building material",
    existingCollections: ["USFS National Seed Laboratory", "Multiple state tree nurseries"],
    collectionGaps: ["Climate-adapted seed from leading edge populations", "Fire-resistant phenotypes"],
  },
  {
    id: "bouteloua_gracilis",
    speciesName: "Bouteloua gracilis",
    commonName: "Blue Grama",
    family: "Poaceae",
    ecoregion: "Great Plains Grasslands",
    conservationPriority: "Moderate",
    climateTrajectory: "Range Expanding Northward",
    ecosystemRoles: ["Foundation Species", "Soil Building", "Carbon Sink"],
    storageType: "Orthodox - Standard Dry Cold",
    seedViabilityYears: 5,
    collectionWindow: "July-September",
    currentRange: "Great Plains from Canada to Mexico",
    projectedRange2050: "Northward expansion; increased importance as climate warms",
    restorationPotential: "Key species for prairie restoration; excellent for carbon sequestration",
    culturalSignificance: "Traditional grazing land management",
    existingCollections: ["Plant Materials Centers (NRCS)", "Native seed producers"],
    collectionGaps: ["Northern edge populations for future climate", "High drought-tolerance sources"],
  },
  {
    id: "quercus_virginiana",
    speciesName: "Quercus virginiana",
    commonName: "Live Oak",
    family: "Fagaceae",
    ecoregion: "Southeastern Coastal Plain",
    conservationPriority: "High",
    climateTrajectory: "Range Expanding Northward",
    ecosystemRoles: ["Keystone Species", "Wildlife Food", "Carbon Sink"],
    storageType: "Recalcitrant - Cannot Be Dried",
    seedViabilityYears: 1,
    collectionWindow: "October-December",
    currentRange: "Coastal Southeast, Gulf Coast, Texas",
    projectedRange2050: "Northern expansion possible; hurricane resilience becoming critical",
    restorationPotential: "Critical for coastal resilience; iconic Southern landscape tree",
    culturalSignificance: "Historic and cultural icon; Treaty Oaks, plantation landscapes",
    existingCollections: ["Various botanical gardens", "University collections"],
    collectionGaps: ["Hurricane-resistant phenotypes", "Salt-tolerant populations"],
  },
];

export const NO_REGRETS_BY_ECOREGION: Record<string, NoRegretsSpecies[]> = {
  "Eastern Deciduous Forest": [
    {
      id: "quercus_bicolor",
      speciesName: "Quercus bicolor",
      commonName: "Swamp White Oak",
      ecoregion: "Eastern Deciduous Forest",
      currentRange: "Eastern US, especially wet sites",
      futureSuitability: "Excellent - tolerates both wet and dry extremes",
      climateResilienceScore: 92,
      noRegretsRationale:
        "Tolerates flooding AND drought, wide pH range, valuable wildlife species, urban-tolerant",
      companionSpecies: ["Nyssa sylvatica", "Betula nigra", "Carya laciniosa"],
      avoidWith: ["Juglans nigra (allelopathy)", "Highly alkaline-intolerant species"],
      sourceRecommendations: [
        "Local seed sources preferred",
        "Consider sources 100-200 miles south for climate adaptation",
      ],
    },
    {
      id: "cercis_canadensis",
      speciesName: "Cercis canadensis",
      commonName: "Eastern Redbud",
      ecoregion: "Eastern Deciduous Forest",
      currentRange: "Eastern and Central North America",
      futureSuitability: "Excellent - wide climate tolerance",
      climateResilienceScore: 88,
      noRegretsRationale:
        "Heat-tolerant, drought-tolerant once established, early pollinator resource, beautiful",
      companionSpecies: ["Cornus florida", "Amelanchier species", "Viburnum species"],
      avoidWith: ["Deep shade situations", "Poorly drained clay"],
      sourceRecommendations: ["Wide genetic base; southern sources may perform well in warming north"],
    },
    {
      id: "carya_ovata",
      speciesName: "Carya ovata",
      commonName: "Shagbark Hickory",
      ecoregion: "Eastern Deciduous Forest",
      currentRange: "Eastern North America",
      futureSuitability: "Good - deep roots provide drought resilience",
      climateResilienceScore: 85,
      noRegretsRationale:
        "Deep taproots for drought tolerance, wildlife value, excellent lumber, long-lived",
      companionSpecies: ["Quercus alba", "Quercus rubra", "Juglans nigra"],
      avoidWith: ["Wet sites", "Urban stress"],
      sourceRecommendations: ["Local sources; slow to establish but very long-lived"],
    },
  ],
  "Pacific Northwest Forests": [
    {
      id: "pseudotsuga_menziesii",
      speciesName: "Pseudotsuga menziesii",
      commonName: "Douglas-fir",
      ecoregion: "Pacific Northwest Forests",
      currentRange: "Pacific Coast to Rocky Mountains",
      futureSuitability: "Good with proper seed source selection",
      climateResilienceScore: 80,
      noRegretsRationale:
        "If seed sourced from appropriate climate analog, extremely valuable timber and wildlife tree",
      companionSpecies: ["Thuja plicata", "Acer macrophyllum", "Polystichum munitum"],
      avoidWith: ["Wet, poorly-drained sites", "South-facing hot slopes at low elevation"],
      sourceRecommendations: [
        "CRITICAL: Use seed from locations matching FUTURE climate, not current climate",
      ],
    },
    {
      id: "acer_circinatum",
      speciesName: "Acer circinatum",
      commonName: "Vine Maple",
      ecoregion: "Pacific Northwest Forests",
      currentRange: "Pacific Northwest understory",
      futureSuitability: "Excellent - shade and drought tolerant",
      climateResilienceScore: 90,
      noRegretsRationale:
        "Flexible habitat requirements, beautiful fall color, wildlife cover, fire-resilient sprouter",
      companionSpecies: ["Pseudotsuga menziesii", "Thuja plicata", "Gaultheria shallon"],
      avoidWith: ["Full sun in hot climates", "Alkaline soils"],
      sourceRecommendations: ["Local sources; relatively stable range"],
    },
  ],
  "Great Plains Grasslands": [
    {
      id: "bouteloua_curtipendula",
      speciesName: "Bouteloua curtipendula",
      commonName: "Sideoats Grama",
      ecoregion: "Great Plains Grasslands",
      currentRange: "Throughout Great Plains",
      futureSuitability: "Excellent - extreme drought tolerance",
      climateResilienceScore: 95,
      noRegretsRationale:
        "One of the most drought-tolerant native grasses, wide range, excellent for restoration",
      companionSpecies: ["Bouteloua gracilis", "Schizachyrium scoparium", "Ratibida columnifera"],
      avoidWith: ["Wet sites", "Heavy shade"],
      sourceRecommendations: ["Wide genetic base; can use sources from warmer/drier areas"],
    },
    {
      id: "ratibida_columnifera",
      speciesName: "Ratibida columnifera",
      commonName: "Mexican Hat",
      ecoregion: "Great Plains Grasslands",
      currentRange: "Central North America, expanding",
      futureSuitability: "Excellent - heat and drought tolerant",
      climateResilienceScore: 94,
      noRegretsRationale:
        "Extremely adaptable, long bloom season for pollinators, self-seeding, beautiful",
      companionSpecies: ["Bouteloua species", "Echinacea angustifolia", "Liatris punctata"],
      avoidWith: ["Heavy clay", "Persistent wet conditions"],
      sourceRecommendations: ["Very adaptable; source widely available"],
    },
  ],
  "California Chaparral & Woodlands": [
    {
      id: "quercus_agrifolia",
      speciesName: "Quercus agrifolia",
      commonName: "Coast Live Oak",
      ecoregion: "California Chaparral & Woodlands",
      currentRange: "California Coast Ranges",
      futureSuitability: "Good - evergreen drought tolerance",
      climateResilienceScore: 82,
      noRegretsRationale:
        "Evergreen, extremely drought tolerant, keystone wildlife species, fire adapted",
      companionSpecies: ["Heteromeles arbutifolia", "Arctostaphylos species", "Salvia species"],
      avoidWith: ["Summer irrigation", "Wet clay soils"],
      sourceRecommendations: ["Local sources; coastal populations for coastal sites"],
    },
    {
      id: "ceanothus",
      speciesName: "Ceanothus species",
      commonName: "California Lilac (various)",
      ecoregion: "California Chaparral & Woodlands",
      currentRange: "California endemic genus",
      futureSuitability: "Excellent - nitrogen fixing, drought adapted",
      climateResilienceScore: 90,
      noRegretsRationale:
        "Nitrogen fixers, excellent pollinator plants, many species for different niches, fire-adapted",
      companionSpecies: ["Quercus agrifolia", "Arctostaphylos species", "Salvia mellifera"],
      avoidWith: ["Summer irrigation", "Clay soils with poor drainage"],
      sourceRecommendations: ["Species-specific; match to site conditions"],
    },
  ],
};

export const REFERENCE_ECOSYSTEMS: ReferenceEcosystem[] = [
  {
    id: "REF-001",
    name: "Future Prairie Reference - Northern Great Plains 2050",
    description:
      "A living model of what sustainable prairie might look like in the northern Great Plains under mid-century climate conditions, featuring species from current southern ranges.",
    targetEcoregion: "Great Plains",
    climateAnalogLocation: "Current climate of central Kansas/Oklahoma as analog for Minnesota 2050",
    sizeRequirements: "Minimum 2 acres for functional demonstration; 10+ acres ideal",
    designPrinciples: [
      "Represent species from current climate analog locations",
      "Include full seasonal succession of bloom",
      "Maintain minimum viable populations for seed production",
      "Demonstrate multiple management regimes (burn, graze, rest)",
    ],
    managementRequirements: [
      "Prescribed fire every 2-4 years",
      "Optional managed grazing",
      "Invasive species monitoring and control",
      "Seed harvest protocols for distribution",
    ],
    replicationGuidance:
      "This reference can be adapted to other northern sites by adjusting species mix based on local soils and moisture. Key is sourcing seed from climate analog locations approximately 200-400 miles south of planting site.",
  },
  {
    id: "REF-002",
    name: "Resilient Eastern Forest Reference - Climate-Forward",
    description:
      "A diverse eastern forest community designed for resilience under climate change, featuring species expected to thrive under 2050-2100 conditions.",
    targetEcoregion: "Eastern Deciduous Forest",
    climateAnalogLocation: "Current climate of central Virginia/North Carolina as analog for Ohio 2050",
    sizeRequirements: "Minimum 5 acres; 20+ acres for full canopy development",
    designPrinciples: [
      "Multiple canopy ages for structural diversity",
      "Wide spacing to reduce competition stress",
      "Include wet and dry microsites",
      "Represent full successional sequence",
      "Prioritize genetic diversity over uniformity",
    ],
    managementRequirements: [
      "Deer management essential",
      "Invasive plant control ongoing",
      "Canopy gap creation for regeneration",
      "Long-term monitoring program",
    ],
    replicationGuidance:
      "Adaptable to other eastern sites by adjusting species mix based on local conditions. Focus on species with wide climate tolerances and source genetics from warmer portions of current ranges.",
  },
  {
    id: "REF-003",
    name: "Coastal Resilience Reference - Storm-Adapted",
    description:
      "A coastal forest and shrubland designed to demonstrate hurricane and sea-level resilience, featuring salt-tolerant and wind-resistant species.",
    targetEcoregion: "Southeastern Coastal Plain",
    climateAnalogLocation: "Current Florida coastal as analog for Georgia/Carolina coast 2050",
    sizeRequirements: "Minimum 3 acres; ideally connected to natural coastal habitat",
    designPrinciples: [
      "Demonstrate salt tolerance zonation",
      "Include living shoreline elements",
      "Show hurricane recovery succession",
      "Integrate stormwater management",
      "Model retreating landscape design",
    ],
    managementRequirements: [
      "Post-storm assessment protocols",
      "Minimal intervention management",
      "Invasive control (especially Phragmites)",
      "Sea-level rise monitoring",
    ],
    replicationGuidance:
      "This reference is particularly valuable for communities facing coastal climate adaptation decisions. Species selection should be adjusted based on salinity levels and flood frequency.",
  },
];

export const BOTANIC_GARDEN_COLLECTIONS: BotanicGardenCollection[] = [
  {
    id: "BGC-001",
    collectionName: "Climate Refuge Oaks (Quercus)",
    purpose:
      "Conserve genetic diversity of oak species vulnerable to climate change, particularly recalcitrant-seeded species difficult to store",
    targetClimateScenario: "RCP 4.5 and RCP 8.5 2050-2100",
    priorityGenera: ["Quercus"],
    spaceRequirements: "0.5-2 acres per comprehensive species collection",
    managementIntensity: "Moderate - oaks are generally low-maintenance once established",
    seedDistributionPotential:
      "Living collections can serve as seed orchards for restoration; however, many oaks are recalcitrant and require immediate use",
  },
  {
    id: "BGC-002",
    collectionName: "Pollinator Keystone Collection",
    purpose:
      "Maintain living collections of native plants critical for pollinator conservation, with emphasis on climate-resilient species and extended bloom periods",
    targetClimateScenario: "All scenarios - pollinator plants essential regardless",
    priorityGenera: ["Asclepias", "Monarda", "Solidago", "Aster", "Echinacea", "Liatris", "Penstemon", "Salvia"],
    spaceRequirements: "0.25-0.5 acres for comprehensive collection with demonstration gardens",
    managementIntensity: "Low to moderate - most are adapted to lean conditions",
    seedDistributionPotential: "High - most pollinator plants have orthodox seeds suitable for distribution",
  },
];

export function getEcoregionsForNoRegrets(): string[] {
  return Object.keys(NO_REGRETS_BY_ECOREGION);
}

export function getNoRegretsForEcoregion(ecoregion: string): NoRegretsSpecies[] {
  return NO_REGRETS_BY_ECOREGION[ecoregion] ?? [];
}

export function getPrioritySpeciesByEcoregion(ecoregion: string): PrioritySeedSpecies[] {
  return PRIORITY_SEED_SPECIES.filter(
    (s) => s.ecoregion.toLowerCase().includes(ecoregion.toLowerCase())
  );
}

export function getPrioritySpeciesByConservation(priority: ConservationPriority): PrioritySeedSpecies[] {
  return PRIORITY_SEED_SPECIES.filter((s) => s.conservationPriority === priority);
}
