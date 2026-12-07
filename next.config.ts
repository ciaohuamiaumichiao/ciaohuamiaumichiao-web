import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* 文章在 ISR 重算時從 content/ 讀，要一起打包進 function */
  outputFileTracingIncludes: {
    "/*": ["./content/writing/**/*"],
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
