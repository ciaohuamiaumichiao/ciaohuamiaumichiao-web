# 網站架構

> ciaohua.genesis131.com（小花貓咪叫 個人品牌站）
> 最後整理：2026-12-07（v2：單一來源、六項導覽、中英雙 root layout）

---

## 一、定位與周邊

| 站 | 網址 | repo | 托管 | 角色 |
|---|---|---|---|---|
| **個人站（本 repo）** | ciaohua.genesis131.com | ciaohuamiaumichiao-web | Vercel，push main 自動部署 | 張正杰個人品牌：作品、服務、寫作、英文求職頁 |
| 甚好公司官網 | www.genesis131.com | genesis131-web | Cloudflare Workers | 法人商業驗證用，不列案子 |

外部服務：Substack（電子報）、Behold（IG 牆）、YouTube（影片嵌入）、LINE 官方帳號 @097eutou（主要詢問入口）。

---

## 二、技術骨架

- Next.js 16 App Router＋React 19＋Tailwind v4＋framer-motion
- 內容：Markdown＋frontmatter（gray-matter），`react-markdown`＋`remark-gfm` 渲染
- 渲染：全站靜態＋ISR `revalidate = 3600`。文章 `date` 是台北時間當天 00:00 才上線（排程發佈）
- 視覺：深色單一版本，Peacock Blue `#326872` × Blue Green `#0d97bb`，主題「導播檯」（SectionSlate／SubSlate、frame-marks、PGM/LIVE 語彙），變數在 `src/app/globals.css`

### 目錄

```
src/
├─ app/
│  ├─ (zh)/                  中文區：自己的 root layout（<html lang="zh-Hant">）
│  │  ├─ layout.tsx          中文 metadata、全站 JSON-LD
│  │  ├─ page.tsx            首頁（home-jsonld.ts 是首頁專屬結構化資料）
│  │  ├─ podcast/ companion/ rotation/ tools/ writing/
│  │  └─ not-found.tsx       文章不存在時的 404
│  ├─ en/                    英文區：自己的 root layout（<html lang="en">）
│  │  ├─ layout.tsx  page.tsx  writing/  rss.xml/  not-found.tsx
│  ├─ global-not-found.tsx   完全沒有對應路由時的 404（中英雙語）
│  ├─ sitemap.ts  robots.txt/  rss.xml/  llms.txt/  llms-full.txt/  manifest.ts
│  └─ globals.css  favicon.ico  icon.svg
├─ components/               首頁區塊、Header、Footer、共用元件；en/ 是英文首頁區塊
├─ data/works.ts             代表作品（中英共用）
└─ lib/
   ├─ site.ts                網址、人物、法人、聯絡方式（CONTACT、lineMessage、mailto）
   ├─ routes.ts              頁面清單 PAGES、中文導覽 NAV、英文導覽 EN_NAV
   ├─ writing.ts             讀文章、排程發佈、延伸閱讀
   ├─ llms.ts                組 llms.txt
   └─ og.tsx                 分享圖共用版型
content/
├─ writing/*.md              中文文章（40 篇）
├─ writing/en/*.md           英文版（38 篇，檔名＝中文 slug）
├─ llms.md                   llms.txt 手寫的自我介紹
└─ _sources/                 原始素材（逐字稿入庫；音檔、影片、圖片不入庫）
```

### 為什麼是 (zh) 和 en 兩個 root layout

中英文要在伺服器端就送出正確的 `<html lang>`。Next 只允許一個 `<html>`，所以拆成兩個 root layout：

- `/en` 是頂層靜態路段，`app/en/layout.tsx` 自己就能當 root layout，網址不變
- 中文的首頁 `/` 不能沒有 layout，所以用 route group `(zh)` 包起來（group 不影響網址）
- 代價一：中英切換會整頁重載（本來就少切，可接受）
- 代價二：route group 裡的分享圖網址會被 Next 加 hash（`/opengraph-image` → `/opengraph-image-35zqtj`）。頁面的 `og:image` 由 Next 自動帶 hash 版，不用管；`next.config.ts` 的 `ogRewrites()` 會掃 `(zh)` 底下所有分享圖，把原本沒有 hash 的網址 rewrite 過去，所以舊連結、JSON-LD 裡寫死的網址都還能用
- 代價三：沒有共同 layout 組 404，所以開了 `experimental.globalNotFound`

---

## 三、頁面地圖

```
/                         首頁（10 區）
├─ /work/wonderland       作品頁：找到 Wonderland（2026 聖誕節遊行與大螢幕影像）
├─ /podcast               Video Podcast 製作與陪跑
├─ /companion             影像陪伴計畫
├─ /rotation              排班陪跑（教會排班系統）
├─ /writing               寫作列表＋電子報
│   └─ /writing/[slug]
├─ /tools                 工具實測（聯盟頁）
│   ├─ /tools/higgsfield
│   └─ /tools/etherfi
└─ /en                    英文首頁（美商遠端求職）
    └─ /en/writing
        └─ /en/writing/[slug]

機器讀的
/sitemap.xml  /robots.txt  /rss.xml  /en/rss.xml  /llms.txt  /llms-full.txt  /manifest.webmanifest
每個頁面資料夾都有 opengraph-image.tsx（twitter-image 直接 re-export）
```

### 導覽列（`routes.ts` 的 `NAV`）

| 導覽 | 下拉 |
|---|---|
| 作品 | 2026 案例 #work、作品影片 #showreel、經歷與展覽 #exhibitions |
| 服務 | 服務與報價 #services、Video Podcast、影像陪伴計畫、排班陪跑 |
| 寫作 | — |
| 工具 | — |
| 關於 | 關於我 #about、最近在做 #now、幕後人聚場 #backstage |
| 聯絡 | — |

右側 EN 按鈕。手機版分組全部展開。Footer 是四欄網站地圖，同樣從 `routes.ts` 產生。

### 首頁區塊（`(zh)/page.tsx`）

| CUE | 元件 | 錨點 | 內含 |
|---|---|---|---|
| — | Hero | — | 主視覺、LINE CTA |
| 01 | About | #about | 自我介紹＋「最近在做」（Now，#now） |
| 02 | SelectedWork | #work | 代表作品（`data/works.ts`） |
| 03 | Services | #services | 五個服務單元，每個都有出口（服務頁或 LINE 預填訊息） |
| 04 | Showreel | #showreel | 作品影片 |
| 05 | Exhibitions | #exhibitions | 經歷＋「線上展廳」（OnlineExhibition，#online） |
| 06 | Backstage | #backstage | 幕後人聚場 |
| 07 | LatestWriting | #writing-preview | 最新文章 |
| 08 | InstagramFeed | #instagram | Behold IG 牆 |
| 09 | Contact | #contact | 聯絡 |

### 英文首頁（`en/page.tsx`）

EnHero → EnAbout → SelectedWork（`worksFor("en")`）→ EnCapabilities → EnRemote → EnShowreel → EnWriting → EnFaq → EnContact。

---

## 四、資料從哪裡來

| 資料 | 唯一來源 | 誰在用 |
|---|---|---|
| 網址、人物、法人、社群 | `src/lib/site.ts` | layout metadata、JSON-LD、llms |
| 聯絡方式 | `site.ts` 的 `CONTACT`、`lineMessage()`、`mailto()` | 所有頁面的 LINE／Email／IG 按鈕 |
| 頁面清單、sitemap 日期、llms 說明 | `src/lib/routes.ts` 的 `PAGES` | sitemap.xml、llms.txt「主要頁面」、Footer |
| 導覽列 | `routes.ts` 的 `NAV`、`EN_NAV` | Header、EnHeader、Footer |
| 代表作品 | `src/data/works.ts` | 中英首頁 SelectedWork、英文首頁 JSON-LD |
| 首頁結構化資料（服務、作品、FAQ） | `src/app/(zh)/home-jsonld.ts` | 首頁（手寫，改作品或服務時要一起改） |
| 文章 | `content/writing/*.md`、`content/writing/en/*.md` | 寫作頁、首頁、sitemap、RSS、llms |
| AI 引擎用的自我介紹 | `content/llms.md` | /llms.txt、/llms-full.txt |
| 工具頁、排班陪跑 | `(zh)/tools/data.ts`、`(zh)/rotation/data.ts` | 各自的頁面 |
| 經歷、服務、Now、英文能力介紹 | 寫在各自的元件裡 | 首頁 |

文章 frontmatter：`title date excerpt tags draft originalUrl seoTitle description keywords updated about source`。

SEO 工具：`docs/seo/seo_audit.py`（逐頁檢查）、`docs/seo/check_en.py`（英文翻譯檢查）。

---

## 五、常做的事

### 新增一個頁面

1. 建 `src/app/(zh)/<path>/page.tsx`＋`opengraph-image.tsx`＋`twitter-image.tsx`（re-export）
2. `src/lib/routes.ts`：`PAGES` 加一筆（`updated`、`priority`、`footer` 分組、`llms` 說明）
3. 要上導覽列就加進 `NAV`（通常放在某個下拉裡）
4. 有對應的首頁服務單元，在 `Services.tsx` 那格加 `more`
5. `npm run build`，再跑 `python3 docs/seo/seo_audit.py http://localhost:3000`

sitemap、llms.txt、Footer、分享圖 rewrite 都會自動跟上。

### 改了某頁內容

到 `routes.ts` 把那頁的 `updated` 改成今天。

### 換聯絡方式

只改 `site.ts` 的 `CONTACT`。`content/llms.md` 裡的聯絡段落是手寫的，要另外改。

### 新增或調整代表作品

改 `src/data/works.ts`：新專案加進 `PROJECTS`，要出現在哪一邊就把 id 放進 `ZH_ORDER`／`EN_ORDER`。編號自動產生。中文首頁的 JSON-LD 在 `home-jsonld.ts`，要一起改。

---

## 六、還沒做、之後可以考慮

- 經歷（Exhibitions，最大的元件）、服務、Now 的內容還寫在元件裡，之後若要出英文版再抽成資料
- 首頁 JSON-LD 的作品清單跟 `works.ts` 是兩份，可以改成從 `works.ts` 產生（要補 Movie、TVSeries 等類型欄位）
- 服務頁沒有英文版：英文站目前定位是求職，先不翻
- 「最近在做」的卡片內容停在 10 月（11/13 首映已過），要手動更新
- 建置時的兩個既有警告：上層 `~/Claude/package-lock.json` 讓 Turbopack 誤判 workspace root（可設 `turbopack.root`）；Node 的 `module.register()` deprecation 來自工具鏈

---

## 七、v1 → v2 改了什麼（2026-12-07）

| 段 | commit | 內容 |
|---|---|---|
| 一 | `029b8e3` `a6d78b9` | /podcast 上線；範本 svg、生成圖、瀏覽器紀錄不入庫；README 改寫 |
| 二 | `8bd838b` | `routes.ts` 頁面清單、`CONTACT` 聯絡方式單一來源；sitemap、llms 自動產生 |
| 三 | `33d9b61` | 導覽 13 → 6 項＋下拉；Footer 網站地圖；Services 每格有出口；首頁 12 → 10 區 |
| 四 | 見 git log | (zh)／en 雙 root layout、分享圖 rewrite、404、`works.ts` 中英共用 |
