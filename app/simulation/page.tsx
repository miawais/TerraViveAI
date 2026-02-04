import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Gamepad2 } from "lucide-react";

export default function SimulationLabPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-100">Simulation Lab</h1>
        <p className="mt-1 text-sm text-gray-400">Learn through simulation — design risks and corrections (Junior tier)</p>
      </div>

      <Card className="border-gray-700 bg-gray-800/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Gamepad2 className="h-5 w-5 text-[var(--terravive-green)]" />
            <h2 className="text-lg font-semibold text-gray-100">Design simulation</h2>
          </div>
          <p className="text-sm text-gray-400">Scenario presets, time steps, consequence templates, and available corrections. Final grade calculation (data complete).</p>
        </CardHeader>
      </Card>
    </div>
  );
}
