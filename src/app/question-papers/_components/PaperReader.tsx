"use client";

/**
 * One board past paper page's body (2026-10-09): the paper as printed, set by
 * set, section by section, with each question's marks, "OR" between the two
 * halves of a choice, and a case study's passage printed once.
 *
 * Answers are attempt-first and spend the same free answers as /board
 * (useBoardReveal), the owner's call: paper pages are not a way round the
 * sign-in prompt.
 *
 * Sets are tabs held in React STATE, not a search param: useSearchParams would
 * bail this cached page out of static rendering. Every set stays mounted (the
 * others hidden) so its questions are in the HTML for search engines.
 */
import { useMemo, useState, type ReactNode } from "react";
import BoardPassage from "@/app/board/BoardPassage";
import BoardLangSwitch from "@/app/board/BoardLangSwitch";
import { PresentRegistry } from "@/components/present/PresentRegistry";
import { fromBoardQuestion } from "@/lib/present/viewModel";
import { cn } from "@/lib/utils";
import type { BoardQuestion } from "@/lib/board/query";
import type { PaperViewItem } from "@/lib/questionPapers/listing";
import BoardQuestionItem from "@/app/board/BoardQuestionItem";
import { useBoardReveal } from "@/app/board/useBoardReveal";
import PaperDownload from "@/app/mock/_components/PaperDownload";
import type { PassOfferLead } from "@/lib/billing/passOfferLead";
import AnswerSheetUpload from "./AnswerSheetUpload";
import { QuestionLangDefaultProvider, QuestionLangPinProvider } from "@/lib/i18n/QuestionLangDefault";
import type { PrintedLang } from "@/lib/i18n/bilingual";
import PaperLangLink, { type PaperLangLinkProps } from "./PaperLangLink";
import { examDefaultLang, getExamByName } from "@/lib/exam/examContext";
import { paperSectionId, paperSectionLinks, type SectionLink } from "@/lib/questionPapers/paperNav";

export type PaperSet = {
  slug: string;
  setNumber: number | null;
  paperCode: string | null;
  title: string;
  sections: { key: string; title: string; note: string }[];
  /** Null when a question has gone since the paper was built. */
  items: PaperViewItem[] | null;
};

export default function PaperReader({
  sets,
  examName,
  examSlug,
  supabaseUrl,
  offer = null,
  pinnedLang = null,
  langLink = null,
  orLabel = "OR",
  jumpToLabel = "Jump to",
  sectionsLabel = "Sections",
  nextStep = null,
}: {
  sets: PaperSet[];
  /** The DB exams.name, for the free-answer meter. */
  examName: string;
  /** The exam's URL slug ("cbse-12"): a download names its paper by it. */
  examSlug: string;
  supabaseUrl: string;
  /** What the subject's student is missing, for the pass offer (2026-10-14). */
  offer?: PassOfferLead | null;
  /**
   * A one-language URL (`<paper>/en`, `<paper>/mr`, 2026-12-06): every question
   * reads in this language and the in-page switch is not shown, because the
   * URL is the choice. Null = the paper's own URL, with its switch.
   */
  pinnedLang?: PrintedLang | null;
  /** The link to this paper in its other language, when it has one. */
  langLink?: PaperLangLinkProps | null;
  /** The word printed between the two halves of a choice ("किंवा" on a Marathi page). */
  orLabel?: string;
  /** The row of section links on a phone, in the page's language. */
  jumpToLabel?: string;
  /** The desktop side column's section list heading. */
  sectionsLabel?: string;
  /** The end-of-paper card (PaperNextStep), rendered on the server. */
  nextStep?: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const byId = useMemo(() => {
    const m = new Map<string, BoardQuestion>();
    for (const s of sets) for (const it of s.items ?? []) m.set(it.question.id, it.question);
    return m;
  }, [sets]);
  const { revealed, blocked, picks, lock, toggleOne, pickOne } = useBoardReveal(
    examName,
    sets[0]?.title ?? "Past paper",
    byId
  );

  return (
    <QuestionLangDefaultProvider value={examDefaultLang(getExamByName(examName))}>
    <QuestionLangPinProvider value={pinnedLang}>
    {/* Desktop: the paper at reading width, Download and the sections beside it (2026-12-24). */}
    <div className="lg:grid lg:grid-cols-[minmax(0,48rem)_18rem] lg:justify-between lg:gap-10">
    <div className="min-w-0">
    <div className="space-y-6">
      {langLink ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <PaperLangLink {...langLink} />
          {!pinnedLang && <BoardLangSwitch questions={byId.values()} />}
        </div>
      ) : (
        !pinnedLang && <BoardLangSwitch questions={byId.values()} />
      )}
      {sets.length > 1 && (
        <div role="tablist" aria-label="Sets of this paper" className="flex flex-wrap gap-2">
          {sets.map((s, i) => (
            <button
              key={s.slug}
              type="button"
              role="tab"
              id={`tab-${s.slug}`}
              aria-selected={active === i}
              aria-controls={`set-${s.slug}`}
              onClick={() => setActive(i)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                active === i
                  ? "border-brand bg-brand text-white"
                  : "bg-card text-foreground hover:border-brand-accent/60 hover:bg-accent"
              )}
            >
              Set {s.setNumber ?? i + 1}
              {s.paperCode && <span className="ml-1.5 font-normal opacity-80">{s.paperCode}</span>}
            </button>
          ))}
        </div>
      )}

      {sets.map((s, i) => (
        <div
          key={s.slug}
          id={`set-${s.slug}`}
          role={sets.length > 1 ? "tabpanel" : undefined}
          aria-labelledby={sets.length > 1 ? `tab-${s.slug}` : undefined}
          hidden={active !== i}
        >
          {s.items === null ? (
            <p className="rounded-lg border border-dashed bg-muted/20 px-4 py-8 text-center text-sm text-muted-foreground">
              This set is not available right now. Please try another set.
            </p>
          ) : (
            // One registry per set: classroom projection walks one paper, not into the next.
            <PresentRegistry>
              <div className="mb-6 space-y-3">
                {/* On a desktop Download sits in the side column instead. */}
                <div className="lg:hidden">
                  <PaperDownload slug={s.slug} paperTitle={s.title} boardPaper={{ exam: examSlug }} offer={offer} />
                </div>
                <AnswerSheetUpload examSlug={examSlug} paperSlug={s.slug} paperTitle={s.title} />
              </div>
              <SectionJumpRow links={paperSectionLinks(s.slug, s.sections, s.items)} label={jumpToLabel} />
              <PaperSections
                set={s}
                examName={examName}
                items={s.items}
                supabaseUrl={supabaseUrl}
                revealed={revealed}
                blocked={blocked}
                lock={lock}
                picks={picks}
                onToggleReveal={toggleOne}
                onPick={pickOne}
                orLabel={orLabel}
              />
            </PresentRegistry>
          )}
        </div>
      ))}
    </div>
    {nextStep}
    </div>
    <PaperAside
      set={sets[active] ?? null}
      examSlug={examSlug}
      offer={offer}
      sectionsLabel={sectionsLabel}
    />
    </div>
    </QuestionLangPinProvider>
    </QuestionLangDefaultProvider>
  );
}

function PaperSections({
  set,
  examName,
  items,
  supabaseUrl,
  revealed,
  blocked,
  lock,
  picks,
  onToggleReveal,
  onPick,
  orLabel,
}: {
  set: PaperSet;
  /** The DB exam name, for a flashcard wall's attribution. */
  examName: string;
  items: PaperViewItem[];
  supabaseUrl: string;
  revealed: Set<string>;
  blocked: Set<string>;
  lock: ReturnType<typeof useBoardReveal>["lock"];
  picks: Map<string, string>;
  onToggleReveal: (id: string) => void;
  onPick: (id: string, label: string) => void;
  orLabel: string;
}) {
  const noteOf = new Map(set.sections.map((sec) => [sec.key, sec]));
  const sectionKeys = [...new Set(items.map((it) => it.section))];
  // "Tap an option to check your answer." once, under the first question it
  // applies to, not under every one (UI audit 2026-12-23).
  const firstTappable = items.find((it) => it.question.format === "mcq" && it.question.options.length > 0)?.question.id;

  return (
    <div className="space-y-8">
      {sectionKeys.map((key) => {
        const sec = noteOf.get(key);
        const mine = items.filter((it) => it.section === key);
        return (
          <section key={key} aria-labelledby={paperSectionId(set.slug, key)} className="space-y-3">
            <div className="border-b-2 border-brand-accent/30 pb-1.5">
              <h2 id={paperSectionId(set.slug, key)} className="scroll-mt-20 text-lg font-semibold tracking-tight text-foreground">
                {sec?.title ?? `Section ${key}`}
              </h2>
              {sec?.note && <p className="text-xs text-muted-foreground">{sec.note}</p>}
            </div>
            <ol className="space-y-3">
              {mine.map((it, idx) => {
                const prev = mine[idx - 1];
                // A passage (case study, or shared directions) prints once, above
                // the first question that carries it.
                const showContext = !!it.question.context && it.question.context !== prev?.question.context;
                const q = it.question;
                return (
                  <li key={it.position}>
                    {it.orBefore && (
                      <p className="my-2 text-center text-xs font-bold uppercase tracking-widest text-muted-foreground">
                        {orLabel}
                      </p>
                    )}
                    {showContext && (
                      <div className="mb-2 rounded-md border-l-2 border-brand-accent/40 bg-muted/30 px-3 py-2 font-serif text-sm text-muted-foreground">
                        <BoardPassage q={q} />
                      </div>
                    )}
                    <BoardQuestionItem
                      q={q}
                      supabaseUrl={supabaseUrl}
                      present={fromBoardQuestion(q, { chapter: set.title, sectionLabel: sec?.title ?? null, examName })}
                      order={it.position}
                      revealed={revealed.has(q.id)}
                      blocked={blocked.has(q.id)}
                      lockedLink={lock.isLocked(q.id) ? lock.link : null}
                      onToggleReveal={() => onToggleReveal(q.id)}
                      pick={picks.get(q.id) ?? null}
                      onPick={(label) => onPick(q.id, label)}
                      // A part's marks are its question's, shown once above.
                      marks={it.marks != null ? { kind: "whole", marks: it.marks } : undefined}
                      tapHint={q.id === firstTappable}
                    />
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}

const SECTION_CHIP =
  "inline-flex min-h-11 items-center rounded-control border bg-card px-3 text-ui font-medium text-foreground transition-colors hover:border-brand-accent/60 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

/** A phone's way to a section (2026-12-24); a desktop has the side column. */
function SectionJumpRow({ links, label }: { links: SectionLink[]; label: string }) {
  if (links.length < 2) return null;
  return (
    <nav aria-label={label} className="mb-6 lg:hidden">
      <p className="mb-1.5 text-caption font-medium text-muted-foreground">{label}</p>
      {/* One row that scrolls sideways, so a fourth section does not push the paper down. */}
      <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6">
        {links.map((l) => (
          <li key={l.id} className="shrink-0">
            <a href={`#${l.id}`} className={SECTION_CHIP}>
              {l.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * The desktop side column (2026-12-24): the active set's Download and its
 * sections with their marks, in view while the paper scrolls.
 */
function PaperAside({
  set,
  examSlug,
  offer,
  sectionsLabel,
}: {
  set: PaperSet | null;
  examSlug: string;
  offer: PassOfferLead | null;
  sectionsLabel: string;
}) {
  if (!set || set.items === null) return null;
  const links = paperSectionLinks(set.slug, set.sections, set.items);
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-20 space-y-4">
        <PaperDownload key={set.slug} slug={set.slug} paperTitle={set.title} boardPaper={{ exam: examSlug }} offer={offer} />
        {links.length > 1 && (
          <nav aria-label={sectionsLabel} className="rounded-card border bg-card p-4">
            <p className="text-ui font-semibold text-foreground">{sectionsLabel}</p>
            <ul className="mt-2 space-y-1">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className="block rounded-control px-2 py-1.5 transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="block text-ui font-medium text-foreground">{l.title}</span>
                    {l.note && <span className="block text-caption text-muted-foreground">{l.note}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </aside>
  );
}
