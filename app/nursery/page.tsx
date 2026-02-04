import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Warehouse } from "lucide-react";

export default function NurseryDashboardPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-100">Nursery Dashboard</h1>
        <p className="mt-1 text-sm text-gray-400">Grower insights — designer trends, regional demand, forecasts</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-gray-700 bg-gray-800/50">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-[var(--terravive-green)]">+12%</div>
            <div className="text-sm text-gray-400">Native plant demand (YoY)</div>
          </CardContent>
        </Card>
        <Card className="border-gray-700 bg-gray-800/50">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-[var(--terravive-green)]">6–36</div>
            <div className="text-sm text-gray-400">Month forecast window</div>
          </CardContent>
        </Card>
        <Card className="border-gray-700 bg-gray-800/50">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-[var(--terravive-green)]">Regional</div>
            <div className="text-sm text-gray-400">Demand by ecoregion</div>
          </CardContent>
        </Card>
        <Card className="border-gray-700 bg-gray-800/50">
          <CardContent className="p-6">
            <div className="text-2xl font-bold text-[var(--terravive-green)]">Climate</div>
            <div className="text-sm text-gray-400">Zone projections</div>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8 border-gray-700 bg-gray-800/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Warehouse className="h-5 w-5 text-[var(--terravive-green)]" />
            <h2 className="text-lg font-semibold text-gray-100">Nursery business intelligence</h2>
          </div>
          <p className="text-sm text-gray-400">Designer trend tracking, regional demand visualization, and climate zone projections (demo data).</p>
        </CardHeader>
      </Card>
    </div>
  );
}
