import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PodcastContent } from "./PodcastContent";
import { BASE_URL, PERSON_ID, WEBSITE_ID } from "@/lib/site";

const PAGE_URL = `${BASE_URL}/podcast`;
const DESCRIPTION =
  "張正杰（小花）的 Video Podcast 諮詢、陪跑與整季製作。製作 Mission On Air 宣教事、放學後 SHOW 兩檔每週節目，也主持過 35 集《花卉一家四口的每一天》。想開始講話、把理念和熱情講成一個節目，從第一集陪你做起。";

export const metadata: Metadata = {
  title: { absolute: "Video Podcast 製作與陪跑：開口講，慢慢講成你喜歡的樣子｜小花貓咪叫 張正杰" },
  description: DESCRIPTION,
  keywords: ["Video Podcast", "Video Podcast 製作", "Podcast 製作", "Podcast 諮詢", "Podcast 陪跑", "影音 Podcast", "Mission On Air", "放學後 SHOW", "花卉一家四口的每一天", "張正杰"],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Video Podcast 製作與陪跑：開口講，慢慢講成你喜歡的樣子",
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    locale: "zh_TW",
  },
  twitter: {
    card: "summary_large_image",
    title: "Video Podcast 製作與陪跑：開口講，慢慢講成你喜歡的樣子",
    description: DESCRIPTION,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#page`,
      url: PAGE_URL,
      name: "Video Podcast 製作與陪跑",
      description: DESCRIPTION,
      inLanguage: "zh-Hant-TW",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": `${PAGE_URL}#service` },
      author: { "@id": PERSON_ID },
      primaryImageOfPage: `${BASE_URL}/images/podcast/kimi-studio.jpg`,
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Video Podcast 諮詢、陪跑與整季製作",
      serviceType: "Video Podcast 製作",
      provider: { "@id": PERSON_ID },
      areaServed: { "@type": "Country", name: "Taiwan" },
      url: PAGE_URL,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "三種陪法",
        itemListElement: [
          { "@type": "Offer", name: "先聊一次（初次諮詢）", price: "5000", priceCurrency: "TWD" },
          { "@type": "Offer", name: "陪你自己做（Podcast 陪跑）", description: "依集數與週期報價" },
          { "@type": "Offer", name: "整季交給我們（節目製作）", description: "以季報價" },
        ],
      },
    },
    {
      "@type": "PodcastSeries",
      name: "Mission On Air 宣教事",
      url: "https://missionair.genesis131.com",
      inLanguage: "zh-Hant",
      producer: { "@id": PERSON_ID },
    },
    {
      "@type": "CreativeWorkSeries",
      name: "放學後 SHOW",
      url: "https://afterschool.genesis131.com",
      inLanguage: "zh-Hant",
      producer: { "@id": PERSON_ID },
    },
    {
      "@type": "PodcastSeries",
      name: "花卉一家四口的每一天",
      url: "https://podcasts.apple.com/tw/podcast/id1531363179",
      inLanguage: "zh-Hant",
      author: { "@id": PERSON_ID },
      startDate: "2020-09-10",
      endDate: "2022-09-05",
    },
  ],
};

export default function PodcastPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadcrumbJsonLd items={[["首頁", "/"], ["Video Podcast", "/podcast"]]} />
      <Header />
      <PodcastContent />
      <Footer />
    </>
  );
}
