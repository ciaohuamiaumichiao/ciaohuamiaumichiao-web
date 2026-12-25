/* 全站頁面清單：唯一來源。
   導覽列（Header）、Footer、sitemap.xml、llms.txt「主要頁面」都從這裡讀。
   新增頁面：建好 src/app/<path>/ 之後，在 PAGES 加一筆；要上導覽列再加進 NAV。 */

type ChangeFrequency = "weekly" | "monthly" | "yearly";

export type SitePage = {
  path: string;
  label: string;
  /* sitemap 最後更新日（YYYY-MM-DD）。"latest-writing" ＝ 跟著最新一篇文章 */
  updated: string | "latest-writing";
  priority: number;
  changeFrequency: ChangeFrequency;
  /* 另一個語言的對應頁，給 sitemap hreflang */
  alternate?: { lang: "zh-Hant" | "en"; path: string };
  /* Footer 分組；不填就不出現在 Footer */
  footer?: "services" | "writing" | "en";
  /* llms.txt「主要頁面」的說明；不填就不列 */
  llms?: string;
};

export const PAGES: SitePage[] = [
  {
    path: "/",
    label: "首頁",
    updated: "latest-writing",
    priority: 1,
    changeFrequency: "weekly",
    alternate: { lang: "en", path: "/en" },
    llms: "個人品牌形象頁，含自我介紹、進行中狀態、2026 案例、服務項目、作品影像、經歷、社群、聯絡資訊",
  },
  {
    path: "/work/wonderland",
    label: "找到 Wonderland",
    updated: "2026-12-25",
    priority: 0.8,
    changeFrequency: "yearly",
    llms: "作品頁：靈糧山莊 2026 聖誕節《找到 Wonderland》，張正杰任聖誕節導演與大螢幕影像，含遊行天色、開演前短片《尋錶任務》、舞台劇《晨光之前》LED 背景與煙火秀的做法",
  },
  {
    path: "/podcast",
    label: "Video Podcast",
    updated: "2026-12-01",
    priority: 0.9,
    changeFrequency: "monthly",
    footer: "services",
    llms: "Video Podcast 諮詢、陪跑與整季製作，含三檔節目作品與聯絡方式",
  },
  {
    path: "/companion",
    label: "影像陪伴計畫",
    updated: "2026-11-05",
    priority: 0.9,
    changeFrequency: "monthly",
    footer: "services",
    llms: "陪教會、偏鄉學校、公益團體和幕後工作者把自己的故事拍出來，收錄遠鄉閃閃、教會影像團隊、課堂與紀錄片等陪伴性質的工作",
  },
  {
    path: "/rotation",
    label: "排班陪跑",
    updated: "2026-10-30",
    priority: 0.9,
    changeFrequency: "monthly",
    footer: "services",
    llms: "教會/服事團隊排班系統陪伴建置服務，含流程、FAQ、共創首發方案與聯絡方式",
  },
  {
    path: "/writing",
    label: "寫作",
    updated: "latest-writing",
    priority: 0.9,
    changeFrequency: "weekly",
    alternate: { lang: "en", path: "/en/writing" },
    footer: "writing",
    llms: "文章列表與電子報訂閱",
  },
  {
    path: "/tools",
    label: "工具實測",
    updated: "2026-11-25",
    priority: 0.6,
    changeFrequency: "monthly",
    footer: "writing",
    llms: "張正杰自己付費使用的影像與 AI 工具心得，部分為聯盟連結，每頁皆標示",
  },
  {
    path: "/tools/higgsfield",
    label: "Higgsfield 實測",
    updated: "2026-11-02",
    priority: 0.8,
    changeFrequency: "monthly",
    llms: "導演 13 天用掉約 1,100 點的 Higgsfield 帳單、各模型實際扣點與選用心得、方案價格與常見問題。本頁含聯盟連結，作者可從訂閱取得分潤",
  },
  {
    path: "/tools/etherfi",
    label: "ether.fi Cash 實測",
    updated: "2026-11-25",
    priority: 0.8,
    changeFrequency: "monthly",
    llms: "導演 2026 年 5 到 10 月用 ether.fi Cash 卡付訂閱的交易紀錄，刷 1,353 美元、回饋 37.6 美元、被拒 47 次的原因，台灣儲值與換匯加收、會員等級與常見問題。本頁含推薦連結，作者可從推薦取得獎勵，不是投資建議",
  },
  {
    path: "/en",
    label: "English",
    updated: "2026-11-25",
    priority: 0.9,
    changeFrequency: "monthly",
    alternate: { lang: "zh-Hant", path: "/" },
    footer: "en",
  },
  {
    path: "/en/writing",
    label: "Writing in English",
    updated: "2026-11-25",
    priority: 0.7,
    changeFrequency: "monthly",
    alternate: { lang: "zh-Hant", path: "/writing" },
    footer: "en",
  },
];

/* ── 中文導覽列 ── */

export type NavLink = { label: string; href: string; note?: string };
export type NavItem = NavLink & { children?: NavLink[] };

/* href 一律寫完整路徑（首頁區塊用 /#anchor），在首頁時瀏覽器只會捲動、不會重載 */
export const NAV: NavItem[] = [
  {
    label: "作品",
    href: "/#work",
    children: [
      { label: "2026 案例", href: "/#work" },
      { label: "作品影片", href: "/#showreel" },
      { label: "經歷與展覽", href: "/#exhibitions" },
    ],
  },
  {
    label: "服務",
    href: "/#services",
    children: [
      { label: "服務與報價", href: "/#services", note: "影像・節目・直播・數位・顧問" },
      { label: "Video Podcast", href: "/podcast", note: "諮詢、陪跑、整季製作" },
      { label: "影像陪伴計畫", href: "/companion", note: "教會、學校、公益團體" },
      { label: "排班陪跑", href: "/rotation", note: "服事排班系統" },
    ],
  },
  { label: "寫作", href: "/writing" },
  { label: "工具", href: "/tools" },
  {
    label: "關於",
    href: "/#about",
    children: [
      { label: "關於我", href: "/#about" },
      { label: "最近在做", href: "/#now" },
      { label: "幕後人聚場", href: "/#backstage" },
    ],
  },
  { label: "聯絡", href: "/#contact" },
];

/* ── 英文導覽列（/en 首頁區塊用 #anchor，EnHeader 會在其他英文頁補上 /en） ── */
export const EN_NAV: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Remote", href: "#remote" },
  { label: "Reel", href: "#showreel" },
  { label: "FAQ", href: "#faq" },
  { label: "Writing", href: "/en/writing" },
  { label: "Contact", href: "#contact" },
];
