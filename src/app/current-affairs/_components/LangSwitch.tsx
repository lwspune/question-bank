"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { trackFunnel } from "@/lib/analytics/trackFunnel";
import type { CaLang } from "@/lib/currentAffairs/month";

/** "English | मराठी": two links, as on the notes pages, so each language keeps its own address. */
export default function LangSwitch({ path, lang }: { path: string; lang: CaLang }) {
  const cls = "inline-flex min-h-10 items-center rounded-[calc(var(--radius)-2px)] px-4 text-ui font-semibold";
  return (
    <nav aria-label="Language / भाषा" className="inline-flex rounded-control border bg-card p-0.5">
      {([["en", "English", path], ["mr", "मराठी", `${path}/mr`]] as const).map(([l, name, href]) =>
        l === lang ? (
          <span key={l} lang={l} aria-current="page" className={cn(cls, "bg-brand text-brand-foreground")}>{name}</span>
        ) : (
          <Link key={l} href={href} hrefLang={l} lang={l} prefetch={false} onClick={() => trackFunnel("question_lang_switch", { lang: l, via: "current-affairs" })}
            className={cn(cls, "text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}>
            {name}
          </Link>
        ),
      )}
    </nav>
  );
}
