import { NextResponse } from "next/server";
import {
  buildAssistantSystemPrompt,
  getChatReply,
  type ChatMessage,
} from "@/lib/chat-assistant";

export const maxDuration = 30;

type AiResult = { text: string | null; error?: string };

async function callOpenAiCompatible(
  url: string,
  apiKey: string,
  model: string,
  messages: ChatMessage[],
  extraBody?: Record<string, unknown>
): Promise<AiResult> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        max_tokens: 700,
        ...extraBody,
        messages: [
          { role: "system", content: buildAssistantSystemPrompt() },
          ...messages.slice(-10).map(({ role, content }) => ({ role, content })),
        ],
      }),
      signal: AbortSignal.timeout(20000),
    });

    if (!res.ok) return { text: null, error: `${model}: HTTP ${res.status}` };

    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = data.choices?.[0]?.message?.content?.trim();
    return text ? { text } : { text: null, error: `${model}: empty reply` };
  } catch (err) {
    return { text: null, error: `${model}: ${err instanceof Error ? err.name : "failed"}` };
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const messages = (Array.isArray(body.messages) ? body.messages : []) as ChatMessage[];
    const lastUser = [...messages].reverse().find((m) => m.role === "user");

    if (!lastUser?.content?.trim()) {
      return NextResponse.json(
        { reply: "Please type a question — I'm here to help with your project." },
        { status: 400 }
      );
    }

    const groqKey = (process.env.GROQ_API_KEY || process.env.apiKey)?.trim();
    const openaiKey = process.env.OPENAI_API_KEY?.trim();

    let ai: AiResult = { text: null, error: "no-api-key-configured" };

    if (groqKey) {
      const groqUrl = "https://api.groq.com/openai/v1/chat/completions";
      ai = await callOpenAiCompatible(groqUrl, groqKey, "openai/gpt-oss-20b", messages, {
        reasoning_effort: "low",
      });
      if (!ai.text) {
        const backup = await callOpenAiCompatible(groqUrl, groqKey, "openai/gpt-oss-120b", messages, {
          reasoning_effort: "low",
        });
        ai = backup.text ? backup : { text: null, error: `${ai.error} | ${backup.error}` };
      }
    } else if (openaiKey) {
      ai = await callOpenAiCompatible(
        "https://api.openai.com/v1/chat/completions",
        openaiKey,
        "gpt-4o-mini",
        messages
      );
    }

    if (ai.text) {
      return NextResponse.json({ reply: ai.text, mode: "ai" });
    }

    return NextResponse.json({
      reply: getChatReply(lastUser.content, messages.slice(0, -1)),
      mode: "smart",
      reason: ai.error,
      envNamesSeen: Object.keys(process.env).filter((k) => /groq|openai|api_?key|site_url/i.test(k)),
    });
  } catch {
    return NextResponse.json(
      {
        reply:
          "Something went wrong on my side. Please use [Hire Me](/hire-me) or email **idowuoluwasegun197@gmail.com** — you'll get a personal reply within 24 hours.",
      },
      { status: 500 }
    );
  }
}
