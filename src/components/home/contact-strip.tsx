"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Copy, Check, ArrowUpRight } from "lucide-react";
import { FiGithub, FiInstagram, FiLinkedin, FiMessageCircle, FiTwitter } from "react-icons/fi";
import { siteConfig } from "@/data/site";

const channels = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
    color: "text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/20",
    external: false,
  },
  {
    label: "GitHub",
    value: "github.com/Oluwasegun315",
    href: siteConfig.social.github,
    icon: FiGithub,
    color: "text-pink-600 dark:text-pink-400 bg-pink-500/10 border-pink-500/20",
    external: true,
  },
  {
    label: "X (Twitter)",
    value: siteConfig.handles.twitter,
    href: siteConfig.social.twitter,
    icon: FiTwitter,
    color: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    external: true,
  },
  {
    label: "LinkedIn",
    value: "idowu-elijah-oluwasegun",
    href: siteConfig.social.linkedin,
    icon: FiLinkedin,
    color: "text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/20",
    external: true,
  },
  {
    label: "Instagram",
    value: siteConfig.handles.instagram,
    href: siteConfig.social.instagram,
    icon: FiInstagram,
    color: "text-fuchsia-600 dark:text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/20",
    external: true,
  },
  {
    label: "WhatsApp",
    value: "Direct chat",
    href: siteConfig.whatsapp,
    icon: FiMessageCircle,
    color: "text-teal-600 dark:text-teal-400 bg-teal-500/10 border-teal-500/20",
    external: true,
  },
];

export function ContactStrip() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <section className="section-container py-16">
      <div className="rounded-3xl border border-violet-500/20 bg-white/80 p-6 dark:border-white/10 dark:bg-gradient-to-br dark:from-[#120e1f] dark:to-[#0c0916] sm:p-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-violet-600 dark:text-accent">
              Contact
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl">
              Reach me directly
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-white/55">
              Reply within 24 hours · Lagos, Nigeria & remote worldwide
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 hover:bg-violet-50 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Email copied" : "Copy email"}
            </button>
            <Link
              href="/hire-me"
              className="btn-premium inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-white!"
            >
              Start a project
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map(({ label, value, href, icon: Icon, color, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "me noopener noreferrer" : undefined}
              className="group flex items-center gap-3.5 rounded-2xl border border-violet-500/15 bg-white/70 p-4 transition-colors hover:border-violet-500/40 dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${color}`}
              >
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-zinc-900 dark:text-white">{label}</p>
                <p className="truncate text-xs text-zinc-500 dark:text-white/50">{value}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-500 dark:text-white/30" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
