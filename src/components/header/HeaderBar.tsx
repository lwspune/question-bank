"use client";

import { useEffect, useState } from "react";
import QuietLink from "@/components/QuietLink";
import { usePublicPathname } from "@/lib/nav/usePublicPathname";
import { Gamepad2, Gem, GraduationCap, ShoppingBag } from "lucide-react";
import { trackFunnel } from "@/lib/analytics/trackFunnel";
import SignInLink from "@/components/reveal/SignInLink";
import { Button } from "@/components/ui/button";
import UserMenu from "@/components/UserMenu";
import ThemeToggle from "@/components/ThemeToggle";
import PrimaryNav from "@/components/PrimaryNav";
import MobileTabBar from "@/components/MobileTabBar";
import {
  resolveExamNav,
  readExamSlugFromCookieString,
  type ExamIdMap,
} from "@/lib/exam/examNav";
import { resolveBankHref, type ExamSlug } from "@/lib/exam/examContext";
import { resolveHomeHref } from "@/lib/header-session";
import { PLUS_PATH } from "@/lib/plus/path";
import { useViewerSession } from "@/lib/viewer/useViewerSession";
import { usePulse } from "@/lib/viewer/usePulse";
import { fifthTabFor } from "@/lib/nav/fifthTab";
import ReadingBeacon from "./ReadingBeacon";
import StudyClock from "./StudyClock";
import IntlHeaderBar from "./IntlHeaderBar";
import CheckoutReturnBar from "@/components/billing/CheckoutReturnBar";
import { useIntlSite } from "@/lib/sites/useIntlSite";
import { useTeacherSite } from "@/lib/sites/useTeacherSite";
import TeacherHeaderBar from "./TeacherHeaderBar";
import { galleryHrefFor } from "@/lib/gallery/gallery";
import { LAST_PYQ_CHAPTER_EVENT, LAST_PYQ_CHAPTER_KEY, parseLastChapters, type LastChapters } from "@/lib/pyqs/lastChapter";
import { pyqsTabFromNav } from "@/lib/pyqs/tabHref";
import { examFromPath } from "@/lib/exam/examFromPath";
import { homeworkTabHref } from "@/lib/homework/tabHref";
import { mocksTabHref } from "@/lib/mocks/tabHref";
import { boardTabHref } from "@/lib/board/tabHref";
import { notesTabHref } from "@/lib/notes/tabHref";
import { pyqsTabDestination, viewerTabArm } from "@/lib/pyqs/tabSplit";
import { sendActivity } from "@/lib/activity/clientBeacon";
import { GALLERY_NAV } from "@/lib/gallery/galleryNav.generated";

/**
 * The whole per-visitor half of the site header, resolved in the BROWSER.
 *
 * Why: AppHeader is on every page, and it used to resolve the session and read
 * the `qb_exam` cookie during server render. Both are per-request operations, so
 * Next refused to cache any page on the site — 77 notes chapters, 10 guides, the
 * homepage and the new landing pages all carried a `revalidate` that could never
 * take effect, and every visit paid for a full server render.
 *
 * Moving this here means the server-rendered HTML contains NO user data and NO
 * cookie-dependent output, so it is safe to build once and hand to everyone.
 * That is a correctness requirement, not just an optimisation: a cached page
 * containing one visitor's email would serve it to the next visitor.
 *
 * The only thing still resolved on the server is `examIds`, which is public
 * taxonomy identical for every visitor — see examIdMap.ts.
 */
export default function HeaderBar({
  examIds,
  notesExamSlugs,
  soleGuides,
}: {
  examIds: ExamIdMap;
  /** Exams with shipped notes — public, identical for everyone, from AppHeader. */
  notesExamSlugs: ExamSlug[];
  /** Exam → its only subject guide, from AppHeader (same reasoning). */
  soleGuides: Partial<Record<ExamSlug, string>>;
}) {
  // Start at null (= no exam chosen) so the server HTML and the first client
  // render agree (no hydration mismatch); the cookie is applied immediately
  // after. Null is also the resting state for every anonymous visitor, since
  // only /welcome and /account write the cookie now.
  const [examSlug, setExamSlug] = useState<ExamSlug | null>(null);

  // True once the cookie is read: until then the PYQs, Notes and Most Asked tabs must not guess an
  // exam from the page, or the cached HTML would carry the guess.
  const [examRead, setExamRead] = useState(false);

  useEffect(() => {
    setExamSlug(readExamSlugFromCookieString(document.cookie));
    setExamRead(true);
  }, []);

  // The identity fetch (anon cookie short-circuit included) moved to
  // useViewerSession so the header is no longer its only possible caller: the
  // classroom-projection button needs the same `isStaff` on ISR-cached pages
  // that hold no server identity. The hook memoises one request per page load,
  // so adding that caller costs nothing here.
  const { session, loading: sessionLoading } = useViewerSession();

  // The due-drill count + weekly sittings, for the avatar badge. Fetched only
  // once a session exists (anon pays nothing) and cached for ten minutes —
  // see usePulse. It goes on the AVATAR rather than a new nav tab because the
  // audience is on phones, where the tab bar is a fixed five and the header
  // is brand + theme + avatar; a badge there is the one place a count fits at
  // every width without adding chrome.
  const pulse = usePulse(!!session);

  const intl = useIntlSite();
  const teacher = useTeacherSite();
  const pathname = usePublicPathname();

  // The PYQs tab opens the chapter the student was last on in their exam
  // (owner, 2026-12-04; on this device only). The cached HTML carries the exam
  // page; the chapter is swapped in here, after load, and again whenever a
  // chapter page saves itself (it fires LAST_PYQ_CHAPTER_EVENT).
  const [lastChapters, setLastChapters] = useState<LastChapters>({});
  useEffect(() => {
    const read = () => {
      try {
        setLastChapters(parseLastChapters(window.localStorage.getItem(LAST_PYQ_CHAPTER_KEY)));
      } catch {
        /* storage unavailable: the tab stays on the exam page */
      }
    };
    read();
    window.addEventListener(LAST_PYQ_CHAPTER_EVENT, read);
    return () => window.removeEventListener(LAST_PYQ_CHAPTER_EVENT, read);
  }, []);

  const examNav = resolveExamNav(examSlug, examIds, notesExamSlugs, soleGuides);
  // The split (lib/pyqs/tabSplit, experiment pyqs-tab-2): half of signed-in
  // students keep the filtered bank for the trial. Staff always keep it; a
  // superadmin always gets the new tab.
  const arm = viewerTabArm({ loading: sessionLoading, arm: session?.pyqsTabArm ?? null });
  const browseHref = resolveBankHref(examSlug ? examIds[examSlug] ?? null : null);
  const nav = {
    ...examNav,
    bankHref: pyqsTabFromNav({
      bankHref: examNav.bankHref,
      examSlug,
      stored: lastChapters,
      arm,
      browseHref,
      isStaff: !!session?.isStaff,
      isSuperadmin: !!session?.isSuperadmin,
      path: examRead ? pathname : null,
      examIds,
    }),
    notesHref: notesTabHref({ notesHref: examNav.notesHref, examSlug, path: examRead ? pathname : null, notesSlugs: notesExamSlugs }),
    mockHref: mocksTabHref({ mockHref: examNav.mockHref, examSlug, path: examRead ? pathname : null }),
    boardHref: boardTabHref({ examSlug, targetExams: session?.targetExams ?? [], path: examRead && !sessionLoading ? pathname : null }),
    homeworkHref: homeworkTabHref({ homeworkHref: examNav.homeworkHref, examSlug, path: examRead ? pathname : null }),
  };
  // Signed-in taps only: the readout compares students, and anon is not split.
  const onBankTap = session ? () => sendActivity({ kind: "surface_viewed", surface: "pyqs_tab", to: pyqsTabDestination(nav.bankHref, examSlug ?? examFromPath(nav.bankHref)) }) : undefined;
  // Board, or Fix for a graduate student. Board until the session arrives, so
  // the cached HTML is the same for everyone (see lib/nav/fifthTab).
  const fifth = fifthTabFor(session);

  // The teacher site (2026-12-05, TEACHER_SITE_SPEC.md): no student surface at all.
  if (teacher) {
    return <TeacherHeaderBar email={session?.email ?? null} sessionLoading={sessionLoading} />;
  }

  // intl.pyqvault.com (2026-10-30): its own header, with no Indian surfaces.
  if (intl) {
    return (
      <>
        <ReadingBeacon signedIn={!!session} />
        <StudyClock signedIn={!!session} />
        <IntlHeaderBar email={session?.email ?? null} sessionLoading={sessionLoading} />
      </>
    );
  }

  return (
    <>
      <ReadingBeacon signedIn={!!session} />
      <StudyClock signedIn={!!session} />
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-2 px-3 sm:gap-3 sm:px-6">
          {/* Quiet since 2026-12-14 (owner): fetched on touch, hover or focus,
              like the study tabs (tests/browse-quiet-links). */}
          <QuietLink
            href={resolveHomeHref(session)}
            className="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight"
          >
            {/* The brand V (public/icons/mark-96.png, built by
                scripts/brand/build_icons.py). A plain <img>, not next/image:
                the repo uses no image optimisation, and this is a ~10 KB static
                file. Decorative: the wordmark beside it names the link. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icons/mark-96.png" alt="" aria-hidden width={24} height={24} className="h-6 w-6 shrink-0" />
            {/* The wordmark used to hide below sm so the icon row could fit; the nav
                has moved to MobileTabBar, so there is room for it again. */}
            {/* On a phone (below 640 px) the words give way so Store, Classes and
                Play fit beside the theme toggle and Sign in, down to 360 px
                (owner, 2026-11-16; was below 360 px only). The logo stays and the
                link keeps its name for screen readers. Below lg since 2026-11-18:
                at 820 px the study tabs and the avatar did not fit beside them. */}
            <span className="max-lg:sr-only">PYQ Vault</span>
            {/* The Premium Pass mark (2026-10-21). Drawn only once the session
                lands, so the cached HTML stays the same for everyone. Part of
                the brand link, not a link of its own; /account shows the pass. */}
            {session?.hasPass && (
              <span className="inline-flex shrink-0 items-center" title="Premium Pass">
                <Gem className="h-4 w-4 text-brand-accent" aria-hidden />
                <span className="sr-only">Premium Pass</span>
              </span>
            )}
          </QuietLink>

          <PrimaryNav
            bankHref={nav.bankHref}
            notesHref={nav.notesHref}
            mockHref={nav.mockHref}
            boardHref={nav.boardHref}
            homeworkHref={nav.homeworkHref}
            fifth={fifth}
            showPapers={!!session?.isStaff}
            showBooks={!!session?.isSuperadmin}
            onBankTap={onBankTap}
          />

          <div className="ml-auto flex min-w-0 items-center gap-1 sm:gap-2">
            {/* The store (2026-10-20): its own button, apart from the study tabs,
                at every width (owner: "a separate buy section on top"). Called
                Ebooks until 2026-11-23, when partner courses joined the books. */}
            {/* V+ (0406): a student who has it gets the way to their lessons, and nobody else. */}
            {session?.plus && <PlusLink />}
            <StoreLink />
            {/* Learn (2026-12-22, owner: "swap learn and gallery"), in the slot the
                Visuals gallery had (and Classes before it), for every visitor; Visuals
                went to the avatar menu and the footer. Experiment learn-header. */}
            <LearnLink href={nav.learnHref} />
            {/* The /play games (2026-11-16; a hub since 2026-11-17), open to everyone, signed in or not. */}
            <PlayLink />
            {/* Theme toggle is visible to everyone, anon included. */}
            <ThemeToggle />
            {sessionLoading ? (
              // Fixed-size placeholder so the row doesn't jump when identity lands.
              <div
                className="h-9 w-9 shrink-0 rounded-full bg-muted/60"
                aria-hidden
              />
            ) : session ? (
              <>
                {/* Org chip only for org members; hidden below md so brand + nav
                    + avatar all fit. */}
                {session.orgName && (
                  <span
                    className="hidden max-w-[12rem] truncate text-xs text-muted-foreground md:inline md:max-w-none"
                    title={session.orgName}
                  >
                    {session.orgName}
                  </span>
                )}
                <UserMenu
                  email={session.email}
                  role={session.role}
                  isStaff={session.isStaff}
                  isSuperadmin={session.isSuperadmin}
                  pulse={pulse}
                  guidesHref={nav.guidesHref}
                  visualsHref={galleryHrefFor(examSlug, GALLERY_NAV)}
                />
              </>
            ) : (
              <Button asChild size="sm" className="shrink-0 rounded-full max-sm:px-2.5">
                <SignInLink variant="header">Sign in</SignInLink>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* "Your checkout didn't complete" (2026-11-12): a student's own pass
          checkout left on an earlier day, from the pulse. Never staff. */}
      {session && !session.isStaff && <CheckoutReturnBar pass={pulse?.leftCheckout ?? null} />}

      {/* Phone navigation. Rendered here so both navs share one resolution of
          the exam cookie and the session — see MobileTabBar. */}
      <MobileTabBar nav={nav} fifth={fifth} onBankTap={onBankTap} />
    </>
  );
}

/**
 * The header's Store and Classes buttons: soft tinted pills, filled when you are
 * on their page. Outlined boxes until 2026-11-10, when four outlined boxes in a
 * row (these two, the theme toggle and Sign in) made the header busy and none
 * stood out; Sign in is now the one solid button. Both stay visible: each is
 * the way in to a running experiment (ebook-store, tutor-price).
 */
function headerButtonClass(active: boolean): string {
  return (
    "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-2 text-sm sm:px-3 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 " +
    (active ? "bg-brand text-brand-foreground" : "bg-accent text-brand-accent hover:bg-brand/15 dark:bg-secondary")
  );
}

function PlusLink() {
  const active = usePublicPathname().startsWith(PLUS_PATH);
  return (
    <QuietLink href={PLUS_PATH} aria-label="V+: your lessons and plan" aria-current={active ? "page" : undefined} className={headerButtonClass(active)}>
      <span>V+</span>
    </QuietLink>
  );
}

function StoreLink() {
  const pathname = usePublicPathname();
  const active = pathname.startsWith("/store");
  return (
    <QuietLink
      href="/store"
      onClick={() => trackFunnel("ebook_store_link_click", { from: pathname.split("/")[1] || "home" })}
      aria-current={active ? "page" : undefined}
      className={headerButtonClass(active)}
    >
      <ShoppingBag className="hidden h-4 w-4 shrink-0 lg:block" aria-hidden />
      {/* Words, not icons, on a phone: students did not know what the icons
          meant (owner, 2026-11-02). Icon AND word overflowed a 390 px screen
          and cut "Sign in" off, so the icon shows from sm up; measured to fit
          at 360 px. From lg up since 2026-11-18, for the same reason at
          tablet widths, where the study tabs share the row. */}
      <span>Store</span>
    </QuietLink>
  );
}

/**
 * Learn (owner, 2026-12-22: "swap learn and gallery"): the exam's Learn course,
 * its group on /learn when it has several, else /learn, which lists every
 * course (lib/exam/examNav learnHref). In the slot the Visuals gallery had from
 * 2026-11-23 (Classes before that); the gallery is now in the avatar menu and
 * the footer. "Learn" is narrower than "Visuals", so the 360 px phone row still
 * fits. Experiment learn-header.
 */
function LearnLink({ href }: { href: string }) {
  const pathname = usePublicPathname();
  const active = pathname.startsWith("/learn");
  return (
    <QuietLink
      href={href}
      onClick={() => trackFunnel("learn_link_click", { from: pathname.split("/")[1] || "home" })}
      aria-current={active ? "page" : undefined}
      className={headerButtonClass(active)}
    >
      <GraduationCap className="hidden h-4 w-4 shrink-0 lg:block" aria-hidden />
      <span>Learn</span>
    </QuietLink>
  );
}

/**
 * The calculation game (2026-11-16), and from 2026-11-17 the /play hub of
 * games (maths and English). "Play", not "Games": the owner picked the word that fits a 360 px
 * phone (measured: header ~355 px with it). Experiment play-games.
 */
function PlayLink() {
  const pathname = usePublicPathname();
  const active = pathname.startsWith("/play");
  return (
    <QuietLink
      href="/play"
      onClick={() => trackFunnel("play_link_click", { from: pathname.split("/")[1] || "home" })}
      aria-current={active ? "page" : undefined}
      aria-label="Play: learning games"
      className={headerButtonClass(active)}
    >
      <Gamepad2 className="hidden h-4 w-4 shrink-0 lg:block" aria-hidden />
      <span>Play</span>
    </QuietLink>
  );
}
