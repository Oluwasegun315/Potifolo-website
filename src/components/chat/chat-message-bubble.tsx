import { memo, type ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Renders **bold** and [label](url) links safely inside chat bubbles. */
function renderInline(line: string, onNavigate?: () => void): ReactNode[] {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g;
  const parts = line.split(tokenRegex);

  return parts.map((part, i) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isInternal = href.startsWith("/");
      if (isInternal) {
        return (
          <Link
            key={i}
            href={href}
            onClick={onNavigate}
            className="font-semibold text-violet-600 underline decoration-violet-400/60 underline-offset-2 hover:text-violet-500 dark:text-violet-300"
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-violet-600 underline decoration-violet-400/60 underline-offset-2 hover:text-violet-500 dark:text-violet-300"
        >
          {label}
        </a>
      );
    }

    const boldMatch = part.match(/^\*\*([^*]+)\*\*$/);
    if (boldMatch) {
      return (
        <strong key={i} className="font-semibold text-zinc-900 dark:text-white">
          {boldMatch[1]}
        </strong>
      );
    }

    return part;
  });
}

type ChatMessageBubbleProps = {
  role: "user" | "assistant";
  content: string;
  onNavigate?: () => void;
};

export const ChatMessageBubble = memo(function ChatMessageBubble({
  role,
  content,
  onNavigate,
}: ChatMessageBubbleProps) {
  const lines = content.split("\n");

  return (
    <div
      className={cn(
        "max-w-[90%] space-y-1.5 rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
        role === "user"
          ? "ml-auto bg-violet-600 text-white!"
          : "mr-auto border border-violet-500/20 bg-white text-zinc-700 shadow-sm dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-white/80 dark:shadow-none"
      )}
    >
      {role === "user"
        ? content
        : lines.map((line, idx) =>
            line.trim() === "" ? (
              <div key={idx} className="h-1" />
            ) : (
              <p key={idx}>{renderInline(line, onNavigate)}</p>
            )
          )}
    </div>
  );
});
