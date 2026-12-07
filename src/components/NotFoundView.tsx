/* 404 畫面：global-not-found（沒有對應路由）與各語言區的 not-found（文章不存在）共用 */
export function NotFoundView({ lang }: { lang: "zh" | "en" | "both" }) {
  const zh = lang !== "en";
  const en = lang !== "zh";
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-[10px] tracking-[0.2em] text-live">● NO SIGNAL — 404</p>
      {zh && <h1 className="mt-6 text-3xl tracking-tight sm:text-4xl">這一頁沒有訊號</h1>}
      {en && (
        <p className={zh ? "mt-3 font-mono text-[11px] tracking-[0.12em] text-muted" : "mt-6 text-3xl tracking-tight sm:text-4xl"}>
          This page could not be found.
        </p>
      )}
      {zh && <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">網址可能打錯了，或是這篇已經搬家。回首頁找找看吧。</p>}
      <div className="mt-10 flex gap-4">
        {zh && (
          <a href="/" className="border border-accent/40 px-6 py-2.5 font-mono text-[10px] tracking-[0.15em] text-accent hover:bg-accent/5">
            回首頁
          </a>
        )}
        {en && (
          <a href="/en" lang="en" className="border border-border px-6 py-2.5 font-mono text-[10px] tracking-[0.15em] text-muted hover:text-foreground">
            English home
          </a>
        )}
      </div>
    </main>
  );
}
