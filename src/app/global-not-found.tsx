import "./globals.css";
import type { Metadata } from "next";
import { NotFoundView } from "@/components/NotFoundView";

/* 有兩個 root layout（(zh)、(en)），沒有共同的 layout 可以組 404，所以用 global-not-found（next.config 開 experimental.globalNotFound） */
export const metadata: Metadata = {
  title: "404｜小花貓咪叫",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="zh-Hant" className="h-full antialiased">
      <body className="min-h-full font-sans">
        <NotFoundView lang="both" />
      </body>
    </html>
  );
}
