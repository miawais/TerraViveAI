import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Shield } from "lucide-react";

export default function EthicalGuardrailsPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-100">Ethical Guardrails</h1>
        <p className="mt-1 text-sm text-gray-400">Refusal policies — ecocidal scenario detection and constructive redirects</p>
      </div>

      <Card className="border-gray-700 bg-gray-800/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-[var(--terravive-green)]" />
            <h2 className="text-lg font-semibold text-gray-100">Impact analysis</h2>
          </div>
          <p className="text-sm text-gray-400">Displays harmful patterns, ecocidal scenario alerts, and predefined constructive alternatives. Static examples.</p>
        </CardHeader>
      </Card>
    </div>
  );
}
