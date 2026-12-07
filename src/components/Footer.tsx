import { CONTACT, mailto } from "@/lib/site";
import { NAV, PAGES } from "@/lib/routes";

/* Footer 的頁面清單從 routes.ts 產生：作品／關於取 NAV 子項目，服務與寫作取 PAGES 的 footer 分組 */
const childrenOf = (label: string) => NAV.find((n) => n.label === label)?.children ?? [];

const columns: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  { title: "作品・關於", links: [...childrenOf("作品"), ...childrenOf("關於")] },
  {
    title: "服務",
    links: [
      { label: "服務與報價", href: "/#services" },
      ...PAGES.filter((p) => p.footer === "services").map((p) => ({ label: p.label, href: p.path })),
    ],
  },
  {
    title: "寫作・工具",
    links: [
      ...PAGES.filter((p) => p.footer === "writing").map((p) => ({ label: p.label, href: p.path })),
      { label: "RSS", href: "/rss.xml" },
    ],
  },
  {
    title: "聯絡",
    links: [
      { label: `LINE ${CONTACT.lineId}`, href: CONTACT.line, external: true },
      { label: "Email", href: mailto() },
      { label: "Instagram", href: CONTACT.instagram, external: true },
      { label: "YouTube", href: CONTACT.youtube, external: true },
      { label: "Threads", href: CONTACT.threads, external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border/30 px-6 pb-10 pt-16">
      <div className="mx-auto max-w-6xl">
        <nav aria-label="網站地圖" className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent-dim">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <a
                      href={l.href}
                      {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="text-[13px] text-muted transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border/30 pt-8 sm:flex-row">
          <p className="font-mono text-[10px] tracking-[0.12em] text-muted">
            FIN — &copy; {new Date().getFullYear()} 小花貓咪叫 ciaohuamiaumichiao
          </p>
          <p className="text-[11px] tracking-wider text-muted/70">導演・剪接・網站：張正杰</p>
          <a
            href="/en"
            hrefLang="en"
            lang="en"
            className="font-mono text-[10px] tracking-[0.12em] text-muted transition-colors hover:text-accent-dim"
          >
            English →
          </a>
        </div>
      </div>
    </footer>
  );
}
