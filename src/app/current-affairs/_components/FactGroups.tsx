"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { caText } from "@/lib/currentAffairs/caText";
import type { CaExamKey, CaLang } from "@/lib/currentAffairs/month";

export type FactView = { id: string; title: string; body: string; day: string; exams: CaExamKey[]; topic?: string; asked: { label: string; href: string }[] };
export type FactGroup = { id: string; title: string; facts: FactView[]; quiz?: { href: string; label: string } };

const KEY = "qb_ca_exam";

/** The month's facts, group by group, with the exam filter. Every fact is in the page's HTML; the filter only hides. */
export default function FactGroups({ groups, exams, lang }: { groups: FactGroup[]; exams: { key: CaExamKey; name: string }[]; lang: CaLang }) {
  const t = caText(lang);
  const [exam, setExam] = useState<CaExamKey | null>(null);
  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY);
      if (exams.some((e) => e.key === v)) setExam(v as CaExamKey);
    } catch {
      /* storage is off: every fact shows */
    }
  }, [exams]);
  const pick = (k: CaExamKey | null) => {
    setExam(k);
    try {
      if (k) localStorage.setItem(KEY, k);
      else localStorage.removeItem(KEY);
    } catch {
      /* not remembered */
    }
  };
  const shows = (f: FactView) => exam === null || f.exams.includes(exam);
  return (
    <>
      {exams.length > 0 && (
        <div role="group" aria-label={t.showFor} className="mb-6 flex flex-wrap gap-2">
          {[{ key: null, name: t.allExams }, ...exams].map((e) => (
            <button key={e.key ?? "all"} type="button" aria-pressed={exam === e.key} onClick={() => pick(e.key)}
              className={cn("min-h-11 rounded-full border bg-card px-4 text-ui text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", exam === e.key && "border-brand bg-accent font-semibold")}>
              {e.name}
            </button>
          ))}
        </div>
      )}
      {groups.map((g) => (
        <section key={g.id} id={g.id} className="mb-8 scroll-mt-24" hidden={!g.facts.some(shows)}>
          <h2 className="mb-3 text-section font-semibold">{g.title}</h2>
          <ul className="divide-y rounded-card border bg-card">
            {g.facts.map((f) => (
              <li key={f.id} className="px-4 py-3.5" hidden={!shows(f)}>
                <h3 className="text-body font-semibold">{f.title}</h3>
                <p className="mt-1 font-serif text-body">{f.body}</p>
                <p className="mt-1.5 text-caption text-muted-foreground">
                  {[f.day, f.topic].filter(Boolean).join(" · ")}
                  {f.asked.map((a) => (
                    <span key={a.label}>
                      {" · "}
                      {t.asked}{" "}
                      <Link href={a.href} prefetch={false} className="text-brand-accent underline-offset-2 hover:underline">{a.label}</Link>
                    </span>
                  ))}
                </p>
              </li>
            ))}
            {g.quiz && (
              <li>
                <Link href={g.quiz.href} prefetch={false} className="flex min-h-12 items-center justify-between gap-3 px-4 py-3 text-ui font-semibold text-brand-accent hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
                  <span>{g.quiz.label}</span>
                  <span>{t.start}</span>
                </Link>
              </li>
            )}
          </ul>
        </section>
      ))}
    </>
  );
}
