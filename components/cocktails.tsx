import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { COCKTAILS } from "@/lib/site";

export default function Cocktails() {
  return (
    <section
      id="cocktails"
      className="relative scroll-mt-24 border-t border-line bg-ink-soft/40 py-28 md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-ember/80">
            The pour
          </p>
          <h2 className="mt-5 font-display text-5xl leading-[1.02] text-cream md:text-6xl">
            Signature serves
          </h2>
          <p className="mt-6 text-[17px] leading-relaxed text-sand">
            Hand-crafted, unhurried, and served in glassware no two of which
            match. The list turns with the season — ask what&apos;s quietly good
            tonight.
          </p>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COCKTAILS.map((c) => (
            <RevealItem key={c.name}>
              <article className="group relative h-full overflow-hidden rounded-sm border border-line bg-ink p-7 transition-all duration-500 hover:-translate-y-1 hover:border-ember/50">
                <div className="glow-amber pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-center justify-between gap-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ember/70">
                    {c.base}
                  </p>
                  <p className="font-display text-xl text-ember">{c.price}</p>
                </div>
                <h3 className="relative mt-4 font-display text-3xl text-cream">
                  {c.name}
                </h3>
                <p className="relative mt-3 text-[15px] leading-relaxed text-sand">
                  {c.notes}
                </p>
                <span className="relative mt-6 block h-px w-12 bg-ember/40 transition-all duration-500 group-hover:w-20" />
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
