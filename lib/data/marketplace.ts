export type VendorCategory =
  | "Nursery/Grower"
  | "Site Furnishing"
  | "Bollards & Barriers"
  | "Playground Equipment"
  | "Landscape Lighting"
  | "Irrigation Systems"
  | "Hardscape Materials";

export interface Supplier {
  id: string;
  name: string;
  type: string;
  location: string;
  region: string;
  specializations: string[];
  certifications: string[];
  leadTimeWeeks: number;
  capacityPlantsAnnual: number;
  reliabilityScore: number;
  yearsInNetwork: number;
  contactEmail: string;
}

export const SUPPLIER_REGISTRY: Supplier[] = [
  { id: "SUP001", name: "Heritage Oak Nursery", type: "Grower", location: "Portland, OR", region: "Pacific Northwest", specializations: ["Native Trees", "Shade Trees", "Deciduous"], certifications: ["USDA Organic", "Native Plant Society Certified"], leadTimeWeeks: 4, capacityPlantsAnnual: 50000, reliabilityScore: 94, yearsInNetwork: 5, contactEmail: "orders@heritageoaknursery.com" },
  { id: "SUP002", name: "Prairie Moon Nursery", type: "Grower", location: "Winona, MN", region: "Midwest", specializations: ["Native Perennials", "Prairie Grasses", "Wildflowers"], certifications: ["Native Plant Society Certified", "Pollinator Habitat"], leadTimeWeeks: 2, capacityPlantsAnnual: 200000, reliabilityScore: 97, yearsInNetwork: 8, contactEmail: "wholesale@prairiemoon.com" },
  { id: "SUP003", name: "Monrovia Growers", type: "Grower", location: "Azusa, CA", region: "Southwest", specializations: ["Premium Shrubs", "Ornamentals", "Flowering Plants"], certifications: ["MPS Certified", "Sustainability Verified"], leadTimeWeeks: 3, capacityPlantsAnnual: 500000, reliabilityScore: 92, yearsInNetwork: 12, contactEmail: "commercial@monrovia.com" },
  { id: "SUP004", name: "North Creek Nurseries", type: "Grower", location: "Landenberg, PA", region: "Northeast", specializations: ["Native Plants", "Rain Garden Species", "Bioretention"], certifications: ["Native Plant Society Certified", "Stormwater BMP"], leadTimeWeeks: 3, capacityPlantsAnnual: 150000, reliabilityScore: 96, yearsInNetwork: 7, contactEmail: "sales@northcreeknurseries.com" },
  { id: "SUP005", name: "J. Frank Schmidt & Son", type: "Grower", location: "Boring, OR", region: "Pacific Northwest", specializations: ["Shade Trees", "Street Trees", "Large Caliper"], certifications: ["AAN Certified", "Climate Ready"], leadTimeWeeks: 6, capacityPlantsAnnual: 75000, reliabilityScore: 95, yearsInNetwork: 15, contactEmail: "wholesale@jfschmidt.com" },
];

export const VENDOR_CATEGORIES: VendorCategory[] = [
  "Nursery/Grower",
  "Site Furnishing",
  "Bollards & Barriers",
  "Playground Equipment",
  "Landscape Lighting",
  "Irrigation Systems",
  "Hardscape Materials",
];

export function getSuppliersByRegion(region: string): Supplier[] {
  return SUPPLIER_REGISTRY.filter((s) => s.region === region);
}

export function getSuppliersBySpecialization(spec: string): Supplier[] {
  return SUPPLIER_REGISTRY.filter((s) => s.specializations.some((sp) => sp.toLowerCase().includes(spec.toLowerCase())));
}
