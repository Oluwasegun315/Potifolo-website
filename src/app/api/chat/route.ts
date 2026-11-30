import { NextResponse } from "next/server";
import {
  buildAssistantSystemPrompt,
  getChatReply,
  type ChatMessage,
} from "@/lib/chat-assistant";

async function callOpenAiCompatible(
  url: string,
  apiKey: string,
  model: string,
  messages: ChatMessage[],
  extraBody?: Record<string, unknown>
): Promise<string | null> {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      max_tokens: 500,
      ...extraBody,
      messages: [
        { role: "system", content: buildAssistantSystemPrompt() },
        ...messages.slice(-10),
      ],
    }),
    signal: AbortSignal.timeout(12000),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  return data.choices?.[0]?.message?.content?.trim() || null;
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

    let aiReply: string | null = null;
    if (groqKey) {
      const groqUrl = "https://api.groq.com/openai/v1/chat/completions";
      aiReply =
        (await callOpenAiCompatible(groqUrl, groqKey, "openai/gpt-oss-20b", messages, {
          reasoning_effort: "low",
        }).catch(() => null)) ??
        (await callOpenAiCompatible(groqUrl, groqKey, "openai/gpt-oss-120b", messages, {
          reasoning_effort: "low",
        }).catch(() => null));
    } else if (openaiKey) {
      aiReply = await callOpenAiCompatible(
        "https://api.openai.com/openai/v1/chat/completions",
        openaiKey,
        "gpt-4o-mini",
        messages
      ).catch(() => null);
    }

    const reply = aiReply ?? getChatReply(lastUser.content, messages.slice(0, -1));
    return NextResponse.json({ reply, mode: aiReply ? "ai" : "smart" });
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
