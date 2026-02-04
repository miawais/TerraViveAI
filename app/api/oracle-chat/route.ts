import { NextResponse } from "next/server";
import { getOracleById, getMockOracleResponse, type OraclePersona } from "@/lib/data/oracles";

type ChatRole = "system" | "user" | "assistant";

interface ChatMessage {
  role: ChatRole;
  content: string;
}

interface OracleChatRequest {
  oracleId: string;
  messages: ChatMessage[];
}

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

function buildMessages(oracle: OraclePersona, messages: ChatMessage[]): ChatMessage[] {
  // Keep only the last 8 non-system messages for context and trim overly long content
  const trimmed = messages
    .filter((m) => m.role !== "system")
    .slice(-8)
    .map((m) => ({
      ...m,
      content: m.content.slice(0, 4000),
    }));
  return [
    {
      role: "system",
      content:
        oracle.systemPrompt +
        " Always keep answers grounded in ecological, landscape, and site-planning context. " +
        "Answer in a concise, conversational way — aim for about 3–6 short sentences, not an essay. " +
        "Do not use markdown formatting, bullet points, or numbered lists; reply in plain text paragraphs only. " +
        "Prefer one or two concrete, practical recommendations rather than long surveys of global options. " +
        "If the user has not given key site details (location, climate, scale), ask at most one short clarifying question instead of guessing. " +
        "If a question is outside your domain, say so briefly and gently redirect toward relevant ecological topics.",
    },
    ...trimmed,
  ];
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GROQ_API_KEY is not configured on the server." },
        { status: 500 }
      );
    }

    const body = (await req.json()) as OracleChatRequest;
    const { oracleId, messages } = body || {};

    if (!oracleId || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid payload. Expected { oracleId, messages }." },
        { status: 400 }
      );
    }

    const oracle = getOracleById(oracleId);
    if (!oracle) {
      return NextResponse.json(
        { error: `Unknown oracle id: ${oracleId}` },
        { status: 400 }
      );
    }

    const model = process.env.GROQ_MODEL_ID || "llama-3.1-8b-instant";
    // Basic input length guardrail
    const longestUser = messages
      .filter((m) => m.role === "user")
      .reduce((max, m) => Math.max(max, m.content.length), 0);
    if (longestUser > 8000) {
      return NextResponse.json(
        {
          error: "Message too long",
          message:
            "This question is quite long. Please shorten or split it into smaller parts so the oracle can respond clearly.",
        },
        { status: 400 }
      );
    }

    const groqMessages = buildMessages(oracle, messages);

    const response = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: groqMessages,
        temperature: 0.4,
        max_tokens: 220,
      }),
    });

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      console.error("Groq API error:", response.status, text);
      // Fallback to mock response for demos
      const lastUser = [...messages].reverse().find((m) => m.role === "user");
      const fallback = lastUser
        ? getMockOracleResponse(oracle, lastUser.content)
        : "The oracle is temporarily unavailable. Please try again.";
      return NextResponse.json(
        { reply: fallback, fromMock: true, error: "Groq API error" },
        { status: 200 }
      );
    }

    const data: any = await response.json();
    const reply =
      data?.choices?.[0]?.message?.content ??
      "I was unable to generate a response. Please try rephrasing your question.";

    return NextResponse.json({
      reply,
      fromMock: false,
      usage: data?.usage ?? null,
      model,
    });
  } catch (err) {
    console.error("Oracle chat route error:", err);
    return NextResponse.json(
      {
        error: "Unexpected error in oracle chat route.",
        message:
          "The oracle ran into an issue while answering. Please try again in a moment.",
      },
      { status: 500 }
    );
  }
}

