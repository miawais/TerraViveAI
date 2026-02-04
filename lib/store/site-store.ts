import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SiteContext } from "@/lib/data/plants";

interface SiteState extends SiteContext {
  address: string;
  siteSize: string;
  setSite: (partial: Partial<SiteState>) => void;
  clearSite: () => void;
  hasSiteData: () => boolean;
}

const empty: SiteContext & { address: string; siteSize: string } = {
  address: "",
  siteSize: "",
  ecoregionId: undefined,
  climateZones: undefined,
  sunExposure: undefined,
  soilType: undefined,
  waterRegime: undefined,
};

export const useSiteStore = create<SiteState>()(
  persist(
    (set, get) => ({
      ...empty,
      setSite: (partial) => set((state) => ({ ...state, ...partial })),
      clearSite: () => set(empty),
      hasSiteData: () => {
        const s = get();
        return !!(
          s.ecoregionId ||
          (s.climateZones && s.climateZones.length > 0) ||
          s.sunExposure ||
          (s.soilType && s.soilType.length > 0) ||
          s.waterRegime
        );
      },
    }),
    { name: "terravive-site" }
  )
);
