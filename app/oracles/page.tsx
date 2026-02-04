"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ORACLE_PERSONAS, type OraclePersona } from "@/lib/data/oracles";
import { MessageCircle, Send, Sparkles } from "lucide-react";

interface ChatMessage {
  role: "user" | "oracle";
  text: string;
}

interface ApiChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export default function OraclesPage() {
  const [selected, setSelected] = useState<OraclePersona | null>(null);
  const [input, setInput] = useState("");
  const [threads, setThreads] = useState<Record<string, ChatMessage[]>>({});
  const [isLoading, setIsLoading] = useState(false);

  const currentMessages: ChatMessage[] = useMemo(() => {
    if (!selected) return [];
    const existing = threads[selected.id];
    if (existing && existing.length > 0) return existing;
    return [{ role: "oracle", text: selected.greeting }];
  }, [selected, threads]);

  const sendToOracle = async (question: string) => {
    if (!selected) return;
    const trimmed = question.trim();
    if (!trimmed) return;

    const oracleId = selected.id;
    const baseThread: ChatMessage[] =
      threads[oracleId] && threads[oracleId].length > 0
        ? threads[oracleId]
        : [{ role: "oracle", text: selected.greeting }];
    const withUser: ChatMessage[] = [...baseThread, { role: "user" as const, text: trimmed }];

    setInput("");
    setThreads((prev) => ({ ...prev, [oracleId]: withUser }));
    setIsLoading(true);

    try {
      const apiMessages: ApiChatMessage[] = withUser.map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: m.text,
      }));

      const res = await fetch("/api/oracle-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oracleId, messages: apiMessages }),
      });

      const data: any = await res.json().catch(() => null);
      const reply: string =
        data?.reply ??
        "The oracle is temporarily unavailable. Please try again or adjust your question.";

      const withOracle: ChatMessage[] = [...withUser, { role: "oracle", text: reply }];
      setThreads((prev) => ({ ...prev, [oracleId]: withOracle }));
    } catch (e) {
      const fallback =
        "The oracle ran into a connection issue while answering. Please verify your network and try again.";
      const withOracle: ChatMessage[] = [...withUser, { role: "oracle", text: fallback }];
      setThreads((prev) => ({ ...prev, [oracleId]: withOracle }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleAsk = () => {
    if (!selected || !input.trim() || isLoading) return;
    void sendToOracle(input);
  };

  const handleExampleQuestion = (q: string) => {
    if (!selected || isLoading) return;
    void sendToOracle(q);
  };

  const openOracle = (oracle: OraclePersona) => {
    setSelected(oracle);
    setThreads((prev) => {
      if (prev[oracle.id]?.length) return prev;
      return { ...prev, [oracle.id]: [{ role: "oracle", text: oracle.greeting }] };
    });
  };

  return (
    <div className="min-h-screen p-8">
      <header className="mb-8 border-b border-slate-700/50 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Ecological Intelligence (AI Oracles)</h1>
        <p className="mt-1 text-sm text-slate-400">
          Consult domain experts — 9 specialists with unique expertise and personality, powered by LLMs.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <h2 className="mb-4 text-sm font-medium uppercase tracking-wider text-slate-500">Choose an Oracle</h2>
          <div className="space-y-3">
            {ORACLE_PERSONAS.map((oracle) => (
              <Card
                key={oracle.id}
                className={`cursor-pointer transition-all duration-150 ${
                  selected?.id === oracle.id
                    ? "border-[var(--terravive-green)] ring-2 ring-[var(--terravive-green)]/20"
                    : "border-slate-700/60 hover:border-slate-600"
                }`}
                onClick={() => openOracle(oracle)}
              >
                <CardContent className="flex items-center gap-3 p-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl"
                    style={{ backgroundColor: `${oracle.colorTheme}20` }}
                  >
                    {oracle.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-slate-100">{oracle.name}</h3>
                    <p className="truncate text-xs text-slate-500">{oracle.domain}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          {selected ? (
            <Card className="border-slate-700/60 bg-slate-800/50">
              <CardHeader className="border-b border-slate-700/50">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-xl"
                    style={{ backgroundColor: `${selected.colorTheme}25` }}
                  >
                    {selected.icon}
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-slate-100">{selected.name}</h2>
                    <p className="text-sm text-slate-500">{selected.title} · {selected.domain}</p>
                  </div>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selected.personalityTraits.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-slate-700/80 px-2.5 py-0.5 text-xs text-slate-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="flex flex-col pt-0">
                <div className="min-h-[280px] space-y-4 overflow-y-auto py-4">
                  {currentMessages.map((m, i) => (
                    <div
                      key={i}
                      className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                          m.role === "user"
                            ? "bg-[var(--terravive-green)]/20 text-slate-100"
                            : "bg-slate-700/60 text-slate-200"
                        }`}
                      >
                        {m.text}
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="max-w-[85%] rounded-2xl bg-slate-700/40 px-4 py-2.5 text-xs text-slate-400">
                        The oracle is thinking...
                      </div>
                    </div>
                  )}
                </div>
                <div className="border-t border-slate-700/50 pt-4">
                  <p className="mb-2 text-xs text-slate-500">Example questions</p>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {selected.exampleQuestions.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => handleExampleQuestion(q)}
                        className="rounded-lg border border-slate-600 bg-slate-800/80 px-3 py-1.5 text-left text-xs text-slate-400 transition hover:border-[var(--terravive-green)]/50 hover:text-slate-300"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAsk()}
                      placeholder="Ask the Oracle..."
                      className="flex-1 rounded-lg border border-slate-600 bg-slate-800 px-4 py-2.5 text-slate-200 placeholder:text-slate-500 focus:border-[var(--terravive-green)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      onClick={handleAsk}
                      disabled={isLoading}
                      className="flex items-center gap-2 rounded-lg bg-[var(--terravive-green)]/20 px-4 py-2.5 text-sm font-medium text-[var(--terravive-green)] transition hover:bg-[var(--terravive-green)]/30 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      {isLoading ? "Thinking..." : "Ask"}
                    </button>
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-600">
                    <Sparkles className="h-3.5 w-3.5" />
                    Responses are AI-generated using a large language model. Verify critical decisions with local experts and official guidance.
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="flex flex-col items-center justify-center border-slate-700/60 bg-slate-800/30 py-24">
              <MessageCircle className="h-14 w-14 text-slate-600" />
              <p className="mt-4 text-slate-500">Select an Oracle to start a consultation</p>
              <p className="mt-1 text-sm text-slate-600">Each expert has a unique perspective and expertise area.</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
