import Link from "next/link";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";

/** Plain-language, answer-first section — written for people, search engines and AI assistants. */
export function NigeriaDeveloper() {
  return (
    <section className="py-20" aria-labelledby="nigeria-developer">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-violet-500/20 bg-white/70 p-8 dark:border-white/10 dark:bg-white/[0.04] sm:p-10">
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-violet-700 dark:text-violet-300">
            <MapPin className="h-3.5 w-3.5" aria-hidden />
            Lagos, Nigeria
          </span>
          <h2
            id="nigeria-developer"
            className="font-display text-2xl font-bold text-zinc-900 dark:text-white sm:text-3xl"
          >
            Looking for a full stack developer in Nigeria?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-700 dark:text-white/70">
            {siteConfig.name} is a full stack developer based in Lagos, Nigeria. He builds fast websites, web apps,
            e-commerce stores and AI-assisted tools with Next.js, React, TypeScript and Supabase for clients in
            Lagos, Abuja, Port Harcourt, Ibadan and across Nigeria, and remotely worldwide.
          </p>
          <p className="mt-4 text-base leading-relaxed text-zinc-700 dark:text-white/70">
            His live work includes RepForge Nigeria (a free fitness app), an e-commerce clothing store, the
            CineVerse streaming platform and the Shadow Heist stealth game. See every project explained in the{" "}
            <Link href="/workspace" className="font-semibold text-violet-700 underline underline-offset-4 dark:text-violet-300">
              workspace
            </Link>{" "}
            or{" "}
            <Link href="/hire-me" className="font-semibold text-violet-700 underline underline-offset-4 dark:text-violet-300">
              hire him for your project
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
