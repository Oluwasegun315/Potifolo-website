"use client";

import { useState } from "react";
import { ExternalLink, Monitor, Play, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

type LivePreviewProps = {
  url: string;
  title: string;
  accent: string;
};

/** Click-to-load live iframe so the page stays fast until the visitor asks for it. */
export function LivePreview({ url, title, accent }: LivePreviewProps) {
  const [loaded, setLoaded] = useState(false);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  return (
    <div className="overflow-hidden rounded-3xl border border-violet-500/20 bg-zinc-950 shadow-2xl dark:border-white/10">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-zinc-900 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
        </div>
        <span className="hidden min-w-0 flex-1 truncate rounded-md bg-white/[0.06] px-3 py-1 text-center font-mono text-xs text-white/60 sm:block">
          {url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setDevice("desktop")}
            aria-pressed={device === "desktop"}
            aria-label="Desktop preview"
            className={cn(
              "rounded-lg p-2 text-white/60 transition-colors hover:text-white",
              device === "desktop" && "bg-white/10 text-white"
            )}
          >
            <Monitor className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setDevice("mobile")}
            aria-pressed={device === "mobile"}
            aria-label="Mobile preview"
            className={cn(
              "rounded-lg p-2 text-white/60 transition-colors hover:text-white",
              device === "mobile" && "bg-white/10 text-white"
            )}
          >
            <Smartphone className="h-4 w-4" />
          </button>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${title} in a new tab`}
            className="rounded-lg p-2 text-white/60 transition-colors hover:text-white"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div
        className="relative flex h-[520px] justify-center bg-zinc-900 sm:h-[640px]"
        style={{ backgroundImage: `radial-gradient(circle at 50% 0%, ${accent}22, transparent 60%)` }}
      >
        {loaded ? (
          <iframe
            src={url}
            title={`${title} live preview`}
            loading="lazy"
            className={cn(
              "h-full border-0 bg-white transition-all duration-300",
              device === "desktop" ? "w-full" : "w-[390px] max-w-full"
            )}
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-4 px-6 text-center">
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="accent-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white! shadow-lg transition-transform hover:scale-105"
            >
              <Play className="h-4 w-4" />
              Load live preview
            </button>
            <p className="max-w-xs text-xs text-white/50">
              Loads the real running app inside this page. If it does not appear, use the open-in-new-tab
              button above.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
