import Image from "next/image";

type PhotoFrameProps = {
  title?: string;
  caption?: string;
  /** Path under /public, e.g. "/images/story.jpg" */
  src?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  objectPosition?: string;
  /** Reveal title/caption only on hover (used in the gallery) */
  revealOnHover?: boolean;
};

export function PhotoFrame({
  title,
  caption,
  src,
  className = "",
  priority,
  sizes = "(max-width: 768px) 100vw, 33vw",
  objectPosition = "center",
  revealOnHover = false,
}: PhotoFrameProps) {
  return (
    <div
      className={`group relative overflow-hidden border border-line bg-ink-soft ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={caption ?? title ?? "Recraft"}
          fill
          priority={priority}
          sizes={sizes}
          style={{ objectPosition }}
          className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
        />
      ) : (
        <div className="absolute inset-0 transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]">
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_75%_88%,rgba(201,177,138,0.16),transparent_55%),linear-gradient(160deg,#161616_0%,#0b0b0b_60%,#070707_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_42%,rgba(255,255,255,0.04)_50%,transparent_58%)]" />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent" />

      <span className="absolute left-4 top-4 z-10 text-[10px] uppercase tracking-[0.3em] text-cream/55">
        Recraft
      </span>

      {(title || caption) && (
        <div
          className={`absolute inset-x-0 bottom-0 z-10 p-5 ${
            revealOnHover
              ? "translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
              : ""
          }`}
        >
          {title && (
            <p className="font-display text-lg uppercase tracking-[0.12em] text-cream">
              {title}
            </p>
          )}
          {caption && (
            <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-sand/75">
              {caption}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
