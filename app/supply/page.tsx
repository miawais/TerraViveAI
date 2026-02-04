import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SUPPLIER_REGISTRY, VENDOR_CATEGORIES } from "@/lib/data/marketplace";
import { Truck, Mail } from "lucide-react";

export default function SupplyChainPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-100">Supply Chain</h1>
        <p className="mt-1 text-sm text-gray-400">Vendor network — nurseries and suppliers</p>
      </div>

      <div className="mb-6">
        <h2 className="text-sm font-medium uppercase tracking-wider text-gray-500">Vendor categories</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {VENDOR_CATEGORIES.map((c) => (
            <span key={c} className="rounded-full bg-gray-700 px-3 py-1 text-xs text-gray-300">{c}</span>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SUPPLIER_REGISTRY.map((supplier) => (
          <Card key={supplier.id} className="border-gray-700 bg-gray-800/50">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-[var(--terravive-green)]" />
                <h3 className="font-semibold text-gray-100">{supplier.name}</h3>
              </div>
              <p className="text-sm text-gray-500">{supplier.location} · {supplier.region}</p>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p className="text-gray-400">{supplier.specializations.join(", ")}</p>
              <p className="text-xs text-gray-500">Lead time: {supplier.leadTimeWeeks} weeks · Reliability: {supplier.reliabilityScore}%</p>
              <a
                href={`mailto:${supplier.contactEmail}`}
                className="mt-2 flex items-center gap-1 text-xs text-[var(--terravive-green)] hover:underline"
              >
                <Mail className="h-3 w-3" />
                {supplier.contactEmail}
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
