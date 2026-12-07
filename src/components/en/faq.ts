import { CONTACT } from "@/lib/site";

/* 英文版 FAQ：頁面上看得到的問答與 FAQPage JSON-LD 共用同一份，改一處兩邊一起變。
   事實以中文首頁與 LinkedIn 為準，英文能力照正杰說的寫（書面專業、口說對話程度）。 */

export const EMAIL = CONTACT.email;
export const LINKEDIN = "https://www.linkedin.com/in/chengchieh-chang-0296aa35/";
/* 英文 showreel（YouTube 不公開，2026-11-25 上傳） */
export const REEL_ID = "euHnnKluS0Y";

export const enFaq: [string, string][] = [
  [
    "Who is Kimi Chang?",
    "Kimi Chang (張正杰, Cheng-Chieh Chang) is a Taipei-based director and producer with 15+ years in production: documentaries, brand films, 30+ music videos, weekly video podcasts and multi-platform live streaming. He runs UltraLight Studio (since 2008) and GENESIS131 Creative Inc.",
  ],
  [
    "What kind of roles is Kimi Chang open to?",
    "Remote roles as a Video Producer, Creative Director (video), Video Editor / Post-Production, or Live Stream and Event Producer. He is open to full-time employment through an employer of record, or contract work invoiced through his Taipei company.",
  ],
  [
    "How does he work with US teams across time zones?",
    "Async-first. Taiwan is 12 to 16 hours ahead of the US, so notes left at the end of a US workday land at the start of his, and the edit keeps moving overnight. He can join a few live calls a week on US time.",
  ],
  [
    "What tools and workflows does he use?",
    "Final Cut Pro for editing. He has built AI-assisted pipelines that batch-transcribe footage, align subtitles automatically and generate a pre-cut Final Cut Pro timeline (FCPXML), and uses generative tools such as Higgsfield for previs, B-roll and short-form variations. For live work: three-camera EFP switching and streaming to up to six platforms at once.",
  ],
  [
    "What languages does he work in?",
    "Mandarin is his first language. He works most precisely in written English (briefs, scripts, edit notes, documents); spoken English on calls is conversational.",
  ],
  [
    "What has he made recently?",
    "In 2026: a 60-minute documentary following House of Dream's 348 km walk across Taiwan, two weekly shows (Mission On Air and Afterschool SHOW), and live broadcasts for five city-wide events with zero dropped streams. In 2025 he directed the 145th-anniversary brand film for Mackay Memorial Hospital.",
  ],
  [
    "How can I contact him?",
    `Email ${EMAIL} or connect on LinkedIn. Send the brief, the timeline and a reference or two.`,
  ],
];
