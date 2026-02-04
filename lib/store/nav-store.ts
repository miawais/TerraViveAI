import { create } from "zustand";
import { persist } from "zustand/middleware";

type Tier = "Professional" | "Junior" | "Marketplace";

interface NavState {
  tier: Tier;
  expandedFolders: string[];
  setTier: (tier: Tier) => void;
  toggleFolder: (label: string) => void;
}

export const useNavStore = create<NavState>()(
  persist(
    (set) => ({
      tier: "Professional",
      expandedFolders: ["Design Workflow"],
      setTier: (tier) => set({ tier }),
      toggleFolder: (label) =>
        set((state) => ({
          expandedFolders: state.expandedFolders.includes(label)
            ? state.expandedFolders.filter((f) => f !== label)
            : [...state.expandedFolders, label],
        })),
    }),
    { name: "terravive-nav" }
  )
);
