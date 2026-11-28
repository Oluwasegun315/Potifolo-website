import { siteConfig } from "@/data/site";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { HeroBackground } from "./hero-background";
import { HeroVisual } from "./hero-visual";

/** Split hero: copy on the left, founder portrait + hand-held phone on the right. */
export function Hero() {
  return (
    <section className="hero-section relative flex min-h-[100dvh] items-center overflow-x-hidden px-4 pt-28 pb-20 sm:px-6 lg:px-8">
      <HeroBackground />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-6">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for projects · Lagos, Nigeria
          </span>

          <h1 className="hero-title font-display mt-6 text-4xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-5xl md:text-6xl xl:text-[4.25rem]">
            {siteConfig.name}
            <span className="sr-only"> — </span>
            <span className="mt-3 block text-3xl normal-case sm:text-4xl md:text-5xl">
              <span className="accent-gradient-text">Full Stack Developer</span>
            </span>
          </h1>

          <p className="hero-tagline mt-6 text-base font-semibold sm:text-lg md:text-xl">
            {siteConfig.tagline}
          </p>

          <p className="hero-desc mx-auto mt-3 max-w-xl text-sm leading-relaxed sm:text-base lg:mx-0">
            I design and build fast, modern products — from free fitness apps to e-commerce stores and
            streaming platforms — that are live, usable and ready for real customers.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start">
            <MagneticButton href="/hire-me">Hire Me</MagneticButton>
            <MagneticButton href="/workspace" variant="outline">
              Explore Workspace
            </MagneticButton>
          </div>

          <ul className="hero-desc mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium lg:justify-start">
            <li>Next.js · React · TypeScript</li>
            <li>Remote worldwide</li>
            <li>Replies within 24 hours</li>
          </ul>
        </div>

        <HeroVisual />
      </div>

      <a
        href="#about"
        className="hero-scroll-hint absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-1 text-[9px] uppercase tracking-[0.35em] hover:text-violet-500 sm:flex"
        aria-label="Scroll to explore"
      >
        <span className="h-8 w-5 rounded-full border-2 border-violet-500/40 p-1">
          <span className="mx-auto block h-1.5 w-1 animate-bounce rounded-full bg-violet-500" />
        </span>
        Scroll
      </a>
    </section>
  );
}
