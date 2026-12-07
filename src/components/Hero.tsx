"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { CONTACT } from "@/lib/site";

const ease = [0.25, 0.1, 0, 1] as const;

/* 會走的 timecode：從進站那一刻開始跑，25fps */
function Timecode() {
  const [tc, setTc] = useState("00:00:00:00");
  useEffect(() => {
    const start = performance.now();
    const id = setInterval(() => {
      const elapsed = (performance.now() - start) / 1000;
      const h = Math.floor(elapsed / 3600);
      const m = Math.floor((elapsed % 3600) / 60);
      const s = Math.floor(elapsed % 60);
      const f = Math.floor((elapsed % 1) * 25);
      const pad = (n: number) => String(n).padStart(2, "0");
      setTc(`${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`);
    }, 40);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="font-mono text-[9px] tracking-[0.18em] text-accent/80 tabular-nums">
      TC {tc}
    </p>
  );
}

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6">
      {/* 背景：導播檯工作現場（Backstage is a WORLD 展場控台） */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.3 }}
        className="absolute inset-0"
        aria-hidden
      >
        <Image
          src="/images/backstage-control.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-photo object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/70" />
      </motion.div>

      {/* 掃頻線：訊號室的巡場 */}
      <div className="scan-line" aria-hidden />

      {/* 四角 safe-area 十字標 */}
      <div className="pointer-events-none absolute inset-0 hidden font-mono text-[11px] text-accent/40 sm:block" aria-hidden>
        <span className="absolute left-5 top-20">+</span>
        <span className="absolute right-5 top-20">+</span>
        <span className="absolute bottom-6 left-5">+</span>
        <span className="absolute bottom-6 right-5">+</span>
      </div>

      {/* 左上：production meta */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.7 }}
        className="absolute left-6 top-24 hidden font-mono text-[9px] leading-[1.9] tracking-[0.12em] text-muted sm:block lg:left-10"
        aria-hidden
      >
        <p>PROD&nbsp;&nbsp;CIAOHUAMIAUMICHIAO</p>
        <p>ROLE&nbsp;&nbsp;DIRECTOR / CURATOR</p>
        <p>DATE&nbsp;&nbsp;2026.10</p>
      </motion.div>

      {/* 右上：REC */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.7 }}
        className="absolute right-6 top-24 flex items-center gap-3 lg:right-10"
        aria-hidden
      >
        {/* VU 訊號柱 */}
        <span className="flex h-3 items-end gap-[2px]">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="vu-bar w-[2px] rounded-sm bg-accent/70"
              style={{ height: `${6 + i * 2}px`, animationDelay: `${i * 0.18}s` }}
            />
          ))}
        </span>
        <span className="flex items-center gap-2">
          <span className="rec-blink h-2 w-2 rounded-full bg-live" />
          <span className="font-mono text-[9px] tracking-[0.2em] text-muted">REC</span>
        </span>
      </motion.div>

      {/* 右緣：直排 tagline（如片頭字幕） */}
      <motion.p
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 1.4, ease }}
        className="v-text absolute right-10 top-1/2 hidden -translate-y-1/2 font-serif text-sm text-muted lg:block xl:right-16"
        style={{ fontFamily: '"Noto Serif TC", serif' }}
      >
        以影像說故事，以策展連結人，以數位創造可能。
      </motion.p>

      {/* 主構圖：置左 */}
      <div className="relative mx-auto w-full max-w-6xl">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.05em" }}
          animate={{ opacity: 1, letterSpacing: "0.18em" }}
          transition={{ duration: 1.2, delay: 0.2, ease }}
          className="glow-accent font-mono text-[10px] uppercase text-accent sm:text-[11px]"
        >
          Director · Curator · Digital Creator
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45, ease }}
          className="mt-8 text-6xl tracking-tight sm:text-7xl lg:text-8xl"
        >
          張正杰
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75, ease }}
          className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-2"
        >
          <p className="font-mono text-[11px] tracking-[0.2em] text-muted">KIMI CHANG</p>
          <span className="hidden h-px w-10 bg-accent/40 sm:inline-block" />
          <p className="text-sm tracking-[0.12em] text-muted">
            小花貓咪叫 <span className="font-mono text-[11px]">ciaohuamiaumichiao</span>
          </p>
        </motion.div>

        {/* 一人製作所宣言 */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.05 }}
          className="mt-10 max-w-md text-sm leading-[1.9] text-muted"
        >
          我是導演，跟團隊夥伴們一起幫教會、公益團體還有品牌拍片，
          也做節目、轉直播、寫網站，今年大部分的時間，我們真的都泡在現場裡，
          然後越來越常做的一件事，是陪人把自己的故事拍出來。
        </motion.p>

        {/* 直排 tagline 的手機版（橫排） */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.2 }}
          className="mt-4 max-w-md text-[13px] leading-relaxed text-muted/80 lg:hidden"
        >
          以影像說故事，以策展連結人，以數位創造可能。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.35, ease }}
          className="mt-12 flex flex-wrap gap-4"
        >
          <a
            href="#work"
            className="frame-marks border border-accent/30 px-7 py-3 font-mono text-[10px] uppercase tracking-[0.15em] text-accent transition-colors hover:border-accent/60 hover:bg-accent/5"
          >
            今年做的事
          </a>
          <a
            href="/companion"
            className="frame-marks border border-border px-7 py-3 font-mono text-[10px] uppercase tracking-[0.15em] text-muted transition-colors hover:border-accent/40 hover:text-foreground"
          >
            影像陪伴
          </a>
          <a
            href={CONTACT.line}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#06C755] px-7 py-3 font-mono text-[10px] uppercase tracking-[0.15em] font-medium text-white transition-opacity hover:opacity-90"
          >
            LINE 聯繫
          </a>
        </motion.div>
      </div>

      {/* 底部：timecode + scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-6 right-6 mx-auto flex max-w-6xl items-center justify-between"
      >
        <Timecode />
        <div className="flex items-center gap-3">
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-muted/70">
            Scroll
          </span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="block h-5 w-px bg-gradient-to-b from-muted/50 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
