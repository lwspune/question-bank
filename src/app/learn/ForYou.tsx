"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackFunnel } from "@/lib/analytics/trackFunnel";
import { readExamSlugFromCookieString } from "@/lib/exam/examNav";
import type { ForYou as ForYouData } from "@/lib/learn/forYou";
import { courseHref } from "@/lib/learn/links";
import { SUBJECT_NAMES } from "@/lib/learn/subjects";

/** One exam's courses, from the hub's own groups (passed down so a guest's card needs no read). */
export type ForYouExam = { exam: string; name: string; courses: { slug: string; subject: string }[] };

type Lead = "fix" | "continue" | "start" | "review" | "courses" | "guest";
type Kind = "fix" | "fix_more" | "continue" | "review" | "start" | "course" | "signin";

type State =
  | { kind: "loading" }
  | { kind: "none" }
  | { kind: "guest"; exam: ForYouExam }
  | { kind: "student"; exams: ForYouExam[]; data: ForYouData };

/**
 * /learn's "For you" block (growth registry "learn-for-you", 2026-12-24). The hub is cached and the
 * same for everyone, so the block fills in after it loads: a signed-in student's chapters to fix,
 * the lesson to continue, reviews due and their exam's courses (/api/learn/for-you, built in
 * lib/learn/forYou); a guest with an exam cookie gets that exam's courses and one line on what
 * signing in adds. Anyone else sees nothing, and the course list below is unchanged for everyone.
 * One filled button at most (DESIGN_SPEC rule 1): the main row's.
 */
export default function ForYou({ groups }: { groups: ForYouExam[] }) {
  const [state, setState] = useState<State>({ kind: "loading" });

  useEffect(() => {
    let active = true;
    const byExam = new Map(groups.map((g) => [g.exam, g]));
    fetch("/api/learn/for-you")
      .then(async (res) => {
        if (!active) return;
        if (res.status === 401) {
          const exam = byExam.get(readExamSlugFromCookieString(document.cookie) ?? "");
          return setState(exam ? { kind: "guest", exam } : { kind: "none" });
        }
        const body = await res.json();
        if (!body.ok) throw new Error(body.error);
        const exams = (body.data.exams as string[]).flatMap((e) => byExam.get(e) ?? []);
        setState(exams.length > 0 ? { kind: "student", exams, data: body.data as ForYouData } : { kind: "none" });
      })
      .catch((e) => {
        console.error("learn: loading For you failed", e);
        if (active) setState({ kind: "none" });
      });
    return () => {
      active = false;
    };
  }, [groups]);

  const lead: Lead | null =
    state.kind === "guest"
      ? "guest"
      : state.kind === "student"
        ? state.data.fix.length > 0
          ? "fix"
          : state.data.next
            ? "continue"
            : state.data.start
              ? "start"
              : state.data.due > 0
                ? "review"
                : "courses"
        : null;

  // Once per page view, when the block first has something to show.
  const sent = useRef(false);
  useEffect(() => {
    if (!lead || sent.current) return;
    sent.current = true;
    trackFunnel("learn_for_you_shown", { lead });
  }, [lead]);

  if (state.kind === "loading" || state.kind === "none" || !lead) return null;
  const tap = (kind: Kind) => () => trackFunnel("learn_for_you_click", { kind, lead });

  if (state.kind === "guest") {
    return (
      <section aria-label="Your exam's courses" className="mb-8">
        <div className="overflow-hidden rounded-xl border bg-card">
          <ExamRow exam={state.exam} onTap={tap("course")} />
          <div className="flex items-center gap-4 border-t p-4">
            <p className="min-w-0 flex-1 text-sm text-muted-foreground">Sign in and Learn picks lessons from the questions you get wrong.</p>
            <TertiaryLink href={`/login?next=${encodeURIComponent("/learn")}`} onClick={tap("signin")}>
              Sign in
            </TertiaryLink>
          </div>
        </div>
      </section>
    );
  }

  const { data, exams } = state;
  const [mainFix, ...moreFix] = data.fix;
  return (
    <section aria-labelledby="learn-for-you" className="mb-8">
      <h2 id="learn-for-you" className="mb-3 text-xl font-semibold text-foreground">
        For you
      </h2>
      <div className="divide-y overflow-hidden rounded-xl border bg-card">
        {lead === "fix" && mainFix && (
          <MainRow
            caption="Fix your mistakes"
            title={mainFix.title}
            text={`You have ${mainFix.misses} ${mainFix.misses === 1 ? "question" : "questions"} in ${mainFix.title} still wrong from your practice and tests. These lessons teach the ideas behind them.`}
            href={mainFix.href}
            action={`Start ${mainFix.title}`}
            onTap={tap("fix")}
          />
        )}
        {moreFix.map((f) => (
          <Row key={f.href} title={f.title} meta={`${f.subject} · ${f.misses} still wrong`}>
            <TertiaryLink href={f.href} onClick={tap("fix_more")} label={`${f.title} lessons`}>
              Lessons
            </TertiaryLink>
          </Row>
        ))}
        {data.next &&
          (lead === "continue" ? (
            <MainRow
              caption="Continue"
              title={data.next.title}
              text={`${data.next.subject}, ${data.next.chapterTitle}: ${data.next.mastered} of ${data.next.total} concepts mastered.`}
              href={data.next.href}
              action="Continue"
              onTap={tap("continue")}
            />
          ) : (
            <Row caption="Continue" title={data.next.title} meta={`${data.next.chapterTitle} · ${data.next.mastered} of ${data.next.total} concepts mastered`}>
              <Button asChild variant="outline" className="min-h-11 shrink-0">
                <Link href={data.next.href} onClick={tap("continue")} aria-label={`Continue ${data.next.title}`}>
                  Continue
                </Link>
              </Button>
            </Row>
          ))}
        {data.start && (
          <MainRow
            caption="Start here"
            title={data.start.chapterTitle}
            text={`Your next lesson in ${data.start.subject} is ${data.start.title}: a short lesson, then questions until you have it.`}
            href={data.start.href}
            action="Start the lesson"
            onTap={tap("start")}
          />
        )}
        {data.due > 0 && (
          <Row title={`${data.due} ${data.due === 1 ? "review" : "reviews"} due today`} meta="Concepts you mastered, checked again so they stay">
            <TertiaryLink href="/learn/review" onClick={tap("review")}>
              Review
            </TertiaryLink>
          </Row>
        )}
        {exams.map((e) => (
          <ExamRow key={e.exam} exam={e} onTap={tap("course")} />
        ))}
      </div>
    </section>
  );
}

function MainRow({ caption, title, text, href, action, onTap }: { caption: string; title: string; text: string; href: string; action: string; onTap: () => void }) {
  return (
    <div className="p-4 sm:flex sm:items-center sm:gap-6">
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{caption}</p>
        <p className="mt-1 text-base font-semibold text-foreground">{title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{text}</p>
      </div>
      <Button asChild variant="brand" className="mt-3 min-h-11 w-full sm:mt-0 sm:w-auto sm:shrink-0">
        <Link href={href} onClick={onTap}>
          {action}
        </Link>
      </Button>
    </div>
  );
}

function Row({ caption, title, meta, children }: { caption?: string; title: string; meta: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 p-4">
      <div className="min-w-0 flex-1">
        {caption && <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{caption}</p>}
        <p className={caption ? "mt-1 text-base font-semibold text-foreground" : "text-base font-semibold text-foreground"}>{title}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{meta}</p>
      </div>
      {children}
    </div>
  );
}

function ExamRow({ exam, onTap }: { exam: ForYouExam; onTap: () => void }) {
  return (
    <div className="p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Your exam: {exam.name}</p>
      <div className="mt-0.5 flex flex-wrap gap-x-5">
        {exam.courses.map((c) => (
          <TertiaryLink key={c.slug} href={courseHref(c.slug)} onClick={onTap} label={`${exam.name} ${SUBJECT_NAMES[c.subject] ?? c.subject}`}>
            {SUBJECT_NAMES[c.subject] ?? c.subject}
          </TertiaryLink>
        ))}
      </div>
    </div>
  );
}

function TertiaryLink({ href, onClick, label, children }: { href: string; onClick: () => void; label?: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label={label}
      className="inline-flex min-h-11 shrink-0 items-center gap-0.5 whitespace-nowrap rounded text-sm font-semibold text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {children}
      <ChevronRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}
