"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { NAV } from "@/lib/routes";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        scrolled || open
          ? "border-b border-border/40 bg-background/90 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5" aria-label="主要導覽">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-xs tracking-[0.2em] text-foreground/90 transition-colors hover:text-accent"
        >
          <span className="block h-[7px] w-[7px] bg-accent transition-colors group-hover:bg-live" />
          小花貓咪叫
        </Link>

        <div className="flex items-center gap-6">
          {/* Desktop nav：有子項目的滑過或 Tab 進去會展開 */}
          <ul className="hidden items-center gap-7 md:flex">
            {NAV.map((item) => (
              <li key={item.label} className="group relative">
                <a
                  href={item.href}
                  className="flex items-center gap-1 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted transition-colors hover:text-foreground group-focus-within:text-foreground"
                  aria-haspopup={item.children ? "true" : undefined}
                >
                  {item.label}
                  {item.children && (
                    <svg width="7" height="7" viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true" className="opacity-60">
                      <path d="M1.5 3l2.5 2.5L6.5 3" />
                    </svg>
                  )}
                </a>
                {item.children && (
                  <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <ul className="frame-marks min-w-[13rem] border border-border/60 bg-background/95 p-2 backdrop-blur-xl">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <a
                            href={c.href}
                            className="block px-3 py-2 transition-colors hover:bg-surface"
                          >
                            <span className="block text-[12px] text-foreground/90">{c.label}</span>
                            {c.note && (
                              <span className="mt-0.5 block font-mono text-[9px] tracking-[0.08em] text-muted">
                                {c.note}
                              </span>
                            )}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <Link
            href="/en"
            hrefLang="en"
            lang="en"
            className="hidden border border-border px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-muted transition-colors hover:border-accent/50 hover:text-foreground md:block"
          >
            EN
          </Link>

          {/* Mobile toggle */}
          <button
            className="text-muted md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "關閉選單" : "開啟選單"}
            aria-expanded={open}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu：分組全展開 */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-border/30 bg-background/95 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col px-6 py-6">
              {NAV.map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-border/20 py-2 last:border-0"
                >
                  <a
                    href={item.href}
                    className="flex items-baseline gap-4 py-2 text-sm text-foreground/90 transition-colors hover:text-accent"
                    onClick={() => setOpen(false)}
                  >
                    <span className="font-mono text-[9px] text-accent-dim">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </a>
                  {item.children && (
                    <ul className="mb-1 ml-8 flex flex-col">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <a
                            href={c.href}
                            className="block py-1.5 text-[13px] text-muted transition-colors hover:text-foreground"
                            onClick={() => setOpen(false)}
                          >
                            {c.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.li>
              ))}
              <li className="pt-4">
                <Link
                  href="/en"
                  hrefLang="en"
                  lang="en"
                  className="inline-block border border-border px-3 py-1.5 font-mono text-[11px] tracking-[0.1em] text-muted"
                  onClick={() => setOpen(false)}
                >
                  English →
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
