import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

/* 中文頁面放在 route group (zh) 裡，Next 會在分享圖網址加上 hash（/opengraph-image → /opengraph-image-35zqtj）。
   這裡把原本的網址 rewrite 過去，舊連結、JSON-LD 寫死的網址都繼續有效。
   hash 算法同 next/dist/lib/metadata/get-metadata-route.js（djb2，取父路徑，base36 前 6 碼）。 */
const djb2 = (s: string) => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) & 0xffffffff;
  return (h >>> 0).toString(36).slice(0, 6);
};

function ogRewrites() {
  const root = path.join(process.cwd(), "src", "app", "(zh)");
  const out: { source: string; destination: string }[] = [];
  const walk = (dir: string, segs: string[]) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory()) walk(path.join(dir, e.name), [...segs, e.name]);
    }
    const parent = ["/(zh)", ...segs].join("/");
    const url = segs.map((s) => s.replace(/^\[(.+)\]$/, ":$1")).join("/");
    const prefix = url ? `/${url}` : "";
    for (const name of ["opengraph-image", "twitter-image"]) {
      if (!fs.existsSync(path.join(dir, `${name}.tsx`))) continue;
      const hashed = `${prefix}/${name}-${djb2(parent)}`;
      out.push({ source: `${prefix}/${name}`, destination: hashed });
      out.push({ source: `${prefix}/${name}/:id`, destination: `${hashed}/:id` });
    }
  };
  walk(root, []);
  return out;
}

const nextConfig: NextConfig = {
  /* 中英各有一個 root layout（src/app/(zh)、src/app/(en)），沒有共同 layout，404 改用 app/global-not-found.tsx */
  experimental: {
    globalNotFound: true,
  },
  /* 文章在 ISR 重算時從 content/ 讀，要一起打包進 function */
  outputFileTracingIncludes: {
    "/*": ["./content/writing/**/*"],
  },
  async rewrites() {
    return ogRewrites();
  },
  /* 舊的 Vercel 預設網址一律 301 到正式網域，避免同一份內容出現在兩個網址 */
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "ciaohuamiaumichiao-web.vercel.app" }],
        destination: "https://ciaohua.genesis131.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
