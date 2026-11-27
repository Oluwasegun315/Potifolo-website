import Image from "next/image";
import { cn } from "@/lib/utils";

type FrameProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/** Desktop browser chrome around a screenshot. */
export function BrowserFrame({
  src,
  alt,
  url,
  className,
  priority,
  sizes = "(max-width: 768px) 90vw, 600px",
}: FrameProps & { url?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-white/15 bg-zinc-950 shadow-[0_24px_60px_rgba(0,0,0,0.45)]",
        className
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-zinc-900 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-red-400/90" />
        <span className="h-2 w-2 rounded-full bg-amber-400/90" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
        {url && (
          <span className="ml-3 hidden max-w-[220px] flex-1 truncate rounded-md bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10px] text-white/55 sm:block">
            {url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          </span>
        )}
      </div>
      <div className="relative aspect-[16/10] w-full bg-zinc-900">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

/** Phone chrome around a mobile screenshot. */
export function PhoneFrame({
  src,
  alt,
  className,
  priority,
  sizes = "(max-width: 768px) 40vw, 220px",
}: FrameProps) {
  return (
    <div
      className={cn(
        "relative rounded-[2rem] border-[5px] border-zinc-800 bg-zinc-950 p-[3px] shadow-[0_24px_60px_rgba(0,0,0,0.5)]",
        className
      )}
    >
      <div className="absolute left-1/2 top-2 z-10 h-1.5 w-[28%] -translate-x-1/2 rounded-full bg-zinc-800" />
      <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[1.6rem] bg-zinc-900">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
