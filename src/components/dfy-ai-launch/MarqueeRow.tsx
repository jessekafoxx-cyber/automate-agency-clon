export function MarqueeRow({ items }: { items: string[] }) {
  const mask = "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)";
  return (
    <div
      className="m-marquee-wrap overflow-hidden"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <div className="m-marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center gap-16 pr-16" aria-hidden={k === 1}>
            {items.map((p, i) => (
              <span
                key={`${k}-${i}`}
                className="whitespace-nowrap text-2xl font-bold tracking-[-0.03em] text-[#0b0b0b]/35"
              >
                {p}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
