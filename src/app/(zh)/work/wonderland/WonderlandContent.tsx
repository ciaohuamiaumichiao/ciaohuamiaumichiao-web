"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FadeIn, FadeInItem, FadeInStagger } from "@/components/FadeIn";
import { SectionSlate } from "@/components/SectionSlate";
import { lineMessage } from "@/lib/site";

/* 2026 聖誕節《找到 Wonderland》作品頁。
   畫面都從現場播放的檔案擷取，只留大螢幕看得到的範圍；不放彩排和現場照片（有小朋友入鏡）。 */

const IMG = "/images/wonderland";
const SHOW_ID = "UXfNhXRLbA4"; /* 整場錄影，台北靈糧堂頻道 */
const LINE_URL = lineMessage("你好，我想問舞台大螢幕影像：活動是＿＿，日期是＿＿，場地是＿＿。");

const stats = [
  ["SHOWS", "12/24・12/25", "兩場"],
  ["PARADE", "19 分 08 秒", "音樂、畫面、燈光走同一條時間"],
  ["LIGHT CUES", "69 個", "遊行的燈光點"],
  ["LED WALL", "11.52 × 5.44 m", "中央主螢幕"],
];

/* 天色五格：遊行那一條影片裡的時間 */
const skies = [
  { src: "sky-1.webp", at: "開演前", name: "日落前", note: "觀眾還在找位子，太陽也還沒下山" },
  { src: "sky-2.webp", at: "0:01", name: "晚霞", note: "孩子們扮成動物，跟著挪亞走出方舟" },
  { src: "sky-3.webp", at: "4:25", name: "點燈", note: "小紅帽上台，廣場的燈都亮了起來" },
  { src: "sky-4.webp", at: "9:02", name: "藍色時刻", note: "輪到愛麗絲，天上有了幾顆星星" },
  { src: "sky-5.webp", at: "14:04", name: "晚上九點半", note: "紅心皇后還在帶大家玩，樂園快關門了" },
];

const dramaScenes = [
  { src: "drama-office.webp", name: "遊樂園警察辦公室", note: "窗外的雨一直沒有停" },
  { src: "drama-gate.webp", name: "晨光園區入口", note: "荒廢了很久的舊園區" },
  { src: "drama-mirror.webp", name: "鏡子迷宮", note: "音樂走到兩分三十七秒，鏡子就碎了" },
  { src: "drama-tunnel.webp", name: "時光隧道", note: "光一圈一圈，往觀眾這邊過來" },
  { src: "drama-hospital.webp", name: "醫院走廊", note: "病房的門，自己慢慢關上" },
  { src: "drama-pavilion.webp", name: "微光許願亭", note: "雨打在玻璃屋頂上，順著玻璃流下來" },
];

const credits = [
  ["聖誕節導演・大螢幕影像", "張正杰（小花）"],
  ["節目總導演", "凱帆"],
  ["演出", "靈糧山莊 2026 聖誕節《找到 Wonderland》"],
  ["遊行", "兒童方舟、JD 舞團、愛麗絲舞蹈組、詩班、主持與團康"],
  ["戲劇", "舞台劇《晨光之前》劇組"],
  ["現場", "舞監、影視、音控、燈光與場地同工"],
];

/* 大螢幕真正的形狀：中央主螢幕加左右各兩片側翼（3840×1360 的百分比座標） */
const LED_SHAPE =
  "polygon(0% 23.4%, 6.3% 23.4%, 6.3% 35.1%, 12.53% 35.1%, 12.53% 0%, 87.58% 0%, 87.58% 35.1%, 93.7% 35.1%, 93.7% 23.4%, 100% 23.4%, 100% 88.3%, 93.7% 88.3%, 93.7% 100%, 6.3% 100%, 6.3% 88.3%, 0% 88.3%)";

function SkyViewer() {
  const [active, setActive] = useState(1);
  const sky = skies[active];
  return (
    <div>
      {/* 手機上只看中央主螢幕，桌機看整面含側翼 */}
      <div className="overflow-hidden">
        <div className="relative -mx-[16.7%] aspect-[3840/1360] sm:mx-0" style={{ clipPath: LED_SHAPE }}>
          {skies.map((s, i) => (
            <Image
              key={s.src}
              src={`${IMG}/${s.src}`}
              alt={i === active ? `大螢幕背景：${s.name}的遊樂園廣場` : ""}
              aria-hidden={i !== active}
              fill
              sizes="(min-width: 1152px) 1104px, 134vw"
              className="object-cover transition-opacity duration-1000 motion-reduce:transition-none"
              style={{ opacity: i <= active ? 1 : 0 }}
            />
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-5 border-y border-border/60" role="group" aria-label="切換天色">
        {skies.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={`relative border-r border-border/60 px-1.5 py-3 text-left transition-colors last:border-r-0 sm:px-4 ${
              i === active ? "bg-accent/[0.08]" : "hover:bg-surface"
            }`}
          >
            <span className={`absolute inset-x-0 -top-px h-[2px] ${i === active ? "bg-accent" : "bg-transparent"}`} />
            <span className="block font-mono text-[9px] tabular-nums text-accent">{s.at}</span>
            <span className={`mt-1 block text-[11px] leading-snug sm:text-[14px] ${i === active ? "text-foreground" : "text-muted"}`}>
              {s.name}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-[13px] text-muted" aria-live="polite">{sky.note}</p>
    </div>
  );
}

/* 無聲短片：捲到才播，離開就停；系統設定減少動態時不自動播 */
function Clip({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) userPaused.current = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userPaused.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    userPaused.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className="relative border border-border/60 bg-black">
      <video
        ref={ref}
        src={`${IMG}/${src}`}
        poster={`${IMG}/${poster}`}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block aspect-[1120/528] w-full"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? "暫停" : "播放"}：${label}`}
        className="absolute bottom-3 right-3 border border-white/30 bg-black/60 px-3 py-2 text-[11px] text-white/90 transition-colors hover:border-accent hover:bg-accent/80"
      >
        {playing ? "暫停" : "播放"}
      </button>
    </div>
  );
}

/* 整場錄影：先放縮圖，按了才載入 YouTube */
function FullShow() {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="mt-16 lg:mt-20">
      <div className="relative aspect-video overflow-hidden border border-border/60 bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${SHOW_ID}?autoplay=1&rel=0`}
            title="《找到 Wonderland》整場錄影"
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label="播放《找到 Wonderland》整場錄影"
          >
            <Image
              src={`${IMG}/yt-full-show.webp`}
              alt="《找到 Wonderland》整場錄影的封面：穿紅大衣的小女孩拿著氣球，跑向雪地裡的遊樂園"
              fill
              sizes="(min-width: 1152px) 1104px, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02] motion-reduce:transition-none"
            />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/45 backdrop-blur-sm transition-colors duration-300 group-hover:border-accent group-hover:bg-accent/80">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="ml-1 text-white" aria-hidden>
                <path d="M7 4.5v15l13-7.5z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[13px] text-muted">
        <span>整場節目的錄影，放在台北靈糧堂的 YouTube 頻道。</span>
        <a
          href={`https://youtu.be/${SHOW_ID}`}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-accent"
        >
          到 YouTube 看
        </a>
      </figcaption>
    </figure>
  );
}

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[15px] leading-[1.95] text-foreground/85">{children}</p>
);

export function WonderlandContent() {
  return (
    <main>
      {/* 開場 */}
      <section className="px-6 pb-20 pt-32 lg:pb-28 lg:pt-40">
        <div className="mx-auto max-w-6xl">
          <p className="font-mono text-[10px] tracking-[0.12em] text-accent">靈糧山莊 2026 聖誕節</p>
          <h1 className="mt-5 text-5xl leading-[1.15] tracking-tight lg:text-7xl">找到 Wonderland</h1>
          <p className="mt-4 text-lg text-muted lg:text-xl">聖誕節導演・大螢幕影像</p>

          <div className="relative mt-10 aspect-[2882/1360] overflow-hidden border border-border/60">
            <Image
              src={`${IMG}/hero.webp`}
              alt="倒數結束的大螢幕畫面：夕陽下的遊樂園廣場，挪亞、小紅帽、紅心皇后和撲克牌士兵站在城堡前，中間是金色的「找到 Wonderland」"
              fill
              preload
              sizes="(min-width: 1152px) 1104px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
            <div className="space-y-5">
              <P>
                十二月，靈糧山莊的大會堂成了一座遊樂園，推門進來的人都算是遊客。一群動物從挪亞的方舟裡走出來，小紅帽跟在後面，然後是愛麗絲，最後才輪到那位脾氣不太好的紅心皇后。
              </P>
              <P>
                這一年除了遊行，我們也做了開演前的短片，做了遊行之後那齣戲的背景，還在遊行的結尾放了一場煙火。二十四日晚上一場，二十五日下午一場。戲散了，我把大螢幕上的那些畫面收在這裡。
              </P>
            </div>
            <dl className="border-t border-border/60">
              {stats.map(([k, v, note]) => (
                <div key={k} className="grid grid-cols-[92px_1fr] gap-4 border-b border-border/60 py-3">
                  <dt className="pt-1 font-mono text-[9px] tracking-[0.08em] text-accent-dim">{k}</dt>
                  <dd>
                    <span className="block text-[15px] tabular-nums">{v}</span>
                    <span className="block text-[12px] text-muted">{note}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <FullShow />
        </div>
      </section>

      {/* 天色 */}
      <section className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="01" en="Parade" zh="從日落，走到關門" note="按一下換天色" />
          <div className="mt-8 max-w-3xl">
            <P>
              遊行從頭到尾都在同一個廣場上，我們沒有換背景，只讓天色慢慢地走。孩子們出場的時候，天邊還有晚霞。隊伍繞著會場走，廣場的燈一區一區亮起來，等小紅帽跳完舞，天已經轉成很深的藍了。紅心皇后帶大家玩遊戲的時候，樂園裡是晚上九點半，再過一會兒就要關門。
            </P>
          </div>
          <div className="mt-12">
            <SkyViewer />
          </div>
        </div>
      </section>

      {/* 眼睛高度 */}
      <section className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="02" en="Eye level" zh="觀眾的眼睛" />
          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-5">
              <P>
                第一版背景畫得其實不難看。後來我們在電腦裡搭了一座同樣的舞台，放一個一百七十公分的人上去，才發現他像是站在一張很大的照片前面。於是回頭去算觀眾的眼睛。平面層六百二十一個座位，一個一個算過，平均只比舞台高三十九公分。
              </P>
              <P>
                樂園的地平線，就放在那個高度。門照真的門那麼高，路燈照真的路燈那麼高，地板接著舞台往後鋪，一直鋪到很遠的地方。演員走上去，看起來就像走進了樂園。
              </P>
            </div>
            <figure>
              <div className="relative aspect-[2882/1360] overflow-hidden border border-border/60">
                <Image
                  src={`${IMG}/drama-gate.webp`}
                  alt="晨光園區入口的背景，標出觀眾眼睛的高度和一個 170 公分的人站在舞台上的大小"
                  fill
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover"
                />
                {/* 螢幕高 5.44 m：0.39 m＝7.2%，1.7 m＝31.3% */}
                <span className="absolute inset-x-0 border-t border-dashed border-accent-bright" style={{ bottom: "7.2%" }} aria-hidden />
                <span className="absolute left-3 bg-black/70 px-2 py-0.5 text-[11px] text-accent-bright" style={{ bottom: "9%" }} aria-hidden>
                  觀眾的眼睛
                </span>
                <svg viewBox="0 0 40 170" className="absolute bottom-0 left-[62%]" style={{ height: "31.3%" }} aria-hidden>
                  <circle cx="20" cy="12" r="11" fill="#e9e7e2" />
                  <path d="M8 28h24q5 0 5 6v48h-7v88h-8V96h-4v74h-8V82H3V34q0-6 5-6z" fill="#e9e7e2" />
                </svg>
                <span className="absolute left-[68%] bg-black/70 px-2 py-0.5 text-[11px]" style={{ bottom: "22%" }} aria-hidden>
                  170 公分
                </span>
              </div>
              <figcaption className="mt-3 text-[12px] text-muted">照實際比例標的。白色的人，就是演員站上去的大小。</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 尋錶任務 */}
      <section className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="03" en="Pre-show" zh="白兔的錶不見了" note="無聲片段" />
          <div className="mt-10">
            <Clip src="watch.mp4" poster="poster-watch.webp" label="《尋錶任務》第一集片段，白兔找不到錶，挪亞、小紅帽和紅心皇后陸續進場" />
          </div>
          <div className="mt-10 grid gap-x-16 gap-y-5 lg:grid-cols-2">
            <P>
              戲開演以前，總有些話非說不可。會堂裡請不要吃東西，不要用包包佔位子，手機記得關靜音。這些話若是照著念，大概沒有幾個人會聽進去，我們就把它寫進一個故事裡：白兔弄丟了開遊行要用的那支錶，紅心皇后趕來辦案，頭一道命令便是，從現在開始，會堂裡面不准吃東西。
            </P>
            <P>
              短片一共六支，聲音都是真人錄的。白兔起先大得佔滿整個畫面，我看了只想問，為什麼兔子還是這麼大一隻。後來把兔子縮回一百三十五公分，讓牠從旁邊走進來，把話說完，再自己走回去。沒有特寫，也不切鏡頭，就當牠是台上的一個演員。
            </P>
          </div>
        </div>
      </section>

      {/* 戲劇 */}
      <section className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="04" en="Before the Dawn" zh="遊行散了，開始下雨" note="舞台劇《晨光之前》" />
          <div className="mt-8 max-w-3xl">
            <P>
              煙火放完，燈全暗了，接著是舞台劇《晨光之前》。還是在遊樂園裡，聖誕夜快十點，外頭下著雨，有一位白天來玩的阿姨到現在還沒有回家。這齣戲的背景都會動，也都會等。台詞說到那裡，音樂走到那裡，畫面才往下走。
            </P>
          </div>

          <FadeInStagger className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2">
            {dramaScenes.map((s) => (
              <FadeInItem key={s.src}>
                <figure>
                  <div className="relative aspect-[2882/1360] overflow-hidden border border-border/60">
                    <Image src={`${IMG}/${s.src}`} alt={`《晨光之前》大螢幕背景：${s.name}`} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-3">
                    <span className="text-[15px]">{s.name}</span>
                    <span className="text-[12px] text-muted">{s.note}</span>
                  </figcaption>
                </figure>
              </FadeInItem>
            ))}
          </FadeInStagger>

          <div className="mt-16 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
            <Clip src="sign.mp4" poster="poster-sign.webp" label="手電筒照到「晨光園區」招牌" />
            <P>
              有一場戲，演員要拿著手電筒在雨夜裡找路。LED 自己會發光，真的手電筒照上去，幾乎什麼也看不出來。我們只好把那圈光畫進螢幕裡。演員的手抬起來，後台的同工跟著按下去，「晨光園區」四個字就亮了。
            </P>
          </div>
        </div>
      </section>

      {/* 煙火 */}
      <section className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="05" en="Fireworks" zh="屋子裡的煙火" note="無聲片段" />
          <div className="mt-10">
            <Clip src="fireworks.mp4" poster="poster-fireworks.webp" label="遊行結尾的煙火秀" />
          </div>
          <div className="mt-10 max-w-3xl">
            <P>
              煙火只有一分多鐘。為了這一分多鐘，我們找來赤川花火大會和迪士尼的煙火，用程式把將近八萬格畫面從頭看過一遍，看一朵煙火要多久才完全張開，又要多久才暗下去。日本的煙火一層疊著一層往上走，迪士尼喜歡左右對稱，連煙霧都是亮的。我們兩種都學了一點，每一朵都是用程式畫的。
            </P>
          </div>
        </div>
      </section>

      {/* 怎麼做 */}
      <section className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="06" en="Backstage" zh="後台的十九分鐘" />
          <div className="mt-10 grid gap-x-16 gap-y-5 lg:grid-cols-2">
            <P>
              孩子們站定了，影視同工按下播放，往後十九分零八秒，音樂、畫面和燈光就一起往前走。燈光的時間碼跟它們收在同一個檔案裡，六十九個燈光點，是一個一個對著音樂排的。
            </P>
            <P>
              這次用了不少 AI 工具，廣場的底圖、角色的造型、繞場的音樂，都是從那裡開始的。至於天色怎麼暗下來，誰從哪一邊進場，雨該落在玻璃的哪一面，還是得一格一格看著調。角色的聲音原先也是 AI 做的，後來全部請真人重錄，聽起來才像身邊的人在講話。
            </P>
          </div>

          <FadeIn>
            <dl className="mt-20 border-t border-border/60">
              {credits.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-border/60 py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
                  <dt className="text-[13px] text-accent-dim">{k}</dt>
                  <dd className="text-[15px]">{v}</dd>
                </div>
              ))}
            </dl>
          </FadeIn>

          <div className="mt-20 max-w-3xl">
            <h2 className="text-3xl tracking-tight lg:text-4xl">如果你們也有一面大螢幕</h2>
            <p className="mt-5 text-[15px] leading-[1.95] text-foreground/85">
              也許是教會的聖誕節，也許是一齣舞台劇。螢幕掛在那裡，還沒想好要放些什麼，就寫個訊息給我，我們慢慢聊。
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-accent bg-accent/10 px-6 py-3 text-[14px] text-foreground transition-colors hover:bg-accent hover:text-background"
              >
                寫 LINE 給我
              </a>
              <Link href="/#work" className="text-[14px] text-muted transition-colors hover:text-accent">
                看其他作品
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
