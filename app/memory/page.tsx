"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  KNOWLEDGE_DOMAINS,
  GOVERNANCE_PRINCIPLES,
  ADVISORY_BOARD,
  SCIENTIFIC_COUNCIL,
  PHYSICAL_ARCHIVES,
  FIELD_BIBLE_TEMPLATES,
  type FieldBibleTemplate,
} from "@/lib/data/memory";
import { Book, Shield, Users, GraduationCap, Archive, FileText } from "lucide-react";

type TabId = "domains" | "governance" | "advisory" | "council" | "archives" | "templates";

export default function EcologicalMemoryPage() {
  const [tab, setTab] = useState<TabId>("domains");
  const [selectedTemplate, setSelectedTemplate] = useState<FieldBibleTemplate | null>(null);

  return (
    <div className="min-h-screen p-8">
      <header className="mb-8 border-b border-slate-700/50 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Ecological Memory</h1>
        <p className="mt-1 text-sm text-slate-400">
          Versioned knowledge base, governance, advisory boards, and field bibles — human-controlled, offline-capable
        </p>
      </header>

      <div className="mb-6 flex flex-wrap gap-2 border-b border-slate-700 pb-2">
        {(
          [
            { id: "domains" as TabId, label: "Knowledge domains", icon: Book },
            { id: "governance" as TabId, label: "Governance", icon: Shield },
            { id: "advisory" as TabId, label: "Advisory board", icon: Users },
            { id: "council" as TabId, label: "Scientific council", icon: GraduationCap },
            { id: "archives" as TabId, label: "Physical archives", icon: Archive },
            { id: "templates" as TabId, label: "Field bibles", icon: FileText },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
              tab === id
                ? "bg-[var(--terravive-green)]/20 text-[var(--terravive-green)]"
                : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {tab === "domains" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {KNOWLEDGE_DOMAINS.map((d) => (
            <Card key={d.id} className="border-slate-700 bg-slate-800/50">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <Book className="h-5 w-5 text-[var(--terravive-green)]" />
                  <h3 className="font-semibold text-slate-100">{d.name}</h3>
                </div>
                <p className="text-sm text-slate-400">{d.description}</p>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}

      {tab === "governance" && (
        <Card className="border-slate-700 bg-slate-800/50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-[var(--terravive-green)]" />
              <h2 className="text-lg font-semibold text-slate-100">Governance principles</h2>
            </div>
            <p className="text-sm text-slate-400">
              Human control, transparency, and scientific rigor. All knowledge updates require human review.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(GOVERNANCE_PRINCIPLES).map(([key, value]) => (
              <div key={key} className="rounded-lg border border-slate-700 bg-slate-800/30 p-4">
                <h4 className="font-medium capitalize text-slate-200">{key.replace(/_/g, " ")}</h4>
                <p className="mt-1 text-sm text-slate-400">{value}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {tab === "advisory" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ADVISORY_BOARD.map((m) => (
            <Card key={m.name} className="border-slate-700 bg-slate-800/50">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-[var(--terravive-green)]" />
                  <h3 className="font-semibold text-slate-100">{m.name}</h3>
                </div>
                <p className="text-sm text-amber-400/90">{m.role}</p>
                <p className="text-xs text-slate-500">{m.affiliation}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {m.expertise.map((e) => (
                    <span
                      key={e}
                      className="rounded bg-slate-700/80 px-2 py-0.5 text-xs text-slate-300"
                    >
                      {e}
                    </span>
                  ))}
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}

      {tab === "council" && (
        <div className="grid gap-4 sm:grid-cols-2">
          {SCIENTIFIC_COUNCIL.map((m) => (
            <Card key={m.name} className="border-slate-700 bg-slate-800/50">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-[var(--terravive-green)]" />
                  <h3 className="font-semibold text-slate-100">{m.name}</h3>
                </div>
                <p className="mt-1 text-sm text-slate-400">{m.title}, {m.institution}</p>
                <p className="text-sm text-slate-500">{m.specialization}</p>
                <p className="mt-2 text-xs text-slate-500">
                  {m.publications} publications · {m.peerReviewCount} peer reviews
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {tab === "archives" && (
        <div className="space-y-4">
          {PHYSICAL_ARCHIVES.map((a) => (
            <Card key={a.id} className="border-slate-700 bg-slate-800/50">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Archive className="h-5 w-5 text-[var(--terravive-green)]" />
                  <h3 className="font-semibold text-slate-100">{a.name}</h3>
                  <span className="rounded bg-slate-700/80 px-2 py-0.5 text-xs text-slate-400">
                    {a.archiveType}
                  </span>
                </div>
                <p className="text-sm text-slate-500">{a.region}, {a.country}</p>
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  {a.hasSeedCollection && (
                    <span className="rounded bg-emerald-500/20 text-emerald-400">Seed collection</span>
                  )}
                  {a.hasLivingReference && (
                    <span className="rounded bg-sky-500/20 text-sky-400">Living reference</span>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div>
                  <span className="text-slate-500">Holdings:</span>{" "}
                  <span className="text-slate-300">{a.holdings.join(", ")}</span>
                </div>
                <p className="text-slate-400">{a.notes}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {tab === "templates" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-2">
            {FIELD_BIBLE_TEMPLATES.map((t) => (
              <Card
                key={t.biomeId}
                className={`cursor-pointer border-slate-700 transition ${
                  selectedTemplate?.biomeId === t.biomeId
                    ? "border-[var(--terravive-green)] ring-2 ring-[var(--terravive-green)]/20"
                    : "hover:border-slate-600"
                }`}
                onClick={() => setSelectedTemplate(t)}
              >
                <CardContent className="p-4">
                  <h3 className="font-semibold text-slate-100">{t.title}</h3>
                  <p className="text-sm text-slate-500">{t.biomeName}</p>
                  <p className="mt-1 text-xs text-slate-400">Timeline: {t.timeline}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div>
            {selectedTemplate ? (
              <Card className="border-slate-600/80 bg-slate-800/60">
                <CardHeader className="pb-2">
                  <h3 className="text-lg font-semibold text-slate-100">{selectedTemplate.title}</h3>
                  <p className="text-sm text-slate-500">{selectedTemplate.biomeName}</p>
                  <p className="text-xs text-[var(--terravive-green)]">Timeline: {selectedTemplate.timeline}</p>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <span className="font-medium text-slate-300">Chapters</span>
                    <ul className="mt-2 space-y-2">
                      {selectedTemplate.chapters.map((ch, i) => (
                        <li key={i} className="rounded border border-slate-700 p-2">
                          <span className="text-slate-200">{ch.title}</span>
                          <div className="mt-1 flex flex-wrap gap-1">
                            {ch.topics.map((topic) => (
                              <span
                                key={topic}
                                className="rounded bg-slate-700/80 px-1.5 py-0.5 text-xs text-slate-400"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="font-medium text-slate-300">Success metrics</span>
                    <ul className="mt-1 list-inside list-disc text-slate-400">
                      {selectedTemplate.successMetrics.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="font-medium text-amber-400/90">Common failures to avoid</span>
                    <ul className="mt-1 list-inside list-disc text-slate-400">
                      {selectedTemplate.commonFailures.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-slate-700/60 bg-slate-800/30">
                <CardContent className="py-8 text-center text-sm text-slate-500">
                  Select a field bible template to view chapters and guidance
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
