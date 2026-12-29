import { Layers } from "lucide-react";
import type { BreadcrumbFixed } from "./breadcrumb";
import BlockText from "@/components/math/BlockText";
import { groupBySet } from "@/lib/export/groupBySet";
import { passageLabel } from "@/lib/questions/passageLabel";
import type { QuestionRow } from "@/lib/questions/query";
import type { QuestionResources } from "@/lib/links/questionResources";
import { PresentRegistry } from "@/components/present/PresentRegistry";
import PresentDeckButton from "@/components/present/PresentDeckButton";
import QuestionCard from "./QuestionCard";
import type { ItemStatAggregate } from "@/lib/itemStats/types";
import type { CardMark } from "@/lib/pyqs/chapterMarks";

type Props = {
  questions: QuestionRow[];
  /** 0-based offset of the first question on this page (e.g. (page - 1) * pageSize). */
  pageOffset: number;
  /** True when the viewer can edit questions (ADMIN or TEACHER per migration 0025) — surfaces the Edit link. */
  canEdit: boolean;
  supabaseUrl: string;
  /**
   * Pooled student performance per question. Staff only — the page does not
   * fetch it for anyone else. Absent for most questions by design.
   */
  itemStats?: Map<string, ItemStatAggregate>;
  /** question id -> the full past paper it came from (lib/questions/paperLinks);
   *  that question's source pill opens it. */
  paperLinks?: Map<string, string>;
  /** question id -> its own page (the question-page pilot, lib/questionPages); the card links it. */
  pageLinks?: Map<string, string>;
  /** Surface the exam name in each card's breadcrumb. Pass true when no exam filter is set. */
  includeExam: boolean;
  /** Levels every card on this page shares (the chapter on a chapter page, the
   *  filtered subject), so the card's path line does not repeat them. */
  breadcrumbFixed?: BreadcrumbFixed;
  /** The guide/notes backlinks per question id, resolved ON THE SERVER. A
   *  plain object so it can cross into a client component (a Map cannot). */
  resourcesById?: Record<string, QuestionResources>;
  /** Hide each card's Add to paper toggle (the notes drill panel, where no cart is on screen). */
  hideCart?: boolean;
  /** The notes page these cards sit on (the notes drill panel): Teach me the idea opens it when a card has no notes link of its own. */
  teachNotesHref?: string | null;
  /** The viewer's own answers by question id (a PYQs chapter page), read after load. */
  marks?: Map<string, CardMark>;
  /** The teacher site's cards (QuestionCard's `teacherSite`): no chips or links to www. */
  teacherSite?: boolean;
  /** Cards sit inside a box that frames them (a PYQs topic section): flush to it on a phone (QuestionCard's `flushOnPhone`). */
  flushOnPhone?: boolean;
  /** The page names the exam (a PYQs chapter): QuestionCard's `compactTag`. */
  compactTag?: boolean;
  /** A passage this page starts or ends in the middle of. */
  passageCut?: { previousPage: boolean; nextPage: boolean };
  /** One topic's questions (a PYQs chapter): a passage's other questions sit under other topics. */
  oneTopic?: boolean;
  /**
   * Where flashcards open from. "cards": the icon on each card. "top": one
   * button above the list (a PYQs topic, 2026-12-29). "none": neither, for the
   * same topic's questions still waiting under Show more. Staff keep the icon
   * on every card in all three.
   */
  deck?: "cards" | "top" | "none";
};

/**
 * The question list's layout, with NO lookup of its own: the guide/notes chips
 * arrive resolved in `resourcesById`.
 *
 * WHY THE SPLIT (2026-10-02). Resolving a chip means `questionResources` →
 * `subtopicSlugRegistry` → `lib/notes/chapters.ts`, which imports all 1,884
 * notes `_data` modules. On the server that is free; inside a client component
 * it ships the whole notes corpus to the browser — /formula/[slug] did exactly
 * that, 12.9 MB of JavaScript per page. A client component renders THIS view
 * with resources computed by its server page; `QuestionList` is the server
 * wrapper the other pages keep using. Guarded by
 * tests/client-bundle-notes-registry.test.ts.
 *
 * Lays out the per-page question list. Consecutive set siblings collapse
 * under a passage banner; standalone questions render as plain cards. The
 * banner shows the passage once; member cards hide their per-card Context
 * to avoid duplicating it.
 *
 * Indices stay sequential across groups (Q34 stays Q34 whether it's in a
 * set or not).
 */
export default function QuestionListView({
  questions,
  pageOffset,
  canEdit,
  supabaseUrl,
  includeExam,
  breadcrumbFixed,
  resourcesById,
  itemStats,
  paperLinks,
  pageLinks,
  hideCart = false,
  teachNotesHref = null,
  marks,
  teacherSite = false,
  flushOnPhone = false,
  compactTag = false,
  passageCut,
  oneTopic = false,
  deck = "cards",
}: Props) {
  const groups = groupBySet(questions);
  const idToIndex = new Map<string, number>();
  questions.forEach((q, i) => idToIndex.set(q.id, pageOffset + i + 1));

  return (
    // Wraps the page so the projection overlay can step through the whole
    // list; see PresentRegistry for why the cards register rather than receive.
    <PresentRegistry>
      {deck === "top" && questions.length > 0 && (
        <div className={flushOnPhone ? "max-sm:px-3" : undefined}>
          <PresentDeckButton supabaseUrl={supabaseUrl} surface="bank" />
        </div>
      )}
      {/* Flush to a framing box on a phone: one divider line between cards,
          not two borders with a gap (2026-12-24). */}
      <ul className={flushOnPhone ? "space-y-3 max-sm:space-y-0 max-sm:divide-y" : "space-y-3"}>
        {groups.map((group, gi) => renderGroup(group, gi))}
      </ul>
    </PresentRegistry>
  );

  function renderGroup(group: (typeof groups)[number], gi: number) {
    if (group.kind === "single") {
      return (
        <li key={`single-${group.question.id}`}>
          <QuestionCard
            question={group.question}
            index={idToIndex.get(group.question.id)!}
            canEdit={canEdit}
            supabaseUrl={supabaseUrl}
            includeExam={includeExam}
            breadcrumbFixed={breadcrumbFixed}
            resources={teacherSite ? undefined : resourcesById?.[group.question.id]}
            teachNotesHref={teachNotesHref}
            itemStats={itemStats?.get(group.question.id)}
            paperHref={teacherSite ? undefined : paperLinks?.get(group.question.id)}
            pageHref={pageLinks?.get(group.question.id)}
            hideCart={hideCart}
            mark={marks?.get(group.question.id) ?? null}
            teacherSite={teacherSite}
            flushOnPhone={flushOnPhone}
            compactTag={compactTag}
            flashcardsAbove={deck !== "cards"}
          />
        </li>
      );
    }
    return (
      <li key={`set-${group.setId}-${gi}`}>
        <SetBanner
          passage={group.passage}
          label={passageLabel(
            group.questions.map((q) => q.passage),
            {
              previousPage: gi === 0 && passageCut?.previousPage,
              nextPage: gi === groups.length - 1 && passageCut?.nextPage,
              otherTopics: oneTopic,
            }
          )}
          flushOnPhone={flushOnPhone}
        >
          <ul className={flushOnPhone ? "space-y-2 max-sm:space-y-0 max-sm:divide-y" : "space-y-2"}>
            {group.questions.map((q) => (
              <li key={q.id}>
                <QuestionCard
                  question={q}
                  index={idToIndex.get(q.id)!}
                  canEdit={canEdit}
                  supabaseUrl={supabaseUrl}
                  hideContext
                  includeExam={includeExam}
                  breadcrumbFixed={breadcrumbFixed}
                  resources={teacherSite ? undefined : resourcesById?.[q.id]}
                  teachNotesHref={teachNotesHref}
                  itemStats={itemStats?.get(q.id)}
                  paperHref={teacherSite ? undefined : paperLinks?.get(q.id)}
                  pageHref={pageLinks?.get(q.id)}
                  hideCart={hideCart}
                  mark={marks?.get(q.id) ?? null}
                  teacherSite={teacherSite}
                  flushOnPhone={flushOnPhone}
                  compactTag={compactTag}
                  flashcardsAbove={deck !== "cards"}
                />
              </li>
            ))}
          </ul>
        </SetBanner>
      </li>
    );
  }
}

function SetBanner({
  passage,
  label,
  children,
  flushOnPhone = false,
}: {
  passage: string;
  /** lib/questions/passageLabel. */
  label: string;
  children: React.ReactNode;
  /** Flush to the box around it on a phone, like its cards; the label and passage keep their inset. */
  flushOnPhone?: boolean;
}) {
  const inset = flushOnPhone ? "max-sm:px-3" : "";
  return (
    <div
      className={`rounded-xl border border-primary/30 bg-primary/[0.03] p-3 sm:p-4 ${
        flushOnPhone ? "max-sm:rounded-none max-sm:border-0 max-sm:px-0" : ""
      }`}
    >
      <div className={`mb-3 flex items-start gap-2 ${inset}`}>
        <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full border border-primary/30 bg-card px-2 py-0.5 text-[11px] font-medium text-primary">
          <Layers className="h-3 w-3" aria-hidden />
          {label}
        </span>
      </div>
      {passage && (
        <div className={`mb-3 font-serif text-sm italic leading-relaxed text-foreground/85 ${inset}`}>
          {/* BlockText, not KatexRenderer: a set's shared context is where
              "match the columns" tables live (61 sets bank-wide), and
              KatexRenderer prints a pipe-table as raw pipes. Contract pinned
              by tests/long-form-field-renderer-contract.test.ts. */}
          <BlockText text={passage} />
        </div>
      )}
      {children}
    </div>
  );
}
