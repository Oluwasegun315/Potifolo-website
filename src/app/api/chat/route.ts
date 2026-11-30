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
  messages: ChatMessage[]
): Promise<string | null> {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.5,
      max_tokens: 320,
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

    // Use live AI automatically if GROQ_API_KEY (free tier) or OPENAI_API_KEY is set in Vercel.
    const groqKey = process.env.GROQ_API_KEY?.trim();
    const openaiKey = process.env.OPENAI_API_KEY?.trim();

    let aiReply: string | null = null;
    if (groqKey) {
      aiReply = await callOpenAiCompatible(
        "https://api.groq.com/openai/v1/chat/completions",
        groqKey,
        "llama-3.3-70b-versatile",
        messages
      ).catch(() => null);
    } else if (openaiKey) {
      aiReply = await callOpenAiCompatible(
        "https://api.openai.com/v1/chat/completions",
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
