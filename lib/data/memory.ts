/**
 * Ecological Memory: versioned knowledge base, governance, field bibles.
 * "The Backup Brain of the Biosphere" - human-controlled, offline-capable.
 */

export const KNOWLEDGE_DOMAINS = [
  { id: "native_plants", name: "Native Plant Communities", description: "Species assemblages by region and habitat type" },
  { id: "soils", name: "Soils Data", description: "Soil types, amendments, building practices" },
  { id: "hydrology", name: "Hydrology Patterns", description: "Water movement, infiltration, wetland dynamics" },
  { id: "climate_refugia", name: "Climate Refugia", description: "Safe havens for species under climate change" },
  { id: "seed_sources", name: "Seed Sources", description: "Verified native seed suppliers, collection sites, genetic provenance" },
  { id: "restoration", name: "Restoration Recipes", description: "Proven protocols for ecosystem restoration" },
];

export const GOVERNANCE_PRINCIPLES: Record<string, string> = {
  human_control: "All knowledge updates require human review and approval. AI assists but never decides.",
  transparency: "Every change is logged with who, what, when, and why. No hidden modifications.",
  decentralization: "Knowledge is distributed to physical archives. No single point of failure.",
  scientific_rigor: "Restoration recipes require peer review and field validation before approval.",
  community_voice: "Advisory boards include community members, not just academics.",
  indigenous_sovereignty: "Traditional ecological knowledge is shared only with consent and attribution.",
  offline_capability: "All critical knowledge can be exported to printable, offline formats.",
  living_verification: "Knowledge is cross-validated against living reference sites.",
};

export interface AdvisoryMember {
  name: string;
  role: string;
  affiliation: string;
  expertise: string[];
}

export const ADVISORY_BOARD: AdvisoryMember[] = [
  {
    name: "Dr. Maria Santos",
    role: "Chair",
    affiliation: "University of California, Davis - Department of Plant Sciences",
    expertise: ["Native plant restoration", "Prairie ecology", "Seed provenance"],
  },
  {
    name: "James Crow Feather",
    role: "Indigenous Knowledge Advisor",
    affiliation: "Lakota Land Stewardship Collective",
    expertise: ["Traditional ecological knowledge", "Prairie restoration", "Fire ecology"],
  },
  {
    name: "Dr. Kenji Yamamoto",
    role: "Hydrology Lead",
    affiliation: "Oregon State University - Water Resources",
    expertise: ["Watershed restoration", "Riparian systems", "Salmon habitat"],
  },
  {
    name: "Rosa Martinez",
    role: "Community Representative",
    affiliation: "East Bay Urban Agriculture Coalition",
    expertise: ["Urban food forests", "Community engagement", "Environmental justice"],
  },
  {
    name: "Dr. Elizabeth Thornwood",
    role: "Climate Adaptation Lead",
    affiliation: "NOAA Climate Resilience Division",
    expertise: ["Climate refugia", "Species migration", "Assisted migration"],
  },
];

export interface ScientificCouncilMember {
  name: string;
  title: string;
  institution: string;
  specialization: string;
  publications: number;
  peerReviewCount: number;
}

export const SCIENTIFIC_COUNCIL: ScientificCouncilMember[] = [
  {
    name: "Dr. Thomas Kimmerer",
    title: "Professor of Forest Ecology",
    institution: "Yale School of the Environment",
    specialization: "Eastern deciduous forest restoration",
    publications: 87,
    peerReviewCount: 234,
  },
  {
    name: "Dr. Suzanne Simard",
    title: "Professor of Forest Ecology",
    institution: "University of British Columbia",
    specialization: "Mycorrhizal networks, forest communication",
    publications: 112,
    peerReviewCount: 456,
  },
  {
    name: "Dr. Robin Wall Kimmerer",
    title: "Distinguished Teaching Professor",
    institution: "SUNY College of Environmental Science and Forestry",
    specialization: "Traditional ecological knowledge, bryophyte ecology",
    publications: 64,
    peerReviewCount: 189,
  },
  {
    name: "Dr. Peter Raven",
    title: "President Emeritus",
    institution: "Missouri Botanical Garden",
    specialization: "Plant systematics, conservation biology",
    publications: 523,
    peerReviewCount: 1247,
  },
];

export interface PhysicalArchive {
  id: string;
  name: string;
  archiveType: string;
  region: string;
  country: string;
  holdings: string[];
  hasSeedCollection: boolean;
  hasLivingReference: boolean;
  notes: string;
}

export const PHYSICAL_ARCHIVES: PhysicalArchive[] = [
  {
    id: "archive_001",
    name: "Missouri Botanical Garden",
    archiveType: "Arboretum / Botanic Garden",
    region: "Midwest",
    country: "USA",
    holdings: ["Prairie Restoration Field Bible", "Midwest Native Plant Communities", "Seed Source Registry"],
    hasSeedCollection: true,
    hasLivingReference: true,
    notes: "Primary repository for Midwest prairie restoration knowledge. Living reference prairie on site.",
  },
  {
    id: "archive_002",
    name: "UC Davis Arboretum",
    archiveType: "Arboretum / Botanic Garden",
    region: "California",
    country: "USA",
    holdings: ["California Native Plant Communities", "Mediterranean Climate Restoration", "Drought-Adapted Landscapes"],
    hasSeedCollection: true,
    hasLivingReference: true,
    notes: "Specializes in California native plants and Mediterranean climate analogs.",
  },
  {
    id: "archive_003",
    name: "Tribal Historic Preservation Office - Lakota Nation",
    archiveType: "Tribal / Indigenous Archive",
    region: "Great Plains",
    country: "USA",
    holdings: ["Traditional Fire Ecology", "Sacred Plant Protocols", "Buffalo Prairie Restoration"],
    hasSeedCollection: true,
    hasLivingReference: true,
    notes: "Indigenous knowledge shared with consent. Living reference sites managed with traditional practices.",
  },
  {
    id: "archive_004",
    name: "Svalbard Global Seed Vault - Terravive Repository",
    archiveType: "Seed Bank",
    region: "Arctic",
    country: "Norway",
    holdings: ["Critical Native Species Seed Backup", "Climate Refugia Seed Collections"],
    hasSeedCollection: true,
    hasLivingReference: false,
    notes: "Ultimate backup for critical native species genetics. Updated annually.",
  },
  {
    id: "archive_005",
    name: "Portland Community Center - East Side",
    archiveType: "Community Center",
    region: "Pacific Northwest",
    country: "USA",
    holdings: ["Urban Riparian Restoration Guide", "Pacific Northwest Rain Garden Manual"],
    hasSeedCollection: false,
    hasLivingReference: false,
    notes: "Community-accessible archive. Hosts restoration workshops using Terravive Field Bibles.",
  },
];

export interface FieldBibleTemplate {
  biomeId: string;
  biomeName: string;
  title: string;
  chapters: { title: string; topics: string[] }[];
  timeline: string;
  successMetrics: string[];
  commonFailures: string[];
}

export const FIELD_BIBLE_TEMPLATES: FieldBibleTemplate[] = [
  {
    biomeId: "coastal_dune",
    biomeName: "Coastal Dune System",
    title: "How to Restore a Coastal Dune System",
    chapters: [
      { title: "Understanding Dune Ecology", topics: ["Dune formation", "Pioneer species", "Succession stages", "Salt tolerance"] },
      { title: "Site Assessment", topics: ["Erosion patterns", "Existing vegetation", "Human impacts", "Wildlife corridors"] },
      { title: "Species Selection", topics: ["Primary stabilizers", "Secondary colonizers", "Native grasses", "Salt-tolerant shrubs"] },
      { title: "Planting Techniques", topics: ["Timing", "Spacing", "Wind protection", "Sand fencing"] },
      { title: "Maintenance & Monitoring", topics: ["Watering schedules", "Invasive removal", "Success metrics", "Adaptive management"] },
      { title: "Community Engagement", topics: ["Volunteer coordination", "Education programs", "Signage", "Long-term stewardship"] },
    ],
    timeline: "3-7 years to stable dune vegetation",
    successMetrics: ["80% native cover", "Dune height stability", "Nesting shorebird return", "Reduced erosion"],
    commonFailures: ["Foot traffic damage", "Invasive grass introduction", "Irrigation dependency", "Storm surge before establishment"],
  },
  {
    biomeId: "riparian",
    biomeName: "Riparian Buffer",
    title: "How to Rebuild Riparian Buffers",
    chapters: [
      { title: "Riparian Ecology Basics", topics: ["Stream dynamics", "Flood cycles", "Root-bank stabilization", "Wildlife corridors"] },
      { title: "Watershed Assessment", topics: ["Upstream conditions", "Flow patterns", "Sediment load", "Water quality baseline"] },
      { title: "Native Plant Selection", topics: ["Willows and alders", "Native sedges", "Deep-rooted species", "Shade-providing trees"] },
      { title: "Planting & Installation", topics: ["Live stakes", "Pole plantings", "Containerized stock", "Seeding strategies"] },
      { title: "Bank Stabilization", topics: ["Bioengineering", "Log structures", "Rock placement", "Erosion control fabric"] },
      { title: "Long-term Management", topics: ["Beaver reintroduction", "Invasive control", "Monitoring protocols", "Adaptive restoration"] },
    ],
    timeline: "5-15 years to mature riparian forest",
    successMetrics: ["Stream temperature reduction", "Bank stability", "Fish habitat improvement", "Water quality improvement"],
    commonFailures: ["Flood damage to young plantings", "Beaver exclusion", "Upstream pollution", "Cattle access"],
  },
  {
    biomeId: "prairie",
    biomeName: "Prairie / Grassland",
    title: "How to Re-establish Prairie from Compacted Farmland",
    chapters: [
      { title: "Prairie Ecology", topics: ["Fire regimes", "Grazing dynamics", "Root systems", "Pollinator networks"] },
      { title: "Site Preparation", topics: ["Soil decompaction", "Herbicide history", "Cover cropping", "Weed seed bank assessment"] },
      { title: "Seed Selection & Sourcing", topics: ["Local ecotypes", "Diversity targets", "Warm vs cool season", "Forb ratios"] },
      { title: "Seeding Methods", topics: ["Drill seeding", "Broadcast", "Dormant seeding", "Plugs and transplants"] },
      { title: "Prescribed Fire", topics: ["Fire timing", "Burn planning", "Safety protocols", "Smoke management"] },
      { title: "Grazing Management", topics: ["Mob grazing", "Rest rotation", "Bison vs cattle", "Wildlife integration"] },
      { title: "Monitoring & Adaptation", topics: ["Species counts", "Pollinator surveys", "Soil health", "Carbon sequestration"] },
    ],
    timeline: "5-20 years to mature prairie",
    successMetrics: ["100+ species diversity", "Deep root establishment", "Pollinator return", "Soil carbon increase"],
    commonFailures: ["Weed invasion year 1-3", "Fire suppression", "Mowing too early", "Non-local seed sources"],
  },
  {
    biomeId: "wetland",
    biomeName: "Wetland / Marsh",
    title: "How to Restore Wetland and Marsh Systems",
    chapters: [
      { title: "Wetland Hydrology", topics: ["Water sources", "Seasonal fluctuation", "Groundwater connection", "Drainage history"] },
      { title: "Site Assessment", topics: ["Historic hydrology", "Soil conditions", "Existing seed bank", "Wildlife use"] },
      { title: "Hydrological Restoration", topics: ["Tile removal", "Berm construction", "Outlet control", "Natural water regime"] },
      { title: "Vegetation Establishment", topics: ["Emergent species", "Submergent species", "Wet meadow zones", "Buffer plantings"] },
      { title: "Wildlife Integration", topics: ["Waterfowl habitat", "Amphibian breeding", "Fish passage", "Invertebrate communities"] },
      { title: "Water Quality Functions", topics: ["Nutrient cycling", "Sediment capture", "Pathogen reduction", "Flood attenuation"] },
    ],
    timeline: "3-10 years to functional wetland",
    successMetrics: ["Hydro-period restoration", "Native vegetation dominance", "Amphibian breeding", "Water quality improvement"],
    commonFailures: ["Insufficient water supply", "Invasive Phragmites/cattail", "Nutrient loading from upstream", "Mosquito complaints"],
  },
  {
    biomeId: "urban",
    biomeName: "Urban Ecological Corridor",
    title: "How to Create Urban Ecological Corridors",
    chapters: [
      { title: "Urban Ecology Principles", topics: ["Habitat fragmentation", "Heat island effect", "Pollinator pathways", "Wildlife movement"] },
      { title: "Site Assessment", topics: ["Soil contamination", "Existing vegetation", "Human use patterns", "Connectivity opportunities"] },
      { title: "Native Plant Selection", topics: ["Tough urban natives", "Pollinator plants", "Street tree species", "Green roof species"] },
      { title: "Design for Multiple Functions", topics: ["Stormwater management", "Air quality", "Heat reduction", "Human wellbeing"] },
      { title: "Installation Techniques", topics: ["Soil amendment", "Tree planting", "Bioswales", "Green infrastructure"] },
      { title: "Community Stewardship", topics: ["Volunteer programs", "Education", "Maintenance training", "Long-term funding"] },
    ],
    timeline: "3-15 years to mature urban forest/corridor",
    successMetrics: ["Canopy cover increase", "Pollinator diversity", "Stormwater capture", "Community engagement"],
    commonFailures: ["Vandalism", "Maintenance neglect", "Inappropriate species", "Salt damage"],
  },
];
