import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckSquare } from "lucide-react";

export default function RegulatoryCompliancePage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-100">Regulatory Compliance</h1>
        <p className="mt-1 text-sm text-gray-400">Local codes — tree preservation, setbacks, parking, sight triangles</p>
      </div>

      <Card className="border-gray-700 bg-gray-800/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <CheckSquare className="h-5 w-5 text-[var(--terravive-green)]" />
            <h2 className="text-lg font-semibold text-gray-100">Compliance categories</h2>
          </div>
          <p className="text-sm text-gray-400">Tree preservation requirements, setback requirements, parking, power line clearance, sight triangle. Jurisdiction-specific (demo data).</p>
        </CardHeader>
        <CardContent className="text-sm text-gray-300">
          <p>Select a jurisdiction to view sample regulations and generate a compliance report. Full export planned.</p>
        </CardContent>
      </Card>
    </div>
  );
}
