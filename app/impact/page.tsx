import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Sprout } from "lucide-react";

export default function EcologicalImpactPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-100">Ecological Impact</h1>
        <p className="mt-1 text-sm text-gray-400">Biodiversity effects — impact analysis and constructive alternatives</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Card className="border-gray-700 bg-gray-800/50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sprout className="h-5 w-5 text-[var(--terravive-green)]" />
              <h2 className="text-lg font-semibold text-gray-100">Impact categories</h2>
            </div>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-gray-300">
            <p>Exclusionary architecture patterns, habitat fragmentation impacts, displacement risk categories, and sustainability claim categories (static examples).</p>
          </CardContent>
        </Card>
        <Card className="border-gray-700 bg-gray-800/50">
          <CardHeader>
            <h2 className="text-lg font-semibold text-gray-100">Constructive alternatives</h2>
          </CardHeader>
          <CardContent className="text-sm text-gray-300">
            <p>Data-driven redirects and alternatives for designs that may cause ecological harm. Displays predefined suggestions from the ethical guardrails module.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
