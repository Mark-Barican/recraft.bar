import { MARQUEE } from "@/lib/site";

export function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <section
      aria-hidden
      className="relative overflow-hidden border-y border-line bg-ink-soft/60 py-6"
    >
      <div className="flex w-max animate-marquee items-center">
        {row.map((word, i) => (
          <span key={i} className="flex items-center">
            <span className="whitespace-nowrap px-8 text-xs uppercase tracking-[0.35em] text-sand">
              {word}
            </span>
            <span className="text-[7px] text-ember">●</span>
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-ink to-transparent" />
    </section>
  );
}
