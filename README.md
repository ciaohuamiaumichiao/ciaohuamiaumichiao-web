# 小花貓咪叫 ciaohuamiaumichiao

張正杰（Kimi Chang）的個人品牌網站：作品、服務、寫作，加上給美商遠端職缺看的英文版。

正式站：https://ciaohua.genesis131.com

## 技術

Next.js 16（App Router）＋ React 19 ＋ Tailwind CSS v4 ＋ framer-motion。全站靜態＋ISR（每小時重算），文章是 `content/writing/*.md`，英文版在 `content/writing/en/`。

架構、資料來源、新增頁面的步驟都寫在 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)。

## 開發

```bash
npm install
npm run dev
```

SEO 檢查：`python3 docs/seo/seo_audit.py http://localhost:3000`（說明見 [docs/seo/README.md](docs/seo/README.md)）

## 部署

push 到 `main` 後由 Vercel 自動 build 部署。
