"use client";

import { FadeIn, FadeInStagger, FadeInItem } from "./FadeIn";
import { SectionSlate, SubSlate } from "./SectionSlate";
import { IconMic, IconChat, IconCamera, IconCompass } from "./Icons";

type Tally = "live" | "standby" | "wrapped";

const nowItems: {
  tally: Tally;
  status: string;
  title: string;
  detail: string;
  href: string | null;
  icon: typeof IconMic;
}[] = [
  {
    tally: "live",
    status: "每週一 12:00",
    title: "Mission On Air 宣教事",
    detail: "第二季 10/26 開播了，每週一上一集，一路播到明年 1/11，然後偷偷說，第三季已經在寫了喔",
    href: "https://missionair.genesis131.com",
    icon: IconMic,
  },
  {
    tally: "live",
    status: "每週四更新",
    title: "放學後 SHOW",
    detail: "給青少年看的談話節目，每週四更新，最近還跑去西門町街訪，大叔我也是拚了",
    href: "https://afterschool.genesis131.com",
    icon: IconChat,
  },
  {
    tally: "standby",
    status: "11/13 首映",
    title: "《只為遇見你》紀錄片",
    detail: "跟著夢想之家一起走了 348 公里，現在正在剪最後一版，11/13 在真道教會首映，等你來看！",
    href: "https://dreams.org.tw/%E5%A4%A2%E6%83%B3%E6%B6%88%E6%81%AF/20%E9%80%B1%E5%B9%B4%E5%8F%AA%E7%82%BA%E9%81%87%E8%A6%8B%E4%BD%A0/",
    icon: IconCamera,
  },
  {
    tally: "wrapped",
    status: "12/24・12/25",
    title: "聖誕節遊樂園 開場遊行",
    detail: "兩場都演完了！動物從挪亞方舟裡走出來，大螢幕從日落走到樂園關門，整理成一頁了，來看看喔～",
    href: "/work/wonderland",
    icon: IconCompass,
  },
];

/* embedded：放在 About 區塊裡當子段落（首頁用），不另開 section */
export function Now({ embedded = false }: { embedded?: boolean } = {}) {
  const wrap = (children: React.ReactNode) =>
    embedded ? (
      <div id="now" className="mt-24 scroll-mt-24">
        <SubSlate en="On Air" zh="最近在做" note="2026.10" />
        {children}
      </div>
    ) : (
      <section id="now" className="hud-grid border-t border-border px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="02" en="On Air" zh="進行中" note="2026.10" />
          {children}
        </div>
      </section>
    );
  return wrap(
    <>

        <FadeInStagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {nowItems.map((item) => {
            const isLive = item.tally === "live";
            const isWrapped = item.tally === "wrapped";
            const card = (
              <div className="frame-marks h-full border border-border/50 bg-surface/60 p-6 transition-all duration-300 hover:border-accent/40 hover:shadow-[0_0_32px_-12px_var(--accent)]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-1.5 w-1.5">
                      {isLive && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live/70 opacity-70" />
                      )}
                      <span
                        className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
                          isLive ? "bg-live" : isWrapped ? "bg-muted" : "standby-pulse bg-accent"
                        }`}
                      />
                    </span>
                    <span
                      className={`font-mono text-[9px] uppercase tracking-[0.2em] ${
                        isLive ? "text-live" : isWrapped ? "text-muted" : "text-accent"
                      }`}
                    >
                      {isLive ? "Live" : isWrapped ? "Wrapped" : "Standby"}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] tracking-[0.1em] text-muted">
                    {item.status}
                  </span>
                </div>
                <item.icon className="mt-5 h-5 w-5 text-accent/50 transition-colors group-hover:text-accent" />
                <p className="mt-3 text-[14px] leading-snug transition-colors group-hover:text-accent">
                  {item.title}
                </p>
                <p className="mt-2 text-[12px] leading-relaxed text-muted">
                  {item.detail}
                </p>
              </div>
            );
            return (
              <FadeInItem key={item.title} className="group">
                {item.href ? (
                  <a href={item.href} {...(item.href.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })} className="block h-full">
                    {card}
                  </a>
                ) : (
                  card
                )}
              </FadeInItem>
            );
          })}
        </FadeInStagger>

        <FadeIn delay={0.3}>
          <p className="mt-6 text-right font-mono text-[9px] uppercase tracking-[0.15em] text-muted/60">
            Tally：<span className="text-live">紅</span> 播出中 ／ <span className="text-accent">藍綠</span> 待命 ／ 灰 演完了
          </p>
        </FadeIn>
    </>
  );
}
