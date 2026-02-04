"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { User } from "lucide-react";

export default function ClientPreferencesPage() {
  const [stakeholder, setStakeholder] = useState("");
  const [priorities, setPriorities] = useState("");

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-100">Client Preferences</h1>
        <p className="mt-1 text-sm text-gray-400">Stakeholder inputs — roles, priorities, and interview themes</p>
      </div>

      <Card className="mx-auto max-w-2xl border-gray-700 bg-gray-800/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <User className="h-5 w-5 text-[var(--terravive-green)]" />
            <h2 className="text-lg font-semibold text-gray-100">Stakeholder profile</h2>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="mb-1 block text-sm text-gray-400">Stakeholder role</label>
            <select
              value={stakeholder}
              onChange={(e) => setStakeholder(e.target.value)}
              className="w-full rounded-lg border border-gray-600 bg-gray-800 px-4 py-2.5 text-gray-300 focus:border-[var(--terravive-green)] focus:outline-none"
            >
              <option value="">Select role</option>
              <option value="owner">Project owner</option>
              <option value="designer">Landscape designer</option>
              <option value="maintenance">Maintenance lead</option>
              <option value="community">Community representative</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm text-gray-400">Priorities & themes</label>
            <textarea
              value={priorities}
              onChange={(e) => setPriorities(e.target.value)}
              placeholder="Accessibility, low maintenance, pollinator habitat..."
              rows={4}
              className="w-full rounded-lg border border-gray-600 bg-gray-800 px-4 py-2.5 text-gray-100 placeholder-gray-500 focus:border-[var(--terravive-green)] focus:outline-none"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
