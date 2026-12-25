import { renderOg, OG_SIZE } from "@/lib/og";

export const alt = "找到 Wonderland：靈糧山莊 2026 聖誕節的遊行與大螢幕影像｜小花貓咪叫 張正杰";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    slate: "PROJECT — WONDERLAND 2026",
    kicker: "PARADE · LED WALL · 2026.12",
    title: "找到 Wonderland",
    subtitle: "把大會堂變成一座遊樂園",
    footer: ["聖誕節導演", "大螢幕影像", "靈糧山莊 2026 聖誕節"],
    timecode: "TC 01:00:00:00",
  });
}
