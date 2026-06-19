import { Reveal } from "@/components/reveal";
import { PhotoFrame } from "@/components/ui/photo-frame";

const FEATURES = [
  "Warm light from exposed Edison bulbs",
  "Aged dark wood, concrete & weathered brick",
  "Mismatched, lived-in lounge seating",
  "A bartender who mingles, not hides",
];

export default function Story() {
  return (
    <section
      id="story"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-28 md:py-36"
    >
      <div className="grid gap-14 md:grid-cols-2 md:items-center md:gap-20">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-ember/80">
            The house
          </p>
          <h2 className="mt-5 font-display text-5xl leading-[1.02] text-cream md:text-6xl">
            A house,
            <br /> not a bar.
          </h2>
          <div className="mt-7 space-y-5 text-[17px] leading-relaxed text-sand">
            <p>
              Recraft lives inside a converted vintage home. By night the
              matte-black exterior melts into the street, and inside, low amber
              light pools across exposed concrete and aged wood.
            </p>
            <p>
              There is no counter to hide behind. The bartender moves among the
              guests, hand-crafted cocktails resting on a low table while
              conversation leans in close — the way it would in a close friend&apos;s
              living room.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm text-sand">
                <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-ember" />
                {f}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="relative">
          <div className="glow-amber absolute -right-10 -top-10 h-56 w-56 rounded-full blur-2xl" />
          <PhotoFrame
            src="/images/story.jpg"
            title="Inside"
            caption="A single light, a low table"
            className="aspect-[4/5] w-full"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
