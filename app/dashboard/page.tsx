"use client";

import {
  Leaf,
  Target,
  ThermometerSun,
  Truck,
  FileCheck,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Activity,
  Zap,
  Users,
  TreeDeciduous,
  Droplets,
  Wind,
} from "lucide-react";
import Link from "next/link";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

// Gauge Component
function GaugeChart({ value, max, label, color }: { value: number; max: number; label: string; color: string }) {
  const percentage = (value / max) * 100;
  const rotation = (percentage / 100) * 180 - 90;
  
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-24 w-48 overflow-hidden">
        {/* Background arc */}
        <div className="absolute bottom-0 left-0 right-0 h-24 w-48">
          <svg viewBox="0 0 100 50" className="h-full w-full">
            {/* Background track */}
            <path
              d="M 10 50 A 40 40 0 0 1 90 50"
              fill="none"
              stroke="rgb(51, 65, 85)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* Colored progress */}
            <path
              d="M 10 50 A 40 40 0 0 1 90 50"
              fill="none"
              stroke={color}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${percentage * 1.26} 126`}
              className="transition-all duration-1000"
            />
          </svg>
        </div>
        {/* Needle */}
        <div
          className="absolute bottom-0 left-1/2 h-20 w-1 origin-bottom transition-transform duration-1000"
          style={{ transform: `translateX(-50%) rotate(${rotation}deg)` }}
        >
          <div className={`h-16 w-1 rounded-full bg-gradient-to-t ${color === "#10b981" ? "from-emerald-500" : color === "#f59e0b" ? "from-amber-500" : color === "#3b82f6" ? "from-blue-500" : "from-violet-500"} to-transparent`} />
        </div>
        {/* Center dot */}
        <div className="absolute bottom-0 left-1/2 h-3 w-3 -translate-x-1/2 translate-y-1/2 rounded-full bg-slate-700 ring-2 ring-slate-600" />
      </div>
      <div className="mt-2 text-center">
        <div className="text-2xl font-bold text-white">{value}%</div>
        <div className="text-xs text-slate-500">{label}</div>
      </div>
    </div>
  );
}

// Radial Progress Component
function RadialProgress({ value, label, sublabel, color }: { value: number; label: string; sublabel: string; color: string }) {
  const circumference = 2 * Math.PI * 40;
  const strokeDashoffset = circumference - (value / 100) * circumference;
  
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-28 w-28">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="rgb(51, 65, 85)"
            strokeWidth="8"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold text-white">{value}%</span>
        </div>
      </div>
      <div className="mt-2 text-center">
        <div className="text-sm font-medium text-slate-300">{label}</div>
        <div className="text-xs text-slate-500">{sublabel}</div>
      </div>
    </div>
  );
}

// Sample data for charts
const performanceData = [
  { month: "Jan", efficiency: 65, projects: 12, carbon: 45 },
  { month: "Feb", efficiency: 72, projects: 15, carbon: 52 },
  { month: "Mar", efficiency: 68, projects: 18, carbon: 48 },
  { month: "Apr", efficiency: 78, projects: 22, carbon: 61 },
  { month: "May", efficiency: 82, projects: 28, carbon: 68 },
  { month: "Jun", efficiency: 88, projects: 32, carbon: 75 },
];

const activityData = [
  { day: "Mon", value: 45 },
  { day: "Tue", value: 52 },
  { day: "Wed", value: 38 },
  { day: "Thu", value: 65 },
  { day: "Fri", value: 48 },
  { day: "Sat", value: 32 },
  { day: "Sun", value: 28 },
];

const ecosystemData = [
  { name: "Native Species", value: 45, color: "#10b981" },
  { name: "Adapted Species", value: 25, color: "#3b82f6" },
  { name: "Food Producing", value: 20, color: "#f59e0b" },
  { name: "Pollinator Support", value: 10, color: "#8b5cf6" },
];

export default function DashboardPage() {
  const quickActions = [
    { label: "Site Analysis", href: "/site-analysis", icon: Target },
    { label: "Plant Database", href: "/plants", icon: Leaf },
    { label: "AI Oracles", href: "/oracles", icon: Sparkles },
    { label: "Budget Calculator", href: "/budget", icon: TrendingUp },
  ];

  const liveStats = [
    { label: "Active Projects", value: "24", change: "+3", icon: Target, color: "emerald" },
    { label: "Plants Specified", value: "1,847", change: "+126", icon: TreeDeciduous, color: "green" },
    { label: "Carbon Sequestered", value: "12.4t", change: "+0.8t", icon: Wind, color: "blue" },
    { label: "Water Saved", value: "45K gal", change: "+2.1K", icon: Droplets, color: "cyan" },
  ];

  const recentActivity = [
    { action: "Site analysis completed", project: "Riverside Park", time: "2 min ago", icon: Target },
    { action: "Guild generated", project: "Urban Garden", time: "15 min ago", icon: TreeDeciduous },
    { action: "Carbon report exported", project: "Green Campus", time: "1 hour ago", icon: FileCheck },
    { action: "Plant list updated", project: "Community Center", time: "2 hours ago", icon: Leaf },
  ];

  return (
    <div className="min-h-screen p-6 lg:p-8">
      {/* Header */}
      <header className="mb-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">Dashboard</h1>
            <p className="mt-1 text-sm text-slate-400">Real-time ecological design intelligence</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="group inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-[var(--terravive-green)]/50 hover:bg-slate-800 hover:text-white"
              >
                <action.icon className="h-3.5 w-3.5 text-slate-500 transition group-hover:text-[var(--terravive-green)]" />
                {action.label}
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* Live Stats Row */}
      <section className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {liveStats.map((stat) => (
          <div
            key={stat.label}
            className="group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50 p-4 transition hover:border-slate-700"
          >
            <div className="flex items-center justify-between">
              <div
                className={`rounded-lg p-2 ${
                  stat.color === "emerald"
                    ? "bg-emerald-500/10"
                    : stat.color === "green"
                    ? "bg-green-500/10"
                    : stat.color === "blue"
                    ? "bg-blue-500/10"
                    : "bg-cyan-500/10"
                }`}
              >
                <stat.icon
                  className={`h-5 w-5 ${
                    stat.color === "emerald"
                      ? "text-emerald-400"
                      : stat.color === "green"
                      ? "text-green-400"
                      : stat.color === "blue"
                      ? "text-blue-400"
                      : "text-cyan-400"
                  }`}
                />
              </div>
              <span className="flex items-center gap-1 text-xs font-medium text-emerald-400">
                <TrendingUp className="h-3 w-3" />
                {stat.change}
              </span>
            </div>
            <div className="mt-3">
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-slate-500">{stat.label}</div>
            </div>
          </div>
        ))}
      </section>

      {/* Main Dashboard Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Performance Chart - Large */}
        <div className="lg:col-span-2 rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-white">Performance Overview</h3>
              <p className="text-xs text-slate-500">Efficiency & project metrics over time</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Efficiency
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-blue-500" />
                Projects
              </span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="efficiencyGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="projectsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="efficiency"
                  stroke="#10b981"
                  strokeWidth={2}
                  fill="url(#efficiencyGradient)"
                />
                <Area
                  type="monotone"
                  dataKey="projects"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="url(#projectsGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Ecosystem Distribution */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <div className="mb-4">
            <h3 className="font-semibold text-white">Ecosystem Mix</h3>
            <p className="text-xs text-slate-500">Plant distribution by type</p>
          </div>
          <div className="flex h-48 items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ecosystemData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {ecosystemData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {ecosystemData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-slate-400">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gauges & Metrics Section */}
      <section className="mt-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-white">Platform Capabilities</h3>
            <p className="text-xs text-slate-500">Real-time performance metrics</p>
          </div>
        </div>
        
        <div className="grid gap-6 lg:grid-cols-4">
          {/* Gauge Cards */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
            <GaugeChart value={85} max={100} label="Design Efficiency" color="#10b981" />
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
            <GaugeChart value={72} max={100} label="Climate Resilience" color="#f59e0b" />
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
            <GaugeChart value={91} max={100} label="Supply Chain Score" color="#3b82f6" />
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
            <GaugeChart value={68} max={100} label="Carbon Offset" color="#8b5cf6" />
          </div>
        </div>
      </section>

      {/* Bottom Section - Activity & Radial Progress */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Weekly Activity */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <div className="mb-4">
            <h3 className="font-semibold text-white">Weekly Activity</h3>
            <p className="text-xs text-slate-500">Design sessions this week</p>
          </div>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Radial Progress Metrics */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <div className="mb-4">
            <h3 className="font-semibold text-white">System Health</h3>
            <p className="text-xs text-slate-500">Platform status indicators</p>
          </div>
          <div className="flex items-center justify-around">
            <RadialProgress value={94} label="API Uptime" sublabel="99.9% SLA" color="#10b981" />
            <RadialProgress value={78} label="Data Sync" sublabel="Real-time" color="#3b82f6" />
          </div>
        </div>

        {/* Recent Activity Feed */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-white">Recent Activity</h3>
              <p className="text-xs text-slate-500">Latest project updates</p>
            </div>
            <Activity className="h-4 w-4 text-slate-500" />
          </div>
          <div className="space-y-3">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="mt-0.5 rounded-lg bg-slate-800 p-1.5">
                  <item.icon className="h-3 w-3 text-[var(--terravive-green)]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm text-slate-300">{item.action}</p>
                  <p className="text-xs text-slate-500">
                    {item.project} · {item.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission Quote */}
      <div className="mt-8 relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/30 p-6">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--terravive-green)]/5 blur-2xl" />
        <div className="relative flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--terravive-green)] to-emerald-600 shadow-lg shadow-emerald-500/20">
            <Leaf className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="text-base font-medium italic text-slate-300">
              &ldquo;Get as much habitat into the ground as fast as possible.&rdquo;
            </p>
            <p className="mt-1 text-xs text-slate-500">Terravive: Feeding All Life</p>
          </div>
        </div>
      </div>
    </div>
  );
}
