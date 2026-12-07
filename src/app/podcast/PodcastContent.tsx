"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/FadeIn";
import { SectionSlate } from "@/components/SectionSlate";
import { EmailSubscribe } from "@/components/EmailSubscribe";
import { IconMic, IconChat, IconChurch, IconCamera, IconCompass } from "@/components/Icons";

/* Video Podcast 頁：用正杰自己做的三檔節目當作品，接 Video Podcast 諮詢、陪跑與整季製作，之後的 Podcast 筆記也從這裡寄。 */

const ease = [0.25, 0.1, 0, 1] as const;

const LINE_URL = `https://line.me/R/oaMessage/%40097eutou/?${encodeURIComponent(
  "你好，我想聊聊 Video Podcast：我是＿＿，想講的主題是＿＿，現在的狀況是＿＿。"
)}`;
const MAIL_URL = `mailto:ciaohuamiaumichiao@gmail.com?subject=${encodeURIComponent("Video Podcast 諮詢")}`;

/* ───────── 節目資料 ───────── */

type Episode = { id: string; code: string; title: string; guest: string };

const missionair = {
  ch: "CH 01",
  tally: "live" as const,
  status: "ON AIR · 每週一 12:00",
  name: "Mission On Air 宣教事",
  role: "製作統籌｜靈糧教牧宣教神學院",
  desc: "把宣教這件聽起來很遠的事，拉回來當成日常在聊。從企劃、錄影、剪接到上架都是我們在做，順便連官網、章節時間碼，還有每一集的社群文案也一起包了，第二季 12 集 10/26 開播，每週一上一集，一路播到明年 1/11，第三季已經在寫了喔。",
  stats: [
    ["SEASON", "第二季 12 集"],
    ["CADENCE", "每週一"],
    ["SCOPE", "企劃到上架"],
  ],
  episodes: [
    { id: "S7u0XtQPrRY", code: "S02E01", title: "你在這裡，就是傳教士", guest: "Christine 戴小音" },
    { id: "YXx5g5XLSJ8", code: "S02E02", title: "人，永遠高過事情", guest: "陳敏莉老師" },
    { id: "A47-O6EYMcw", code: "S02E03", title: "把最真實的你，帶到上帝面前", guest: "錢玉芬老師" },
  ] as Episode[],
  links: [
    { href: "https://missionair.genesis131.com", label: "節目官網" },
    { href: "https://www.youtube.com/playlist?list=PLflCl-dMmNhXv8gRJi3OCKqLullVfP0t8", label: "YouTube 播放清單" },
  ],
};

const afterschool = {
  ch: "CH 02",
  tally: "live" as const,
  status: "ON AIR · 每週四",
  name: "放學後 SHOW",
  role: "節目統籌｜自製節目",
  desc: "做給青少年看的談話節目，當然陪著他們長大的大人們也很可以一起看。從 7 月開播到現在，每週一集沒斷過，聊過容貌焦慮、手機、AI，也聊過「他到底喜不喜歡我」這種大家嘴巴不說、心裡超級在意的事，最近還跑去西門町跟台北車站街訪，大叔我也是拚了。",
  stats: [
    ["SINCE", "2026.07"],
    ["CADENCE", "每週四"],
    ["PLATFORMS", "六個平台同步"],
  ],
  episodes: [
    { id: "nvgpAbqkzQU", code: "S01E16", title: "便當都酸掉了，爸爸還說這是為你好", guest: "Hope、Nono" },
    { id: "cHPJR6d4Z0k", code: "S01E17", title: "高中最好的朋友，在畢業那天跟我吵翻", guest: "Daniel、Nono、Hope" },
    { id: "Ji1Fv-3sNmU", code: "街訪", title: "學測倒數 96 天，他說壓力剛好及格", guest: "西門町的高中生" },
  ] as Episode[],
  links: [
    { href: "https://afterschool.genesis131.com", label: "節目官網" },
    { href: "https://www.youtube.com/@AfterschoolSHOW-yfctw", label: "YouTube 頻道" },
  ],
};

const huaHuiEpisodes = [
  { code: "#001", title: "你到底吃了什麼", len: "10 MIN", href: "https://podcasts.apple.com/tw/podcast/id1531363179?i=1000490817537" },
  { code: "#003", title: "咖哩飯怎麼拌？怎麼跟我想的不一樣", len: "12 MIN", href: "https://podcasts.apple.com/tw/podcast/id1531363179?i=1000491225208" },
  { code: "#008", title: "老師這種生物真是令人又愛又恨！", len: "11 MIN", href: "https://podcasts.apple.com/tw/podcast/id1531363179?i=1000493292768" },
  { code: "2022", title: "讀完小王子變爸媽反省報告了", len: "37 MIN", href: "https://podcasts.apple.com/tw/podcast/id1531363179?i=1000578186443" },
];

/* ───────── 小元件 ───────── */

function Tally({ live, standby, label }: { live?: boolean; standby?: boolean; label: string }) {
  const tone = live
    ? "border-live/40 bg-live/10 text-live"
    : standby
      ? "border-accent/40 bg-accent/10 text-accent"
      : "border-border text-muted";
  const dot = live ? "rec-blink bg-live" : standby ? "standby-pulse bg-accent" : "bg-muted/60";
  return (
    <span className={`inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] ${tone}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}

/* 會走的 timecode，25fps */
function Timecode() {
  const [tc, setTc] = useState("00:00:00:00");
  useEffect(() => {
    const start = performance.now();
    const id = setInterval(() => {
      const t = (performance.now() - start) / 1000;
      const pad = (n: number) => String(n).padStart(2, "0");
      setTc(`${pad(Math.floor(t / 3600))}:${pad(Math.floor((t % 3600) / 60))}:${pad(Math.floor(t % 60))}:${pad(Math.floor((t % 1) * 25))}`);
    }, 40);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">TC {tc}</span>;
}

function Meter({ bars = 14, className = "" }: { bars?: number; className?: string }) {
  return (
    <div className={`flex h-6 items-end gap-[3px] ${className}`} aria-hidden>
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className="vu-bar w-[3px] bg-accent/80"
          style={{
            height: `${40 + ((i * 37) % 60)}%`,
            animationDelay: `${(i * 0.13) % 1.1}s`,
            animationDuration: `${0.9 + ((i * 0.17) % 0.6)}s`,
          }}
        />
      ))}
    </div>
  );
}

/* YouTube 輕量播放器：先放縮圖，按了才載入 iframe */
function EpisodePlayer({ show }: { show: typeof missionair }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ep = show.episodes[active];

  return (
    <div className="overflow-hidden border border-border/60 bg-black">
      <div className="flex items-center justify-between border-b border-border/60 bg-surface px-4 py-2">
        <span className="font-mono text-[9px] tracking-[0.2em] text-muted">
          PGM · {show.ch}
        </span>
        <span className="font-mono text-[9px] tracking-[0.15em] text-accent/80">{ep.code}</span>
      </div>

      <div className="relative aspect-video w-full">
        {playing ? (
          <iframe
            key={ep.id}
            src={`https://www.youtube-nocookie.com/embed/${ep.id}?autoplay=1&rel=0`}
            title={`${show.name}｜${ep.title}`}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label={`播放 ${show.name}｜${ep.title}`}
          >
            <Image
              src={`/images/podcast/yt-${ep.id}.jpg`}
              alt={`${show.name} ${ep.code}｜${ep.title}`}
              fill
              sizes="(min-width: 1024px) 640px, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/45 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-accent group-hover:bg-accent/80">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="ml-1 text-white">
                <path d="M7 4.5v15l13-7.5z" />
              </svg>
            </span>
            <span className="absolute bottom-3 left-4 right-4 hidden truncate text-left text-[13px] text-white/90 sm:block">
              {ep.title}
              <span className="ml-2 text-white/50">feat. {ep.guest}</span>
            </span>
          </button>
        )}
      </div>

      {/* 集數切換：像導播台的 preview bus */}
      <div className="grid grid-cols-3 border-t border-border/60 bg-surface">
        {show.episodes.map((e, i) => (
          <button
            key={e.id}
            type="button"
            onClick={() => {
              setActive(i);
              setPlaying(false);
            }}
            aria-pressed={i === active}
            className={`group relative border-r border-border/60 p-2 text-left last:border-r-0 transition-colors ${
              i === active ? "bg-accent/[0.07]" : "hover:bg-background/40"
            }`}
          >
            <span
              className={`absolute inset-x-0 top-0 h-[2px] transition-colors ${
                i === active ? "bg-accent" : "bg-transparent group-hover:bg-accent/30"
              }`}
            />
            <span className="relative block aspect-[21/9] overflow-hidden">
              <Image
                src={`/images/podcast/yt-${e.id}.jpg`}
                alt=""
                fill
                sizes="200px"
                className={`object-cover transition-opacity ${i === active ? "opacity-100" : "opacity-50 group-hover:opacity-80"}`}
              />
            </span>
            <span className="mt-2 block font-mono text-[8px] tracking-[0.15em] text-accent/80">{e.code}</span>
            <span className="mt-0.5 line-clamp-1 block text-[11px] text-foreground/80">{e.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function ShowInfo({
  show,
  extra,
}: {
  show: Pick<typeof missionair, "ch" | "status" | "name" | "role" | "desc" | "stats" | "links"> & { tally: "live" | "archive" };
  extra?: React.ReactNode;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-mono text-[10px] tracking-[0.15em] text-accent">{show.ch}</span>
        <Tally live={show.tally === "live"} label={show.status} />
      </div>
      <h3 className="mt-5 text-3xl leading-tight tracking-tight lg:text-[2.1rem]">{show.name}</h3>
      <p className="mt-2 font-mono text-[10px] tracking-[0.1em] text-muted">{show.role}</p>
      <p className="mt-6 text-[14px] leading-[1.95] text-muted">{show.desc}</p>

      <dl className="mt-8 grid grid-cols-3 border-y border-border/60">
        {show.stats.map(([k, v]) => (
          <div key={k} className="border-r border-border/60 py-4 pr-3 last:border-r-0 [&:not(:first-child)]:pl-4">
            <dt className="font-mono text-[8px] tracking-[0.2em] text-accent-dim">{k}</dt>
            <dd className="mt-1.5 text-[13px] text-foreground/90">{v}</dd>
          </div>
        ))}
      </dl>

      {extra}

      <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-8">
        {show.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] tracking-[0.15em] text-accent transition-colors hover:text-foreground"
          >
            {l.label} →
          </a>
        ))}
      </div>
    </div>
  );
}

/* ───────── 內容資料 ───────── */

const audiences = [
  {
    icon: IconCompass,
    tag: "有話想說",
    title: "心裡有一套想法的人",
    desc: "牧者、老師、社工、自己創業的人，你在乎的事其實已經想很久了，只是每次能講的時間都只有幾分鐘，那就給它一個節目吧。",
  },
  {
    icon: IconChurch,
    tag: "陪一群人",
    title: "想陪一群人長大的團體",
    desc: "教會、學校、青少年機構，像放學後 SHOW 那樣，讓那群人自己坐到麥克風前面，講他們自己的事，大人在旁邊聽就好。",
  },
  {
    icon: IconChat,
    tag: "留下日常",
    title: "想把生活錄下來的人",
    desc: "像我們家那樣，一家人、一對好朋友，錄的就是自己的日常，聽的人多不多好像也沒有那麼重要，錄久了就是一本會講話的相簿。",
  },
  {
    icon: IconCamera,
    tag: "加上畫面",
    title: "已經在錄音、想加上畫面的人",
    desc: "聲音版做了一陣子，想變成 Video Podcast、想認真經營 YouTube，或者想把一集拆成好幾支短影音，這些我們每週都在做。",
  },
];

const plans = [
  {
    code: "A",
    en: "Consult",
    title: "先聊一次",
    desc: "還不確定要不要做，或者做了一陣子卡住了，那就先約一次吧，節目要給誰聽、一集要多長、要不要露臉、器材該買哪些，什麼都可以問，聊完我會整理一份現況和建議給你。",
    rate: "初次諮詢 NT$5,000",
    note: "適合還在想的人",
  },
  {
    code: "B",
    en: "Coaching",
    title: "陪你自己做",
    desc: "想自己錄、自己剪，就讓我坐在旁邊，從節目定位、第一集的大綱、器材怎麼架、錄的時候怎麼聊，到剪接和上架，一步一步陪你做到可以自己跑下去，就像這幾年陪教會把影像團隊組起來那樣。",
    rate: "依集數與週期報價",
    note: "適合想自己長出來的人",
    featured: true,
  },
  {
    code: "C",
    en: "Production",
    title: "整季交給我們",
    desc: "你負責好好講話，其他的交給我們，要給誰看、一季聊什麼、找誰來，然後錄影、剪接、字幕、上架，連節目官網跟每一集的文案也可以一起包，Mission On Air 跟放學後 SHOW 都是這樣做出來的。",
    rate: "以季報價",
    note: "適合想專心講話的人",
  },
];

const rundown = [
  { tc: "00:00", label: "定調", desc: "這個節目要給誰聽、多久更新一次、你想用什麼樣子跟大家見面。" },
  { tc: "00:15", label: "排一季", desc: "每一集的主題和來賓先排出來，第一集通常最難，可以先試錄一集看看。" },
  { tc: "00:30", label: "錄影、剪接、上架", desc: "現場執導、剪接、字幕、章節時間碼，YouTube、Spotify、Apple 一起發。" },
  { tc: "00:45", label: "一季結束回頭看", desc: "看數據也看留言，聊聊哪一集大家最有感，再一起調下一季。" },
];

const deliverables = [
  "節目定位與季度企劃",
  "錄影與現場執導",
  "剪接、字幕、章節時間碼",
  "YouTube／Spotify／Apple 多平台上架",
  "節目官網與集數頁",
  "社群文案與短影音素材",
];

/* ───────── 頁面 ───────── */

export function PodcastContent() {
  return (
    <main className="pt-24">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden px-6 pb-20 pt-12 lg:pb-28 lg:pt-20">
        <div className="pointer-events-none absolute inset-0 hidden font-mono text-[11px] text-accent/30 sm:block" aria-hidden>
          <span className="absolute left-5 top-6">+</span>
          <span className="absolute right-5 top-6">+</span>
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="flex flex-wrap items-center gap-4"
            >
              <Tally live label="ON AIR" />
              <p className="font-mono text-[10px] tracking-[0.15em] text-accent">
                VIDEO PODCAST
                <span className="ml-4 text-muted">講話這件事</span>
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease }}
              className="mt-8 text-4xl leading-[1.25] tracking-tight sm:text-5xl lg:text-[3.6rem] lg:leading-[1.2]"
            >
              開口講，
              <br />
              慢慢講成
              <br className="sm:hidden" />
              <span className="text-accent-bright">你喜歡的樣子</span>。
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease }}
            >
              <p className="mt-8 max-w-xl text-[15px] leading-[1.95] text-muted">
                這幾年我手上一直有節目在跑，週一是 Mission On Air，週四是放學後 SHOW，再早一點，我跟安卉卉還在家裡錄了兩年、35 集的《花卉一家四口的每一天》。所以如果你心裡也有一些話一直想講，講你相信的事、講你正在做的事，或者只是想把每天的生活留下來，我很想陪你從第一集開始，錄著錄著，慢慢長成你自己喜歡的樣子。
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href={LINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-accent bg-accent/10 px-7 py-3.5 text-sm tracking-wide text-accent transition-colors hover:bg-accent hover:text-background"
                >
                  用 LINE 聊你的節目 →
                </a>
                <a
                  href="#shows"
                  className="border border-border px-7 py-3.5 text-sm tracking-wide text-muted transition-colors hover:border-accent/40 hover:text-foreground"
                >
                  先看我做過的節目
                </a>
              </div>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="mt-14 grid max-w-xl grid-cols-3 border-y border-border/60"
            >
              {[
                ["3", "檔節目，製作與主持"],
                ["2", "檔每週固定在播"],
                ["35", "集自己坐在麥克風前"],
              ].map(([n, l]) => (
                <div key={l} className="border-r border-border/60 py-5 pr-3 last:border-r-0 [&:not(:first-child)]:pl-4">
                  <dt className="font-serif text-3xl font-light text-foreground" style={{ fontFamily: '"Noto Serif TC", serif' }}>
                    {n}
                  </dt>
                  <dd className="mt-1 text-[11px] leading-snug text-muted">{l}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* 主持人監看畫面 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.25, ease }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="absolute -inset-6 -z-10 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_16%,transparent),transparent)]" aria-hidden />
            <div className="frame-marks marks-on overflow-hidden border border-border/70 bg-surface">
              <div className="flex items-center justify-between border-b border-border/60 px-4 py-2.5 font-mono text-[9px] tracking-[0.18em]">
                <span className="flex items-center gap-2 text-foreground/80">
                  <span className="rec-blink h-1.5 w-1.5 rounded-full bg-live" />
                  CAM 1 · HOST
                </span>
                <span className="text-accent/80">
                  <Timecode />
                </span>
              </div>
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/podcast/kimi-studio.jpg"
                  alt="張正杰（小花）坐在導播台前"
                  fill
                  priority
                  sizes="(min-width: 1024px) 440px, 90vw"
                  className="object-cover object-[50%_30%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/0 to-background/10" />
                {/* 安全框 */}
                <div className="pointer-events-none absolute inset-[7%] border border-white/10" aria-hidden />
                {/* 下標字幕條 */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-stretch">
                    <span className="w-1 bg-accent" />
                    <div className="bg-background/80 px-4 py-2.5 backdrop-blur-sm">
                      <p className="text-[15px] tracking-wide text-foreground">張正杰　小花</p>
                      <p className="mt-0.5 font-mono text-[9px] tracking-[0.15em] text-accent">
                        DIRECTOR · SHOW PRODUCER · HOST
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-border/60 px-4 py-2">
                <span className="font-mono text-[8px] tracking-[0.2em] text-muted">MIC 1 · −12 dB</span>
                <Meter bars={18} className="h-4" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 01 節目 ── */}
      <section id="shows" className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="01" en="On Air" zh="正在播、也播過的節目" note="3 SHOWS" />
          <FadeIn>
            <p className="mt-10 max-w-2xl text-[15px] leading-[1.9] text-muted">
              與其跟你說我會做什麼，不如直接按下去看吧，兩檔是我們每週在做的節目，一檔是我自己坐在麥克風前面講了兩年的家庭 Podcast。
            </p>
          </FadeIn>

          <div className="mt-16 space-y-24 lg:space-y-32">
            <FadeIn>
              <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
                <EpisodePlayer show={missionair} />
                <ShowInfo show={missionair} />
              </div>
            </FadeIn>

            <FadeIn>
              <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
                <div className="lg:order-2">
                  <EpisodePlayer show={afterschool} />
                </div>
                <div className="lg:order-1">
                  <ShowInfo show={afterschool} />
                </div>
              </div>
            </FadeIn>

            <FadeIn>
              <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
                <div className="overflow-hidden border border-border/60 bg-surface">
                  <div className="flex items-center justify-between border-b border-border/60 px-4 py-2">
                    <span className="font-mono text-[9px] tracking-[0.2em] text-muted">PGM · CH 03</span>
                    <span className="font-mono text-[9px] tracking-[0.15em] text-accent/80">APPLE PODCASTS</span>
                  </div>
                  <iframe
                    src="https://embed.podcasts.apple.com/tw/podcast/id1531363179?theme=dark"
                    title="花卉一家四口的每一天｜Apple Podcasts 播放器"
                    className="block h-[340px] w-full"
                    loading="lazy"
                    allow="autoplay *; encrypted-media *; clipboard-write"
                    sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
                  />
                  <ul className="border-t border-border/60">
                    {huaHuiEpisodes.map((e) => (
                      <li key={e.href} className="border-b border-border/40 last:border-b-0">
                        <a
                          href={e.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-4 px-4 py-3 transition-colors hover:bg-accent/[0.06]"
                        >
                          <span className="w-12 shrink-0 font-mono text-[9px] tracking-[0.12em] text-accent/80">{e.code}</span>
                          <span className="min-w-0 flex-1 truncate text-[13px] text-foreground/85 transition-colors group-hover:text-foreground">
                            {e.title}
                          </span>
                          <span className="shrink-0 font-mono text-[9px] tracking-[0.1em] text-muted">{e.len}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <ShowInfo
                  show={{
                    ch: "CH 03",
                    tally: "archive",
                    status: "ARCHIVE · 2020–2022",
                    name: "花卉一家四口的每一天",
                    role: "主持｜小花貓咪叫 × 安卉卉",
                    desc: "這一檔是我自己主持的，2020 年 9 月第一集叫〈你到底吃了什麼〉，後來聊咖哩飯到底要怎麼拌、聊老師這種讓人又愛又恨的生物、聊暑假帶孩子去墾丁玩海水，最後幾集在讀《小王子》，讀著讀著，就變成爸媽的反省報告了⋯⋯兩年 35 集，現在回頭聽，好像在翻一本家裡的相簿，所以對著麥克風講不出話的那種尷尬，我是真的懂。",
                    stats: [
                      ["EPISODES", "35 集"],
                      ["YEARS", "2020–2022"],
                      ["ROLE", "主持"],
                    ],
                    links: [
                      { href: "https://podcasts.apple.com/tw/podcast/id1531363179", label: "Apple Podcasts" },
                      { href: "https://www.youtube.com/channel/UCqdIZ2jvbzMmTDo_uzOdGwQ", label: "YouTube 頻道" },
                    ],
                  }}
                  extra={
                    <div className="mt-8 flex items-center gap-4">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-border/60">
                        <Image src="/images/podcast/hua-hui-cover.jpg" alt="花卉一家四口的每一天 節目封面" fill sizes="64px" className="object-cover" />
                      </div>
                      <p className="text-[12px] leading-relaxed text-muted">
                        封面畫的是我們一家四口，
                        <br />
                        那兩年的聲音都收在這裡了。
                      </p>
                    </div>
                  }
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── 02 適合誰 ── */}
      <section className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="02" en="For You" zh="想開始講話的你" note="WHO'S ON MIC" />
          <FadeInStagger className="mt-14 grid gap-5 sm:grid-cols-2">
            {audiences.map((a) => (
              <FadeInItem key={a.title}>
                <div className="group relative h-full overflow-hidden border border-border/60 bg-surface p-8 transition-colors duration-500 hover:border-accent/30">
                  <a.icon className="pointer-events-none absolute -right-3 -top-3 h-28 w-28 text-accent opacity-[0.04] transition-opacity duration-500 group-hover:opacity-[0.08]" />
                  <div className="flex items-center gap-3">
                    <a.icon className="h-6 w-6 text-accent/70 transition-colors group-hover:text-accent" />
                    <span className="font-mono text-[9px] tracking-[0.18em] text-muted">{a.tag}</span>
                  </div>
                  <h3 className="mt-5 text-xl tracking-tight">{a.title}</h3>
                  <p className="mt-3 text-[13px] leading-[1.9] text-muted">{a.desc}</p>
                </div>
              </FadeInItem>
            ))}
          </FadeInStagger>
        </div>
      </section>

      {/* ── 03 三種陪法 ── */}
      <section id="plans" className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="03" en="Ways" zh="三種陪法" note="RATE CARD" />
          <FadeIn>
            <p className="mt-10 max-w-2xl text-[15px] leading-[1.9] text-muted">
              每個人想走的路不太一樣，有人只想先問問看，有人想自己學會，也有人只想專心講話，選一個現在最舒服的就好，之後要換也都可以。
            </p>
          </FadeIn>

          <FadeInStagger className="mt-14 grid gap-5 lg:grid-cols-3">
            {plans.map((p) => (
              <FadeInItem key={p.code}>
                <div
                  className={`frame-marks group relative flex h-full flex-col border p-8 transition-colors duration-500 ${
                    p.featured
                      ? "border-accent/40 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--accent)_8%,var(--surface)),var(--surface))]"
                      : "border-border/60 bg-surface hover:border-accent/30"
                  }`}
                >
                  <div className="flex items-baseline justify-between border-b border-dashed border-border/70 pb-4">
                    <span className="font-mono text-[10px] tracking-[0.15em] text-accent">PLAN {p.code}</span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">{p.en}</span>
                  </div>
                  <h3 className="mt-6 text-2xl tracking-tight">{p.title}</h3>
                  <p className="mt-1 text-[11px] text-accent-dim">{p.note}</p>
                  <p className="mb-8 mt-5 text-[13px] leading-[1.9] text-muted">{p.desc}</p>
                  <div className="mt-auto flex items-baseline justify-between border-t border-border/40 pt-5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Rate</span>
                    <span className="font-mono text-[11px] text-accent">{p.rate}</span>
                  </div>
                </div>
              </FadeInItem>
            ))}
          </FadeInStagger>
        </div>
      </section>

      {/* ── 04 一季怎麼做 ── */}
      <section className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="04" en="Rundown" zh="一季節目怎麼做" note="RUNDOWN" />

          <FadeInStagger className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
            <div className="absolute left-0 right-0 top-[9px] hidden h-px bg-gradient-to-r from-accent/50 via-border to-border md:block" aria-hidden />
            {rundown.map((r, i) => (
              <FadeInItem key={r.label}>
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="relative z-10 flex h-[19px] w-[19px] items-center justify-center border border-accent/40 bg-background font-mono text-[8px] text-accent">
                      {i + 1}
                    </span>
                    <span className="relative z-10 bg-background px-2 font-mono text-[9px] tracking-[0.18em] text-muted">TC {r.tc}</span>
                  </div>
                  <h3 className="mt-5 text-lg tracking-tight">{r.label}</h3>
                  <p className="mt-2 text-[13px] leading-[1.85] text-muted">{r.desc}</p>
                </div>
              </FadeInItem>
            ))}
          </FadeInStagger>

          <FadeIn delay={0.1}>
            <div className="mt-16 border border-border/60 bg-surface/60 p-8">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent-dim">Deliverables · 整季製作可以包的東西</p>
              <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                {deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-3 text-[13px] text-muted">
                    <span className="h-px w-4 bg-accent/40" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 05 為什麼 ── */}
      <section className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="05" en="Why" zh="為什麼想陪你講話" note="DIRECTOR'S NOTE" />

          <div className="mt-14 grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <FadeIn>
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                <div className="relative aspect-[4/5] overflow-hidden border border-border/60">
                  <Image
                    src="/images/podcast/kimi-camera.jpg"
                    alt="張正杰（小花）和攝影機"
                    fill
                    sizes="(min-width: 1024px) 400px, 80vw"
                    className="object-cover object-[50%_25%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                </div>
                <p className="mt-3 font-mono text-[9px] tracking-[0.18em] text-muted">CAM 2 · BEHIND THE SCENES</p>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <blockquote className="border-l-2 border-accent/30 pl-5">
                <p
                  className="text-[19px] leading-[1.9] text-foreground/90 italic"
                  style={{ fontFamily: '"Noto Serif TC", serif' }}
                >
                  熱情比較像拼樂高，每一個小小的成就感裝上去，裝裝裝裝，慢慢就拼成一座屬於你的城堡。
                </p>
              </blockquote>
              <div className="mt-8 space-y-5 text-[15px] leading-[1.9] text-muted">
                <p>
                  我做的第一個「節目」，是高中在台南二中，歷史課要做媒體傳播的練習，我跟朋友中午跑到操場的司令台，拿錄音機你錄一句、我錄一句，演三隻小豬，敲門聲就真的去敲那個門，叩叩叩，再一段一段剪起來，前面配主持人，後面配結尾。
                </p>
                <p>
                  那時候玩得超開心，放出來大家也很開心，一路做到現在的 Video Podcast，其實感覺沒有差很多，每錄一集，就多裝上一塊樂高。所以我很想陪更多人開始講，講你在乎的事、你的信仰、你的工作，講久了，節目會慢慢長成你喜歡的樣子，你自己大概也是。
                </p>
              </div>
              <Link
                href="/writing/two-hundred-million-podcast"
                className="mt-8 inline-block font-mono text-[10px] tracking-[0.15em] text-accent transition-colors hover:text-foreground"
              >
                這段故事我在華哥的節目裡聊過，文章在這裡 →
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── 06 Podcast 筆記 ── */}
      <section className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="06" en="Notes" zh="之後會寫的 Podcast 筆記" note="NEWSLETTER" />
          <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <FadeIn>
              <div className="space-y-5 text-[15px] leading-[1.9] text-muted">
                <p>
                  接下來我會慢慢把做節目的東西寫下來，器材怎麼挑才不會買錯、來賓要怎麼找、怎麼剪才不會一集剪三天，還有怎麼讓第一集不要那麼可怕，這些都是我們每週在棚裡踩過的坑。
                </p>
                <p>寫好了就寄給你，一個月頂多兩封，不會塞爆你的信箱啦。</p>
              </div>
              <div className="mt-8 flex items-center gap-3">
                <IconMic className="h-5 w-5 text-accent/70" />
                <Meter bars={10} className="h-4 opacity-70" />
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <EmailSubscribe
                title="Podcast 筆記寫好時通知我"
                desc="做節目的筆記和新文章一起寄，一個月頂多兩封，大多是在棚裡、剪接台前突然想到的事。"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <FadeIn>
            <div className="relative overflow-hidden border border-accent/20 bg-surface px-8 py-16 text-center lg:py-24">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_300px_at_50%_0%,color-mix(in_srgb,var(--accent)_12%,transparent),transparent)]" aria-hidden />
              <div className="relative">
                <div className="flex justify-center">
                  <Tally standby label="STANDBY FOR EP.01" />
                </div>
                <h2 className="mx-auto mt-8 max-w-xl text-3xl leading-snug tracking-tight lg:text-4xl">
                  你的第一集，
                  <br />
                  可以從聊聊開始。
                </h2>
                <p className="mx-auto mt-6 max-w-md text-[14px] leading-[1.9] text-muted">
                  點下面的 LINE 會帶出一段開場訊息，寫一下你是誰、想講什麼、現在做到哪裡，還沒想清楚也沒關係，很多節目一開始，也都是這樣聊著聊著就聊出來的。
                </p>
                <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={LINE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-accent bg-accent/10 px-8 py-4 text-sm tracking-wide text-accent transition-colors hover:bg-accent hover:text-background"
                  >
                    LINE@ 小花貓咪叫 →
                  </a>
                  <a
                    href={MAIL_URL}
                    className="border border-border px-8 py-4 text-sm tracking-wide text-muted transition-colors hover:border-accent/40 hover:text-foreground"
                  >
                    或寫信給我
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
