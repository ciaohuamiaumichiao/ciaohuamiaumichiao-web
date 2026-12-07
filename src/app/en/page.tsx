import type { Metadata } from "next";
import { EnHeader } from "@/components/en/EnHeader";
import {
  EnHero,
  EnAbout,
  EnCapabilities,
  EnRemote,
  EnShowreel,
  EnFaq,
  EnContact,
  EnFooter,
} from "@/components/en/EnSections";
import { SelectedWork } from "@/components/SelectedWork";
import { worksFor } from "@/data/works";
import { EnWriting } from "@/components/en/EnWriting";
import { BASE_URL, PERSON_ID, SAME_AS, PERSON_IMAGE_SQUARE } from "@/lib/site";
import { EMAIL, LINKEDIN, REEL_ID, enFaq } from "@/components/en/faq";

/* 英文版首頁：給美國公司的招募人員看。
   根 layout 是 zh-Hant，這頁用外層 lang="en" ＋ hreflang 互指標示語言（不另開 root layout，避免動 next.config）。 */

const title = "Kimi Chang: Remote Video Producer & Creative Director";
const description =
  "Taipei-based video producer and creative director: documentaries, brand films, video podcasts and live streaming, with AI-assisted post. Open to remote roles.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "Kimi Chang",
    "video producer",
    "creative director",
    "remote video editor",
    "documentary director Taiwan",
    "live streaming producer",
    "AI-assisted post-production",
    "Final Cut Pro editor",
    "Taipei filmmaker",
  ],
  authors: [{ name: "Kimi Chang", url: `${BASE_URL}/en` }],
  alternates: {
    canonical: "/en",
    languages: { "zh-Hant": "/", en: "/en", "x-default": "/" },
    types: { "application/rss+xml": `${BASE_URL}/en/rss.xml` },
  },
  openGraph: {
    title,
    description,
    url: `${BASE_URL}/en`,
    locale: "en_US",
    alternateLocale: ["zh_TW"],
    type: "profile",
  },
};

export const revalidate = 3600;

/* 作品資料在 src/data/works.ts（中英共用） */
const works = worksFor("en");

/* 結構化資料（英文）：個人檔案頁、人物、作品清單、FAQ。內容與頁面上看得到的文字一致 */
const person = {
  "@id": PERSON_ID,
  "@type": "Person",
  name: "Kimi Chang",
  alternateName: ["張正杰", "Cheng-Chieh Chang", "ChengChieh Chang"],
  jobTitle: "Video Producer and Creative Director",
  image: [{ "@type": "ImageObject", url: `${BASE_URL}/images/kimi-chang.jpg`, width: 800, height: 1000, caption: "Kimi Chang" }, PERSON_IMAGE_SQUARE],
  description,
  url: `${BASE_URL}/en`,
  email: `mailto:${EMAIL}`,
  homeLocation: { "@type": "Place", name: "Taipei, Taiwan" },
  knowsLanguage: [
    { "@type": "Language", name: "Mandarin Chinese", alternateName: "zh" },
    { "@type": "Language", name: "English", alternateName: "en" },
  ],
  knowsAbout: [
    "Documentary directing",
    "Brand film production",
    "Music video directing",
    "Video podcast production",
    "Multi-platform live streaming",
    "Multi-camera EFP switching",
    "Final Cut Pro editing",
    "AI-assisted post-production",
    "Automatic subtitle alignment",
    "Generative video tools",
  ],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Shih Hsin University", department: "Radio, Television and Film" },
  worksFor: [
    { "@type": "Organization", name: "UltraLight Studio" },
    { "@type": "Organization", name: "GENESIS131 Creative Inc." },
  ],
  sameAs: [LINKEDIN, ...SAME_AS.filter((u) => u !== LINKEDIN)],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${BASE_URL}/en#profile`,
      url: `${BASE_URL}/en`,
      name: title,
      inLanguage: "en",
      mainEntity: { "@id": PERSON_ID },
      dateModified: "2026-11-25",
    },
    person,
    {
      "@type": "VideoObject",
      "@id": `${BASE_URL}/en#showreel`,
      name: "Kimi Chang | Showreel 2026 | Video Producer & Creative Director",
      description:
        "Selected work 2016 to 2026 in 60 seconds: documentaries, brand films, music videos, live music and concerts, directed by Kimi Chang.",
      thumbnailUrl: `https://i.ytimg.com/vi/${REEL_ID}/maxresdefault.jpg`,
      uploadDate: "2026-11-25",
      duration: "PT1M",
      contentUrl: `https://www.youtube.com/watch?v=${REEL_ID}`,
      embedUrl: `https://www.youtube.com/embed/${REEL_ID}`,
      inLanguage: "en",
      creator: { "@id": PERSON_ID },
    },
    {
      "@type": "ItemList",
      "@id": `${BASE_URL}/en#work`,
      name: "Kimi Chang: selected work",
      itemListElement: works.map((w, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: w.title,
          genre: w.category,
          dateCreated: w.year,
          description: w.description,
          creator: { "@id": PERSON_ID },
          inLanguage: "zh-Hant",
          ...(w.href ? { url: w.href } : {}),
        },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${BASE_URL}/en#faq`,
      inLanguage: "en",
      mainEntity: enFaq.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function EnglishHome() {
  return (
    <div lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <EnHeader />
      <main>
        <EnHero />
        <EnAbout />
        <SelectedWork items={works} index="02" heading="Selected work" />
        <EnCapabilities />
        <EnRemote />
        <EnShowreel />
        <EnWriting />
        <EnFaq />
        <EnContact />
      </main>
      <EnFooter />
    </div>
  );
}
