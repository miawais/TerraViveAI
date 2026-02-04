"use client";

import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useSiteStore } from "@/lib/store/site-store";
import { calculateCostComparison } from "@/lib/data/budget";
import { FileText, MapPin, Copy, Check, Link2 } from "lucide-react";
import Link from "next/link";

export default function ProjectSummaryPage() {
  const [copied, setCopied] = useState(false);

  const address = useSiteStore((s) => s.address);
  const siteSize = useSiteStore((s) => s.siteSize);
  const ecoregionId = useSiteStore((s) => s.ecoregionId);
  const climateZones = useSiteStore((s) => s.climateZones);
  const sunExposure = useSiteStore((s) => s.sunExposure);
  const soilType = useSiteStore((s) => s.soilType);
  const waterRegime = useSiteStore((s) => s.waterRegime);
  const hasSiteData = useSiteStore((s) => s.hasSiteData?.() ?? false);

  const sampleComparison = calculateCostComparison({
    projectSizeSqft: 10000,
    nativePercent: 75,
    climateZone: "Humid Continental",
    projectionYears: 10,
  });

  const exportText = [
    "TerraviveAI Project Summary",
    "===========================",
    "",
    "Site",
    "----",
    hasSiteData
      ? [
          `Address: ${address || "—"}`,
          `Site size: ${siteSize || "—"}`,
          `Ecoregion: ${ecoregionId || "—"}`,
          `Climate zones: ${climateZones?.join(", ") ?? "—"}`,
          `Sun: ${sunExposure ?? "—"}`,
          `Soil: ${soilType?.join(", ") ?? "—"}`,
          `Water regime: ${waterRegime ?? "—"}`,
        ].join("\n")
      : "No site data entered. Complete Site Analysis to populate.",
    "",
    "Sample ROI (10,000 sq ft, 75% native, 10 yr)",
    "-------------------------------------------",
    `Conventional total: $${sampleComparison.conventionalTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
    `Native total: $${sampleComparison.nativeTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
    `Savings: $${sampleComparison.savings.toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
    `ROI: ${sampleComparison.roiPercent.toFixed(0)}%`,
    `Break-even: ${sampleComparison.breakEvenYear != null ? `Year ${sampleComparison.breakEvenYear}` : "—"}`,
    "",
    "Generated from TerraviveAI. Use Budget, Profitability, and Site Analysis for full inputs.",
  ].join("\n");

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(exportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [exportText]);

  return (
    <div className="min-h-screen p-8">
      <header className="mb-8 border-b border-slate-700/50 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Project Summary</h1>
        <p className="mt-1 text-sm text-slate-400">
          Aggregated project overview and export — site profile, key metrics, and copyable summary
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-slate-700 bg-slate-800/50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[var(--terravive-green)]" />
              <h2 className="text-lg font-semibold text-slate-100">Site profile</h2>
            </div>
            <p className="text-sm text-slate-400">
              Data from Site Analysis. Complete that flow to see your site here and get plant recommendations.
            </p>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {hasSiteData ? (
              <>
                <div><span className="text-slate-500">Address:</span> <span className="text-slate-300">{address || "—"}</span></div>
                <div><span className="text-slate-500">Site size:</span> <span className="text-slate-300">{siteSize || "—"}</span></div>
                <div><span className="text-slate-500">Ecoregion:</span> <span className="text-slate-300">{ecoregionId || "—"}</span></div>
                <div><span className="text-slate-500">Climate zones:</span> <span className="text-slate-300">{climateZones?.join(", ") ?? "—"}</span></div>
                <div><span className="text-slate-500">Sun:</span> <span className="text-slate-300">{sunExposure ?? "—"}</span></div>
                <div><span className="text-slate-500">Soil:</span> <span className="text-slate-300">{soilType?.join(", ") ?? "—"}</span></div>
                <div><span className="text-slate-500">Water regime:</span> <span className="text-slate-300">{waterRegime ?? "—"}</span></div>
                <Link href="/site-analysis" className="mt-4 inline-flex items-center gap-1 text-sm text-[var(--terravive-green)] hover:underline">
                  <Link2 className="h-4 w-4" />
                  Edit in Site Analysis
                </Link>
              </>
            ) : (
              <>
                <p className="text-slate-500">No site data yet.</p>
                <Link href="/site-analysis" className="inline-flex items-center gap-1 text-sm text-[var(--terravive-green)] hover:underline">
                  <Link2 className="h-4 w-4" />
                  Go to Site Analysis
                </Link>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="border-slate-700 bg-slate-800/50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-[var(--terravive-green)]" />
              <h2 className="text-lg font-semibold text-slate-100">Key metrics (sample)</h2>
            </div>
            <p className="text-sm text-slate-400">
              Example 10-year projection: 10,000 sq ft, 75% native, Humid Continental. Use Budget and Profitability for your own inputs.
            </p>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Conventional total (10 yr)</span>
              <span className="text-slate-300">${sampleComparison.conventionalTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Native total (10 yr)</span>
              <span className="text-slate-300">${sampleComparison.nativeTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Savings</span>
              <span className="text-[var(--terravive-green)] font-medium">${sampleComparison.savings.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">ROI</span>
              <span className="text-slate-300">{sampleComparison.roiPercent.toFixed(0)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Break-even</span>
              <span className="text-slate-300">{sampleComparison.breakEvenYear != null ? `Year ${sampleComparison.breakEvenYear}` : "—"}</span>
            </div>
            <Link href="/profitability" className="mt-4 inline-flex items-center gap-1 text-sm text-[var(--terravive-green)] hover:underline">
              <Link2 className="h-4 w-4" />
              Open Profitability for projections
            </Link>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8 border-slate-700 bg-slate-800/50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-[var(--terravive-green)]" />
              <h2 className="text-lg font-semibold text-slate-100">Export summary</h2>
            </div>
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-700"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : "Copy to clipboard"}
            </button>
          </div>
          <p className="text-sm text-slate-400">
            Plain-text summary for reports or handoffs. Paste into a document or email.
          </p>
        </CardHeader>
        <CardContent>
          <pre className="max-h-[320px] overflow-auto rounded-lg border border-slate-700 bg-slate-900/80 p-4 text-xs text-slate-300 whitespace-pre-wrap">
            {exportText}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
