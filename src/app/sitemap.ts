import type { MetadataRoute } from "next";
import { getAllWritings, getAllWritingsEn } from "@/lib/writing";
import { BASE_URL } from "@/lib/site";
import { PAGES } from "@/lib/routes";

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const all = getAllWritings();
  /* 首頁與寫作列表的「最後更新」= 最新一篇文章的日期 */
  const latest = all[0] ? new Date(all[0].updated ?? all[0].date) : new Date();

  /* 固定頁面：清單與日期在 src/lib/routes.ts，改了頁面內容就去那邊更新 updated */
  const pages = PAGES.map((p) => {
    const url = `${BASE_URL}${p.path === "/" ? "" : p.path}`;
    const alt = p.alternate ? `${BASE_URL}${p.alternate.path === "/" ? "" : p.alternate.path}` : null;
    const lang = p.path.startsWith("/en") ? "en" : "zh-Hant";
    return {
      url,
      lastModified: p.updated === "latest-writing" ? latest : new Date(p.updated),
      changeFrequency: p.changeFrequency,
      priority: p.priority,
      ...(alt && p.alternate ? { alternates: { languages: { [lang]: url, [p.alternate.lang]: alt } } } : {}),
    };
  });

  const en = new Set(getAllWritingsEn().map((w) => w.slug));
  const langs = (slug: string) =>
    en.has(slug)
      ? { alternates: { languages: { "zh-Hant": `${BASE_URL}/writing/${slug}`, en: `${BASE_URL}/en/writing/${slug}` } } }
      : {};

  const writings = all.map((w) => ({
    url: `${BASE_URL}/writing/${w.slug}`,
    lastModified: new Date(w.updated ?? w.date ?? Date.now()),
    changeFrequency: "monthly" as const,
    priority: 0.7,
    ...(w.cover ? { images: [`${BASE_URL}${w.cover}`] } : {}),
    ...langs(w.slug),
  }));

  const writingsEn = getAllWritingsEn().map((w) => ({
    url: `${BASE_URL}/en/writing/${w.slug}`,
    lastModified: new Date(w.updated ?? w.date ?? Date.now()),
    changeFrequency: "monthly" as const,
    priority: 0.7,
    ...langs(w.slug),
  }));

  return [...pages, ...writings, ...writingsEn];
}
