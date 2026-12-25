"use client";

import Image from "next/image";
import { FadeIn } from "./FadeIn";
import { SectionSlate } from "./SectionSlate";
import { worksFor } from "@/data/works";

export type Work = {
  index: string;
  year: string;
  category: string;
  title: string;
  role: string;
  description: string;
  href: string | null;
  linkLabel: string | null;
  image: string | null;
  slate: string | null;
};

/* 作品資料在 src/data/works.ts（中英共用） */
const works = worksFor("zh");

/* SMPTE 檢驗條（無訊號畫面用） */
const bars = ["#b9b9b9", "#b9b900", "#00b9b9", "#00b900", "#b900b9", "#b90000", "#0000b9"];

function PreviewMonitor({ work }: { work: Work }) {
  return (
    <div className="overflow-hidden border border-border/60 bg-black">
      {/* 監視器上緣 */}
      <div className="flex items-center justify-between border-b border-border/60 bg-surface px-3 py-1.5">
        <span className="font-mono text-[8px] tracking-[0.2em] text-muted">
          PVW {work.index}
        </span>
        <span
          className={`h-1.5 w-1.5 rounded-full ${work.image ? "bg-live" : "bg-accent/70"}`}
        />
      </div>
      {/* 畫面 */}
      <div className="relative aspect-video">
        {work.image ? (
          <Image
            src={work.image}
            alt={work.title}
            fill
            sizes="(min-width: 1024px) 240px, 100vw"
            className="object-cover grayscale-[30%] transition-all duration-500 group-hover:grayscale-0"
          />
        ) : (
          <div className="absolute inset-0">
            <div className="flex h-[62%] w-full">
              {bars.map((c) => (
                <span key={c} className="h-full flex-1 opacity-30" style={{ background: c }} />
              ))}
            </div>
            <div className="flex h-[38%] items-center justify-center bg-black">
              <span className="font-mono text-[8px] tracking-[0.18em] text-muted">
                {work.slate}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function SelectedWork({
  items = works,
  index = "02",
  heading = "今年做的事",
}: {
  items?: Work[];
  index?: string;
  heading?: string;
} = {}) {
  return (
    <section id="work" className="border-t border-border px-6 py-28 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionSlate index={index} en="Selected Work" zh={heading} note={`${items.length} ENTRIES`} />

        <div className="mt-14">
          {items.map((work, i) => (
            <FadeIn key={work.title} delay={i * 0.05}>
              <article className="frame-marks group grid gap-6 border-b border-border/40 py-10 transition-colors hover:bg-surface/40 sm:px-4 lg:grid-cols-[110px_minmax(0,1fr)_240px] lg:gap-10">
                <div>
                  <p className="font-mono text-xl font-light text-accent-dim transition-colors group-hover:text-accent">
                    {work.index}
                  </p>
                  <p className="mt-2 text-[10px] tracking-[0.18em] text-muted">
                    {work.category}
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-muted/70">{work.year}</p>
                </div>
                <div className="max-w-3xl">
                  <h3 className="text-2xl tracking-tight transition-colors group-hover:text-accent lg:text-3xl">
                    {work.title}
                  </h3>
                  <p className="mt-2 font-mono text-[10px] tracking-[0.08em] text-accent-dim">
                    {work.role}
                  </p>
                  <p className="mt-4 text-[14px] leading-[1.85] text-muted">
                    {work.description}
                  </p>
                  {work.href && (
                    <a
                      href={work.href}
                      {...(work.href.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                      className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.05em] text-accent/70 transition-colors hover:text-accent"
                    >
                      {work.linkLabel}
                      <span aria-hidden>→</span>
                    </a>
                  )}
                </div>
                <div className="lg:self-center">
                  <PreviewMonitor work={work} />
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
