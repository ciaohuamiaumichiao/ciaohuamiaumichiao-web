/* 代表作品：中英共用一份資料。
   連結、圖片、年份只寫一次；中英文字各自寫在 zh／en。
   中文首頁與英文首頁的選片和順序不同（英文版給美商遠端職缺看），各自列在 ZH_ORDER／EN_ORDER。 */

import type { Work } from "@/components/SelectedWork";

type WorkText = Pick<Work, "category" | "title" | "role" | "description" | "linkLabel" | "slate">;

type Project = {
  year: string;
  href: string | null;
  image: string | null;
  zh?: WorkText;
  en?: WorkText;
};

const PROJECTS = {
  "house-of-dream": {
    year: "2026",
    href: "https://dreams.org.tw/%E5%A4%A2%E6%83%B3%E6%B6%88%E6%81%AF/20%E9%80%B1%E5%B9%B4%E5%8F%AA%E7%82%BA%E9%81%87%E8%A6%8B%E4%BD%A0/",
    image: null,
    zh: {
      category: "紀錄片",
      title: "只為遇見你",
      role: "導演｜夢想之家教育基金會 20 週年",
      description:
        "夢想之家二十週年，文華牧師帶著夥伴們從台北西門一路走到台東，16 天、348 公里，每個據點都經過，我們也就跟著走完了全程，九台機器拍回 31.5 小時、兩千多支素材，現在剪成 60 分鐘，講的是這二十年來，他們怎麼陪著孩子們長大。走到一半的時候，別的案子的客戶打電話來問片子剪好了沒，我只能說，我在走路啊⋯⋯11/13 首映，真的很想請你來看。",
      linkLabel: "首映分享場資訊",
      slate: "PREMIERE — 11.13",
    },
    en: {
      category: "Documentary",
      title: "只為遇見你 · House of Dream at 20",
      role: "Director · House of Dream",
      description:
        "To mark the foundation's 20th year, its pastor and team walked from Taipei to Taitung: 16 days, 348 km, stopping at every site they run. We walked the whole route with them. Nine cameras brought back 31.5 hours and 2,000+ clips, cut into a 60-minute film about how they have raised kids for two decades. Premiered November 13, 2026.",
      linkLabel: "Premiere info (Mandarin)",
      slate: "PREMIERE · 11.13",
    },
  },
  "wonderland": {
    year: "2026",
    href: "/work/wonderland",
    image: "/images/wonderland/hero.webp",
    zh: {
      category: "遊行・舞台影像",
      title: "找到 Wonderland",
      role: "遊行導演・大螢幕影像｜靈糧山莊 2026 聖誕節",
      description:
        "把大會堂變成一座遊樂園，我當遊行導演，做著做著，開演前的短片、舞台劇的背景、最後的煙火，也都變成我們這邊的事了。遊行 19 分 08 秒，大螢幕從日落一路走到樂園關門，角色跟真人一樣大，從旁邊走進來，演完再自己走回去。12/24、12/25 兩場。",
      linkLabel: "看完整作品",
      slate: null,
    },
  },
  "mission-on-air": {
    year: "2026",
    href: "https://missionair.genesis131.com",
    image: "/images/mission-on-air.jpg",
    zh: {
      category: "節目製作",
      title: "Mission On Air 宣教事",
      role: "製作統籌｜靈糧教牧宣教神學院",
      description:
        "靈糧教牧宣教神學院的 Video Podcast，把宣教這件聽起來很遠的事，拉回來當成日常在聊。從企劃、錄影、剪接到上架都是我們在做，順便連官網、章節時間碼，還有每一集的社群文案也一起包了。第二季 12 集已經錄完，10/26 開播，每週一上一集，一路播到明年 1/11。",
      linkLabel: "missionair.genesis131.com",
      slate: null,
    },
    en: {
      category: "Show production",
      title: "Mission On Air",
      role: "Series producer · weekly video podcast for a Taipei seminary",
      description:
        "A video podcast that takes missions, a topic that usually feels far away, and talks about it like everyday life. We handle planning, recording, editing and publishing, plus the show website, chapter timestamps and social copy for every episode. Season 2 is 12 episodes, releasing weekly since October 26, 2026.",
      linkLabel: "missionair.genesis131.com",
      slate: null,
    },
  },
  "afterschool-show": {
    year: "2026",
    href: "https://afterschool.genesis131.com",
    image: "/images/afterschool-show.jpg",
    zh: {
      category: "節目製作",
      title: "放學後 SHOW",
      role: "節目統籌｜自製節目",
      description:
        "做給青少年看的談話節目，當然陪著他們長大的大人們也很可以一起看。從 7 月開播到現在，每週四一集沒斷過，聊過容貌焦慮、手機、AI，也聊過「他到底喜不喜歡我」這種大家嘴巴不說、心裡超級在意的事，六個平台同步上架。",
      linkLabel: "afterschool.genesis131.com",
      slate: null,
    },
    en: {
      category: "Show production",
      title: "Afterschool SHOW",
      role: "Show producer · original series",
      description:
        "A talk show for teenagers and the adults raising them. Weekly since July 2026 without a missed episode, covering appearance anxiety, phones, AI and the questions teens care about but rarely say out loud. Published on six platforms at once.",
      linkLabel: "afterschool.genesis131.com",
      slate: null,
    },
  },
  "city-prayer": {
    year: "2026",
    href: null,
    image: null,
    zh: {
      category: "直播轉播",
      title: "城市禱告會系列轉播",
      role: "轉播統籌｜國度復興傳播基金會",
      description:
        "桃園、新竹、台中、台南、澎湖，五場一場都沒斷線！導播要同時顧六個平台，眼睛真的不夠用，所以我們另外寫了一套監控系統，把碼率、掉幀這些數字翻成人看得懂的建議。澎湖那場開播前，路由器重開了五次，心臟都快停了，最後查出來是供電問題，換掉之後就一路穩到收播，尖峰有 628 人同時在線上一起看。",
      linkLabel: null,
      slate: "WRAPPED — 5 / 5 ZERO DROP",
    },
    en: {
      category: "Live streaming",
      title: "City Prayer Gatherings, five-city live series",
      role: "Broadcast producer · for a Christian broadcasting foundation",
      description:
        "Taoyuan, Hsinchu, Taichung, Tainan and Penghu: five broadcasts, zero dropped streams. Watching six platforms at once is more than one director can eyeball, so we wrote a monitoring tool that turns bitrate and dropped-frame numbers into plain warnings. In Penghu the router rebooted five times before air; we traced it to a power problem, swapped the supply and stayed stable to the end, with 628 concurrent viewers at peak.",
      linkLabel: null,
      slate: "WRAPPED · 5 / 5 ZERO DROP",
    },
  },
  "running-routes": {
    year: "2026",
    href: "https://youtu.be/mR7K3rPcLaM",
    image: null,
    zh: {
      category: "影像製作",
      title: "跑者肌地 跑步路線系列",
      role: "企劃・攝影・剪輯｜跑者肌地",
      description:
        "跟跑步訓練頻道合作的路線片，民權大橋、淡江大橋、大鹿林道，一集好好介紹一條路。片子一開頭就先把結論給你，數據做成字卡，長片配上中英日字幕，再另外拆成 Reels，連標題都是照著大家平常會怎麼搜尋的講法來寫的。",
      linkLabel: "EP02 民權大橋 天際之眼",
      slate: "ON AIR — EP02–04",
    },
    en: {
      category: "Branded series",
      title: "Running route series",
      role: "Planning, camera, edit · for a running-training channel",
      description:
        "One episode per route: Minquan Bridge, Tamkang Bridge, the Dalu Forest Road. Each film opens with the answer, turns the numbers into data cards, ships with Chinese, English and Japanese subtitles, and gets cut down into Reels with titles written the way people actually search.",
      linkLabel: "EP02 · Minquan Bridge",
      slate: "ON AIR · EP02–04",
    },
  },
  "editing-workflow": {
    year: "2026",
    href: null,
    image: null,
    zh: {
      category: "後期剪輯",
      title: "剪輯工作流",
      role: "剪輯指導｜接案與方法整理",
      description:
        "今年後期剪了《只為遇見你》、林口城市禱告影片、銳能獎開場，也幫歸主協會的募款片上了中英字幕，還替朋友的婚禮祝福歌剪了一支 MV。每剪完一支，我就會把流程記下來，到現在記了十條，也許哪一天，可以整理成能夠教給團隊和學生的東西吧。",
      linkLabel: null,
      slate: "W01 – W10",
    },
    en: {
      category: "Post-production",
      title: "AI-assisted editing workflow",
      role: "Editor · pipelines and documented methods",
      description:
        "This year I cut the House of Dream documentary, a city prayer film, an awards-show opening and a wedding music video, and subtitled a fundraising film in Chinese and English. Along the way I built a pipeline that goes from raw footage to transcripts, aligned subtitles and a pre-cut Final Cut Pro timeline, and wrote up ten repeatable workflows (W01 to W10).",
      linkLabel: null,
      slate: "W01 – W10",
    },
  },
  "yuanxiang": {
    year: "2026",
    href: "https://youtu.be/V8r-EYUR4iQ",
    image: null,
    zh: {
      category: "攝影・出版",
      title: "遠鄉閃閃《我的攝影不像樣》",
      role: "影像採訪・書籍設計｜文曄教育基金會",
      description:
        "偏鄉攝影教育計畫走到了第五年，我們跑了 13 所學校做採訪，把孩子們拍下來的照片，一張一張編成一本 208 頁的書，7/23 到 8/2 在剝皮寮展出。",
      linkLabel: "展覽紀錄影片",
      slate: "WRAPPED — 208P",
    },
  },
  "backstage-world": {
    year: "2026",
    href: "https://backstage.genesis131.com/online/",
    image: "/images/backstage-control.jpg",
    zh: {
      category: "策展",
      title: "Backstage is a WORLD",
      role: "策展人｜遠企購物中心",
      description:
        "在幕後拍了二十年的照片，第一次掛到牆上給大家看，在遠企展了四週，展完之後，竟然留下了一群人，後來就變成了 the Backstage 幕後人聚場，現在這個展也搬到線上了，可以從手機慢慢逛喔。",
      linkLabel: "逛線上展",
      slate: null,
    },
    en: {
      category: "Exhibition",
      title: "Backstage is a WORLD",
      role: "Curator · four weeks in Taipei, now online",
      description:
        "Twenty years of behind-the-scenes photos, on a wall for the first time. The show ran for four weeks in a Taipei mall, left behind a community of crew people who still meet, and now lives online so you can browse it from your phone.",
      linkLabel: "Online exhibition",
      slate: null,
    },
  },
  "mackay-145": {
    year: "2025",
    href: null,
    image: null,
    en: {
      category: "Brand film",
      title: "Mackay Memorial Hospital at 145",
      role: "Director",
      description:
        "Anniversary brand film for Mackay Memorial Hospital, one of Taiwan's oldest hospitals, founded in 1880.",
      linkLabel: null,
      slate: "145TH ANNIVERSARY",
    },
  },
} satisfies Record<string, Project>;

type ProjectId = keyof typeof PROJECTS;

const ZH_ORDER: ProjectId[] = ["house-of-dream","wonderland","mission-on-air","afterschool-show","city-prayer","running-routes","editing-workflow","yuanxiang","backstage-world"];
const EN_ORDER: ProjectId[] = ["house-of-dream","mission-on-air","afterschool-show","city-prayer","editing-workflow","running-routes","mackay-145","backstage-world"];

/* 依語言組出 SelectedWork 要的清單，編號 E01、E02… 照順序自動產生 */
export function worksFor(lang: "zh" | "en"): Work[] {
  const order = lang === "zh" ? ZH_ORDER : EN_ORDER;
  return order.map((id, i) => {
    const p: Project = PROJECTS[id];
    const t = p[lang];
    if (!t) throw new Error(`works.ts：${id} 沒有 ${lang} 文字`);
    return { index: `E${String(i + 1).padStart(2, "0")}`, year: p.year, href: p.href, image: p.image, ...t };
  });
}
