import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PLANT_DATABASE } from "@/lib/data/plants";
import { Carrot } from "lucide-react";

export default function EdibleLandscapesPage() {
  const edibles = PLANT_DATABASE.filter(
    (p) =>
      p.type === "Edible Ornamental" ||
      p.type === "Edible Shrub" ||
      p.type === "Edible Groundcover" ||
      (p as { edibleParts?: string[] }).edibleParts
  );

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-100">Edible Landscapes</h1>
        <p className="mt-1 text-sm text-gray-400">Food integration — structural/ornamental food plants</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {edibles.length > 0 ? (
          edibles.map((plant) => (
            <Card key={plant.id} className="border-gray-700 bg-gray-800/50">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <Carrot className="h-5 w-5 text-[var(--terravive-green)]" />
                  <h3 className="font-semibold text-gray-100">{plant.commonName}</h3>
                </div>
                <p className="text-sm italic text-gray-500">{plant.scientificName}</p>
              </CardHeader>
              <CardContent className="text-sm text-gray-400">
                <p>{plant.type} · Zones {plant.climateZones.join(", ")}</p>
                {"edibleParts" in plant && plant.edibleParts && (
                  <p className="mt-1">Edible: {plant.edibleParts.join(", ")}</p>
                )}
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="border-gray-700 bg-gray-800/50 sm:col-span-2 lg:col-span-3">
            <CardContent className="py-12 text-center text-gray-500">
              Edible plants from the plant database will appear here. Filter by edible type or benefits.
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
