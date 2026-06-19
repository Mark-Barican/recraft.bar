import { Clock, MapPin } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { CtaButton } from "@/components/ui/cta-button";
import { InstagramIcon } from "@/components/ui/instagram-icon";
import { PhotoFrame } from "@/components/ui/photo-frame";
import { HOURS, SITE } from "@/lib/site";

export default function Visit() {
  return (
    <section
      id="visit"
      className="relative scroll-mt-24 border-t border-line py-28 md:py-36"
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-2 md:gap-20">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-ember/80">
            Visit
          </p>
          <h2 className="mt-5 font-display text-5xl leading-[1.02] text-cream md:text-6xl">
            Find us after dark
          </h2>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-sand">
            We keep things intimate, so seats are limited. Message us on
            Instagram to reserve a spot by the low table.
          </p>

          <div className="mt-10 space-y-7">
            <div className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 flex-none text-ember" />
              <div>
                <p className="text-cream">{SITE.address.line1}</p>
                <p className="text-sm text-muted">{SITE.address.line2}</p>
                <p className="text-sm text-muted">{SITE.address.city}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock className="mt-1 h-5 w-5 flex-none text-ember" />
              <ul className="w-full max-w-sm space-y-1.5">
                {HOURS.map((h) => (
                  <li
                    key={h.day}
                    className="flex justify-between gap-8 text-sm"
                  >
                    <span className="text-sand">{h.day}</span>
                    <span className="text-cream">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4">
              <InstagramIcon className="mt-1 h-5 w-5 flex-none text-ember" />
              <div>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream underline-offset-4 transition-colors hover:text-ember hover:underline"
                >
                  {SITE.instagramHandle}
                </a>
                <p className="text-sm text-muted">{SITE.email}</p>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <CtaButton href={SITE.instagram} external showArrow>
              Message us to reserve
            </CtaButton>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="relative">
          <div className="glow-amber absolute -bottom-10 -left-10 h-56 w-56 rounded-full blur-2xl" />
          <PhotoFrame
            src="/images/visit.jpg"
            title="After dark"
            caption="Find the matte-black door"
            className="aspect-[4/5] w-full md:h-full"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
