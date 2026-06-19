import { InstagramIcon } from "@/components/ui/instagram-icon";
import { Monogram } from "@/components/ui/logo";
import { NAV, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink-soft/50">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <Monogram className="h-8 w-8 text-cream" />
              <span className="font-display text-xl font-semibold uppercase tracking-[0.35em] text-cream">
                Recraft
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {SITE.tagline}. {SITE.blurb}
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ember/70">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a
                      href={n.href}
                      className="text-sm text-sand transition-colors hover:text-cream"
                    >
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ember/70">
                Say hello
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={SITE.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sand transition-colors hover:text-cream"
                  >
                    <InstagramIcon className="h-4 w-4" /> {SITE.instagramHandle}
                  </a>
                </li>
                <li className="text-muted">{SITE.email}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-7 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Poured with care.
          </p>
          <a href="#top" className="transition-colors hover:text-ember">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
