import Image from "next/image";
import { projects } from "@/data/projects";

const feed = projects.slice(0, 5);

function FeedCard({ index }: { index: number }) {
  const project = feed[index % feed.length];
  return (
    <div className="mb-2.5 overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="relative aspect-[16/11] w-full">
        <Image
          src={project.image}
          alt=""
          fill
          sizes="180px"
          className="object-cover object-top"
        />
      </div>
      <div className="flex items-center justify-between gap-2 px-2.5 py-2">
        <div className="min-w-0">
          <p className="truncate text-[10px] font-bold leading-tight text-zinc-900!">{project.title}</p>
          <p className="truncate text-[8px] leading-tight text-zinc-500!">{project.category}</p>
        </div>
        <span className="h-4 w-4 shrink-0 rounded-full bg-violet-600" />
      </div>
    </div>
  );
}

/**
 * A hand holding a phone while a portfolio feed scrolls on screen.
 * The hand is a flat SVG illustration (viewBox 260x470); the phone is HTML so the screen can scroll.
 */
export function HeroPhone({ className }: { className?: string }) {
  const cards = [...feed, ...feed];

  return (
    <div className={className} aria-hidden>
      <div className="relative aspect-[260/470] w-full">
        {/* Back layer: palm, fingertips peeking behind the phone edge, sleeve */}
        <svg viewBox="0 0 260 470" className="absolute inset-0 h-full w-full" fill="none">
          <defs>
            <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#b9733f" />
              <stop offset="1" stopColor="#8a5230" />
            </linearGradient>
            <linearGradient id="skinDark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#9a5d35" />
              <stop offset="1" stopColor="#6f4125" />
            </linearGradient>
          </defs>

          {/* fingers wrapping behind the right edge */}
          {[246, 274, 302, 330].map((y, i) => (
            <rect
              key={y}
              x="206"
              y={y}
              width={44 - i * 2}
              height="30"
              rx="15"
              fill="url(#skinDark)"
              stroke="#5c341c"
              strokeOpacity="0.35"
            />
          ))}

          {/* palm + wrist */}
          <path d="M42 300 H222 L236 470 H34 Z" fill="url(#skin)" />

          {/* suit sleeve + white shirt cuff */}
          <path d="M26 446 H244 V470 H26 Z" fill="#14213d" />
          <path d="M30 430 H240 L242 448 H28 Z" fill="#f8fafc" />
          <circle cx="212" cy="440" r="3.5" fill="#d4a933" />
        </svg>

        {/* Phone */}
        <div className="absolute left-[11.5%] top-0 h-[87.2%] w-[76.9%] rounded-[2.2rem] border-[5px] border-zinc-900 bg-zinc-900 shadow-[0_30px_60px_rgba(0,0,0,0.45)]">
          <div className="absolute left-1/2 top-2 z-20 h-3 w-[30%] -translate-x-1/2 rounded-full bg-black" />
          <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] bg-zinc-100">
            {/* app header */}
            <div className="absolute inset-x-0 top-0 z-10 bg-white/95 px-3 pb-2 pt-7 backdrop-blur">
              <p className="text-[8px] font-semibold uppercase tracking-widest text-violet-600!">Workspace</p>
              <p className="text-[12px] font-extrabold leading-tight text-zinc-900!">Live projects</p>
            </div>
            {/* scrolling feed */}
            <div className="hero-feed-scroll px-2.5 pt-[3.6rem]">
              {cards.map((_, i) => (
                <FeedCard key={i} index={i} />
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white/80 to-transparent" />
          </div>
        </div>

        {/* Front layer: thumb scrolling the screen */}
        <svg viewBox="0 0 260 470" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
          <defs>
            <linearGradient id="thumb" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#c27c47" />
              <stop offset="1" stopColor="#93582f" />
            </linearGradient>
          </defs>
          <g transform="rotate(24 66 462)">
            <rect x="46" y="340" width="40" height="132" rx="20" fill="#000" opacity="0.18" transform="translate(6 8)" />
            <rect x="46" y="340" width="40" height="132" rx="20" fill="url(#thumb)" stroke="#5c341c" strokeOpacity="0.35" />
            <ellipse cx="66" cy="356" rx="11" ry="9" fill="#f3d9c2" opacity="0.85" />
          </g>
        </svg>
      </div>
    </div>
  );
}
