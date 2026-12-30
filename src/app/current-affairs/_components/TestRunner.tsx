"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { trackFunnel } from "@/lib/analytics/trackFunnel";
import { caText } from "@/lib/currentAffairs/caText";
import type { CaLang } from "@/lib/currentAffairs/month";
import { drawQuestions } from "@/lib/currentAffairs/draw";
import { cn } from "@/lib/utils";
import { saveScore } from "./scores";
import { tertiary } from "./shared";

export type TestQuestion = { id: string; week?: number; q: string; options: string[]; answer: number; why: string };

/** One question at a time: tap, see at once whether it was right and why, go on; then the score and what to read again. */
export default function TestRunner({ questions, testKey, back, lang, size }: { questions: TestQuestion[]; testKey: string; back: { href: string; label: string }; lang: CaLang; size: number }) {
  const t = caText(lang);
  const [set, setSet] = useState<TestQuestion[] | null>(null);
  const [key, setKey] = useState(testKey);
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const [local, setLocal] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  // The draw is random and the week is in the address, so both wait for the browser: the page stays cached.
  const begin = () => {
    const week = Number(new URLSearchParams(window.location.search).get("week")) || null;
    const pool = week ? questions.filter((q) => q.week === week) : questions;
    setKey(week ? `${testKey}:w${week}` : testKey);
    setSet(drawQuestions(pool, size));
    setAt(0);
    setPicks([]);
    setDone(false);
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(begin, []);
  useEffect(() => {
    if (at > 0 || done) heading.current?.focus();
  }, [at, done]);

  if (!set) return <div className="h-80 animate-pulse rounded-card border bg-card" aria-hidden />;
  if (set.length === 0) return <p className="text-body text-muted-foreground">{t.noQuestions} <Link href={back.href} className={tertiary}>{t.back(back.label)}</Link></p>;

  const score = set.filter((q, i) => picks[i] === q.answer).length;
  const finish = async () => {
    setDone(true);
    trackFunnel("current_affairs_test", { test: key, score, total: set.length });
    try {
      const where = await saveScore(key, { score, total: set.length });
      setLocal(where === "local");
      if (where === "account") toast.success(t.saved);
    } catch {
      toast.error(t.saveFailed);
    }
  };

  if (done) {
    const missed = set.filter((q, i) => picks[i] !== q.answer);
    return (
      <section>
        <h2 ref={heading} tabIndex={-1} className="text-section font-semibold outline-none">{t.result(score, set.length)}</h2>
        {local && <p className="mt-1"><Link href="/login" className={tertiary}>{t.signIn}</Link></p>}
        <h3 className="mb-3 mt-6 text-body font-semibold">{missed.length ? t.toRevise : t.allRight}</h3>
        {missed.length > 0 && (
          <ul className="divide-y rounded-card border bg-card">
            {missed.map((q) => (
              <li key={q.id} className="px-4 py-3.5">
                <p className="font-serif text-body">{q.q}</p>
                <p className="mt-1 text-ui font-semibold">{t.answerIs}: {q.options[q.answer]}</p>
                <p className="mt-1 font-serif text-body text-muted-foreground">{q.why}</p>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button variant="brand" className="h-12" asChild><Link href={back.href}>{t.back(back.label)}</Link></Button>
          <Button variant="outline" className="h-12" onClick={begin}>{t.again}</Button>
        </div>
      </section>
    );
  }

  const q = set[at];
  const pick = picks[at];
  const answered = pick !== undefined;
  const last = at === set.length - 1;
  return (
    <section>
      <p className="mb-2 text-ui text-muted-foreground tabular-nums">{t.qOf(at + 1, set.length)}</p>
      <div className="rounded-card border bg-card p-4 sm:p-6">
        <h2 ref={heading} tabIndex={-1} className="font-serif text-body outline-none sm:text-lg">{q.q}</h2>
        <div className="mt-4 space-y-2">
          {q.options.map((o, i) => {
            const right = answered && i === q.answer;
            const wrong = answered && i === pick && i !== q.answer;
            return (
              <button key={i} type="button" disabled={answered} onClick={() => setPicks((p) => { const n = [...p]; n[at] = i; return n; })}
                className={cn("flex min-h-12 w-full items-center gap-3 rounded-control border px-3 py-2.5 text-left font-serif text-body focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  !answered && "hover:bg-accent", right && "border-[hsl(var(--result-right))]", wrong && "border-[hsl(var(--result-wrong))]")}>
                <span className="font-sans text-ui font-semibold text-muted-foreground">{"ABCD"[i]}</span>
                <span className="flex-1">{o}</span>
                {right && <Check className="h-4 w-4 text-[hsl(var(--result-right))]" aria-label={t.right} />}
                {wrong && <X className="h-4 w-4 text-[hsl(var(--result-wrong))]" aria-label={t.wrong} />}
              </button>
            );
          })}
        </div>
        <div aria-live="polite">
          {answered && (
            <div className="mt-4">
              <p className={cn("text-ui font-semibold", pick === q.answer ? "text-[hsl(var(--result-right))]" : "text-[hsl(var(--result-wrong))]")}>{pick === q.answer ? t.right : t.wrong}</p>
              <p className="mt-1 font-serif text-body">{q.why}</p>
              <Button variant="brand" className="mt-4 h-12 w-full sm:w-auto sm:min-w-64" onClick={last ? finish : () => setAt(at + 1)}>{last ? t.finish : t.next}</Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
