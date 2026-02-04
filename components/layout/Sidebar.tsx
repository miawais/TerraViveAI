"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useNavStore } from "@/lib/store/nav-store";
import { getNavigationForTier } from "@/lib/data/navigation";
import {
  Home,
  MapPin,
  LayoutGrid,
  User,
  Box,
  Leaf,
  Network,
  Database,
  Carrot,
  Flower2,
  Sprout,
  Brain,
  Flame,
  RefreshCw,
  Shield,
  CheckSquare,
  Scale,
  Truck,
  Warehouse,
  FileText,
  Calculator,
  BarChart3,
  Book,
  Rocket,
  ChevronDown,
  ChevronRight,
  Compass,
  Gamepad2,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  compass: Compass,
  home: Home,
  site: LayoutGrid,
  location: MapPin,
  user: User,
  cube: Box,
  guild: Network,
  database: Database,
  carrot: Carrot,
  pot: Flower2,
  eco: Sprout,
  brain: Brain,
  carbon: Flame,
  cycle: RefreshCw,
  shield: Shield,
  check: CheckSquare,
  scale: Scale,
  truck: Truck,
  warehouse: Warehouse,
  seed: Sprout,
  file: FileText,
  calculator: Calculator,
  chart: BarChart3,
  book: Book,
  rocket: Rocket,
  game: Gamepad2,
};

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { tier, setTier, expandedFolders, toggleFolder } = useNavStore();
  const folders = getNavigationForTier(tier);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
    } catch (err) {
      console.error("Logout error:", err);
      setLoggingOut(false);
    }
  };

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-slate-700/50 bg-gradient-to-b from-slate-900 to-slate-900/95 backdrop-blur-sm">
      {/* Header */}
      <div className="border-b border-slate-700/50 px-4 py-5">
        <Link
          href="/dashboard"
          className="group flex items-center justify-center gap-2.5 rounded-xl py-1 transition"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--terravive-green)] to-emerald-600 shadow-lg shadow-emerald-500/20 transition group-hover:shadow-emerald-500/30">
            <Leaf className="h-5 w-5 text-white" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-white">
              Terravive
            </span>
            <p className="text-[9px] uppercase tracking-widest text-slate-500">
              Feeding All Life
            </p>
          </div>
        </Link>
        <div className="mt-4">
          <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Workspace Tier
          </label>
          <select
            value={tier}
            onChange={(e) => setTier(e.target.value as "Professional" | "Junior" | "Marketplace")}
            className="w-full cursor-pointer rounded-xl border border-slate-700 bg-slate-800/50 px-3 py-2.5 text-xs font-medium text-slate-200 transition focus:border-[var(--terravive-green)] focus:outline-none focus:ring-2 focus:ring-[var(--terravive-green)]/20"
          >
            <option value="Professional">Professional</option>
            <option value="Junior">Junior</option>
            <option value="Marketplace">Marketplace</option>
          </select>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-2">
        <div className="space-y-1">
          {folders.map((folder) => {
            const isExpanded = expandedFolders.includes(folder.label);
            const Icon = iconMap[folder.iconKey] ?? Leaf;
            return (
              <div key={folder.label}>
                <button
                  onClick={() => toggleFolder(folder.label)}
                  className={cn(
                    "group flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition duration-200",
                    "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200",
                    isExpanded && "bg-slate-800/50 text-[var(--terravive-green)]"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-lg transition",
                      isExpanded
                        ? "bg-[var(--terravive-green)]/20"
                        : "bg-slate-800 group-hover:bg-slate-700"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0 transition",
                        isExpanded ? "text-[var(--terravive-green)]" : "text-slate-500 group-hover:text-slate-300"
                      )}
                    />
                  </div>
                  <span className="flex-1">{folder.label}</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-slate-600 transition-transform duration-200",
                      !isExpanded && "-rotate-90"
                    )}
                  />
                </button>
                {isExpanded && (
                  <div className="ml-5 mt-1 space-y-0.5 border-l border-slate-700/60 pl-4">
                    {folder.items.map((item) => {
                      const href = getHref(item.key);
                      const isActive = pathname === href || pathname.startsWith(href + "/");
                      const ItemIcon = iconMap[item.iconKey] ?? Leaf;
                      return (
                        <Link
                          key={item.key}
                          href={href}
                          className={cn(
                            "group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition duration-150",
                            "text-slate-500 hover:bg-slate-800/40 hover:text-slate-300",
                            isActive &&
                              "bg-[var(--terravive-green)]/10 font-medium text-[var(--terravive-green)] shadow-sm"
                          )}
                        >
                          <ItemIcon
                            className={cn(
                              "h-3.5 w-3.5 shrink-0 transition",
                              isActive ? "text-[var(--terravive-green)]" : "text-slate-600 group-hover:text-slate-400"
                            )}
                          />
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </nav>

      {/* User Profile Section */}
      <div className="border-t border-slate-700/50 p-3">
        <div className="rounded-xl bg-slate-800/30 p-3">
          <Link
            href="/profile"
            className={cn(
              "group flex items-center gap-3 rounded-lg px-2 py-2 transition duration-150",
              "hover:bg-slate-700/50",
              pathname === "/profile" && "bg-slate-700/50"
            )}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--terravive-green)] to-emerald-600 text-xs font-bold text-white shadow-md">
              <User className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-medium text-slate-200">My Account</p>
              <p className="text-[10px] text-slate-500">View profile</p>
            </div>
            <ChevronRight className="h-4 w-4 text-slate-600 transition group-hover:text-slate-400" />
          </Link>
          
          <div className="mt-2 border-t border-slate-700/50 pt-2">
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-400 transition duration-150 hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{loggingOut ? "Signing out..." : "Sign out"}</span>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

function getHref(key: string): string {
  const map: Record<string, string> = {
    Dashboard: "/dashboard",
    "Site Analysis": "/site-analysis",
    "Location Intelligence": "/location",
    "Client Preferences": "/preferences",
    "3D Design Studio": "/design-studio",
    "Guild Generator": "/guilds",
    "Plant Database": "/plants",
    "Edible Landscapes": "/edibles",
    "Container Gardens": "/containers",
    "Ecological Impact": "/impact",
    "Ecological Intelligence": "/oracles",
    "Carbon & Sequestration": "/carbon",
    "Life Cycle Analysis": "/lifecycle",
    "Regulatory Compliance": "/regulations",
    "Policy & Standards": "/policy",
    "Ethical Guardrails": "/ethics",
    "Supply Chain": "/supply",
    "Nursery Dashboard": "/nursery",
    "Seed Banking": "/seeds",
    "Budget Calculator": "/budget",
    "Profitability Dashboard": "/profitability",
    "Project Summary": "/summary",
    "Simulation Lab": "/simulation",
    Preferences: "/preferences",
    "Ecological Memory": "/memory",
    "Rapid Deployment": "/templates",
  };
  return map[key] ?? "/dashboard";
}
