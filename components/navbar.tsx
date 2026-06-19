"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/site";
import { Monogram } from "@/components/ui/logo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-line bg-ink/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-3">
            <Monogram className="h-7 w-7 text-cream" />
            <span className="font-display text-sm font-semibold uppercase tracking-[0.4em] text-cream">
              Recraft
            </span>
          </a>

          <div className="hidden items-center gap-10 md:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative text-[11px] uppercase tracking-[0.2em] text-sand transition-colors hover:text-cream"
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-ember transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href="#visit"
              className="rounded-full border border-cream/25 px-5 py-2 text-[11px] uppercase tracking-[0.2em] text-cream transition-all duration-300 hover:border-cream/70 hover:bg-cream/5"
            >
              Reserve
            </a>
          </div>

          <button
            onClick={() => setOpen(true)}
            className="text-cream md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] flex flex-col bg-ink/97 backdrop-blur-lg md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-4">
              <span className="flex items-center gap-3">
                <Monogram className="h-7 w-7 text-cream" />
                <span className="font-display text-sm font-semibold uppercase tracking-[0.4em] text-cream">
                  Recraft
                </span>
              </span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="text-cream"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center gap-7">
              {NAV.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.07 }}
                  className="font-display text-3xl uppercase tracking-[0.15em] text-cream"
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href="#visit"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-3 rounded-full bg-cream px-8 py-3 text-[11px] uppercase tracking-[0.2em] text-ink"
              >
                Reserve a table
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
