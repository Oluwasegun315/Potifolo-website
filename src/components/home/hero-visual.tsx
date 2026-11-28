import Image from "next/image";
import { MapPin, Rocket } from "lucide-react";
import { siteConfig } from "@/data/site";
import { projects } from "@/data/projects";
import { HeroPhone } from "./hero-phone";

/** Founder portrait with a hand-held phone scrolling the live projects. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[460/580] w-full max-w-[320px] sm:max-w-[440px] lg:max-w-[540px]">
      {/* glow */}
      <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-gradient-to-br from-violet-600/35 via-fuchsia-500/20 to-transparent blur-3xl" />

      {/* portrait in an arch frame */}
      <div className="absolute left-0 top-0 h-[88%] w-[74%] rounded-t-[999px] rounded-b-[2rem] bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 p-[3px] shadow-[0_30px_80px_rgba(139,92,246,0.35)]">
        <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-[1.8rem] bg-zinc-100">
          <Image
            src={siteConfig.profileImage}
            alt={siteConfig.profileImageAlt}
            fill
            priority
            sizes="(max-width: 640px) 230px, 330px"
            className="object-cover object-[center_8%]"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/45 to-transparent" />
        </div>
      </div>

      {/* hand + phone */}
      <HeroPhone className="absolute -bottom-[3%] right-[-4%] w-[54%] min-w-[118px] drop-shadow-2xl" />

      {/* floating chips */}
      <div className="absolute right-0 top-[6%] flex items-center gap-2 rounded-full border border-white/20 bg-zinc-900/90 px-3.5 py-2 text-[11px] font-semibold text-white! shadow-xl backdrop-blur sm:text-xs">
        <Rocket className="h-3.5 w-3.5 text-violet-300" aria-hidden />
        {projects.length} live products
      </div>
      <div className="absolute left-[-2%] top-[56%] flex items-center gap-2 rounded-full border border-white/20 bg-zinc-900/90 px-3.5 py-2 text-[11px] font-semibold text-white! shadow-xl backdrop-blur sm:text-xs">
        <MapPin className="h-3.5 w-3.5 text-emerald-300" aria-hidden />
        Lagos, Nigeria
      </div>
    </div>
  );
}
