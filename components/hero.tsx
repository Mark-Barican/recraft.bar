"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { SITE } from "@/lib/site";
import { CtaButton } from "./ui/cta-button";
import { Monogram } from "./ui/logo";

const EASE: [number, number, number, number] = [0.21, 0.47, 0.32, 0.98];
const NAME = "RECRAFT".split("");

export default function Hero() {
  return (
    <section className="vignette relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      {/* ---- backdrop ---- */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-transparent to-ink" />
      </div>

      {/* ---- content ---- */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE }}
        >
          <Monogram className="mx-auto mb-9 h-12 w-12 text-cream/90" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: EASE }}
          className="mb-7 flex items-center gap-3 text-[11px] uppercase tracking-[0.45em] text-ember/85"
        >
          <span className="h-px w-8 bg-ember/40" />
          Cocktail house · Est. after dark
          <span className="h-px w-8 bg-ember/40" />
        </motion.p>

        <h1 className="font-display text-[clamp(3.25rem,12vw,8.5rem)] font-light uppercase leading-[0.9] tracking-[0.06em] text-cream text-shadow-soft">
          <span className="sr-only">Recraft</span>
          <span aria-hidden className="flex justify-center">
            {NAME.map((ch, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 44, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1.1, delay: 0.3 + i * 0.07, ease: EASE }}
                className="inline-block"
              >
                {ch}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.95, ease: EASE }}
          className="mt-9 max-w-xl text-balance text-[15px] leading-relaxed text-sand"
        >
          {SITE.blurb}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.15, ease: EASE }}
          className="mt-11 flex flex-col items-center gap-4 sm:flex-row"
        >
          <CtaButton href="#visit">Reserve a table</CtaButton>
          <CtaButton href="#cocktails" variant="ghost">
            See the menu
          </CtaButton>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#story"
        aria-label="Scroll to explore"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.7 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-ember"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Step inside</span>
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
