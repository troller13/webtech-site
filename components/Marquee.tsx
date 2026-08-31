type MarqueeProps = {
  items: string[];
  className?: string;
  speed?: number;
};

/** Infinite scrolling text band — the ticker/marquee transition device common on cinematic agency sites. Pure CSS animation, so it costs nothing on the main thread. */
export default function Marquee({ items, className = "", speed = 28 }: MarqueeProps) {
  const doubled = [...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`} aria-hidden="true">
      <div
        className="flex w-max items-center gap-10 whitespace-nowrap"
        style={{ animation: `marquee-scroll ${speed}s linear infinite` }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-display flex shrink-0 items-center gap-10 text-2xl uppercase tracking-wide text-white/70 sm:text-3xl lg:text-4xl"
          >
            {item}
            <span className="text-white/25">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
