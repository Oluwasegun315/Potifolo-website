import Image from "next/image";
import { MapPin, Rocket } from "lucide-react";
import { siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import { HeroPhone } from "./hero-phone";

/** Founder portrait with editorial glass nameplate + hand-held scrolling phone. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[460/580] w-full max-w-[320px] sm:max-w-[440px] lg:max-w-[540px]">
      {/* ambient violet-to-cyan glow */}
      <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-gradient-to-br from-violet-600/40 via-fuchsia-500/20 to-cyan-400/20 blur-3xl" />

      {/* portrait in an arch frame */}
      <div className="absolute left-0 top-0 h-[86%] w-[75%] rounded-t-[999px] rounded-b-[2rem] bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 p-[3px] shadow-[0_30px_80px_rgba(139,92,246,0.38)]">
        <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-[1.8rem] bg-zinc-950">
          <Image
            src={siteConfig.profileImage}
            alt={siteConfig.profileImageAlt}
            fill
            priority
            sizes="(max-width: 640px) 240px, 380px"
            className="object-cover object-[center_8%]"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0a0812]/80 via-[#0a0812]/30 to-transparent" />
        </div>
      </div>

      {/* editorial glass nameplate */}
      <div className="absolute bottom-[9%] left-[-3%] z-20 max-w-[66%] rounded-2xl border border-white/15 bg-[#0e0b18]/92 px-4 py-3 shadow-[0_18px_45px_rgba(0,0,0,0.55)] backdrop-blur-md">
        <p className="font-display truncate text-xs font-bold text-white! sm:text-sm">
          {siteConfig.name}
        </p>
        <p className="mt-0.5 truncate text-[10px] font-medium text-white/65! sm:text-[11px]">
          Next.js · React · TypeScript · Supabase · AI
        </p>
      </div>

      {/* hand + scrolling phone */}
      <HeroPhone className="absolute -bottom-[3%] right-[-4%] z-10 w-[52%] min-w-[118px] drop-shadow-2xl" />

      {/* floating status chips */}
      <div className="absolute right-0 top-[6%] z-20 flex items-center gap-2 rounded-full border border-white/20 bg-zinc-900/90 px-3.5 py-2 text-[11px] font-semibold text-white! shadow-xl backdrop-blur sm:text-xs">
        <Rocket className="h-3.5 w-3.5 text-violet-300" aria-hidden />
        {projects.length} live products
      </div>
      <div className="absolute left-[-2%] top-[52%] z-20 flex items-center gap-2 rounded-full border border-white/20 bg-zinc-900/90 px-3.5 py-2 text-[11px] font-semibold text-white! shadow-xl backdrop-blur sm:text-xs">
        <MapPin className="h-3.5 w-3.5 text-emerald-300" aria-hidden />
        Lagos, Nigeria
      </div>
    </div>
  );
}
