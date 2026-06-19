import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { PhotoFrame } from "@/components/ui/photo-frame";
import { GALLERY } from "@/lib/site";

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="relative mx-auto max-w-6xl scroll-mt-24 px-6 py-28 md:py-36"
    >
      <Reveal className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-ember/80">
            Inside Recraft
          </p>
          <h2 className="mt-5 font-display text-5xl leading-[1.02] text-cream md:text-6xl">
            A look around
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-muted">
          Cinematic and low-lit. These licensed stills stand in for your own —
          swap them in <code className="text-sand">/public/images</code>.
        </p>
      </Reveal>

      <RevealGroup className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {GALLERY.map((g) => (
          <RevealItem key={g.title}>
            <PhotoFrame
              src={g.src}
              title={g.title}
              caption={g.caption}
              revealOnHover
              className="aspect-[4/5] w-full"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
