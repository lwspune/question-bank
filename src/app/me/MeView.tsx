import Link from "next/link";
import { CalendarClock, Check, EyeOff } from "lucide-react";
import FeedbackCards from "./FeedbackCards";
import TodayCard from "./TodayCard";
import SyllabusCard from "./SyllabusCard";
import NotStartedList from "@/components/me/NotStartedList";
import NoticedCard from "./NoticedCard";
import BackToBasicsCard from "./BackToBasicsCard";
import type { BackChapter } from "@/lib/basics/back";
import type { NoticedLine } from "@/lib/me/noticed";
import StartNext from "./StartNext";
import StudyCard from "./StudyCard";
import type { HomeStudy } from "@/lib/study/core";
import ContinueCard from "./ContinueCard";
import HomeReminder from "./HomeReminder";
import MeWhatsappAsk from "./MeWhatsappAsk";
import { homeRowAsk } from "@/lib/profile/whatsapp";
import StageNudge from "./StageNudge";
import ResultCheckCard from "./ResultCheckCard";
import StudyTimeCard from "./StudyTimeCard";
import AnswerCheckCard from "./AnswerCheckCard";
import ScoreCalcPromo from "@/components/ScoreCalcPromo";
import { promotedCalculator } from "@/lib/scoreCalc/score";
import type { MeData } from "@/lib/me/load";
import type { Pulse } from "@/lib/pulse/cache";
import { isWaiting, type StudentAssignmentView } from "@/lib/assignments/core";
import StudentWorkList from "@/components/homework/StudentWorkList";
import { checkQuestion, sharePhrase, yesLabel } from "@/lib/results/check";
import { mockCatalogueHref } from "@/lib/exam/examLinks";
import { STAGE_LABELS } from "@/lib/profile/onboarding";
import { homeReminderAsk } from "@/lib/profile/push";
import { cn } from "@/lib/utils";
import MeHeader, { type MeTab } from "@/components/me/MeHeader";
import { VaultPointsCard } from "@/components/billing/useFixPoints";
import InviteFriendCard from "@/components/referrals/InviteFriendCard";
import CreatorJoinCard from "@/components/referrals/CreatorJoinCard";

/**
 * The body of /me, shared by the student's own /me and the staff view of a
 * student's /me (/dashboard/students/[id]/me, 2026-11-07), so the two cannot
 * drift apart.
 *
 * `viewAs` is the staff view. It changes three things and nothing else:
 *  - the pulse cards get the STUDENT's pulse, built on the server (left to
 *    fetch, they would show the viewer's own numbers);
 *  - every control that saves (goal, name, exam pick, reminder, result answer,
 *    feedback) becomes a grey note saying what the student sees there, so a
 *    click can never save as the student;
 *  - Home links none of the student's own records since 2026-11-08 (Recent
 *    mocks moved to the Progress tab), so no link needs a staff twin.
 */
export type ViewAs = { studentId: string; pulse: Pulse };

export default function MeView({
  data,
  vapidKey,
  viewAs,
  tab = "home",
  initialPulse,
  noticed = [],
  back = [],
  study = null,
}: {
  data: MeData;
  vapidKey: string;
  viewAs?: ViewAs;
  /** The open tab in the header's strip; the staff view shows none. */
  tab?: MeTab;
  /** The student's own Home: the pulse built with the page (2026-11-08), so
   *  the cards' numbers are in its HTML. Null when that read failed: the
   *  cards then fetch it, as before. */
  initialPulse?: Pulse | null;
  /** The student's own Home: "What V noticed" lines, read with the page. */
  noticed?: NoticedLine[];
  /** The student's own Home: the Back to basics list, read with the page. */
  back?: BackChapter[];
  /** The student's own Home: Study with V, read with the page; null shows the next chapters. */
  study?: HomeStudy | null;
}) {
  const staff = !!viewAs;
  const now = new Date();
  // The newest place is the Today card's Continue; the card below lists the rest.
  const alsoRecent = data.continueItems.slice(1);
  const syllabus = data.syllabus && data.syllabus.rows.length > 0 ? data.syllabus : null;
  const nextIn = data.nextIn ?? null;

  return (
    <>
      {/* Greeting, exams (the focus switch for a two-exam student) and the
          Home · Performance · Account tabs: shared with the other two pages. */}
      <MeHeader data={data} active={staff ? undefined : tab} readOnly={staff} />

      {data.resultCheck &&
        (staff ? (
          <HiddenNote>Here they see the question &ldquo;{checkQuestion(data.resultCheck)}&rdquo;</HiddenNote>
        ) : (
          <ResultCheckCard
            announcementId={data.resultCheck.id}
            question={checkQuestion(data.resultCheck)}
            yesLabel={yesLabel(data.resultCheck)}
            sharePhrase={sharePhrase(data.resultCheck)}
            suggestedName={data.suggestedName}
            practiseHref={mockCatalogueHref(data.resultCheck.examSlug)}
          />
        ))}

      {data.showStageNudge &&
        data.stage &&
        (staff ? (
          <HiddenNote>
            Here they see &ldquo;Still in {STAGE_LABELS[data.stage]}? Update your stage&rdquo;, unless they closed it
            on their device.
          </HiddenNote>
        ) : (
          <StageNudge stageLabel={STAGE_LABELS[data.stage]} year={now.getFullYear()} />
        ))}

      {/* The score calculator for their exam, between its paper and its result
          (2026-11-29: Homi Bhabha Class 9 students, until 31 Jan 2027). */}
      {promotedCalculator(
        data.examLinks.map((l) => l.slug),
        now,
      ) &&
        (staff ? (
          <HiddenNote>Here they see a card to the score calculator for their exam.</HiddenNote>
        ) : (
          <ScoreCalcPromo examSlugs={data.examLinks.map((l) => l.slug)} />
        ))}

      {/* ONE brand card with ONE lead action (2026-10-05). It replaced the
          continue card, the welcome card and the week strip, which put three
          full-width blue buttons on a phone before any progress. */}
      <TodayCard
        resume={data.resume}
        cont={data.cont}
        mockHref={data.mockHref}
        pulse={viewAs?.pulse}
        initialPulse={initialPulse}
        readOnly={staff}
        hasSyllabus={syllabus !== null}
      />

      {/* Work a teacher has set, with its deadline (ENGAGEMENT_SPEC.md C1, 0396):
          above the asks below, since it is due. Only when there is some. */}
      {data.assigned.length > 0 && <DueList items={data.assigned} />}

      {/* Back to basics (2026-12-30, 0398, lib/basics/back): ideas missed in quick
          questions, before anything new. Nothing here until one is missed. */}
      {staff ? (
        <HiddenNote>Here they may see Back to basics: the ideas they missed in quick questions, by chapter.</HiddenNote>
      ) : (
        <BackToBasicsCard chapters={back} />
      )}

      {/* What to start next: the not-started chapters of the subject they are
          studying (2026-12-30, the Map's own list), or, with no subject yet or
          none left in it, the exam's highest-value chapters. Study with V (0401)
          takes this place for a student it has a lesson for. */}
      {staff && <HiddenNote>Here they may see Study with V, a guided lesson on their weakest chapter, in place of the list below.</HiddenNote>}
      {study ? (
        <StudyCard study={study} />
      ) : nextIn ? (
        <NotStartedList
          chapters={nextIn.chapters}
          exam={nextIn.exam}
          subject={nextIn.subject}
          title={`Next in ${nextIn.subject}`}
          place={data.examLinks.length > 1 ? nextIn.examLabel : undefined}
          from={staff ? undefined : "home"}
        />
      ) : (
        <StartNext chapters={data.startNext ?? []} from={staff ? undefined : "home"} />
      )}

      {syllabus && (
        <SyllabusCard syllabus={syllabus} pulse={viewAs?.pulse} initialPulse={initialPulse} readOnly={staff} />
      )}

      {/* Study time (2026-11-21): today and the last 7 days, by chapter, and
          beside the paper. Null under 15 minutes in the week. */}
      {data.study && <StudyTimeCard card={data.study.card} exam={data.study.exam} readOnly={staff} />}

      {/* Answer-sheet checking (2026-12-04): a board student who has never
          sent a sheet is pointed at their exam's past papers. A link only, so
          the staff view shows it as the student sees it. */}
      {data.answerCheck && <AnswerCheckCard exam={data.answerCheck} />}

      {/* One ask row (homeRowAsk, 2026-12-08): the WhatsApp ask until it is
          answered, then the push reminder, which itself shows only while
          mistakes are waiting and until it is answered (2026-10-05). */}
      {viewAs ? (
        (() => {
          const row = homeRowAsk(data.whatsappAsk, homeReminderAsk({ pushPromptedAt: data.pushPromptedAt }, viewAs.pulse.due));
          if (row === "whatsapp") return <HiddenNote>Here they see the one-time ask to get reminders on WhatsApp.</HiddenNote>;
          if (row === "push") return <HiddenNote>Here they see the ask to turn on reminders when mistakes are due.</HiddenNote>;
          return null;
        })()
      ) : data.whatsappAsk !== "none" && homeRowAsk(data.whatsappAsk, false) === "whatsapp" ? (
        <MeWhatsappAsk ask={data.whatsappAsk} />
      ) : (
        <HomeReminder vapidKey={vapidKey} pushPromptedAt={data.pushPromptedAt} initialPulse={initialPulse} />
      )}

      {/* What V noticed about you (2026-12-22, lib/me/noticed): read with the
          student's own login, so the staff view says what is here instead. */}
      {staff ? (
        <HiddenNote>Here they may see What V noticed about them: a slip V named in their working, and chapters where they fixed past mistakes.</HiddenNote>
      ) : (
        <NoticedCard lines={noticed} />
      )}

      {/* Home keeps things to DO (2026-11-08): the number tiles and Recent
          mocks moved to the Progress tab (Papers you sat). */}
      {alsoRecent.length > 0 ? (
        <ContinueCard items={alsoRecent} notesHref={data.notesHref} />
      ) : (
        <AlsoHere mockHref={data.mockHref} notesHref={data.notesHref} />
      )}

      {/* Vault Points (owner, 2026-11-09): what fixing those mistakes is
          worth. Read by the browser for the signed-in viewer, so the staff
          view says what is here instead (it would show the VIEWER's points). */}
      {/* With Invite a friend below, one box on a phone (UI audit wave 3): the
          second row loses its top border and rounded top. Either card can be
          absent (intl, or before its read lands), so the joins key on order,
          and an empty wrapper takes no space. */}
      <div className="empty:hidden sm:space-y-8 max-sm:[&>*+*]:rounded-t-none max-sm:[&>*+*]:border-t-0 max-sm:[&>*:not(:last-child)]:rounded-b-none">
        {staff ? <HiddenNote>Here they see their Vault Points and what they are worth.</HiddenNote> : <VaultPointsCard />}

        {/* Invite a friend (referrals, 0249): their link, made on tap, and what
            it has earned. Read for the signed-in viewer, so not in the staff view. */}
        {staff ? <HiddenNote>Here they get their invite link and see the friends it brought.</HiddenNote> : <InviteFriendCard />}
      </div>

      {/* Join the creator program (0319): graduates only, the API decides. */}
      {staff ? (
        <HiddenNote>A graduate who is not a creator yet sees the ask to join the creator program here.</HiddenNote>
      ) : (
        <CreatorJoinCard />
      )}

      {staff ? (
        <HiddenNote>
          Here they see the feedback cards{data.showNps ? ", including the 0 to 10 rating question" : ""}.
        </HiddenNote>
      ) : (
        <FeedbackCards showNps={data.showNps} />
      )}
    </>
  );
}

/* ------------------------------------------------------------ staff note */

/** In the staff view, in place of a card that saves when used: what the
 *  student sees there, so the page still shows the student's whole /me. */
function HiddenNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-start gap-2 rounded-lg border border-dashed px-4 py-3 text-sm text-muted-foreground">
      <EyeOff className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

/* ------------------------------------------------------------ due list */

/** Deadline pull: work still to do, soonest first, else the latest result. At
 *  most three rows; the rest are on /me/homework. */
function DueList({ items }: { items: StudentAssignmentView[] }) {
  const waiting = items.filter(isWaiting);
  const shown = waiting.length > 0 ? waiting.slice(0, 3) : items.filter((a) => a.done).slice(0, 1);
  if (shown.length === 0) return null;
  return (
    <section aria-labelledby="due-heading" className="overflow-hidden rounded-xl border bg-card">
      <div className="flex items-center justify-between gap-3 px-4 pt-3">
        <h2 id="due-heading" className="text-base font-semibold">
          From your teacher
        </h2>
        <Link
          prefetch={false}
          href="/me/homework"
          className="inline-flex min-h-11 items-center text-sm font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          See all
        </Link>
      </div>
      <StudentWorkList items={shown} />
    </section>
  );
}

/** In place of Continue when there is nothing to continue: one quiet line. */
function AlsoHere({ mockHref, notesHref }: { mockHref: string; notesHref: string }) {
  const link =
    "font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <p className="text-sm text-muted-foreground">
      Also here:{" "}
      <Link href={mockHref} prefetch={false} className={link}>
        timed mocks
      </Link>
      {" · "}
      <Link href={notesHref} prefetch={false} className={link}>
        notes
      </Link>
    </p>
  );
}
