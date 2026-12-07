import { renderOg, OG_SIZE } from "@/lib/og";

export const alt = "Video Podcast 製作與陪跑：開口講，慢慢講成你喜歡的樣子｜小花貓咪叫 張正杰";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    slate: "PROJECT — VIDEO PODCAST",
    kicker: "ON AIR · VIDEO PODCAST",
    title: "Video Podcast",
    subtitle: "開口講，慢慢講成你喜歡的樣子",
    footer: ["Mission On Air", "放學後 SHOW", "花卉一家四口的每一天"],
  });
}
