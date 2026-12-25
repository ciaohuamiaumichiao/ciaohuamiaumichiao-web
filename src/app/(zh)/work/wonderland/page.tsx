import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WonderlandContent } from "./WonderlandContent";
import { BASE_URL, PERSON_ID, SITE_NAME, WEBSITE_ID } from "@/lib/site";

const PAGE_URL = `${BASE_URL}/work/wonderland`;
const PUBLISHED = "2026-12-25";
const TITLE = "找到 Wonderland：聖誕遊行與大螢幕影像";
const DESCRIPTION =
  "靈糧山莊 2026 聖誕節，張正杰（小花）擔任聖誕節導演，也做開演前短片《尋錶任務》、舞台劇《晨光之前》的 LED 背景和結尾的煙火秀，把大會堂變成一座遊樂園。";

export const metadata: Metadata = {
  title: { absolute: `${TITLE}｜小花貓咪叫 張正杰` },
  description: DESCRIPTION,
  keywords: ["聖誕遊行", "LED 大螢幕背景", "舞台影像設計", "教會聖誕節", "聖誕節導演", "舞台劇背景", "ProPresenter", "靈糧山莊", "張正杰"],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: SITE_NAME,
    type: "article",
    locale: "zh_TW",
    publishedTime: PUBLISHED,
    modifiedTime: PUBLISHED,
    authors: ["張正杰 Kimi Chang"],
    tags: ["聖誕遊行", "LED 大螢幕背景", "舞台影像設計", "舞台劇《晨光之前》"],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#page`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "zh-Hant-TW",
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      isPartOf: { "@id": WEBSITE_ID },
      author: { "@id": PERSON_ID },
      mainEntity: { "@id": `${PAGE_URL}#work` },
      primaryImageOfPage: `${BASE_URL}/images/wonderland/hero.webp`,
    },
    {
      "@type": "CreativeWork",
      "@id": `${PAGE_URL}#work`,
      name: "找到 Wonderland",
      description: DESCRIPTION,
      dateCreated: "2026-12",
      inLanguage: "zh-Hant",
      contributor: { "@id": PERSON_ID },
      image: `${BASE_URL}/images/wonderland/hero.webp`,
      subjectOf: {
        "@type": "VideoObject",
        name: "台北靈糧堂【找到・Wonderland】聖誕節 Big Day｜2026",
        description: "靈糧山莊 2026 聖誕節《找到 Wonderland》整場錄影，在台北靈糧堂 YouTube 頻道。",
        thumbnailUrl: `${BASE_URL}/images/wonderland/yt-full-show.webp`,
        uploadDate: "2026-12-25T19:45:00+08:00",
        url: "https://youtu.be/UXfNhXRLbA4",
        embedUrl: "https://www.youtube.com/embed/UXfNhXRLbA4",
      },
    },
  ],
};

export default function WonderlandPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadcrumbJsonLd items={[["首頁", "/"], ["找到 Wonderland", "/work/wonderland"]]} />
      <Header />
      <WonderlandContent />
      <Footer />
    </>
  );
}
