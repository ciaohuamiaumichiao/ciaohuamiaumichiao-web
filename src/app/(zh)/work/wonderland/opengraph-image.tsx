import fs from "node:fs";
import path from "node:path";

/* 這頁的分享圖用大螢幕主畫面，不用全站的文字模板；直接回 JPG，檔案小，各家通訊軟體都讀得到 */
export const alt = "找到 Wonderland 的大螢幕畫面：夕陽下的遊樂園廣場，挪亞、小紅帽和紅心皇后站在城堡前｜聖誕節導演・大螢幕影像 張正杰（小花）";
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

export default function Image() {
  const file = path.join(process.cwd(), "src/app/(zh)/work/wonderland/og-card.jpg");
  return new Response(new Uint8Array(fs.readFileSync(file)), { headers: { "Content-Type": contentType } });
}
