export interface NavItem {
  key: string;
  label: string;
  iconKey: string;
  description?: string;
}

export interface NavFolder {
  section: string;
  label: string;
  iconKey: string;
  items: NavItem[];
  defaultExpanded?: boolean;
}

const PROFESSIONAL: NavFolder[] = [
  {
    section: "design",
    label: "Design Workflow",
    iconKey: "compass",
    defaultExpanded: true,
    items: [
      { key: "Dashboard", label: "Dashboard", iconKey: "home", description: "Project overview" },
      { key: "Site Analysis", label: "Site Analysis", iconKey: "site", description: "Analyze your site" },
      { key: "Location Intelligence", label: "Location", iconKey: "location", description: "Ecoregion data" },
      { key: "Client Preferences", label: "Preferences", iconKey: "user", description: "Client inputs" },
      { key: "3D Design Studio", label: "3D Studio", iconKey: "cube", description: "Visualization" },
    ],
  },
  {
    section: "intelligence",
    label: "Plant Intelligence",
    iconKey: "leaf",
    items: [
      { key: "Guild Generator", label: "Guilds", iconKey: "guild", description: "Polyculture design" },
      { key: "Plant Database", label: "Plants", iconKey: "database", description: "Species library" },
      { key: "Edible Landscapes", label: "Edibles", iconKey: "carrot", description: "Food integration" },
      { key: "Container Gardens", label: "Containers", iconKey: "pot", description: "Seasonal designs" },
    ],
  },
  {
    section: "analysis",
    label: "Ecological Analysis",
    iconKey: "eco",
    items: [
      { key: "Ecological Impact", label: "Impact", iconKey: "eco", description: "Biodiversity effects" },
      { key: "Ecological Intelligence", label: "AI Oracles", iconKey: "brain", description: "Expert guidance" },
      { key: "Carbon & Sequestration", label: "Carbon", iconKey: "carbon", description: "Carbon accounting" },
      { key: "Life Cycle Analysis", label: "LCA", iconKey: "cycle", description: "Material analysis" },
    ],
  },
  {
    section: "compliance",
    label: "Standards & Ethics",
    iconKey: "shield",
    items: [
      { key: "Regulatory Compliance", label: "Regulations", iconKey: "check", description: "Local codes" },
      { key: "Policy & Standards", label: "Policy", iconKey: "scale", description: "ANSI/BMP specs" },
      { key: "Ethical Guardrails", label: "Ethics", iconKey: "shield", description: "Refusal policies" },
    ],
  },
  {
    section: "supply",
    label: "Supply Chain",
    iconKey: "truck",
    items: [
      { key: "Supply Chain", label: "Suppliers", iconKey: "truck", description: "Vendor network" },
      { key: "Nursery Dashboard", label: "Nursery Intel", iconKey: "warehouse", description: "Grower insights" },
      { key: "Seed Banking", label: "Seeds", iconKey: "seed", description: "Genetic resources" },
    ],
  },
  {
    section: "project",
    label: "Project Management",
    iconKey: "file",
    items: [
      { key: "Budget Calculator", label: "Budget", iconKey: "calculator", description: "Cost estimates" },
      { key: "Profitability Dashboard", label: "Profitability", iconKey: "chart", description: "ROI analysis" },
      { key: "Project Summary", label: "Summary", iconKey: "file", description: "Export documents" },
    ],
  },
  {
    section: "knowledge",
    label: "Knowledge Systems",
    iconKey: "book",
    items: [
      { key: "Ecological Memory", label: "Memory", iconKey: "book", description: "Version history" },
      { key: "Rapid Deployment", label: "Templates", iconKey: "rocket", description: "Quick starts" },
    ],
  },
];

const JUNIOR: NavFolder[] = [
  {
    section: "design",
    label: "Learn & Design",
    iconKey: "compass",
    defaultExpanded: true,
    items: [
      { key: "Dashboard", label: "Dashboard", iconKey: "home" },
      { key: "Site Analysis", label: "Site Analysis", iconKey: "site" },
      { key: "Location Intelligence", label: "Location", iconKey: "location" },
      { key: "Client Preferences", label: "Preferences", iconKey: "user" },
      { key: "Simulation Lab", label: "Simulation", iconKey: "game" },
    ],
  },
  {
    section: "intelligence",
    label: "Plant Knowledge",
    iconKey: "leaf",
    items: [
      { key: "Guild Generator", label: "Guilds", iconKey: "guild" },
      { key: "Plant Database", label: "Plants", iconKey: "database" },
      { key: "Edible Landscapes", label: "Edibles", iconKey: "carrot" },
      { key: "Container Gardens", label: "Containers", iconKey: "pot" },
    ],
  },
  {
    section: "analysis",
    label: "Analysis",
    iconKey: "eco",
    items: [
      { key: "Ecological Impact", label: "Impact", iconKey: "eco" },
      { key: "Ecological Intelligence", label: "AI Oracles", iconKey: "brain" },
      { key: "Life Cycle Analysis", label: "LCA", iconKey: "cycle" },
    ],
  },
  {
    section: "knowledge",
    label: "Resources",
    iconKey: "book",
    items: [
      { key: "Ecological Memory", label: "Memory", iconKey: "book" },
      { key: "Rapid Deployment", label: "Templates", iconKey: "rocket" },
      { key: "Ethical Guardrails", label: "Ethics", iconKey: "shield" },
      { key: "Seed Banking", label: "Seeds", iconKey: "seed" },
    ],
  },
  {
    section: "project",
    label: "Project",
    iconKey: "file",
    items: [
      { key: "Budget Calculator", label: "Budget", iconKey: "calculator" },
      { key: "Project Summary", label: "Summary", iconKey: "file" },
    ],
  },
];

const MARKETPLACE: NavFolder[] = [
  {
    section: "supply",
    label: "Marketplace",
    iconKey: "truck",
    defaultExpanded: true,
    items: [
      { key: "Dashboard", label: "Dashboard", iconKey: "home" },
      { key: "Supply Chain", label: "Suppliers", iconKey: "truck" },
      { key: "Nursery Dashboard", label: "Nursery Intel", iconKey: "warehouse" },
    ],
  },
  {
    section: "intelligence",
    label: "Products",
    iconKey: "leaf",
    items: [
      { key: "Plant Database", label: "Plants", iconKey: "database" },
      { key: "Container Gardens", label: "Containers", iconKey: "pot" },
      { key: "Edible Landscapes", label: "Edibles", iconKey: "carrot" },
    ],
  },
  {
    section: "analysis",
    label: "Analysis",
    iconKey: "eco",
    items: [
      { key: "Location Intelligence", label: "Location", iconKey: "location" },
      { key: "Life Cycle Analysis", label: "LCA", iconKey: "cycle" },
    ],
  },
  {
    section: "project",
    label: "Procurement",
    iconKey: "file",
    items: [
      { key: "Budget Calculator", label: "Budget", iconKey: "calculator" },
      { key: "Project Summary", label: "Summary", iconKey: "file" },
    ],
  },
];

const NAVIGATION_STRUCTURE: Record<string, NavFolder[]> = {
  Professional: PROFESSIONAL,
  Junior: JUNIOR,
  Marketplace: MARKETPLACE,
};

export function getNavigationForTier(tier: string): NavFolder[] {
  return NAVIGATION_STRUCTURE[tier] ?? PROFESSIONAL;
}

export function getAllNavItemsFlat(tier: string): string[] {
  const folders = getNavigationForTier(tier);
  return folders.flatMap((f) => f.items.map((i) => i.key));
}
