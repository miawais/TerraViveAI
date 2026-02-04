import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Scale } from "lucide-react";

export default function PolicyStandardsPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-100">Policy & Standards</h1>
        <p className="mt-1 text-sm text-gray-400">ANSI/BMP specs — performance baselines and policy templates</p>
      </div>

      <Card className="border-gray-700 bg-gray-800/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-[var(--terravive-green)]" />
            <h2 className="text-lg font-semibold text-gray-100">Standards</h2>
          </div>
          <p className="text-sm text-gray-400">ANSI A300 standards, landscape installation BMPs, policy language generator (data defined; full generation planned).</p>
        </CardHeader>
      </Card>
    </div>
  );
}
