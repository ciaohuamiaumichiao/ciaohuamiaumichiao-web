import type { Metadata } from "next";
import "../globals.css";
import { BASE_URL, personNode, orgNodes, websiteNode } from "@/lib/site";

/* 英文區的 root layout（app/en 是頂層靜態路段，可以自己當 root layout，網址不用進 route group）：<html lang="en"> 由伺服器直接送出。
   中文區在 (zh)/layout.tsx；兩邊切換會整頁重載，這是刻意的 */
export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Kimi Chang: Remote Video Producer & Creative Director",
    template: "%s | Kimi Chang",
  },
  applicationName: "Kimi Chang",
  authors: [{ name: "Kimi Chang", url: `${BASE_URL}/en` }],
  creator: "Kimi Chang",
  publisher: "Kimi Chang",
  openGraph: {
    siteName: "Kimi Chang",
    locale: "en_US",
    type: "profile",
  },
  twitter: { card: "summary_large_image" },
  alternates: {
    canonical: "/en",
    types: { "application/rss+xml": `${BASE_URL}/en/rss.xml` },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  category: "arts & entertainment",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [websiteNode, personNode, ...orgNodes],
};

export default function EnRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
