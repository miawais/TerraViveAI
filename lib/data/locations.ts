export interface EcoregionKnowledge {
  name: string;
  description: string;
  states: string[];
  nativePlantCommunities: string[];
  keystoneSpecies: string[];
  indicatorSpecies: string[];
  culturalCommunities: string[];
  foodTraditions: string[];
  heritageCrops: string[];
  hydrologyNotes: string;
  soilNotes: string;
  climateNotes: string;
  localChallenges: string[];
  ecologicalOpportunities: string[];
  restorationPriorities: string[];
  conservationTargets: string[];
}

export const ECOREGION_KNOWLEDGE: Record<string, EcoregionKnowledge> = {
  "Southeastern Coastal Plain": {
    name: "Southeastern Coastal Plain",
    description: "Low, flat to gently rolling plains with sandy soils, high water tables, and extensive wetlands. Home to longleaf pine savannas, pocosins, and Carolina bays.",
    states: ["NC", "SC", "GA", "FL", "AL", "MS", "LA"],
    nativePlantCommunities: ["Longleaf pine savanna", "Maritime forest", "Pocosin wetland", "Carolina bay", "Blackwater swamp", "Salt marsh", "Live oak hammock"],
    keystoneSpecies: ["Longleaf pine (Pinus palustris)", "Live oak (Quercus virginiana)", "Saw palmetto (Serenoa repens)", "Bald cypress (Taxodium distichum)", "Wiregrass (Aristida stricta)"],
    indicatorSpecies: ["Gopher tortoise", "Red-cockaded woodpecker", "Eastern diamondback rattlesnake", "Flatwoods salamander"],
    culturalCommunities: ["Gullah Geechee", "African American (Deep South heritage)", "Seminole/Creek/Muscogee", "Cajun/Acadian"],
    foodTraditions: ["Lowcountry cuisine", "Gullah rice culture", "Seafood", "Field peas and greens", "Sweet potatoes", "Hoppin' John"],
    heritageCrops: ["Carolina Gold rice", "Sea Island cotton", "Benne (sesame)", "Cowpeas", "Sorghum", "Seminole pumpkin", "Datil pepper"],
    hydrologyNotes: "High water tables, seasonal flooding, blackwater streams, extensive wetlands.",
    soilNotes: "Predominantly sandy, acidic Ultisols. Organic-rich Histosols in wetlands.",
    climateNotes: "Hot, humid summers. Mild winters. High rainfall. Hurricane exposure.",
    localChallenges: ["Sea level rise and saltwater intrusion", "Hurricane vulnerability", "Fire suppression degrading pine savannas", "Invasive species (cogongrass, Chinese privet)"],
    ecologicalOpportunities: ["Longleaf pine restoration", "Living shorelines", "Prescribed fire management", "Native pollinator habitat corridors"],
    restorationPriorities: ["Longleaf pine ecosystem restoration", "Wetland protection and restoration", "Maritime forest conservation"],
    conservationTargets: ["Red-cockaded woodpecker habitat", "Gopher tortoise colonies", "Carolina bay wetlands", "Coastal dune systems"],
  },
  "Piedmont": {
    name: "Piedmont",
    description: "Rolling hills between the Coastal Plain and Blue Ridge, with deep clay soils and historically extensive oak-hickory forests.",
    states: ["VA", "NC", "SC", "GA", "AL", "MD", "PA", "NJ"],
    nativePlantCommunities: ["Oak-hickory forest", "Piedmont prairie (remnant)", "Piedmont seepage forest", "Mesic mixed hardwood forest", "Piedmont bottomland forest", "Granite outcrop community"],
    keystoneSpecies: ["White oak (Quercus alba)", "Tulip poplar (Liriodendron tulipifera)", "American beech (Fagus grandifolia)", "River birch (Betula nigra)", "Eastern redbud (Cercis canadensis)"],
    indicatorSpecies: ["Wood thrush", "Box turtle", "Marbled salamander", "Georgia aster"],
    culturalCommunities: ["African American (Piedmont heritage)", "Cherokee (historical)", "Scots-Irish Appalachian", "German immigrant farming communities"],
    foodTraditions: ["Southern comfort food", "Piedmont BBQ (vinegar-based)", "Muscadine grapes and wine", "Field corn and cornbread", "Collard greens", "Sweet potato pie"],
    heritageCrops: ["Bloody Butcher corn", "Cherokee Purple tomato", "Muscadine grapes", "Hickory King corn", "Turkey Craw beans", "Whippoorwill cowpeas"],
    hydrologyNotes: "Rolling topography with numerous streams. Significant erosion history from cotton cultivation.",
    soilNotes: "Deep red clay Ultisols. Compacted and eroded from historical agriculture.",
    climateNotes: "Four distinct seasons. Hot, humid summers. Variable winters. Drought increasingly common.",
    localChallenges: ["Urban sprawl and habitat fragmentation", "Eroded and compacted soils", "Invasive species (kudzu, Japanese stiltgrass)", "Stream impairment", "Deer overpopulation"],
    ecologicalOpportunities: ["Urban forest restoration", "Piedmont prairie remnant protection", "Stream buffer enhancement", "Native meadow establishment", "Food forest development"],
    restorationPriorities: ["Stream corridor restoration", "Oak-hickory forest regeneration", "Piedmont prairie restoration", "Soil health improvement"],
    conservationTargets: ["Georgia aster populations", "Granite outcrop endemics", "Interior forest bird habitat", "Native pollinator corridors"],
  },
  "Northern Lakes and Forests": {
    name: "Northern Lakes and Forests",
    description: "Glaciated landscape with numerous lakes, mixed conifer-hardwood forests, and cold winters.",
    states: ["MN", "WI", "MI", "ON"],
    nativePlantCommunities: ["Northern hardwood forest", "Conifer swamp", "Bog", "Lakeshore", "Sand dune"],
    keystoneSpecies: ["Sugar maple (Acer saccharum)", "White pine (Pinus strobus)", "Paper birch (Betula papyrifera)", "Tamarack (Larix laricina)", "Wild rice (Zizania palustris)"],
    indicatorSpecies: ["Gray wolf", "Common loon", "Moose", "Lady's slipper orchid"],
    culturalCommunities: ["Ojibwe", "Anishinaabe", "Scandinavian immigrant", "Finnish American"],
    foodTraditions: ["Wild rice harvest", "Maple syrup", "Fish (walleye, lake trout)", "Berries (blueberry, cranberry)"],
    heritageCrops: ["Wild rice", "Cranberry", "Blueberry", "Maple syrup"],
    hydrologyNotes: "Abundant lakes and wetlands. Groundwater-fed streams. Ice cover in winter.",
    soilNotes: "Glacial till, sandy outwash, organic peat in bogs. Often acidic.",
    climateNotes: "Cold winters, short growing season. Heavy snow. Lake-effect precipitation.",
    localChallenges: ["Climate change (shorter ice season)", "Invasive species (earthworms, buckthorn)", "Lake eutrophication", "Deer browse"],
    ecologicalOpportunities: ["Wild rice restoration", "Old-growth forest protection", "Shoreline restoration", "Carbon sequestration in peatlands"],
    restorationPriorities: ["Wetland restoration", "Native forest regeneration", "Shoreline buffer establishment"],
    conservationTargets: ["Common loon nesting habitat", "Old-growth pine", "Wild rice beds", "Bog ecosystems"],
  },
};

export const ECOREGION_IDS = Object.keys(ECOREGION_KNOWLEDGE);

export function getEcoregionById(id: string): EcoregionKnowledge | undefined {
  return ECOREGION_KNOWLEDGE[id];
}

export function getAllEcoregions(): EcoregionKnowledge[] {
  return Object.values(ECOREGION_KNOWLEDGE);
}

/** Typical USDA hardiness zones for the ecoregion (for plant recommendations). */
const ECOREGION_CLIMATE_ZONES: Record<string, string[]> = {
  "Southeastern Coastal Plain": ["7", "8", "9"],
  Piedmont: ["6", "7", "8"],
  "Northern Lakes and Forests": ["3", "4", "5"],
};

export function getClimateZonesForEcoregion(ecoregionId: string): string[] {
  return ECOREGION_CLIMATE_ZONES[ecoregionId] ?? ["5", "6", "7"];
}
