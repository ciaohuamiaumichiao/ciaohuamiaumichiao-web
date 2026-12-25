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
const LINE_URL = lineMessage("你好，我想問舞台大螢幕影像：活動是＿＿，日期是＿＿，場地是＿＿。");

const stats = [
  ["SHOWS", "12/24・12/25", "兩場"],
  ["PARADE", "19 分 08 秒", "音樂、畫面、燈光走同一條時間"],
  ["LIGHT CUES", "69 個", "遊行的燈光點"],
  ["LED WALL", "11.52 × 5.44 m", "中央主螢幕"],
];

/* 天色五格：遊行那一條影片裡的時間 */
const skies = [
  { src: "sky-1.webp", at: "開演前", name: "日落前", note: "觀眾還在找位子，太陽還沒下去" },
  { src: "sky-2.webp", at: "0:01", name: "晚霞", note: "小朋友扮的動物，跟著挪亞走出來" },
  { src: "sky-3.webp", at: "4:25", name: "點燈", note: "小紅帽上台，廣場的燈都亮了" },
  { src: "sky-4.webp", at: "9:02", name: "藍色時刻", note: "愛麗絲那段，星星開始出來" },
  { src: "sky-5.webp", at: "14:04", name: "晚上九點半", note: "紅心皇后帶大家玩遊戲，樂園準備關門" },
];

const dramaScenes = [
  { src: "drama-office.webp", name: "遊樂園警察辦公室", note: "窗外一直在下雨" },
  { src: "drama-gate.webp", name: "晨光園區入口", note: "荒廢很久的舊園區" },
  { src: "drama-mirror.webp", name: "鏡子迷宮", note: "音樂走到 2 分 37 秒，鏡子會碎掉" },
  { src: "drama-tunnel.webp", name: "時光隧道", note: "光一圈一圈往觀眾這邊過來" },
  { src: "drama-hospital.webp", name: "醫院走廊", note: "病房的門會自己慢慢關上" },
  { src: "drama-pavilion.webp", name: "微光許願亭", note: "雨打在玻璃屋頂上，再順著流下來" },
];

const credits = [
  ["遊行導演・大螢幕影像", "張正杰（小花）"],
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
          <p className="mt-4 text-lg text-muted lg:text-xl">遊行導演・大螢幕影像</p>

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
                今年聖誕節，靈糧山莊把大會堂變成一座遊樂園，觀眾一進門就是遊客，會有一群動物從挪亞方舟裡走出來，後面跟著小紅帽、愛麗絲，還有一個脾氣不太好的紅心皇后。
              </P>
              <P>
                我本來是來當遊行導演的，做著做著，開演前的短片、遊行後面那齣戲的背景、最後的煙火，也都變成我們這邊的事了，哈。12/24 晚上一場，12/25 下午一場，這一頁把大螢幕上的東西整理給你看。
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
        </div>
      </section>

      {/* 天色 */}
      <section className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="01" en="Parade" zh="一場遊行，從日落走到關門" note="按一下換天色" />
          <div className="mt-8 max-w-3xl">
            <P>
              遊行從頭到尾都在同一個廣場，所以我們不換背景，只換天色。小朋友出場的時候是晚霞，隊伍開始繞場，燈就一區一區亮起來，等小紅帽跳完，天慢慢變成藍色，走到紅心皇后帶大家玩遊戲，已經是晚上九點半，樂園要關門了。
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
          <SectionSlate index="02" en="Eye level" zh="坐在台下，看起來要像真的" />
          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-5">
              <P>
                第一版背景做完，我們放了一個跟演員一樣高的人上去看，就很像站在一張照片前面。後來拿大會堂的 3D 模型來算，平面層 621 個座位，一個一個算眼睛的高度，平均只比舞台面高 39 公分。
              </P>
              <P>
                所以整個樂園的地平線就放在那裡，門畫成真的門那麼高，路燈就是路燈的高度，地板接著舞台一路往後延伸，演員走上去，才會像是走進那個地方。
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
              <figcaption className="mt-3 text-[12px] text-muted">照實際比例標上去的，白色的人是演員的大小。</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 尋錶任務 */}
      <section className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="03" en="Pre-show" zh="開演前，白兔的錶不見了" note="無聲片段" />
          <div className="mt-10">
            <Clip src="watch.mp4" poster="poster-watch.webp" label="《尋錶任務》第一集片段，白兔找不到錶，挪亞、小紅帽和紅心皇后陸續進場" />
          </div>
          <div className="mt-10 grid gap-x-16 gap-y-5 lg:grid-cols-2">
            <P>
              開演前總是要提醒大家，不要在會堂裡吃東西、不要用包包佔位子、手機關靜音。這種話用念的，大概沒有人在聽，所以我們把它寫成一個故事：白兔開遊行用的那支錶不見了，紅心皇后跑來辦案，第一道命令就是，從現在開始，會堂裡面不准吃東西！
            </P>
            <P>
              第一集、四支倒數快報，再加上最後一分鐘的破案，一共六支，聲音全部都是真人錄的。白兔本來佔滿整個畫面，我看了只想問，為什麼兔子還是這麼大一隻？後來改成跟真人一樣的比例，白兔 135 公分，從旁邊走進來，講完再自己走回去，沒有特寫也沒有切鏡頭，就像真的在台上演戲。
            </P>
          </div>
        </div>
      </section>

      {/* 戲劇 */}
      <section className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="04" en="Before the Dawn" zh="遊行結束，開始下雨" note="舞台劇《晨光之前》" />
          <div className="mt-8 max-w-3xl">
            <P>
              煙火放完，燈全暗，接著就是舞台劇《晨光之前》。同一座樂園，這時候已經打烊了，外面在下雨，有人不見了。這齣戲的背景都是會動的，也都等著演員，台詞講到了、音樂走到了，畫面才會往下走。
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
              這一段演員拿著手電筒找路，可是 LED 自己會發光，真的手電筒照上去，根本看不出來。所以光圈是做在螢幕裡面的，演員手一抬，影視同工按下去，招牌就亮了。
            </P>
          </div>
        </div>
      </section>

      {/* 煙火 */}
      <section className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="05" en="Fireworks" zh="在室內放一場煙火" note="無聲片段" />
          <div className="mt-10">
            <Clip src="fireworks.mp4" poster="poster-fireworks.webp" label="遊行結尾的煙火秀" />
          </div>
          <div className="mt-10 max-w-3xl">
            <P>
              為了這一分多鐘，我們找了赤川花火大會和迪士尼的煙火來學，用程式把兩支影片將近八萬格全部掃過一遍，看一朵煙火要多久才開到最大、多久會暗下來。日式的是一層一層往上疊，迪士尼喜歡左右對稱，還會讓煙霧發亮，最後我們兩種都用了，每一朵都是用程式畫出來的。
            </P>
          </div>
        </div>
      </section>

      {/* 怎麼做 */}
      <section className="border-t border-border px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionSlate index="06" en="Backstage" zh="後台那一條時間" />
          <div className="mt-10 grid gap-x-16 gap-y-5 lg:grid-cols-2">
            <P>
              小朋友就定位，影視同工按下去，接下來 19 分 08 秒，音樂、畫面、燈光就一路往前走。因為燈光的時間碼跟音樂、畫面放在同一個檔案裡，69 個燈光點都是一個一個對在音樂上的。
            </P>
            <P>
              這次用了很多 AI 工具，廣場的底圖、角色的造型、繞場的音樂都是這樣開始的。天色怎麼走、誰從哪邊進場、雨要下在玻璃的哪一面，還是我們一格一格看著調的。角色的聲音本來也是 AI，後來全部換成真人重錄，講起話來就有台灣味了。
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
            <h2 className="text-3xl tracking-tight lg:text-4xl">你們也有一面大螢幕嗎？</h2>
            <p className="mt-5 text-[15px] leading-[1.95] text-foreground/85">
              不管是教會的聖誕節、舞台劇，還是活動，螢幕很大卻不知道要放什麼，都可以來聊聊。
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-accent bg-accent/10 px-6 py-3 text-[14px] text-foreground transition-colors hover:bg-accent hover:text-background"
              >
                用 LINE 聊聊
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
