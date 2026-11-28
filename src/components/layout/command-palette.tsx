"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, ExternalLink, FileText, Search, Sparkles } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

type Item = {
  id: string;
  label: string;
  hint: string;
  group: "Pages" | "Projects" | "Links";
  run: () => void;
};

/** Ctrl/Cmd + K quick switcher — jump to any page, project or profile. */
export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => {
      close();
      router.push(href);
    };
    const ext = (href: string) => () => {
      close();
      window.open(href, "_blank", "noopener,noreferrer");
    };
    return [
      ...navLinks.map<Item>((l) => ({
        id: `page-${l.href}`,
        label: l.label,
        hint: l.href,
        group: "Pages",
        run: go(l.href),
      })),
      { id: "page-hire", label: "Hire me", hint: "/hire-me", group: "Pages", run: go("/hire-me") },
      ...projects.map<Item>((p) => ({
        id: `project-${p.slug}`,
        label: p.title,
        hint: p.category,
        group: "Projects",
        run: go(`/workspace/${p.slug}`),
      })),
      { id: "link-linkedin", label: "LinkedIn", hint: "Open profile", group: "Links", run: ext(siteConfig.social.linkedin) },
      { id: "link-x", label: "X (Twitter)", hint: "@SmartMoneySegun", group: "Links", run: ext(siteConfig.social.twitter) },
      { id: "link-ig", label: "Instagram", hint: "@smartmoneysegun", group: "Links", run: ext(siteConfig.social.instagram) },
      { id: "link-gh", label: "GitHub", hint: "Open profile", group: "Links", run: ext(siteConfig.social.github) },
      {
        id: "link-mail",
        label: "Send an email",
        hint: siteConfig.email,
        group: "Links",
        run: ext(`mailto:${siteConfig.email}`),
      },
    ];
  }, [close, router]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => `${i.label} ${i.hint} ${i.group}`.toLowerCase().includes(q));
  }, [items, query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        close();
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, [close]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      results[active]?.run();
    }
  };

  let lastGroup = "";

  return (
    <div
      className="fixed inset-0 z-[300] flex items-start justify-center bg-black/60 px-4 pt-[14vh] backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation"
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#12101c] shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-3 border-b border-white/10 px-4">
          <Search className="h-4 w-4 text-white/40" aria-hidden />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
            placeholder="Search pages, projects, profiles…"
            aria-label="Search"
            className="h-14 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/35"
          />
          <kbd className="rounded-md border border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-white/50">Esc</kbd>
        </div>

        <ul className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
          {results.length === 0 && (
            <li className="px-3 py-8 text-center text-sm text-white/45">Nothing found for “{query}”.</li>
          )}
          {results.map((item, index) => {
            const showGroup = item.group !== lastGroup;
            lastGroup = item.group;
            const Icon = item.group === "Projects" ? Sparkles : item.group === "Links" ? ExternalLink : FileText;
            return (
              <li key={item.id} role="presentation">
                {showGroup && (
                  <p className="px-3 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                    {item.group}
                  </p>
                )}
                <button
                  type="button"
                  role="option"
                  aria-selected={index === active}
                  onMouseEnter={() => setActive(index)}
                  onClick={item.run}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                    index === active ? "bg-violet-600/25" : "hover:bg-white/5"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0 text-violet-300" aria-hidden />
                  <span className="flex-1 truncate text-sm font-medium text-white!">{item.label}</span>
                  <span className="truncate text-xs text-white/40">{item.hint}</span>
                  {index === active && <CornerDownLeft className="h-3.5 w-3.5 text-white/50" aria-hidden />}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-[11px] text-white/40">
          <span>↑ ↓ to move · Enter to open</span>
          <span>Ctrl K to toggle</span>
        </div>
      </div>
    </div>
  );
}
