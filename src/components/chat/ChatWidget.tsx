"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import PreviewSpot, { focusIn } from "@/components/featurePreview/PreviewSpot";
import { useIntlSite } from "@/lib/sites/useIntlSite";
import { STUDY_PATH } from "@/lib/study/path";
import { arriveFromV, cameFromV, forgetFromV, markFromV, reopenOn, wentToLesson } from "@/lib/study/fromV";
import { lessonPlace, watchLessonPlace } from "@/lib/study/place";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePublicPathname } from "@/lib/nav/usePublicPathname";
import { ArrowRight, BookOpen, CalendarCheck, Camera, Check, ChevronLeft, CircleHelp, GraduationCap, History, Lightbulb, ListChecks, LogIn, PenLine, Reply, RotateCcw, SendHorizontal, ThumbsDown, ThumbsUp, TrendingUp, X } from "lucide-react";
import { TEACH_ANY_CHAPTER, answersTeachPick, teachChapterMessage } from "@/lib/chat/teachChapter";
import { NEXT_QUESTION_LABEL, nextQuestionIsPrimary } from "@/lib/chat/followUp";
import {
  carriedLesson,
  goOnLabel,
  goOnMessage,
  lessonHasButtons,
  lessonLinkLabels,
  lessonNotesLink,
  lessonOpenLink,
  parseLesson,
  partTryCard,
  simplerMessage,
  type VLesson,
} from "@/lib/chat/lesson";
import { toast } from "sonner";
import { trackFunnel, trackFunnelOnce } from "@/lib/analytics/trackFunnel";
import { readVFeatures, useVFeatures } from "@/lib/chat/useVExplain";
import { HINT_BUTTONS, HINT_MESSAGE, TRY_FIRST_BUTTONS, TRY_FIRST_LINE, offersTryFirst, tryFirstKey } from "@/lib/chat/tryFirst";
import { choicesOpen, shownTurn } from "@/lib/chat/replyChoices";
import { ASK_FIRST_BUTTONS, GUESSED_MESSAGE, askFirstKey, askFirstLine, offersAskFirst, workingRequest } from "@/lib/chat/askFirst";
import { SAME_SLIP_MESSAGE, SLIP_BUTTONS, SLIP_RETIRE_LINE, offersSlip, parseSavedSlip, slipLine, slipRequest, type SavedSlip } from "@/lib/chat/rememberSlip";
import { CHAT_MESSAGE_MAX } from "@/lib/chat/validate";
import { vPlacement } from "@/lib/chat/placement";
import { panelBox, type PanelBox } from "@/lib/chat/panelBox";
import { NOT_UNDERSTOOD, replySteps, stuckStepMessage } from "@/lib/chat/understood";
import { explainStepMessage, replyParts } from "@/lib/chat/stepChips";
import { parseStoredCheck, type ReplyCheck } from "@/lib/chat/checkLine";
import { figureSrc } from "@/lib/chat/solutionFigure";
import { parseShownPicture } from "@/lib/chat/showDiagram";
import { SESSION_IDLE_MS, quoteSnippet, type HistoryTurn } from "@/lib/chat/conversation";
import {
  LOCAL_CHAT_KEY,
  adoptCarried,
  newConversationId,
  parseStoredChat,
  preferNewer,
  readStoredChat,
  writeStoredChat,
} from "@/lib/chat/localChat";
import { celebrate } from "@/components/celebrate/celebrate";
import { fetchViewerSession, hasAuthCookie } from "@/lib/viewer/useViewerSession";
import { invalidatePulse, usePulse } from "@/lib/viewer/usePulse";
import { anonAskedFromCookieHeader, replyShowsSignIn, SIGN_IN_TO_ASK_REPLY, teachTapAction } from "@/lib/chat/anonLimit";
import { Button } from "@/components/ui/button";

/** How often a signed-in visitor's page loads may ask for a late answer (0160). */
const ACCOUNT_CHECK_EVERY_MS = 30 * 60 * 1000;
/** V comes back: the bubble waits this long after the page settles, so it never lands on a page still drawing. */
const COMEBACK_BUBBLE_DELAY_MS = 2500;
const ACCOUNT_CHECKED_KEY = "v-chat-account-checked";

function accountCheckDue(): boolean {
  try {
    const last = Number(localStorage.getItem(ACCOUNT_CHECKED_KEY) ?? 0);
    return !(Date.now() - last < ACCOUNT_CHECK_EVERY_MS);
  } catch {
    return true;
  }
}

/** The student has the late answer in front of them: mark it read (0160). */
function markSeen(conversationId: string): void {
  void fetch("/api/chat/seen", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ conversationId }),
  }).catch(() => {});
}

function noteAccountChecked(): void {
  try {
    localStorage.setItem(ACCOUNT_CHECKED_KEY, String(Date.now()));
  } catch {
    // Storage blocked: the next page load just checks again.
  }
}
import { useCart } from "@/lib/cart/CartProvider";
import MathText from "./MathText";
import VQuestionCard from "./VQuestionCard";
import { cardScrollTop, followsEnd } from "@/lib/chat/cardInView";
import { NOT_MINE_MESSAGE } from "@/lib/chat/photo";
import { isPhotoThumb, shrinkPhoto } from "@/lib/chat/photoShrink";
import VAskedCard from "./VAskedCard";
import VFace, { VTurnHead, type VAvatar } from "./VFace";
import { startsVTurn } from "@/lib/chat/turnFace";
import ReplyText from "./VReplyText";
import VRevealReply from "./VRevealReply";
import VStepReply from "./VStepReply";
import VCheckCard from "./VCheckCard";
import VReplyChoices from "./VReplyChoices";
import VBasicsCheck, { type BasicsTurn } from "./VBasicsCheck";
import {
  SCREEN_COPY,
  justAnswered,
  parseRecentPicks,
  readLastAnswer,
  readPageQuestion,
  recentPickLine,
  screenPlan,
  screenQuestion,
  type LastAnswer,
  type RecentPick,
  type ScreenState,
} from "@/lib/chat/onScreen";
import { BASICS_BUTTONS, offerAnswer, parseBasicsSet, splitHeld, verdictOf } from "@/lib/basics/check";
import { saveBasicPick } from "@/lib/basics/savePick";
import VPlanCard from "./VPlanCard";
import VChapterMapCard from "./VChapterMapCard";
import VPassOffer from "./VPassOffer";
import VHourlyOffer from "./VHourlyOffer";
import { parseVPassOffer, type VPassOffer as PassOffer } from "@/lib/chat/passOffer";
import { parseTopCard, type VTopCard } from "@/lib/chat/topQuestions";
import { parseHourlyLimit, type HourlyLimitReply } from "@/lib/chat/hourlyLimit";
import { liftDailyLimit } from "@/components/reveal/useRevealMeter";
import VProgressCard from "./VProgressCard";
import VDayCard from "./VDayCard";
import VCheckIn from "./VCheckIn";
import { CHECKIN_OTHER_DRAFT } from "@/lib/chat/checkIn";
import VGiftCard from "./VGiftCard";
import { giftKey, type VGift } from "@/lib/chat/gift";
import { giftDue, markGiftOpened, markGiftShown, readGiftMarks, writeGiftMarks } from "@/lib/chat/giftSeen";
import VComeBackBubble from "./VComeBackBubble";
import VComeBackCard from "./VComeBackCard";
import {
  COMEBACK_DEVICE_KEY,
  COMEBACK_TRY_LABEL,
  comeBackText,
  comeBackBubbleDue,
  comeBackWaiting,
  parseDeviceMark,
  type ComeBack,
  type ComeBackAction,
  type ComeBackDeviceMark,
} from "@/lib/chat/comeBack";
import { VISIT_KEY as PREVIEW_VISIT_KEY } from "@/lib/featurePreview/rules";
import { vLauncherBadge, vLauncherLabel } from "@/lib/chat/launcher";
import type { DayCard } from "@/lib/chat/dayCard";
import { dayCardDue, readSeenDay, writeSeenDay } from "@/lib/chat/daySeen";
import { sendActivity, sendActivityOnce } from "@/lib/activity/clientBeacon";
import VPlanPin from "./VPlanPin";
import { PLAN_PIN_KEY, isPinnedToday, pinFor } from "@/lib/chat/planPin";
import {
  ASK_V_EVENT,
  ASK_V_TEXT_EVENT,
  isAskVTextDetail,
  askedCardOf,
  askedOnPage,
  explainedTap,
  askVMessage,
  isAskVDetail,
  parseAskedCard,
  questionForRequest,
  type AskVDetail,
} from "@/lib/chat/askVEvent";
import { MESSAGE_IN, USER_BUBBLE, V_BUBBLE, V_WINDOW, V_WINDOW_DOCKED, V_WINDOW_HEADER } from "./chatStyles";
import VReactionBadge from "./VReactionBadge";
import { isVReaction } from "@/lib/chat/reaction";
import PracticeBuilder, { logBuilderStep } from "./PracticeBuilder";
import { PENDING_BUILD_KEY } from "@/lib/chat/pendingBuild";
import VLauncher from "./VLauncher";
import VName, { VPlusMark } from "./VName";
import { VPlusTeach, VPlusToday } from "./VPlusParts";
import { useVPlus } from "@/lib/viewer/useVPlus";
import { useLauncherTucked } from "./useLauncherTucked";
import type { VStart } from "@/lib/chat/windowStart";
import type { BuilderAnswers } from "@/lib/practiceTests/builder";
import { sceneOf } from "@/lib/visuals/usage";
import { reportVisual } from "@/lib/visuals/usageBeacon";
import type { LessonTarget } from "@/lib/learn/links";
import { BOARD_ANSWER_MESSAGE } from "@/lib/chat/boardAnswerLines";
import VBoardAnswer from "./VBoardAnswer";

// The animated-solution player loads only when a reply carries a visual.
// The same for the notes picture card (show_diagram).
const VPictureCard = dynamic(() => import("./VPictureCard"));
const VDrawnFigure = dynamic(() => import("./VDrawnFigure"));
const VAnimatedSolution = dynamic(() => import("@/components/visuals/AnimatedSolution"));
// A Learn lesson's "Your turn" (2026-11-22): loaded only when one shows, since it brings KaTeX's styles to every page V is on.
const VLearnQuestionCard = dynamic(() => import("./VLearnQuestionCard"), {
  loading: () => <div className="mt-2 h-24 animate-pulse rounded-xl border bg-muted/40" aria-hidden />,
});
// A chapter's Top 10 (2026-12-07): loaded only when one shows, since it brings the board question card and KaTeX.
const VTopQuestionsCard = dynamic(() => import("./VTopQuestionsCard"), {
  loading: () => <div className="mt-2 h-40 w-full animate-pulse rounded-xl border bg-muted/40" aria-hidden />,
});
// A Learn lesson played full screen (2026-11-22): loaded on the first lesson tapped on V's map.
const LearnLessonOverlay = dynamic(() => import("@/components/learn/LearnLessonOverlay"), { ssr: false });
// A notes part read in a panel over V (2026-11-27): the stuck offer's panel, loaded on the tap.
const TeachPanel = dynamic(() => import("@/components/reveal/TeachPanel"), { ssr: false });
// "Teach me step by step" loads only when tapped.

/**
 * One message in the window. An assistant turn may carry `links` (the paths
 * the server allows as links, lib/chat/replyLinks) and, for an AI reply, its
 * row `id`, `source` and the student's `feedback`. `transient` turns (errors)
 * are shown but never kept.
 */
type ChatTurn = HistoryTurn & {
  avatar?: VAvatar;
  transient?: boolean;
  /** A student's message sent by a choice (lib/chat/replyChoices): the words tapped, shown in place of the line sent. Never kept. */
  label?: string;
  /** V's face shows above it even after another message of V's. Never kept. */
  face?: boolean;
  /** A question card under V's reply (2026-10-19): a similar one to try, or a pasted one to confirm. */
  card?: {
    id: string;
    kind: "try" | "confirm";
    after?: string;
    /** A chapter lesson's question: headed "Your turn". */
    turn?: boolean;
    /** That question is the student's own mistake, asked again (2026-11-23). */
    again?: boolean;
    /** A photo's match (0364): "No, it is another one" sends NOT_MINE_MESSAGE with this photo. */
    photoId?: string;
  };
  /**
   * A chapter lesson (2026-11-21, mockup B): the map card on its first reply, and its buttons
   * (Go on, Explain more simply, Open the notes) under the latest reply, in place of V's own.
   */
  lesson?: VLesson;
  /** A chapter's Top 10, one question at a time (2026-12-07, lib/chat/topQuestions.ts). Kept, so it is there on reopening. */
  top?: VTopCard;
  /** A Learn lesson's check question to try (2026-11-22): its lesson and the lesson's number. */
  learnTry?: { chapter: string; concept: string; n: number };
  /** The week plan under V's reply (2026-10-19): it made or read the student's plan. */
  plan?: boolean;
  /** The "How's my progress" card (2026-10-27): the student's own numbers, read when shown. */
  progress?: boolean;
  /** "Teach me a chapter" (2026-11-21): the chapters with most mistakes waiting, each a button. */
  teachPick?: { chapterId: string; name: string; place: string }[];
  /** A fresh reply, shown a line at a time (2026-10-23). Never kept: a reply from history shows whole. */
  reveal?: boolean;
  /**
   * The pass offer under V's reply when the day's free answers stopped an explanation (2026-10-28).
   * Never kept: tomorrow, or once paid, an old offer would be wrong.
   */
  offer?: PassOffer;
  /** The Sign in button under V's sign-in reply to a signed-out visitor (2026-12-21). */
  signIn?: boolean;
  /** The pass under V's hourly-limit line (2026-11-07; the Practice Pass on www since 2026-12-22). On a transient turn, so never kept. */
  hourlyOffer?: { pass: NonNullable<HourlyLimitReply["pass"]>; premiumLimit: number | null };
  /** "One more like this" was tapped under this explanation, so the button goes (2026-11-08). */
  moreTaken?: boolean;
  /** "Write it for the board" was tapped under this explanation, so the button goes (0286). */
  boardTaken?: boolean;
  /** After a No on a reply with numbered steps: how many step buttons "Which step lost you?" offers (2026-11-10). */
  stepChoices?: number;
  /** A step (or "All of it") was picked, so the buttons go. */
  stepSent?: boolean;
  /** A stepped explanation's tapped step, 0-based: its Explain and Reply chips show (2026-11-15). Never kept. */
  tappedStep?: number;
  /** The check V asked in this reply (check as it goes, 0373): asked once, in the fresh reply only. Never kept. */
  check?: ReplyCheck;
  /** The student's answer to it (0 to 2, -1 = skipped). Never kept. */
  checkPick?: number;
  /** The idea the missed check put in Back to basics (0398). Never kept. */
  checkLearn?: { concept: string; name: string };
  /**
   * "Can I check your basics?" (2026-12-30, 0398, lib/basics/check): the three questions this turn waits
   * behind. On V's reply, all but its opening line is held until they are answered, stopped or turned
   * down; after I guessed there is no reply yet, and `then` is the tap to explain once they end. Never
   * kept: a reply from history shows whole.
   */
  basics?: BasicsTurn & { questionId: string; then?: AskVDetail };
  /** V knows the question just answered (0400, lib/chat/onScreen): "Is this what you are trying to look for?". Never kept. */
  screenAsk?: AskVDetail & { notes?: undefined };
  /** "Which one do you mean?": their last few questions. Never kept. */
  screenPick?: RecentPick[];
  /** V read this question into what they typed: "Not this question" goes under the reply. Never kept. */
  screenRead?: string;
  /**
   * "Try it first" (2026-12-15, lib/chat/tryFirst.ts): the offer V's window makes on an Ask V tap, before
   * anything is sent, with the tap it is about. On a transient turn: it goes when a button is tapped.
   */
  tryFirst?: AskVDetail;
  /** V's hint after Give me a hint: the tap it is about, for Try it now and Just explain. Never kept. */
  hintFor?: AskVDetail;
  /** One of the hint's buttons was tapped, so they go. */
  hintTaken?: boolean;
  /**
   * "How did you get it?" (2026-12-15, lib/chat/askFirst.ts): V's window asks for the working after a
   * wrong pick, with the tap it is about. On a transient turn; its buttons show while the answer is awaited.
   */
  askFirst?: AskVDetail;
  /**
   * V remembers the slip (2026-12-15, lib/chat/rememberSlip.ts): the reminder the window opens with on a
   * wrong pick in a topic with a saved slip, with the tap it is about. On a transient turn.
   */
  slip?: AskVDetail;
  /** A button on the reminder was tapped, so they go. */
  slipTaken?: boolean;
  /** The answer to Yes, same: "Get the next one right and V stops bringing this up." goes under it. Never kept. */
  slipNote?: boolean;
};

/** What the device keeps of a turn: no face, no errors. */
function keepable(turns: readonly ChatTurn[]): HistoryTurn[] {
  return turns
    .filter((t) => !t.transient)
    .map((t) => {
      const {
        avatar: _avatar,
        transient: _transient,
        label: _label,
        face: _face,
        reveal: _reveal,
        offer: _offer,
        hourlyOffer: _hourly,
        tappedStep: _tappedStep,
        check: _check,
        checkPick: _checkPick,
        checkLearn: _checkLearn,
        basics: _basics,
        hintFor: _hintFor,
        hintTaken: _hintTaken,
        slipNote: _slipNote,
        ...rest
      } = t;
      return rest as HistoryTurn;
    });
}

/** A board answer in the window (0286): its own card, the thumbs, its marks when the server gave them. */
function boardTurn(text: string, id: string, marks?: number): ChatTurn {
  return {
    role: "assistant",
    avatar: "laugh",
    text,
    id,
    source: "board",
    feedback: null,
    ...(typeof marks === "number" ? { boardMarks: marks } : {}),
  };
}

/** Builds a stored solution figure's link (lib/chat/solutionFigure.ts figureSrc). */
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";

const GREETING: ChatTurn = {
  role: "assistant",
  avatar: "laugh",
  text: "Hi, I'm V. Ask me about any chapter or exam, or tap a button below.",
};

/** intl has no Build a practice test button (2026-11-19), so its greeting points at none. */
const INTL_GREETING: ChatTurn = { ...GREETING, text: "Hi, I'm V. Ask me about any chapter, question or exam." };

/**
 * Floating FAQ-chatbot launcher, visible to anon + authed visitors alike
 * (same audience as ThemeToggle).
 *
 * CONVERSATIONS (2026-10-15, migration 0159): the window keeps one conversation
 * id and its messages on the device (lib/chat/localChat: 30 messages) and sends
 * the id and the page with every request, so the server stores whole
 * conversations and V remembers the last exchanges. SESSIONS (owner,
 * 2026-10-21): an hour with no messages ends one, and the next open or message
 * starts a new conversation with the old messages, the tapped question and any
 * reply cleared; the old one stays stored. REPLY (migration 0174): a V reply
 * can be replied to, WhatsApp style, and V is told which one. On the
 * first open, a signed-in student's newer conversation from another device
 * replaces the device's copy. A reply that lands while the window is closed
 * raises a badge on the launcher and V says so in its bubble. AI replies take
 * a thumbs up or down; "Clear chat" starts a new conversation (the old one
 * stays stored) and, signed in, tells V to forget earlier chats from before
 * it (POST /api/chat/forget, migration 0384).
 *
 * LATE ANSWERS (migration 0160): V answers questions it could not answer at
 * the time. A signed-in visitor's page load asks /api/chat/history (at most
 * every 30 minutes; signed-out visitors never ask, fetchViewerSession costs
 * them nothing). An unread late answer is adopted even over a newer chat on
 * this device, raises the badge and V's bubble, and is marked read when the
 * window opens.
 *
 * BUTTONS (2026-10-20, owner): "Build a practice test" and, since 2026-10-27,
 * "How's my progress" (a signed-in student who has answered something, while
 * the card is switched on, 0191). It replaced "Plan my week": 20 students
 * tapped that in a week, and 5 of the 63 chapter days their plans held were
 * done. Typed plan asks still get a plan. The six default questions the
 * buttons first sat beside were retired: V's AI answers them (lib/chat/faq.ts
 * keeps their labels).
 *
 * TYPING (2026-10-09). Since
 * 2026-10-15 POST /api/chat/typed answers typed questions with AI when
 * /dashboard/chat switches it on (the owner's fixed line otherwise), and a
 * reply's site paths come back as `links` the window renders as links.
 *
 * BUILDER (2026-10-15): "Build a practice test" turns the window into V's
 * step-by-step test builder (PracticeBuilder). A signed-out student's answers
 * wait in sessionStorage through sign-in, and V reopens on the builder when
 * they come back.
 *
 * SIZE (2026-10-16, owner): chat and builder share one window, full screen on
 * a phone and a larger panel from `sm` up. Until then only the builder grew;
 * the chat was a 22rem panel that already covered most of a phone screen.
 * Since 2026-11-21 (owner) the panel runs the full screen height from `sm` up
 * (it was capped at 40rem, which cut off the "Your day" card's buttons on a
 * laptop), and the launcher hides while V is open: the header's X closes it.
 */
type ChatWidgetProps = {
  /** What V's launcher caught before this window loaded (lib/chat/windowStart). */
  start?: VStart;
  /** Called once this window listens for Ask V itself, so the launcher stops catching. */
  onReady?: () => void;
};

export default function ChatWidget({ start, onReady }: ChatWidgetProps) {
  // Loaded for a tap or an Ask V: open from the first paint, so the launcher's loading frame
  // gives way to the window with no closed button in between (the start effect does the rest).
  const plus = useVPlus();
  const [open, setOpen] = useState(() => !!start && start.kind !== "quiet");
  // The Learn lesson playing full screen over V, tapped on a chapter map (2026-11-22).
  const [playing, setPlaying] = useState<LessonTarget | null>(null);
  // A notes part read in a panel over V (2026-11-27): from a lesson's map (its turn and part,
  // for Your turn on close) or from a notes link in V's reply (no turn). Focus goes back to the tap.
  const [reading, setReading] = useState<{ href: string; turn: number | null; part: number | null } | null>(null);
  const readFromRef = useRef<HTMLButtonElement | null>(null);
  const [mode, setMode] = useState<"chat" | "builder">("chat");
  const [resume, setResume] = useState<BuilderAnswers | undefined>(undefined);
  // The greeting is drawn before these and never stored.
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [unread, setUnread] = useState(0);
  const [sending, setSending] = useState(false);
  // Photo questions (0364): the hidden file picker behind the camera button.
  const photoInputRef = useRef<HTMLInputElement>(null);
  // The Photo question preview (lib/featurePreview) opens above the message box, pointing at the camera.
  const messageRowRef = useRef<HTMLDivElement>(null);
  const [photoPicked, setPhotoPicked] = useState(false);
  const [draft, setDraft] = useState("");
  // Signed out with the one typed question used (lib/chat/anonLimit.ts).
  const [signInNeeded, setSignInNeeded] = useState(false);
  // From the one session read below; "How's my progress" needs an account.
  const [signedIn, setSignedIn] = useState(false);
  const features = useVFeatures();
  // The header's shared read (no extra request): the button shows once there is something to show.
  const pulse = usePulse(signedIn && features.progress);
  const showProgress = !!pulse && ((pulse.totals?.answered ?? 0) > 0 || pulse.due > 0);
  // On a phone V fills the screen and the exam-circles button sat on top of its
  // chips (UI audit wave 3): the page says V is open, and globals.css hides it.
  useEffect(() => {
    document.body.classList.toggle("v-chat-open", open);
    return () => document.body.classList.remove("v-chat-open");
  }, [open]);
  // "Teach me a chapter" seen (experiment v-teach-chapter): once a page load, the day dedupe is the server's.
  useEffect(() => {
    if (open && mode === "chat" && features.explain) {
      sendActivityOnce("teach_chapter:shown:v_button", { kind: "surface_viewed", surface: "teach_chapter", action: "shown", from: "v_button" });
    }
  }, [open, mode, features.explain]);
  // "Your day" (2026-11-15, lib/chat/dayCard): the first open of an India day
  // shows the student's day in place of the greeting; a dot on the button says
  // it is waiting. Never over an unread reply.
  const [day, setDay] = useState<DayCard | null>(null);
  const [dayLoading, setDayLoading] = useState(false);
  const [dayDot, setDayDot] = useState(false);
  useEffect(() => {
    setDayDot(
      dayCardDue({ signedIn, enabled: features.progress, hasSomething: showProgress, unread, seenDay: readSeenDay(), now: new Date() })
    );
  }, [signedIn, features.progress, showProgress, unread]);
  // The badge seen (2026-11-20): one row a day, so the readout can tell
  // "never saw the badge" from "saw it and did not open V".
  const dayBadge = !open && unread === 0 && dayDot;
  useEffect(() => {
    if (dayBadge) sendActivityOnce("v_day_badge", { kind: "surface_viewed", surface: "v_day_badge" });
  }, [dayBadge]);
  // V's gift (owner, 2026-11-21, lib/chat/gift): something the student has
  // already earned (the 7-day pass, or a Vault Points milestone), told as a
  // gift inside V. The pulse says what is earned; this device says whether it
  // still waits (lib/chat/giftSeen). The shared pulse read, so no extra request.
  const giftPulse = usePulse(signedIn);
  const earnedGiftNow = giftPulse?.gift ?? null;
  const earnedKey = earnedGiftNow ? giftKey(earnedGiftNow) : null;
  const [giftWaiting, setGiftWaiting] = useState(false);
  useEffect(() => {
    setGiftWaiting(giftDue(earnedGiftNow, readGiftMarks(), Date.now()));
    // earnedKey stands for the gift; `open` re-reads after V was opened or closed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [earnedKey, open]);
  // The gift shown in the open window, and whether its box was opened there.
  const [panelGift, setPanelGift] = useState<VGift | null>(null);
  const [giftOpened, setGiftOpened] = useState(false);
  const giftBadge = !open && unread === 0 && giftWaiting && !!earnedGiftNow;
  // V comes back (2026-12-26, lib/chat/comeBack, migration 0385): today's offer to try a question like
  // one the student asked V about, carried by the same pulse read as the gift. The server decides who
  // gets it and keeps it once a day; this device's mark covers the ten minutes a cached pulse is stale.
  const comeBackOffer = giftPulse?.comeBack ?? null;
  const comeBackMarkRef = useRef<ComeBackDeviceMark | null>(null);
  const [comeBackMark, setComeBackMark] = useState<ComeBackDeviceMark | null>(null);
  useEffect(() => {
    try {
      comeBackMarkRef.current = parseDeviceMark(window.localStorage.getItem(COMEBACK_DEVICE_KEY));
    } catch {
      comeBackMarkRef.current = null;
    }
    setComeBackMark(comeBackMarkRef.current);
  }, []);
  // The bubble above V's button, and the card in V's window (in place of the day card).
  const [comeBackBubble, setComeBackBubble] = useState<ComeBack | null>(null);
  const [panelComeBack, setPanelComeBack] = useState<ComeBack | null>(null);
  /** Not now was said to it in the window: the exchange stays while V is open. */
  const [laterSaid, setLaterSaid] = useState<ComeBack | null>(null);
  const comeBackBadge = !open && unread === 0 && comeBackWaiting(comeBackOffer, comeBackMark);
  const launcherBadge = vLauncherBadge({ open, unread, dayDue: dayDot, giftDue: giftBadge, comeBackDue: comeBackBadge });
  useEffect(() => {
    if (giftBadge && earnedGiftNow) {
      sendActivityOnce(`v_gift:badge:${earnedGiftNow.kind}`, {
        kind: "surface_viewed",
        surface: "v_gift",
        gift: earnedGiftNow.kind,
        action: "badge",
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [giftBadge, earnedKey]);
  /** On opening V: show the gift's closed box if one is waiting. */
  function showWaitingGift() {
    const now = Date.now();
    const marks = readGiftMarks();
    if (!earnedGiftNow || !giftDue(earnedGiftNow, marks, now) || !marks) {
      setPanelGift(null);
      return;
    }
    writeGiftMarks(markGiftShown(marks, earnedGiftNow, now));
    setPanelGift(earnedGiftNow);
    setGiftOpened(false);
    sendActivityOnce(`v_gift:shown:${earnedGiftNow.kind}`, {
      kind: "surface_viewed",
      surface: "v_gift",
      gift: earnedGiftNow.kind,
      action: "shown",
    });
  }
  function openGift() {
    if (!panelGift) return;
    const marks = readGiftMarks();
    if (marks) writeGiftMarks(markGiftOpened(marks, panelGift, Date.now()));
    setGiftOpened(true);
    setGiftWaiting(false);
    sendActivityOnce(`v_gift:open:${panelGift.kind}`, {
      kind: "surface_viewed",
      surface: "v_gift",
      gift: panelGift.kind,
      action: "open",
    });
  }
  // "My plan for today" (Phase 2): only for a student on the board path, from the same shared read.
  const showPath = pulse?.path?.state === "on";
  // The plan lives in V alone since 2026-11-22: once asked for, its row stays
  // pinned at the top of the chat until midnight IST (lib/chat/planPin), per device.
  const [planPinned, setPlanPinned] = useState(false);
  const [planOpen, setPlanOpen] = useState(false);
  useEffect(() => {
    try {
      setPlanPinned(isPinnedToday(localStorage.getItem(PLAN_PIN_KEY), new Date()));
    } catch {
      // Storage blocked (private window): the pin lasts this page only.
    }
  }, [open]);
  function pinPlan() {
    try {
      localStorage.setItem(PLAN_PIN_KEY, pinFor(new Date()));
    } catch {
      // Storage blocked: pinned for this page only.
    }
    setPlanPinned(true);
    setPlanOpen(true);
  }
  const unpinPlan = useCallback(() => {
    try {
      localStorage.removeItem(PLAN_PIN_KEY);
    } catch {
      // Nothing stored to clear.
    }
    setPlanPinned(false);
    setPlanOpen(false);
    invalidatePulse();
  }, []);
  // "Ask V about this question" (2026-10-19): the question this conversation is about, sent with each message.
  const [asked, setAsked] = useState<AskVDetail | null>(null);
  // "How did you get it?" was asked about this tap: the next typed message is the working (lib/chat/askFirst.ts).
  const [workingFor, setWorkingFor] = useState<AskVDetail | null>(null);
  // "Reply" on one of V's replies (0174): the message the next typed message answers.
  // A Reply on one step of a stepped explanation (0259) carries the step, 1-based, and quotes only it.
  const [replyingTo, setReplyingTo] = useState<{ id: string; text: string; step?: number } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  // A question card's Ask V reaches the window through a window event; the handler sees this render's state.
  const onAskRef = useRef<(d: AskVDetail) => void>(() => {});
  useEffect(() => {
    function onAsk(e: Event) {
      const d = (e as CustomEvent<unknown>).detail;
      if (isAskVDetail(d)) onAskRef.current(d);
    }
    window.addEventListener(ASK_V_EVENT, onAsk);
    return () => window.removeEventListener(ASK_V_EVENT, onAsk);
  }, []);
  // "Ask V this" with no question attached (the stuck offer's Teach me the idea, 2026-11-10).
  const onAskTextRef = useRef<(message: string, typed?: true) => void>(() => {});
  useEffect(() => {
    function onAskText(e: Event) {
      const d = (e as CustomEvent<unknown>).detail;
      if (isAskVTextDetail(d)) onAskTextRef.current(d.message, d.typed);
    }
    window.addEventListener(ASK_V_TEXT_EVENT, onAskText);
    return () => window.removeEventListener(ASK_V_TEXT_EVENT, onAskText);
  }, []);
  // Phones only: the button tucks away while the student scrolls down (useLauncherTucked).
  const [tucked, setTucked] = useLauncherTucked(open);
  // This window now catches Ask V itself (the listeners above run first): the launcher stops.
  useEffect(() => {
    onReady?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per mount
  }, []);
  // Back from sign-in with a test half built: reopen V on the builder.
  useEffect(() => {
    let pending: BuilderAnswers | null = null;
    try {
      const raw = sessionStorage.getItem(PENDING_BUILD_KEY);
      if (raw) {
        sessionStorage.removeItem(PENDING_BUILD_KEY);
        pending = JSON.parse(raw) as BuilderAnswers;
      }
    } catch {
      pending = null;
    }
    if (pending) {
      setResume(pending);
      setMode("builder");
      setOpen(true);
    }
  }, []);

  // This device's conversation, read after mount (storage does not exist on the server).
  const storageReadyRef = useRef(false);
  const lastAtRef = useRef(0);
  useEffect(() => {
    const stored = readStoredChat();
    if (stored) {
      setConversationId(stored.conversationId);
      setTurns(stored.turns);
      setUnread(stored.unread);
      lastAtRef.current = stored.lastAt;
      questionAtRef.current = stored.lastAt;
    } else {
      setConversationId(newConversationId());
      lastAtRef.current = Date.now();
    }
    storageReadyRef.current = true;
  }, []);
  useEffect(() => {
    if (!storageReadyRef.current || !conversationId) return;
    writeStoredChat({ v: 1, conversationId, lastAt: lastAtRef.current, unread, turns: keepable(turns) });
  }, [turns, unread, conversationId]);

  // Read by replies that land after an await: was the window open then?
  const openRef = useRef(open);
  // A late answer's conversation, to mark read once the window opens.
  const pendingSeenRef = useRef<string | null>(null);
  useEffect(() => {
    openRef.current = open;
    if (!open) return;
    setUnread(0);
    const seen = pendingSeenRef.current;
    if (seen) {
      pendingSeenRef.current = null;
      markSeen(seen);
    }
  }, [open]);

  // Current values for code that resumes after an await.
  const conversationIdRef = useRef<string | null>(null);
  const turnsRef = useRef<ChatTurn[]>([]);
  useEffect(() => {
    conversationIdRef.current = conversationId;
    turnsRef.current = turns;
  }, [conversationId, turns]);

  // Signed in: look for a late answer once this page load (throttled).
  // Signed out on a browser that has used its one question: show the sign-in button.
  useEffect(() => {
    let active = true;
    void fetchViewerSession().then((session) => {
      if (!active) return;
      setSignedIn(!!session);
      if (!session && anonAskedFromCookieHeader(document.cookie)) setSignInNeeded(true);
      if (session && accountCheckDue()) void loadAccountConversation();
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per mount, after storage is read
  }, []);

  const listRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const openRecordedRef = useRef(false);
  const accountCheckedRef = useRef(false);
  const pathname = usePublicPathname();
  // V is on intl.pyqvault.com too since 2026-11-19 (it was hidden there from 2026-10-30, while its Ask V
  // buttons still sent: students tapped and saw nothing). The server answers per site; here intl only
  // drops the practice-test builder, whose exams and pass checks are www's.
  const intl = useIntlSite();
  const cart = useCart();
  const placement = vPlacement(pathname, cart);
  // Study with V (2027-01-01): what the lesson under this window shows, when it is over one.
  const lessonAt = useSyncExternalStore(watchLessonPlace, lessonPlace, () => null);
  // From lg up V stands beside the lesson, so the lesson stays usable.
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const read = () => setWide(mq.matches);
    read();
    mq.addEventListener("change", read);
    return () => mq.removeEventListener("change", read);
  }, []);
  // The lesson moved to another question: the chat is no longer about the last one.
  const lessonKey = lessonAt?.key ?? null;
  useEffect(() => {
    if (!lessonKey) return;
    setAsked(null);
    setWorkingFor(null);
    setReplyingTo(null);
  }, [lessonKey]);

  // A repeat Ask V tap (2026-11-07) shows the explanation already given: the list
  // scrolls to that tap rather than to the bottom, until the next message.
  const focusTurnRef = useRef<number | null>(null);
  // The questions offered "Try it first" this chat session (2026-12-15): a second tap explains at once.
  const offeredRef = useRef<{ session: string | null; keys: Set<string> }>({ session: null, keys: new Set() });
  // V knows what is on the screen (0400, lib/chat/onScreen): when this chat was last about a question, and the
  // questions the student said they do not mean.
  const questionAtRef = useRef(0);
  const notMeantRef = useRef<Set<string>>(new Set());
  /** The answer V offers to talk about, with its first line, while V is open. */
  const [justDone, setJustDone] = useState<{ last: LastAnswer; stem: string } | null>(null);
  /** Goes up with every opening and every message sent, so a slow read never adds the button after either. */
  const justDoneRef = useRef(0);
  function scrollList() {
    const i = focusTurnRef.current;
    const el = i === null ? null : listRef.current?.querySelector(`[data-turn="${i}"]`);
    if (el) el.scrollIntoView({ block: "start" });
    else listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [turns]);

  // The latest reply's question card grows once its question loads, after the scroll above (2026-12-25): keep it in
  // view until the student touches the chat, unless they scrolled up. A lesson's "Your turn" card is closeNotes' own.
  const followRef = useRef({ on: true, top: 0 });
  const lastTurn = turns[turns.length - 1];
  const cardToShow =
    open && lastTurn?.role === "assistant" && lastTurn.card && !lastTurn.card.turn && !lastTurn.reveal ? `${turns.length - 1}:${lastTurn.card.id}` : null;
  useEffect(() => {
    const list = listRef.current;
    const card = cardToShow && list?.querySelector(`[data-turn-card="${cardToShow.split(":")[0]}"]`);
    if (!list || !card) return;
    const watch = new ResizeObserver(() => {
      if (!followRef.current.on) return;
      const cardTop = list.scrollTop + card.getBoundingClientRect().top - list.getBoundingClientRect().top;
      list.scrollTo({ top: cardScrollTop({ scrollHeight: list.scrollHeight, clientHeight: list.clientHeight, cardTop }) });
    });
    // The list too: the chat gets shorter when the buttons below it come back.
    watch.observe(card);
    watch.observe(list);
    const stop = () => watch.disconnect();
    list.addEventListener("pointerdown", stop, { once: true });
    list.addEventListener("keydown", stop, { once: true });
    return () => {
      stop();
      list.removeEventListener("pointerdown", stop);
      list.removeEventListener("keydown", stop);
    };
  }, [cardToShow]);

  // Phones: keep the panel on the visible area above the keyboard (lib/chat/panelBox).
  const [box, setBox] = useState<PanelBox | null>(null);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!open || !vv) return;
    const phone = window.matchMedia("(max-width: 639px)");
    const update = () => {
      setBox(panelBox(vv, phone.matches));
      scrollList();
    };
    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
      setBox(null);
    };
  }, [open]);

  // Email sign-in returns here without a page load, so V stays mounted: drop the sign-in button.
  useEffect(() => {
    if (signInNeeded && hasAuthCookie()) setSignInNeeded(false);
  }, [pathname, signInNeeded]);

  function close() {
    setOpen(false);
    setMode("chat");
    setResume(undefined);
  }
  // The launcher is hidden while V is open, so it takes focus back once it shows again.
  const wasOpen = useRef(false);
  useEffect(() => {
    // In a lesson there is no button: focus goes to the lesson's top bar, never its text box, which would open a phone's keyboard.
    if (!open && wasOpen.current) (launcherRef.current ?? document.getElementById("study-top"))?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  function openBuilder() {
    logBuilderStep("open");
    setResume(undefined);
    setMode("builder");
  }

  const building = mode === "builder";

  /**
   * An hour with no messages ends a session (owner, 2026-10-21): start a new
   * conversation, clearing the old messages, the tapped question and any reply.
   * Returns the conversation id to send with, and whether it is new.
   */
  function currentSessionId(): { id: string | null; fresh: boolean } {
    if (turnsRef.current.length === 0 || Date.now() - lastAtRef.current <= SESSION_IDLE_MS) {
      return { id: conversationIdRef.current, fresh: false };
    }
    const id = newConversationId();
    conversationIdRef.current = id;
    turnsRef.current = [];
    lastAtRef.current = Date.now();
    setConversationId(id);
    setTurns([]);
    setUnread(0);
    setAsked(null);
    setReplyingTo(null);
    return { id, fresh: true };
  }

  /** Is today's card waiting? Read when asked, so a new India day is noticed without a reload. */
  function dayDue(): boolean {
    return dayCardDue({
      signedIn,
      enabled: features.progress,
      hasSomething: showProgress,
      unread,
      seenDay: readSeenDay(),
      now: new Date(),
    });
  }

  async function loadDay() {
    setDayLoading(true);
    try {
      const res = await fetch("/api/chat/progress?view=day", { cache: "no-store" });
      if (!res.ok) return; // V keeps its greeting; the next open tries again.
      const j = (await res.json()) as { day: DayCard | null };
      writeSeenDay(new Date());
      setDayDot(false);
      setDay(j.day);
    } catch {
      // Offline: the greeting stands.
    } finally {
      setDayLoading(false);
    }
  }

  function screenState(): ScreenState {
    return {
      last: readLastAnswer(),
      pageQuestion: readPageQuestion(),
      noQuestionHere: pathname === STUDY_PATH && readPageQuestion() === null,
      path: pathname,
      now: Date.now(),
      chatAt: turnsRef.current.length > 0 ? lastAtRef.current : 0,
      questionAt: questionAtRef.current,
      dismissed: notMeantRef.current,
    };
  }

  /** On opening V: the question just answered, offered as one small button. No free answer, no message used. */
  async function offerJustAnswered() {
    const turn = ++justDoneRef.current;
    setJustDone(null);
    if (!signedIn || !(await readVFeatures()).screen) return;
    const last = justAnswered(screenState());
    if (!last) return;
    try {
      const res = await fetch(`/api/chat/question?id=${last.id}`);
      if (!res.ok) return;
      const { question } = (await res.json()) as { question?: { text?: unknown } };
      if (typeof question?.text !== "string" || turn !== justDoneRef.current) return;
      setJustDone({ last, stem: quoteSnippet(question.text) });
      sendActivity({ kind: "surface_viewed", surface: "v_screen", action: "shown", questionId: last.id });
    } catch {
      // Offline: V opens as it always did.
    }
  }

  // On opening, or once the sign-in is known when V was tapped before the page had read it.
  useEffect(() => {
    if (open && signedIn && mode === "chat") void offerJustAnswered();
    // Each opening asks once: the page's own changes while V is open must not bring the button back.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, signedIn]);

  function tapJustAnswered() {
    if (!justDone || sending) return;
    const { last } = justDone;
    sendActivity({ kind: "surface_viewed", surface: "v_screen", action: "tap", questionId: last.id });
    const d: AskVDetail = { questionId: last.id, chose: last.chose };
    setAsked(d);
    void askTyped(tapMessage(d), d);
  }

  /** "Is this what you are trying to look for?": the student's answer. Only Yes sends anything to V. */
  function screenAskChoice(d: AskVDetail & { notes?: undefined }, choice: "yes" | "different" | "other") {
    if (sending) return;
    sendActivity({ kind: "surface_viewed", surface: "v_screen", action: choice, questionId: d.questionId });
    if (choice === "yes") {
      setAsked(d);
      void askTyped(tapMessage(d), d, { label: SCREEN_COPY.yes });
    } else if (choice === "different") {
      void pickAnother(d.questionId, SCREEN_COPY.different);
    } else {
      addTurn({ role: "user", text: SCREEN_COPY.other, transient: true });
      addTurn({ role: "assistant", avatar: "talk", text: SCREEN_COPY.tellMe, transient: true });
      inputRef.current?.focus();
    }
  }

  /** Not this question, or A different question: their last few, to pick from. */
  async function pickAnother(notId: string, said: string) {
    notMeantRef.current.add(notId);
    setAsked(null);
    addTurn({ role: "user", text: said, transient: true });
    setSending(true);
    let list: RecentPick[] = [];
    try {
      const res = await fetch("/api/chat/recent", { cache: "no-store" });
      if (res.ok) list = parseRecentPicks(((await res.json()) as { questions?: unknown }).questions).filter((q) => q.id !== notId);
    } catch {
      // Nothing to list: V asks them to type it.
    } finally {
      setSending(false);
    }
    addTurn(
      list.length > 0
        ? { role: "assistant", avatar: "talk", text: SCREEN_COPY.which, transient: true, screenPick: list }
        : { role: "assistant", avatar: "talk", text: SCREEN_COPY.typeIt, transient: true }
    );
    if (list.length === 0) inputRef.current?.focus();
  }

  function screenPicked(p: RecentPick | null, from: string) {
    if (sending) return;
    sendActivity({ kind: "surface_viewed", surface: "v_screen", action: p ? "picked" : "none", questionId: p?.id ?? from });
    if (!p) {
      addTurn({ role: "user", text: SCREEN_COPY.none, transient: true });
      addTurn({ role: "assistant", avatar: "talk", text: SCREEN_COPY.typeIt, transient: true });
      inputRef.current?.focus();
      return;
    }
    notMeantRef.current.delete(p.id);
    const d: AskVDetail = { questionId: p.id, chose: p.chose };
    setAsked(d);
    void askTyped(tapMessage(d), d);
  }

  function openChat() {
    const { id: sessionId } = currentSessionId();
    // Once per mount, so reopening the panel doesn't inflate /dashboard/chat's open count.
    if (!openRecordedRef.current) {
      openRecordedRef.current = true;
      trackFunnelOnce("chat_launcher_click", "session");
      void fetch("/api/chat/open", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversationId: sessionId, pagePath: pathname }),
      }).catch(() => {});
    }
    void loadAccountConversation();
    // Over a lesson V answers the doubt: the day card, a gift and V's own offer wait for the next page.
    const inLesson = pathname === STUDY_PATH;
    if (mode === "chat" && !inLesson && dayDue()) void loadDay();
    if (mode === "chat" && !inLesson) showWaitingGift();
    else setPanelGift(null);
    // V comes back: today's offer stands in front of the day card, and the bubble goes.
    setComeBackBubble(null);
    setLaterSaid(null);
    const mark = comeBackMarkRef.current;
    if (mode === "chat" && !inLesson && comeBackOffer && comeBackWaiting(comeBackOffer, mark)) {
      setPanelComeBack(comeBackOffer);
      const markedToday = mark?.day === comeBackOffer.day && mark.questionId === comeBackOffer.questionId;
      if (!markedToday) noteComeBack(comeBackOffer, "shown");
    } else {
      setPanelComeBack(null);
    }
    setOpen(true);
  }

  /** Records what happened to today's offer: on this device at once, and on the server (0385) behind it. */
  function noteComeBack(offer: ComeBack, action: ComeBackAction) {
    const mark: ComeBackDeviceMark = { day: offer.day, questionId: offer.questionId, state: action === "shown" ? "shown" : "done" };
    comeBackMarkRef.current = mark;
    setComeBackMark(mark);
    try {
      window.localStorage.setItem(COMEBACK_DEVICE_KEY, JSON.stringify(mark));
    } catch {
      // Storage blocked: the server's row still keeps it to once a day.
    }
    void fetch("/api/chat/comeback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId: offer.questionId, action }),
    }).catch(() => {});
  }

  /** Try one: a question from the same topic, in the chat, as "Next question" gives it. */
  function tryComeBack(offer: ComeBack) {
    noteComeBack(offer, "tap");
    setComeBackBubble(null);
    setPanelComeBack(null);
    if (!open) openChat();
    // V's question stays above their yes.
    if (!sending) addTurn({ role: "assistant", avatar: "talk", text: comeBackText(offer), transient: true, face: true });
    void moreLike(offer.questionId, undefined, COMEBACK_TRY_LABEL);
  }

  /** Not now: set aside for today; the day card shows. */
  function laterComeBack(offer: ComeBack) {
    if (open) setLaterSaid(offer);
    noteComeBack(offer, "dismiss");
    setComeBackBubble(null);
    setPanelComeBack(null);
  }

  /** Once per page load: a signed-in student's newer conversation from another device. */
  async function loadAccountConversation() {
    if (accountCheckedRef.current) return;
    accountCheckedRef.current = true;
    try {
      const res = await fetch("/api/chat/history");
      noteAccountChecked();
      const data = (await res.json().catch(() => ({}))) as { conversation?: unknown };
      if (!res.ok || !data.conversation) return;
      const account = parseStoredChat(JSON.stringify({ v: 1, unread: 0, ...(data.conversation as object) }));
      if (!account) return;
      // Refs, not state: this resolves after an await, possibly after the student typed.
      const currentId = conversationIdRef.current;
      const current = turnsRef.current;
      const device =
        currentId && current.length > 0
          ? { v: 1 as const, conversationId: currentId, lastAt: lastAtRef.current, unread: 0, turns: keepable(current) }
          : null;
      const lateAnswer = account.unread > 0;
      // An unread late answer is shown even over a newer chat here, or it would never be read.
      if (!lateAnswer && preferNewer(device, account) !== account) return;
      // Opening a late answer counts as a message, so the session does not end under the student.
      lastAtRef.current = lateAnswer ? Date.now() : Math.max(account.lastAt, lastAtRef.current);
      setConversationId(account.conversationId);
      setTurns(account.turns);
      if (!lateAnswer) return;
      if (openRef.current) {
        markSeen(account.conversationId);
      } else {
        pendingSeenRef.current = account.conversationId;
        setUnread(account.unread);
        setTucked(false);
        celebrate("Sorry for the wait! I've answered your earlier question. Tap me to read.", "talk");
      }
    } catch {
      // Signed out or offline: the device's copy stands.
    }
  }

  /** A fresh reply has shown its last line: what goes under it may show. */
  function endReveal(index: number) {
    setTurns((all) => all.map((t, i) => (i === index && t.role === "assistant" ? { ...t, reveal: false } : t)));
  }

  /** A notes part opened in the panel over V: from a lesson's map (turn + part) or a link in a reply. */
  function openNotes(href: string, from: HTMLButtonElement | null, at: { turn: number; part: number } | null) {
    readFromRef.current = from;
    setReading({ href, turn: at?.turn ?? null, part: at?.part ?? null });
  }

  /**
   * The panel closed: back in V. A part read from a lesson's map puts that part's question
   * under the map as Your turn (2026-11-27), in place of any earlier part's.
   */
  function closeNotes() {
    const r = reading;
    setReading(null);
    if (!r || r.turn === null || r.part === null) return;
    const { turn, part } = r;
    // The card lands under the map, below the fold on a phone: when this lesson is the latest message, keep the
    // card's TOP at the top of the chat while it loads. It mounts as a short placeholder, so the chat cannot scroll
    // far enough until the question arrives; scrolling once was not enough (a browser check stopped half way).
    const atEnd = turn === turns.length - 1 && !!turns[turn]?.lesson && !!partTryCard(turns[turn].lesson!, part);
    if (atEnd) {
      setTimeout(() => {
        const list = listRef.current;
        const card = list?.querySelector(`[data-turn-card="${turn}"]`);
        if (!list || !card) return;
        const toCard = () => list.scrollTo({ top: list.scrollTop + card.getBoundingClientRect().top - list.getBoundingClientRect().top - 8 });
        toCard();
        const watch = new ResizeObserver(toCard);
        watch.observe(card);
        setTimeout(() => watch.disconnect(), 3000);
      }, 60);
    }
    setTurns((all) =>
      all.map((t, i) => {
        if (i !== turn || t.role !== "assistant" || !t.lesson) return t;
        const card = partTryCard(t.lesson, part);
        return card ? { ...t, card: { id: card.id, kind: "try" as const, turn: true, ...(card.again ? { again: true } : {}) } } : t;
      })
    );
  }

  /** A message from the student or V. A reply that lands with the window shut is announced. */
  function addTurn(turn: ChatTurn) {
    if (!turn.transient) lastAtRef.current = Date.now();
    // The chat is about this question now, not the one last answered on the page (lib/chat/onScreen).
    if (turn.role === "user" ? turn.asked || turn.photo : turn.explained || turn.card || turn.learnTry) questionAtRef.current = Date.now();
    if (turn.role === "user") {
      justDoneRef.current += 1;
      setJustDone(null);
    }
    setTurns((t) => [...t, turn]);
    if (turn.role === "assistant" && !turn.transient && !openRef.current) {
      setUnread((u) => u + 1);
      setTucked(false); // a phone scrolled down had tucked the launcher away
      celebrate("I've replied. Tap me to read.", "talk");
    }
  }

  function clearChat() {
    try {
      localStorage.removeItem(LOCAL_CHAT_KEY);
    } catch {
      // Storage blocked: the fresh id below is enough.
    }
    // Signed in, V also forgets earlier chats from before now (migration 0384, lib/chat/chatMemory.ts).
    if (signedIn) void fetch("/api/chat/forget", { method: "POST" }).catch(() => {});
    lastAtRef.current = Date.now();
    setConversationId(newConversationId());
    setTurns([]);
    setUnread(0);
    setAsked(null);
    setReplyingTo(null);
    toast.success("Chat cleared");
  }

  async function giveFeedback(index: number, value: 1 | -1) {
    const turn = turns[index];
    if (!turn || turn.role !== "assistant" || !turn.id || !conversationId) return;
    const previous = turn.feedback === 1 || turn.feedback === -1 ? turn.feedback : null;
    const next = previous === value ? null : value;
    const setAt = (feedback: 1 | -1 | null) =>
      setTurns((all) => all.map((t, i) => (i === index && t.role === "assistant" ? { ...t, feedback } : t)));
    setAt(next);
    try {
      const res = await fetch("/api/chat/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: turn.id, conversationId, value: next }),
      });
      if (!res.ok) throw new Error(String(res.status));
      toast.success(next === null ? "Feedback removed" : "Thanks, that helps V get better");
    } catch {
      setAt(previous);
      toast.error("Couldn't save that. Please try again.");
    }
  }

  /**
   * Yes or No to "Did you understand?" under an explanation (migration 0182).
   * A No also asks V, as the student, to explain it more simply.
   */
  async function answerUnderstood(index: number, value: boolean) {
    const turn = turns[index];
    if (!turn || turn.role !== "assistant" || !turn.id || !conversationId) return;
    const setAt = (understood: boolean | null) =>
      setTurns((all) => all.map((t, i) => (i === index && t.role === "assistant" ? { ...t, understood } : t)));
    setAt(value);
    try {
      const res = await fetch("/api/chat/understood", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: turn.id, conversationId, value }),
      });
      if (!res.ok) throw new Error(String(res.status));
    } catch {
      setAt(null);
      toast.error("Couldn't save that. Please try again.");
      return;
    }
    // A signed-in No sends the question to Fix your mistakes (2026-11-08):
    // refresh the count the header badge and /me show.
    if (!value && signedIn) invalidatePulse();
    if (!value) {
      // A reply with numbered steps asks which one lost them first (V_LEARNING_LOOP.md step 4, 2026-11-10).
      const steps = replySteps(turn.text);
      if (steps >= 2) {
        setTurns((all) => all.map((t, i) => (i === index && t.role === "assistant" ? { ...t, stepChoices: steps } : t)));
      } else {
        void askTyped(NOT_UNDERSTOOD);
      }
    }
  }

  /** "Which step lost you?": a step number, or 0 for "All of it". */
  function pickStuckStep(index: number, step: number) {
    if (sending) return;
    setTurns((all) => all.map((t, i) => (i === index && t.role === "assistant" ? { ...t, stepSent: true } : t)));
    void askTyped(step > 0 ? stuckStepMessage(step) : NOT_UNDERSTOOD);
  }

  /**
   * "How's my progress" (2026-10-27): the card of the student's own numbers.
   * No AI call and nothing stored, so it costs no message and stays on this screen only.
   */
  /**
   * "Teach me a chapter" (2026-11-21, owner-approved mockup E): V offers the
   * chapters with most mistakes waiting (the pulse's, the same list as /me's
   * "Your weak spots"), so nobody has to type a chapter name. With none to offer
   * it simply asks V, which asks which chapter.
   */
  function startTeachChapter() {
    if (sending) return;
    sendActivity({ kind: "surface_viewed", surface: "teach_chapter", action: "tap", from: "v_button" });
    const weak = pulse?.weak ?? [];
    const action = teachTapAction({ signInNeeded, weakCount: weak.length });
    if (action === "sign_in") {
      // The server would only refuse (owner, 2026-12-21): show the sign-in reply here, nothing sent.
      addTurn({ role: "user", text: "Teach me a chapter", transient: true });
      addTurn({ role: "assistant", avatar: "idle", text: SIGN_IN_TO_ASK_REPLY, signIn: true, transient: true });
      return;
    }
    if (action === "ask") {
      void askTyped(TEACH_ANY_CHAPTER, null);
      return;
    }
    addTurn({ role: "user", text: "Teach me a chapter", transient: true });
    addTurn({
      role: "assistant",
      avatar: "idle",
      text: "Sure. Which one? These have the most mistakes waiting for you:",
      teachPick: weak.map((w) => ({ chapterId: w.chapterId, name: w.name, place: w.place })),
      transient: true,
    });
  }

  function teachPicked(p: { chapterId: string; name: string; place: string } | null) {
    if (sending) return;
    if (p) sendActivity({ kind: "surface_viewed", surface: "teach_chapter", action: "tap", from: "v_pick", chapterId: p.chapterId });
    void askTyped(p ? teachChapterMessage({ chapter: p.name, place: p.place }) : TEACH_ANY_CHAPTER, null);
  }

  /** Go on (2026-11-21): the lesson's next part. Carried client-side too, in case V answers without the tool. */
  function lessonGoOn(l: VLesson) {
    const message = goOnMessage(l);
    if (sending || !message || l.next === null) return;
    sendActivity({ kind: "surface_viewed", surface: "teach_chapter", action: "tap", from: "lesson_go_on" });
    void askTyped(message, null, { carryLesson: carriedLesson(l, l.next) });
  }

  function lessonSimpler(l: VLesson) {
    if (sending) return;
    sendActivity({ kind: "surface_viewed", surface: "teach_chapter", action: "tap", from: "lesson_simpler" });
    void askTyped(simplerMessage(l), null, { carryLesson: carriedLesson(l) });
  }

  function showProgressCard() {
    if (sending) return;
    trackFunnel("v_progress_tap", { action: "open" });
    addTurn({ role: "user", text: "How's my progress?", transient: true });
    addTurn({ role: "assistant", avatar: "idle", text: "Here's where you stand.", progress: true, transient: true });
  }

  /**
   * "My plan for today" (2026-11-08, owner's name for it): pins today's plan
   * at the top of the chat for the rest of the day and opens it (2026-11-22).
   * Built from numbers, so it costs no message.
   */
  function showPathCard() {
    if (sending) return;
    trackFunnel("v_path_tap", { action: "open" });
    pinPlan();
    listRef.current?.scrollTo({ top: 0 });
  }

  /**
   * "One more like this" under explanation `index` (2026-11-08): another question from the
   * explained question's subtopic as a card to try. No AI call, so it uses none of the hour's messages.
   */
  async function oneMoreLikeThis(index: number) {
    const turn = turns[index];
    if (sending || !turn || turn.role !== "assistant" || !turn.explainedQuestionId) return;
    setTurns((all) => all.map((t, i) => (i === index && t.role === "assistant" ? { ...t, moreTaken: true } : t)));
    // The card carries the explained question, so its pick is linked to this explanation (0250).
    const ok = await moreLike(turn.explainedQuestionId, turn.explainedQuestionId);
    if (!ok) setTurns((all) => all.map((t, i) => (i === index && t.role === "assistant" ? { ...t, moreTaken: false } : t)));
  }

  /**
   * "Write it for the board" under explanation `index` (0286): the stored board answer, or one written now.
   * No AI call when it is stored, and none of the hour's messages either way. The conversation id is the
   * one the explanation is in (never a fresh session): the answer's thumbs prove ownership by it.
   */
  async function writeForBoard(index: number) {
    const turn = turns[index];
    if (sending || !turn || turn.role !== "assistant" || !turn.boardQuestionId) return;
    const questionId = turn.boardQuestionId;
    trackFunnel("v_board_answer_tap");
    setTurns((all) => all.map((t, i) => (i === index && t.role === "assistant" ? { ...t, boardTaken: true } : t)));
    addTurn({ role: "user", text: BOARD_ANSWER_MESSAGE });
    setSending(true);
    try {
      const res = await fetch("/api/chat/board-answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId, conversationId: conversationIdRef.current, pagePath: pathname }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; answer?: string; marks?: number; id?: string | null; error?: string };
      if (!res.ok || !data.ok || typeof data.answer !== "string") throw new Error(data.error || String(res.status));
      if (data.id) addTurn(boardTurn(data.answer, data.id, data.marks));
      else addTurn({ role: "assistant", avatar: "laugh", text: data.answer });
    } catch (err) {
      const errorText = err instanceof Error && err.message && !/^\d+$/.test(err.message) ? err.message : "Couldn't get the board answer. Please try again.";
      addTurn({ role: "assistant", avatar: "idle", text: errorText, transient: true });
      toast.error(errorText);
      setTurns((all) => all.map((t, i) => (i === index && t.role === "assistant" ? { ...t, boardTaken: false } : t)));
    } finally {
      setSending(false);
    }
  }

  /** Count a step-chip tap (POST /api/chat/steps). Best effort: a lost count never stops the student. */
  function countStep(questionId: string, action: "tap" | "explain" | "reply", step: number): Promise<unknown> {
    return fetch("/api/chat/steps", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId, action, step }),
    }).catch(() => undefined);
  }

  /**
   * The check in reply `index` was answered (0373): the pick shows at once and the server keeps it. The first
   * tap is final, here as on the server.
   */
  function answerCheck(index: number, pick: number) {
    const turn = turns[index];
    if (!turn || turn.role !== "assistant" || !turn.id || !turn.check || turn.checkPick !== undefined) return;
    const id = turn.id;
    setTurns((all) => all.map((t, i) => (i === index && t.role === "assistant" ? { ...t, checkPick: pick } : t)));
    void fetch("/api/chat/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, pick }),
    })
      .then(async (res) => {
        if (!res.ok) {
          toast.error("Your answer to the check was not saved.");
          return;
        }
        // A missed shared check is in Back to basics now (0398): the card says so.
        const { learn } = (await res.json().catch(() => ({}))) as { learn?: { concept?: unknown; name?: unknown } };
        if (typeof learn?.concept !== "string" || typeof learn.name !== "string") return;
        const checkLearn = { concept: learn.concept, name: learn.name };
        setTurns((all) => all.map((t) => (t.role === "assistant" && t.id === id ? { ...t, checkLearn } : t)));
      })
      .catch(() => toast.error("Your answer to the check was not saved."));
  }

  /** A step of explanation `index` was tapped (0-based): its chips show, or close when it was open (2026-11-15). */
  function tapStep(index: number, step: number) {
    const turn = turns[index];
    if (!turn || turn.role !== "assistant" || !turn.stepQuestionId) return;
    const opening = turn.tappedStep !== step;
    setTurns((all) =>
      all.map((t, i) => (i === index && t.role === "assistant" ? { ...t, tappedStep: opening ? step : undefined } : t))
    );
    if (opening) void countStep(turn.stepQuestionId, "tap", step);
  }

  /**
   * Explain on step `step` (0-based) of explanation `index`: V explains that step alone. The
   * message replies to the explanation, so V is told the step's own text even when it has
   * left V's memory, and the question goes to Fix your mistakes like a No.
   */
  function explainStep(index: number, step: number) {
    const turn = turns[index];
    if (sending || !turn || turn.role !== "assistant" || !turn.id || !turn.stepQuestionId) return;
    const questionId = turn.stepQuestionId;
    // Explain sends the question to Fix your mistakes (server side): refresh the count once it is written.
    void countStep(questionId, "explain", step).then(() => invalidatePulse());
    setTurns((all) => all.map((t, i) => (i === index && t.role === "assistant" ? { ...t, tappedStep: undefined } : t)));
    // The tapped question's pick, when the explanation is about it; else none known.
    const chose = asked && !asked.notes && asked.questionId === questionId ? asked.chose : null;
    const stepText = replyParts(turn.text)?.steps[step] ?? "";
    void askTyped(explainStepMessage(step + 1), { questionId, chose }, {
      hideAsked: true,
      replyTo: { id: turn.id, text: `Step ${step + 1}: ${stepText}`, step: step + 1 },
    });
  }

  /** Reply on step `step` (0-based) of explanation `index`: the step is quoted above the typing box. */
  function replyToStep(index: number, step: number) {
    const turn = turns[index];
    if (!turn || turn.role !== "assistant" || !turn.id || !turn.stepQuestionId) return;
    void countStep(turn.stepQuestionId, "reply", step);
    setTurns((all) => all.map((t, i) => (i === index && t.role === "assistant" ? { ...t, tappedStep: undefined } : t)));
    const stepText = replyParts(turn.text)?.steps[step] ?? "";
    setReplyingTo({ id: turn.id, text: `Step ${step + 1}: ${stepText}`, step: step + 1 });
    inputRef.current?.focus();
  }

  /**
   * Another question from `questionId`'s subtopic, as a card to try: under an explanation, and
   * after a right follow-up (2026-11-10). `after` is the explained question, when there is one.
   */
  async function moreLike(questionId: string, after?: string, label: string = NEXT_QUESTION_LABEL): Promise<boolean> {
    if (sending) return false;
    trackFunnel("v_more_like_this_tap");
    addTurn({ role: "user", text: label, transient: true });
    setSending(true);
    try {
      const res = await fetch("/api/chat/similar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; questionId?: string | null; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || String(res.status));
      addTurn(
        typeof data.questionId === "string"
          ? {
              role: "assistant",
              avatar: "laugh",
              text: "Here's one to try.",
              card: { id: data.questionId, kind: "try", ...(after ? { after } : {}) },
              transient: true,
            }
          : { role: "assistant", avatar: "idle", text: "There's no other question on this topic to try right now.", transient: true }
      );
      return true;
    } catch {
      const errorText = "Couldn't get another question. Please try again.";
      addTurn({ role: "assistant", avatar: "idle", text: errorText, transient: true });
      toast.error(errorText);
      return false;
    } finally {
      setSending(false);
    }
  }

  /**
   * The pass was bought from the offer under reply `index`: the page's cards
   * open again, the offer goes, and the question that met the limit is asked
   * again, so the student gets their answer without leaving the chat.
   */
  function afterPassBought(index: number) {
    liftDailyLimit();
    setTurns((all) => all.map((t, i) => (i === index && t.role === "assistant" ? { ...t, offer: undefined, hourlyOffer: undefined } : t)));
    const asked = turnsRef.current[index - 1];
    if (asked?.role === "user") void askTyped(asked.text);
  }

  /** What an Ask V tap sends: the student's own line, saying what they did with the question. */
  function tapMessage(d: AskVDetail): string {
    return d.notes ? askVMessage(null) : askVMessage(d.chose, d);
  }

  onAskRef.current = (d: AskVDetail) => {
    const message = tapMessage(d);
    setMode("chat");
    // Ends an idle session first (currentSessionId empties turnsRef), so only this session's taps match.
    openChat();
    // Ask V more on the card's "How did you get it?" box (2026-12-26): keep the card's exchange, then wait
    // for the student's next message about that question. Nothing is sent and nothing is offered.
    const carry = d.notes ? undefined : d.carry;
    if (carry) {
      const next = adoptCarried({ conversationId: conversationIdRef.current ?? carry.conversationId, turns: turnsRef.current }, carry);
      conversationIdRef.current = next.conversationId;
      turnsRef.current = next.turns;
      lastAtRef.current = Date.now();
      setConversationId(next.conversationId);
      setTurns(next.turns);
      setAsked(d);
      setReplyingTo(null);
      setWorkingFor(null);
      focusTurnRef.current = null;
      requestAnimationFrame(() => {
        scrollList();
        inputRef.current?.focus();
      });
      return;
    }
    // Already explained in this session: reopen that explanation, no new answer (2026-11-07).
    const earlier = explainedTap(turnsRef.current, askedCardOf(d, pathname), message);
    // A notes question belongs to its page: a message typed on another page is not about it (askedOnPage).
    setAsked(d.notes ? { ...d, page: pathname ?? undefined } : d);
    setReplyingTo(null);
    setWorkingFor(null);
    if (earlier >= 0) {
      focusTurnRef.current = earlier;
      requestAnimationFrame(scrollList);
      return;
    }
    focusTurnRef.current = null;
    // "Try it first" (2026-12-15): a question not yet answered gets the offer before any explanation.
    // Read as a promise: on a first tap the window has only just mounted.
    // "How did you get it?" (2026-12-15): a wrong pick gets that question first.
    void readVFeatures().then(async (f) => {
      const offered = offeredKeys();
      const card = askedCardOf(d, pathname);
      const key = tryFirstKey(d);
      if (key && offersTryFirst(d, f.tryFirst, offered)) {
        offered.add(key);
        // Both transient: nothing was sent, so nothing of it is kept or counted.
        addTurn({ role: "user", text: message, transient: true, ...(card ? { asked: card } : {}) });
        addTurn({ role: "assistant", avatar: "laugh", text: TRY_FIRST_LINE, transient: true, tryFirst: d });
        sendActivity({ kind: "surface_viewed", surface: "v_try_first", action: "shown", questionId: key });
        requestAnimationFrame(scrollList);
        return;
      }
      const askKey = askFirstKey(d);
      // V remembers the slip (2026-12-15): a saved slip in this topic takes the place of "How did you get it?".
      if (askKey && !d.notes && d.chose && offersSlip(d, f.rememberSlip, offered)) {
        const saved = await readSlip(d.questionId);
        if (saved && !offered.has(askKey)) {
          offered.add(askKey);
          addTurn({ role: "user", text: message, transient: true, ...(card ? { asked: card } : {}) });
          addTurn({ role: "assistant", avatar: "laugh", text: slipLine({ ...saved, savedAt: new Date(saved.savedAt), now: new Date() }), transient: true, slip: d });
          sendActivity({ kind: "surface_viewed", surface: "v_slip", action: "shown", questionId: d.questionId });
          requestAnimationFrame(scrollList);
          return;
        }
      }
      if (askKey && !d.notes && d.chose && offersAskFirst(d, f.askFirst, offered)) {
        offered.add(askKey);
        // Transient too: the student's working is what gets sent, with this tap's question.
        addTurn({ role: "user", text: message, transient: true, ...(card ? { asked: card } : {}) });
        addTurn({ role: "assistant", avatar: "laugh", text: askFirstLine(d.chose), transient: true, askFirst: d });
        setWorkingFor(d);
        sendActivity({ kind: "surface_viewed", surface: "v_ask_first", action: "shown", questionId: d.questionId });
        requestAnimationFrame(() => {
          scrollList();
          inputRef.current?.focus();
        });
        return;
      }
      void askTyped(message, d);
    });
  };

  /** The questions offered "Try it first" in this chat session: once each (lib/chat/tryFirst.ts). */
  function offeredKeys(): Set<string> {
    const session = conversationIdRef.current;
    if (offeredRef.current.session !== session) offeredRef.current = { session, keys: new Set() };
    return offeredRef.current.keys;
  }

  /**
   * A choice on the try-first offer at `index`. The offer and the tap above it stay on screen, but only
   * what was really sent is kept: Give me a hint sends the hint message about the same question, Just
   * explain sends the tap's own message (so a repeat tap still reopens that explanation), and Let me
   * try first closes V so the student can answer on the page.
   */
  function tryFirstChoice(index: number, choice: "hint" | "try" | "explain") {
    const offer = turns[index];
    if (!offer || offer.role !== "assistant" || !offer.tryFirst) return;
    if (choice !== "try" && sending) return;
    const d = offer.tryFirst;
    const key = tryFirstKey(d);
    if (key) sendActivity({ kind: "surface_viewed", surface: "v_try_first", action: choice, questionId: key });
    if (choice === "try") {
      addTurn({ role: "user", text: TRY_FIRST_BUTTONS.try, transient: true });
      close();
    } else if (choice === "hint") void askTyped(HINT_MESSAGE, d, { hintFor: d, label: TRY_FIRST_BUTTONS.hint });
    else void askTyped(tapMessage(d), d, { label: TRY_FIRST_BUTTONS.explain });
  }

  /** A button under V's hint: answer it on the page now, or have it explained after all. */
  function afterHint(index: number, choice: "try" | "explain") {
    const turn = turns[index];
    if (!turn || turn.role !== "assistant" || !turn.hintFor || turn.hintTaken) return;
    if (choice === "explain" && sending) return;
    const d = turn.hintFor;
    const key = tryFirstKey(d);
    if (key) sendActivity({ kind: "surface_viewed", surface: "v_try_first", action: choice === "try" ? "hint_try" : "hint_explain", questionId: key });
    setTurns((all) => all.map((t, i) => (i === index && t.role === "assistant" ? { ...t, hintTaken: true } : t)));
    if (choice === "try") {
      addTurn({ role: "user", text: HINT_BUTTONS.try, transient: true });
      close();
    } else void askTyped(tapMessage(d), d, { label: HINT_BUTTONS.explain });
  }

  /**
   * A button on "How did you get it?" at `index`. I guessed sends GUESSED_MESSAGE about the same
   * question under the question already shown; Just explain sends the tap's own message, shown as the
   * choice they tapped.
   */
  function askFirstChoice(index: number, choice: "guessed" | "explain") {
    const offer = turns[index];
    if (sending || !offer || offer.role !== "assistant" || !offer.askFirst) return;
    const d = offer.askFirst;
    if (d.notes) return;
    sendActivity({ kind: "surface_viewed", surface: "v_ask_first", action: choice, questionId: d.questionId });
    setWorkingFor(null);
    if (choice === "guessed") {
      void guessed(d);
      return;
    }
    void askTyped(tapMessage(d), d, { label: ASK_FIRST_BUTTONS.explain });
  }

  /**
   * I guessed: no working to look at, so the three basics are offered before V is asked anything (0398).
   * With none to offer, the message goes straight away, as it always did.
   */
  async function guessed(d: AskVDetail & { notes?: undefined }) {
    if (!(await readVFeatures()).basicsCheck) {
      void askTyped(GUESSED_MESSAGE, d, { hideAsked: true });
      return;
    }
    const said: ChatTurn = { role: "user", text: GUESSED_MESSAGE, transient: true };
    addTurn(said);
    setSending(true);
    let set: BasicsTurn["set"] | null = null;
    try {
      const res = await fetch(`/api/chat/basics?q=${encodeURIComponent(d.questionId)}`);
      if (res.ok) set = parseBasicsSet(((await res.json()) as { basics?: unknown }).basics);
    } catch {
      // No offer: V explains.
    }
    setSending(false);
    if (!set) {
      void askTyped(GUESSED_MESSAGE, d, { hideAsked: true, said: true });
      return;
    }
    addTurn({
      role: "assistant",
      avatar: "laugh",
      text: "",
      transient: true,
      basics: { set, state: "offer", at: 0, picks: [], saved: true, questionId: d.questionId, then: d },
    });
    sendActivity({ kind: "surface_viewed", surface: "v_basics", action: "shown", questionId: d.questionId });
  }

  /** Change the basics check on one turn. */
  function setBasics(turn: ChatTurn, change: (b: NonNullable<Extract<ChatTurn, { role: "assistant" }>["basics"]>) => Partial<BasicsTurn>) {
    const set = turn.role === "assistant" ? turn.basics?.set : undefined;
    if (!set) return;
    // Found by its set, which never changes: the turn itself is a new object after every pick.
    setTurns((all) => all.map((t) => (t.role === "assistant" && t.basics?.set === set ? { ...t, basics: { ...t.basics, ...change(t.basics) } } : t)));
  }

  /** The check is over: the held explanation shows, or, after I guessed, V is asked for it now. */
  function endBasics(turn: ChatTurn) {
    if (turn.role !== "assistant" || !turn.basics || turn.basics.state === "done") return;
    const { then } = turn.basics;
    setBasics(turn, () => ({ state: "done" }));
    if (then) void askTyped(GUESSED_MESSAGE, then, { hideAsked: true, said: true, basicsAsked: true });
  }

  /** Yes, check my basics; Not now, just explain; Stop and explain. */
  function answerBasics(turn: ChatTurn, answer: "yes" | "no" | "stop", typed?: string) {
    if (turn.role !== "assistant" || !turn.basics || (answer !== "yes" && turn.basics.then && sending)) return;
    sendActivity({ kind: "surface_viewed", surface: "v_basics", action: answer, questionId: turn.basics.questionId });
    if (answer !== "stop") setBasics(turn, () => ({ said: typed ?? BASICS_BUTTONS[answer] }));
    if (answer === "yes") setBasics(turn, () => ({ state: "asking" }));
    else endBasics(turn);
  }

  function pickBasic(turn: ChatTurn, pick: number, seconds: number) {
    if (turn.role !== "assistant" || !turn.basics || turn.basics.picks.length !== turn.basics.at) return;
    const basic = turn.basics.set[turn.basics.at];
    setBasics(turn, (b) => ({ picks: [...b.picks, pick] }));
    void saveBasicPick(basic, pick, seconds, "v_basics").then((kept) => {
      if (!kept) setBasics(turn, () => ({ saved: false }));
    });
  }

  function nextBasic(turn: ChatTurn) {
    if (turn.role !== "assistant" || !turn.basics) return;
    if (turn.basics.at < turn.basics.set.length - 1) {
      setBasics(turn, (b) => ({ at: b.at + 1 }));
      return;
    }
    if (turn.basics.then && sending) return;
    sendActivity({ kind: "surface_viewed", surface: "v_basics", action: "done", questionId: turn.basics.questionId });
    endBasics(turn);
  }

  /** The signed-in student's saved slip for this question's topic (GET /api/chat/slip), or null. */
  async function readSlip(questionId: string): Promise<SavedSlip | null> {
    try {
      const res = await fetch(`/api/chat/slip?q=${encodeURIComponent(questionId)}`);
      if (!res.ok) return null;
      return parseSavedSlip(((await res.json()) as { slip?: unknown }).slip);
    } catch {
      return null;
    }
  }

  /**
   * A button on the slip reminder at `index` (lib/chat/rememberSlip.ts). Yes, same sends SAME_SLIP_MESSAGE
   * under the reminder, which stays; Just explain sends the tap's own message, shown as the choice; No, something else and Forget this go on to "How did you get it?" (Forget this
   * also deletes the slip and takes the reminder away).
   */
  function slipChoice(index: number, choice: "same" | "other" | "explain" | "forget") {
    const turn = turns[index];
    if (sending || !turn || turn.role !== "assistant" || !turn.slip || turn.slipTaken) return;
    const d = turn.slip;
    if (d.notes || !d.chose) return;
    sendActivity({ kind: "surface_viewed", surface: "v_slip", action: choice, questionId: d.questionId });
    if (choice === "same") {
      setTurns((all) => all.map((t) => (t === turn ? { ...t, slipTaken: true } : t)));
      void askTyped(SAME_SLIP_MESSAGE, d, { hideAsked: true, sameSlip: true });
      return;
    }
    if (choice === "explain") {
      setTurns((all) => all.map((t) => (t === turn ? { ...t, slipTaken: true } : t)));
      void askTyped(tapMessage(d), d, { label: SLIP_BUTTONS.explain });
      return;
    }
    if (choice === "forget") {
      setTurns((all) => all.filter((t) => t !== turn));
      void forgetSlip(d.questionId);
    } else {
      setTurns((all) => all.map((t) => (t === turn ? { ...t, slipTaken: true } : t)));
      addTurn({ role: "user", text: `${SLIP_BUTTONS.other}.`, transient: true });
    }
    // Today's "How did you get it?" in its place: the typed working is sent, and its slip saved in place of this one.
    addTurn({ role: "assistant", avatar: "laugh", text: askFirstLine(d.chose), transient: true, askFirst: d });
    setWorkingFor(d);
    sendActivity({ kind: "surface_viewed", surface: "v_ask_first", action: "shown", questionId: d.questionId });
    requestAnimationFrame(() => {
      scrollList();
      inputRef.current?.focus();
    });
  }

  /** Forget this: delete the saved slip for the question's topic (DELETE /api/chat/slip). */
  async function forgetSlip(questionId: string) {
    try {
      const res = await fetch(`/api/chat/slip?q=${encodeURIComponent(questionId)}`, { method: "DELETE" });
      if (!res.ok) throw new Error(String(res.status));
      toast.success("Done. V won't bring that up again.");
    } catch {
      toast.error("V couldn't forget that just now. Please try again.");
    }
  }

  onAskTextRef.current = (message: string, typed?: true) => {
    setMode("chat");
    openChat();
    setAsked(null);
    setWorkingFor(null);
    setReplyingTo(null);
    focusTurnRef.current = null;
    void (typed ? askTyped(message, undefined, { typed }) : askTyped(message, null));
  };

  // Study with V (2027-01-01): a lesson opened from this chat comes back to it, on the page it was opened from.
  const seenPathRef = useRef(pathname);
  useEffect(() => {
    if (!conversationId) return;
    const left = seenPathRef.current === STUDY_PATH && pathname !== STUDY_PATH;
    seenPathRef.current = pathname;
    if (pathname === STUDY_PATH) arriveFromV();
    const from = wentToLesson() ? cameFromV() : null;
    const next = reopenOn(from, pathname);
    if (next !== "wait") forgetFromV();
    if (next === "open") {
      if (!open) openChat();
    } else if (left) close();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per page reached
  }, [pathname, conversationId]);

  // What V's launcher caught before this window loaded (PAGE_WEIGHT_SPEC.md item 2): a tap on
  // the button or an Ask V. Acted on once each, and only after the saved chat is read above,
  // since a message needs this device's conversation id and an Ask V checks earlier answers.
  const handledStartRef = useRef<number | null>(null);
  useEffect(() => {
    if (!start || !conversationId || handledStartRef.current === start.seq) return;
    handledStartRef.current = start.seq;
    switch (start.kind) {
      case "open":
        openChat();
        break;
      case "ask":
        onAskRef.current(start.detail);
        break;
      case "askText":
        onAskTextRef.current(start.message, start.typed);
        break;
      case "quiet":
        break;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- acts per start, once the conversation is known
  }, [start, conversationId]);

  function startReply(id: string, text: string) {
    setReplyingTo({ id, text });
    inputRef.current?.focus();
  }

  /**
   * A photo of a question (0364, lib/chat/photo.ts): shrunk on the device, read by POST /api/chat/photo,
   * then sent as the student's message with the photo's id. Its thumbnail shows at once, while it is read.
   */
  async function sendPhoto(file: File) {
    if (sending) return;
    setSending(true);
    const fail = (text: string) => {
      addTurn({ role: "assistant", avatar: "idle", text, transient: true });
      toast.error(text);
    };
    let shrunk: { blob: Blob; thumb: string };
    try {
      shrunk = await shrinkPhoto(file);
    } catch (e) {
      setSending(false);
      fail(e instanceof Error ? e.message : "This photo could not be opened.");
      return;
    }
    const reading: ChatTurn = { role: "user", text: "Reading your photo...", photo: shrunk.thumb, transient: true };
    addTurn(reading);
    let read: { photoId: string; message: string; note: string | null } | null = null;
    try {
      const form = new FormData();
      form.append("photo", shrunk.blob, "photo.jpg");
      const res = await fetch("/api/chat/photo", { method: "POST", body: form });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; photoId?: string; message?: string; note?: string | null; error?: string };
      if (res.ok && data.ok && data.photoId && data.message) read = { photoId: data.photoId, message: data.message, note: data.note ?? null };
      else fail(data.error || "V couldn't read that photo. Please try again.");
    } catch {
      fail("V couldn't read that photo. Please try again.");
    } finally {
      setTurns((all) => all.filter((t) => t !== reading));
      setSending(false);
    }
    if (!read) return;
    await askTyped(read.message, null, { photoId: read.photoId, photoThumb: shrunk.thumb, hideAsked: true });
    if (read.note) addTurn({ role: "assistant", avatar: "idle", text: read.note, transient: true });
  }

  /** Send the draft, or `override` (an Ask V or a button). `about` is the question it is about. */
  async function askTyped(
    override?: string,
    about?: AskVDetail | null,
    opts: {
      replyTo?: { id: string; text: string; step?: number };
      hideAsked?: boolean;
      /** A lesson button's send: the reply keeps the lesson's buttons when V's answer brings none. */
      carryLesson?: VLesson;
      /** Give me a hint from the try-first offer: V's reply gets Try it now and Just explain. */
      hintFor?: AskVDetail;
      /** Yes, same on the slip reminder: sent with sameSlip, and the reply gets the line about stopping. */
      sameSlip?: boolean;
      /** A photo question (0364): its id goes with the message, and its thumbnail shows on it. */
      photoId?: string;
      photoThumb?: string;
      /** The student's words are on screen already, as a transient turn: they are kept now, not added again. */
      said?: boolean;
      /** The choice tapped to send this, shown in its place (lib/chat/replyChoices). */
      label?: string;
      /** The three basics were offered on this question just before (0398): V adds no check of its own. */
      basicsAsked?: boolean;
      /** The student's own words from the lesson's ask box (Study with V), read like the draft; no reply or earlier tap goes with them. */
      typed?: true;
    } = {}
  ) {
    const text = (override ?? draft).trim();
    if (sending || !text) return;
    // A basics check still open above (0398): yes or no typed is its answer; anything else sent ends it.
    const openCheck = opts.basicsAsked ? undefined : turns.find((t) => t.role === "assistant" && t.basics && t.basics.state !== "done");
    if (openCheck?.role === "assistant" && openCheck.basics) {
      const typed = override === undefined && openCheck.basics.state === "offer" ? offerAnswer(text) : null;
      if (typed) {
        setDraft("");
        answerBasics(openCheck, typed, text);
        return;
      }
      setTurns((all) =>
        all.map((t) =>
          t.role === "assistant" && t.basics && t.basics.state !== "done" ? { ...t, reveal: false, basics: { ...t.basics, state: "done" as const } } : t
        )
      );
    }
    // V knows what is on the screen (0400, lib/chat/onScreen): a typed message about their mistake or "this
    // question" goes with that question; an unclear one is asked about first, once a question; the rest is left alone.
    let screenRead: string | null = null;
    let screen: { id: string; chose: string | null } | null = null;
    const ownWords = opts.typed || (override === undefined && !replyingTo && !workingFor);
    if (ownWords && about === undefined && signedIn && features.screen) {
      const now = screenState();
      const plan = screenPlan(text, now);
      const askKey = plan ? `screen:${plan.questionId}` : "";
      if (plan?.kind === "ask" && !offeredKeys().has(askKey)) {
        offeredKeys().add(askKey);
        setDraft("");
        addTurn({ role: "user", text, transient: true });
        addTurn({ role: "assistant", avatar: "talk", text: SCREEN_COPY.ask, transient: true, screenAsk: { questionId: plan.questionId, chose: plan.chose } });
        sendActivity({ kind: "surface_viewed", surface: "v_screen", action: "ask", questionId: plan.questionId });
        return;
      }
      if (plan?.kind === "explain") {
        about = { questionId: plan.questionId, chose: plan.chose };
        setAsked(about);
        screenRead = plan.questionId;
        sendActivity({ kind: "surface_viewed", surface: "v_screen", action: "typed", questionId: plan.questionId });
      } else {
        screen = screenQuestion(now);
      }
    }
    focusTurnRef.current = null;
    const { id: sessionId, fresh } = currentSessionId();
    // A new session drops the old tapped question and reply; a button send never carries a reply.
    // `about` null = explicitly no question (a concept request); undefined = the tapped one, if any.
    const question = about === null ? null : (about ?? (fresh || opts.typed ? null : askedOnPage(asked, pathname)));
    // The student's answer to "How did you get it?": a typed draft, in the same session, about that tap.
    const working = override === undefined && !fresh && !replyingTo && workingFor && !workingFor.notes ? workingFor : null;
    if (override === undefined || fresh) setWorkingFor(null);
    if (working) sendActivity({ kind: "surface_viewed", surface: "v_ask_first", action: "typed", questionId: working.questionId });
    // Explain on a step replies to its explanation (opts.replyTo); a new session drops it, as the server would.
    const replyTo = fresh ? null : (opts.replyTo ?? (override === undefined ? replyingTo : null));
    // A chapter typed under "Which one?": V never saw that question, so it is told.
    const picksChapter = override === undefined && !replyTo && !working && answersTeachPick(turns);
    // An Ask V tap shows its question above the message (owner, 2026-10-23).
    const askedCard = about && !opts.hideAsked ? askedCardOf(about, pathname) : null;
    if (opts.said) {
      setTurns((all) => {
        const at = all.map((t) => t.role === "user" && t.transient === true && t.text === text).lastIndexOf(true);
        return all.map((t, k) => (k === at ? { ...t, transient: undefined } : t));
      });
    } else addTurn({
      role: "user",
      text,
      ...(replyTo ? { quote: quoteSnippet(replyTo.text) } : {}),
      ...(askedCard ? { asked: askedCard } : {}),
      // A new session has dropped the tap above, so the line sent shows with its card.
      ...(opts.label && !fresh ? { label: opts.label } : {}),
      ...(opts.photoThumb ? { photo: opts.photoThumb } : {}),
    });
    if (override === undefined) setDraft("");
    setReplyingTo(null);
    setSending(true);
    try {
      const res = await fetch("/api/chat/typed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          conversationId: sessionId,
          pagePath: pathname,
          ...(working
            ? { question: workingRequest(working) }
            : opts.sameSlip && about && !about.notes
              ? { question: slipRequest(about) }
              : question
                ? { question: { ...questionForRequest(question), ...(opts.basicsAsked ? { basicsAsked: true } : {}) } }
                : {}),
          ...(replyTo ? { replyTo: replyTo.id } : {}),
          ...(replyTo?.step ? { replyStep: replyTo.step } : {}),
          ...(opts.photoId ? { photoId: opts.photoId } : {}),
          ...(screen && !question && !working ? { screen } : {}),
          ...(picksChapter ? { teachPick: true } : {}),
          ...(lessonAt && ownWords ? { lesson: lessonAt.lesson } : {}),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        reply?: string;
        links?: string[];
        id?: string | null;
        /** "board" (0286): a typed ask for the board answer, served the stored text. */
        source?: "ai" | "fallback" | "board";
        boardMarks?: number;
        /** An explanation of a written board question: "Write it for the board" goes under it (0286). */
        boardQuestionId?: string;
        signInToContinue?: boolean;
        signInRequired?: boolean;
        similarQuestionId?: string;
        matchQuestionId?: string;
        /** The photo this answer was about (0364): its match's "No" sends it back. */
        photoId?: string;
        planShown?: boolean;
        pathShown?: boolean;
        /** V explained something: "Did you understand?" goes under the reply (0182). */
        explained?: boolean;
        /** The stored figure shown under the reply: the explained question's (2026-10-24), or show_diagram's (2026-12-28). */
        solutionFigure?: string;
        /** The notes picture show_diagram found (2026-12-28). */
        picture?: unknown;
        /** The figure V drew from numbers (2026-12-28). */
        drawing?: unknown;
        /** The explained question's animated solution, played under the reply (2026-10-25). */
        solutionVisual?: unknown;
        solutionVisualQuestionId?: string;
        /** The bank question V explained, for "One more like this" (2026-11-08). */
        explainedQuestionId?: string;
        /** A stepped explanation's question: its steps can be tapped for Explain and Reply (2026-11-15). */
        stepQuestionId?: string;
        /** The check the steps wait behind, or the hint's check (0373). */
        check?: unknown;
        /** The three basics to offer before the explanation, which came with this reply (0398). */
        basics?: unknown;
        /** The day's free answers stopped an explanation: the pass offer goes under the reply (2026-10-28). */
        passOffer?: unknown;
        /** chapter_overview ran: the lesson's map card, question to try and buttons (2026-11-21). */
        lesson?: unknown;
        /** top_questions ran: the chapter's Top 10 card (2026-12-07). */
        topQuestions?: unknown;
        /** Abuse after the calm line (lib/chat/abuse.ts): V says nothing. */
        silent?: boolean;
        /** A bare "thanks" or "ok" (0350, lib/chat/reaction.ts): V's emoji on the message, no reply. */
        reaction?: unknown;
        /** V's hourly limit (2026-11-07, 0226): the wait line, and a pass for a student without one. */
        hourlyLimit?: unknown;
        error?: string;
      };
      if (res.ok && data.ok && data.silent) return;
      // V's emoji goes on the message just sent (0350): the last student turn, which this send added.
      if (res.ok && data.ok && isVReaction(data.reaction)) {
        const reaction = data.reaction;
        setTurns((all) => {
          const at = all.map((t) => t.role).lastIndexOf("user");
          return all.map((t, k) => (k === at && t.role === "user" ? { ...t, reaction } : t));
        });
        return;
      }
      // The hourly limit is V speaking, not an error: its line in V's bubble, no toast.
      const hourly = res.status === 429 ? parseHourlyLimit(data.hourlyLimit) : null;
      if (hourly) {
        addTurn({
          role: "assistant",
          avatar: "idle",
          text: hourly.line,
          transient: true,
          ...(hourly.pass ? { hourlyOffer: { pass: hourly.pass, premiumLimit: hourly.premiumLimit } } : {}),
        });
        return;
      }
      if (data.signInToContinue || data.signInRequired) setSignInNeeded(true);
      if (!res.ok || !data.ok || !data.reply) {
        const errorText = data.error || "V couldn't take that question. Please try again.";
        addTurn({ role: "assistant", avatar: "idle", text: errorText, transient: true });
        toast.error(errorText);
        return;
      }
      const links = Array.isArray(data.links) ? data.links.filter((l): l is string => typeof l === "string") : [];
      const lesson = parseLesson(data.lesson) ?? opts.carryLesson;
      const card: ChatTurn["card"] = data.similarQuestionId
        ? { id: data.similarQuestionId, kind: "try", ...(data.explainedQuestionId ? { after: data.explainedQuestionId } : {}) }
        : data.matchQuestionId
          ? { id: data.matchQuestionId, kind: "confirm", ...(typeof data.photoId === "string" ? { photoId: data.photoId } : {}) }
          : lesson?.tryQuestionId
            ? { id: lesson.tryQuestionId, kind: "try", turn: true, ...(lesson.tryOwn ? { again: true } : {}) }
            : undefined;
      // A Learn lesson's map counts as shown (experiment v-learn-first, 2026-11-22); the server keeps one a day per student.
      if (lesson?.kind === "learn" && lesson.showMap) {
        sendActivityOnce(`teach_chapter:learn_shown:${lesson.exam}:${lesson.chapter}`, { kind: "surface_viewed", surface: "teach_chapter", action: "shown", from: "lesson_learn", ...(lesson.course ? { course: lesson.course } : {}) });
      }
      // A Learn lesson's own check question, when no other card took the slot (2026-11-22).
      const learnTry = !card && lesson?.tryLearn ? { ...lesson.tryLearn, n: lesson.current } : undefined;
      const top = parseTopCard(data.topQuestions);
      const plan = data.planShown === true ? true : undefined;
      // V's plan tools answered from the board plan: its card is the pinned row.
      if (data.pathShown === true) pinPlan();
      const offer = parseVPassOffer(data.passOffer) ?? undefined;
      const check = parseStoredCheck(data.check);
      if (data.source === "board" && data.id) {
        addTurn(boardTurn(data.reply as string, data.id, data.boardMarks));
        return;
      }
      const picture = parseShownPicture(data.picture);
      const basicsSet = working && data.source === "ai" && data.id ? parseBasicsSet(data.basics) : null;
      if (basicsSet && working) sendActivity({ kind: "surface_viewed", surface: "v_basics", action: "shown", questionId: working.questionId });
      addTurn(
        data.source === "ai" && data.id
          ? {
              role: "assistant",
              avatar: "laugh",
              text: data.reply as string,
              links,
              id: data.id,
              source: "ai",
              feedback: null,
              card,
              plan,
              offer,
              ...(lesson ? { lesson } : {}),
              ...(learnTry ? { learnTry } : {}),
              ...(top ? { top } : {}),
              reveal: true,
              explained: data.explained === true,
              understood: null,
              ...(typeof data.solutionFigure === "string" ? { figure: data.solutionFigure } : {}),
              ...(picture ? { picture } : {}),
              ...(data.drawing && typeof data.drawing === "object" ? { drawing: data.drawing } : {}),
              ...(data.solutionVisual && typeof data.solutionVisual === "object" ? { visual: data.solutionVisual } : {}),
              ...(typeof data.solutionVisualQuestionId === "string" ? { visualQuestionId: data.solutionVisualQuestionId } : {}),
              ...(typeof data.explainedQuestionId === "string" ? { explainedQuestionId: data.explainedQuestionId } : {}),
              ...(typeof data.stepQuestionId === "string" ? { stepQuestionId: data.stepQuestionId } : {}),
              ...(check ? { check } : {}),
              ...(typeof data.boardQuestionId === "string" ? { boardQuestionId: data.boardQuestionId } : {}),
              ...(opts.hintFor ? { hintFor: opts.hintFor } : {}),
              ...(opts.sameSlip ? { slipNote: true } : {}),
              ...(screenRead ? { screenRead } : {}),
              ...(basicsSet && working
                ? { basics: { set: basicsSet, state: "offer" as const, at: 0, picks: [], saved: true, questionId: working.questionId } }
                : {}),
            }
          : { role: "assistant", avatar: "laugh", text: data.reply as string, links, card, plan, ...(lesson ? { lesson } : {}), ...(learnTry ? { learnTry } : {}), ...(top ? { top } : {}), ...(replyShowsSignIn(data) ? { signIn: true } : {}), reveal: true }
      );
    } catch {
      const errorText = "V is unavailable right now. Please try again.";
      addTurn({ role: "assistant", avatar: "idle", text: errorText, transient: true });
      toast.error(errorText);
    } finally {
      setSending(false);
    }
  }

  // V comes back: the bubble rises once, a moment after the page settles, never on a visit where a
  // feature preview already showed (lib/featurePreview), nor where V is hidden or tucked away.
  const comeBackKey = comeBackOffer ? `${comeBackOffer.day}:${comeBackOffer.questionId}:${comeBackOffer.bubbleShown}` : null;
  useEffect(() => {
    if (!comeBackOffer || placement.hidden || tucked) return;
    const previewThisVisit = () => {
      try {
        return window.sessionStorage.getItem(PREVIEW_VISIT_KEY) !== null;
      } catch {
        return true; // storage blocked: never risk two popups at once
      }
    };
    const due = () => comeBackBubbleDue({ cb: comeBackOffer, mark: comeBackMarkRef.current, open, unread, previewThisVisit: previewThisVisit() });
    if (!due()) return;
    const offer = comeBackOffer;
    const t = setTimeout(() => {
      // A feature preview may have opened while the bubble waited.
      if (!due()) return;
      setComeBackBubble(offer);
      noteComeBack(offer, "shown");
    }, COMEBACK_BUBBLE_DELAY_MS);
    return () => clearTimeout(t);
    // comeBackKey stands for the offer; noteComeBack only writes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [comeBackKey, open, unread, placement.hidden, tucked]);

  if (placement.hidden) return null;

  // V's latest reply (index into `turns`): a chapter lesson there puts its buttons under it and hides V's own.
  let lastReplyAt = turns.length - 1;
  while (lastReplyAt >= 0 && turns[lastReplyAt].role !== "assistant") lastReplyAt -= 1;
  const lastExplainedAt = turns.findLastIndex((t) => t.role === "assistant" && !!t.explained);
  // A Learn map and a notes map the student picks from have no buttons of their own (2026-11-27), so V's stay.
  const lessonOpen = lastReplyAt >= 0 && !!turns[lastReplyAt].lesson && lessonHasButtons(turns[lastReplyAt].lesson!);

  return (
    <VLauncher
      open={open}
      label={vLauncherLabel({ open, unread, dayDue: dayDot, giftDue: giftBadge, comeBackDue: comeBackBadge, plus })}
      tucked={tucked}
      badge={launcherBadge}
      aboveCart={placement.aboveCart}
      noButton={placement.noButton}
      onClick={() => (open ? close() : openChat())}
      buttonRef={launcherRef}
      bubble={
        comeBackBubble && (
          <VComeBackBubble
            offer={comeBackBubble}
            onTry={() => tryComeBack(comeBackBubble)}
            onLater={() => laterComeBack(comeBackBubble)}
            onGone={() => setComeBackBubble(null)}
          />
        )
      }
    >
      {playing && <LearnLessonOverlay key={`${playing.chapter}/${playing.concept}`} target={playing} onClose={() => setPlaying(null)} />}
      {reading && (
        <TeachPanel
          key={reading.href}
          open
          onOpenChange={(o) => {
            if (!o) closeNotes();
          }}
          notesHref={reading.href}
          closeHint="Close to go back to V"
          returnFocusTo={readFromRef}
          onFullNotes={() => {
            if (reading.turn !== null) sendActivity({ kind: "surface_viewed", surface: "teach_chapter", action: "tap", from: "notes_full" });
            setReading(null);
            close();
          }}
        />
      )}
      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal={lessonAt && wide ? undefined : "true"}
          aria-label={building ? "Build a practice test with V" : plus ? "Chat with V+" : "Chat with V"}
          style={box ?? undefined}
          className={lessonAt ? `${V_WINDOW} ${V_WINDOW_DOCKED}` : V_WINDOW}
          onKeyDown={(e) => {
            // The download box is a portal: its keys bubble here through React,
            // and its own Escape must not close V too.
            if (e.key === "Escape" && panelRef.current?.contains(e.target as Node)) close();
          }}
        >
          <div className={V_WINDOW_HEADER}>
            <div className="flex min-w-0 items-center gap-3">
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/25">
                <VFace avatar="talk" className="h-8 w-8 object-contain" />
                <VPlusMark />
              </span>
              <div className="min-w-0">
                <p className="truncate font-sans text-base font-semibold leading-tight">
                  {building ? "Build a practice test" : <>Ask <VName /></>}
                </p>
                <p className="truncate text-xs text-white/85">
                  {building ? "V picks the questions for you" : lessonAt ? `Helping with your ${lessonAt.chapter} lesson` : <VPlusToday otherwise="Your PYQ Vault study guide" />}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {!building && turns.length > 0 && (
                <button
                  type="button"
                  onClick={clearChat}
                  disabled={sending}
                  aria-label="Clear chat and start a new one"
                  title="Clear chat"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:pointer-events-none disabled:opacity-50"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden />
                </button>
              )}
              <button
                type="button"
                onClick={close}
                aria-label="Close chat"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>

          {/* The way back to the lesson under V; from lg up the lesson is beside it. */}
          {lessonAt && (
            <button
              type="button"
              onClick={close}
              className="flex min-h-14 w-full shrink-0 items-center gap-3 border-b bg-card px-4 py-2 text-left transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring lg:hidden"
            >
              <ChevronLeft className="h-5 w-5 shrink-0" aria-hidden />
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-brand-accent">{lessonAt.line ? "Back to the question" : "Back to the lesson"}</span>
                <span className="block truncate text-xs text-muted-foreground">{lessonAt.line ? `${lessonAt.line}. ` : ""}Your place is kept.</span>
              </span>
            </button>
          )}

          {building ? (
            <PracticeBuilder initial={resume} onExit={() => setMode("chat")} onClose={close} />
          ) : (
          <>
          {/* Today's board plan, pinned above the chat for the day once asked for (2026-11-22). */}
          {showPath && planPinned && (
            <VPlanPin open={planOpen} onToggle={() => setPlanOpen((o) => !o)} onNavigate={close} onGone={unpinPlan} />
          )}
          <div
            ref={listRef}
            onScroll={(e) => {
              const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
              followRef.current = { on: followsEnd(followRef.current.on, { scrollTop, lastTop: followRef.current.top, scrollHeight, clientHeight }), top: scrollTop };
            }}
            className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
          >
            {[lessonAt ? { ...GREETING, text: "Stuck on something? Ask me, and then go back to your lesson." } : day ? { ...GREETING, text: day.greeting } : dayLoading ? { ...GREETING, text: "Welcome back." } : intl ? INTL_GREETING : GREETING, ...turns].map((t, n, all) => {
              // n - 1 indexes `turns`; the greeting is never stored.
              const i = n - 1;
              if (t.role === "user") {
                // A turn may come from the device's saved chat, so its card is checked first.
                const shown = shownTurn(t);
                const asked = parseAskedCard(shown.asked);
                // V's emoji on it (0350): the row leaves room for it below the bubble.
                const reacted = isVReaction(t.reaction);
                return (
                  <div key={n} data-turn={i} className={`flex flex-col ${MESSAGE_IN}${reacted ? " pb-3" : ""}`}>
                    {asked && <VAskedCard asked={asked} onLoaded={() => followRef.current.on && scrollList()} />}
                    {isPhotoThumb(t.photo) && (
                      // eslint-disable-next-line @next/next/no-img-element -- a data URL made on this device, not a site image
                      <img src={t.photo} alt="Your photo" className="mb-1 max-h-32 w-auto self-end rounded-lg border object-contain" />
                    )}
                    <div className={`${USER_BUBBLE} relative`}>
                      {typeof t.quote === "string" && t.quote && (
                        <span className="mb-1 line-clamp-2 block border-l-2 border-white/70 pl-2 text-xs text-white/90">
                          <MathText text={t.quote} />
                        </span>
                      )}
                      <MathText text={shown.text} />
                      {reacted && <VReactionBadge reaction={t.reaction} />}
                    </div>
                  </div>
                );
              }
              // What goes under the reply waits until its last line is out.
              // A board answer takes the thumbs too: a thumbs down reaches the team (0286).
              const rateable = (t.source === "ai" || t.source === "board") && !!t.id && !t.reveal;
              // A stepped explanation: a bubble per step, a tapped step's Explain and Reply (2026-11-15).
              // A basics check on the turn (0398): the opening line, the check, then the explanation it held back.
              const held = t.basics ? splitHeld(t.text) : null;
              const holding = !!t.basics && t.basics.state !== "done";
              const shownText = held ? held.rest : t.text;
              const parts = t.stepQuestionId && t.id && !signInNeeded ? replyParts(shownText) : null;
              // The solution's figure, when the question V explained has one, or the drawing V found. A saved turn is checked first.
              const figure = t.reveal ? null : figureSrc(t.figure, SUPABASE_URL);
              const picture = t.reveal || t.role !== "assistant" ? null : parseShownPicture(t.picture);
              // A lesson's pages show their names, never their paths (2026-11-21).
              const labels = t.lesson ? lessonLinkLabels(t.lesson) : undefined;
              // The lesson's buttons go under the latest reply only, once its last line is out.
              const lessonHere = t.lesson && lessonHasButtons(t.lesson) && !t.reveal && i === lastReplyAt ? t.lesson : null;
              // A Learn lesson link in the reply plays over V, as a map row does (2026-11-29); a reply path carries no ?course=, so the map's course fills it.
              const openReplyLesson = (target: LessonTarget) => {
                const course = target.course ?? t.lesson?.course ?? null;
                sendActivity({ kind: "surface_viewed", surface: "teach_chapter", action: "tap", from: "reply_lesson", ...(course ? { course } : {}) });
                setPlaying({ ...target, course });
              };
              // V's face goes above the first message of each V turn, the reply full width below (owner, 2026-12-07).
              // Also after a turned-down or stopped basics check: the student's last word was drawn in V's turn before.
              const before = all[n - 1];
              const afterChoice =
                before?.role === "assistant" && !!before.basics?.said && before.basics.state === "done" && !verdictOf(before.basics.set, before.basics.picks, before.basics.saved);
              const head = startsVTurn(all.map((x) => x.role), n) || (t.role === "assistant" && t.face === true) || afterChoice;
              return (
                <div key={n} className={MESSAGE_IN}>
                  {head && <VTurnHead avatar={t.reveal && !holding ? "talk" : (t.avatar ?? "idle")} />}
                  {/* The lesson's map comes first, as in mockup B: V's text then runs straight into the question to try. */}
                  {t.lesson && t.lesson.showMap && (
                    <VChapterMapCard
                      lesson={t.lesson}
                      onNavigate={close}
                      placement="above"
                      onOpenLesson={(target) => {
                        sendActivity({ kind: "surface_viewed", surface: "teach_chapter", action: "tap", from: "lesson_learn", ...(t.lesson?.course ? { course: t.lesson.course } : {}) });
                        setPlaying(target);
                      }}
                      onOpenNotes={(part, href, row) => {
                        sendActivity({ kind: "surface_viewed", surface: "teach_chapter", action: "tap", from: "notes_part" });
                        openNotes(href, row, { turn: i, part });
                      }}
                    />
                  )}
                  {held && t.basics && (
                    <div className="mb-1.5 space-y-1.5">
                      {held.head && (
                        <div className={`${V_BUBBLE} w-fit max-w-full`}>
                          <ReplyText text={held.head} links={t.links} labels={labels} onNavigate={close} />
                        </div>
                      )}
                      <VBasicsCheck
                        basics={t.basics}
                        busy={sending}
                        replyBelow={!t.basics.then}
                        onAnswer={(answer) => answerBasics(t, answer)}
                        onPick={(pick, seconds) => pickBasic(t, pick, seconds)}
                        onNext={() => nextBasic(t)}
                        onLearn={() => {
                          sendActivity({ kind: "surface_viewed", surface: "v_basics", action: "learn", questionId: t.basics!.questionId });
                          close();
                        }}
                        onGrow={scrollList}
                      />
                    </div>
                  )}
                  {t.role === "assistant" && t.screenAsk && (
                    <VAskedCard
                      asked={{ questionId: t.screenAsk.questionId, chose: t.screenAsk.chose }}
                      heading={t.screenAsk.chose ? "You answered this just now" : "You opened this just now"}
                      onLoaded={() => followRef.current.on && scrollList()}
                    />
                  )}
                  {holding || (held && !shownText) ? null : t.source === "board" ? (
                    <div className={`${V_BUBBLE} w-fit max-w-full`}>
                      <VBoardAnswer text={t.text} marks={t.boardMarks} />
                    </div>
                  ) : parts ? (
                    <VStepReply
                      parts={parts}
                      links={t.links}
                      labels={labels}
                      reveal={t.reveal}
                      tapped={t.tappedStep ?? null}
                      busy={sending}
                      onTap={(step) => tapStep(i, step)}
                      onExplain={(step) => explainStep(i, step)}
                      onReply={(step) => replyToStep(i, step)}
                      onNavigate={close}
                      onOpenNotes={(href, from) => openNotes(href, from, null)}
                      onOpenLesson={openReplyLesson}
                      onGrow={() => listRef.current?.scrollTo({ top: listRef.current.scrollHeight })}
                      onDone={() => endReveal(i)}
                      check={t.check && t.check.after > 0 ? t.check : null}
                      checkPick={t.checkPick ?? null}
                      checkLearn={t.checkLearn ?? null}
                      onCheck={(pick) => answerCheck(i, pick)}
                    />
                  ) : (
                    <div className={`${V_BUBBLE} w-fit max-w-full`}>
                        {t.reveal ? (
                          <VRevealReply
                            text={shownText}
                            links={t.links}
                            labels={labels}
                            onNavigate={close}
                            onOpenNotes={(href, from) => openNotes(href, from, null)}
                            onOpenLesson={openReplyLesson}
                            onGrow={() => listRef.current?.scrollTo({ top: listRef.current.scrollHeight })}
                            onDone={() => endReveal(i)}
                          />
                        ) : (
                          <ReplyText text={shownText} links={t.links} labels={labels} onNavigate={close} onOpenNotes={(href, from) => openNotes(href, from, null)} onOpenLesson={openReplyLesson} />
                        )}
                    </div>
                  )}
                  {/* The hint's check (0373): under the hint once it is out, above Try it now and Just explain. */}
                  {!parts && t.check && t.check.after === 0 && !t.reveal && (
                    <div className="mt-1.5">
                      <VCheckCard check={t.check} picked={t.checkPick ?? null} onPick={(pick) => answerCheck(i, pick)} learn={t.checkLearn ?? null} />
                    </div>
                  )}
                  {figure && (
                    <a
                      href={figure}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open the figure full size"
                      className="mt-2 block w-fit max-w-full rounded-lg border bg-white p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      {/* A solution figure from our own storage, the same file the solution on the site shows. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={figure} alt="The figure V is showing" loading="lazy" className="max-h-72 max-w-full object-contain" />
                    </a>
                  )}
                  {picture && <VPictureCard picture={picture} />}
                  {t.role === "assistant" && !t.reveal && t.drawing ? <VDrawnFigure figure={t.drawing} /> : null}
                  {/* The animated solution, when the question V explained has one. It plays on its own:
                      V's words are not the stored solution, so there are no steps to sync. */}
                  {t.role === "assistant" && !t.reveal && t.visual ? (
                    <div className="mt-2 max-w-full rounded-lg border bg-card p-2">
                      <VAnimatedSolution
                        visual={t.visual}
                        solution={null}
                        onEvent={
                          t.visualQuestionId
                            ? (e, d) => reportVisual({ questionId: t.visualQuestionId!, surface: "v" }, sceneOf(t.visual), e, d)
                            : undefined
                        }
                      />
                    </div>
                  ) : null}
                  {rateable && (
                    <div className="mt-1 flex flex-wrap items-center gap-1">
                      {t.explained ? (
                        // "Did you understand?" replaces the thumbs under an explanation (owner, 2026-10-23).
                        t.understood === true ? (
                          <span className="inline-flex items-center gap-1 px-1 text-xs text-muted-foreground">
                            <Check className="h-3.5 w-3.5" aria-hidden />
                            Great!
                          </span>
                        ) : t.understood === false && t.stepChoices && !t.stepSent ? (
                          <>
                            <span className="px-1 text-xs text-muted-foreground">Which step lost you?</span>
                            {Array.from({ length: t.stepChoices }, (_, k) => k + 1).map((step) => (
                              <button
                                key={step}
                                type="button"
                                disabled={sending}
                                onClick={() => pickStuckStep(i, step)}
                                aria-label={`Step ${step} lost me`}
                                className="inline-flex h-7 items-center rounded-full border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
                              >
                                {step}
                              </button>
                            ))}
                            <button
                              type="button"
                              disabled={sending}
                              onClick={() => pickStuckStep(i, 0)}
                              className="inline-flex h-7 items-center rounded-full border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
                            >
                              All of it
                            </button>
                          </>
                        ) : t.understood === false ? (
                          <span className="px-1 text-xs text-muted-foreground">Let me explain it more simply.</span>
                        ) : (
                          <>
                            <span className="px-1 text-xs text-muted-foreground">Did you understand?</span>
                            {([true, false] as const).map((yes) => (
                              <button
                                key={String(yes)}
                                type="button"
                                disabled={sending}
                                onClick={() => void answerUnderstood(i, yes)}
                                className="inline-flex h-7 items-center rounded-full border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
                              >
                                {yes ? "Yes" : "No"}
                              </button>
                            ))}
                          </>
                        )
                      ) : (
                        <>
                      <button
                        type="button"
                        onClick={() => void giveFeedback(i, 1)}
                        aria-label="This reply was helpful"
                        aria-pressed={t.feedback === 1}
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          t.feedback === 1 ? "text-brand-accent" : "text-muted-foreground"
                        }`}
                      >
                        <ThumbsUp className="h-3.5 w-3.5" aria-hidden fill={t.feedback === 1 ? "currentColor" : "none"} />
                      </button>
                      <button
                        type="button"
                        onClick={() => void giveFeedback(i, -1)}
                        aria-label="This reply was not helpful"
                        aria-pressed={t.feedback === -1}
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          t.feedback === -1 ? "text-brand-accent" : "text-muted-foreground"
                        }`}
                      >
                        <ThumbsDown className="h-3.5 w-3.5" aria-hidden fill={t.feedback === -1 ? "currentColor" : "none"} />
                      </button>
                        </>
                      )}
                      {!signInNeeded && (
                        <button
                          type="button"
                          onClick={() => startReply(t.id!, t.text)}
                          aria-label="Reply to this message"
                          title="Reply"
                          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <Reply className="h-3.5 w-3.5" aria-hidden />
                        </button>
                      )}
                    </div>
                  )}
                  {/* V remembers the slip (2026-12-15): under the answer to Yes, same. */}
                  {t.slipNote && !t.reveal && (
                    <p className="mt-1 flex items-center gap-1.5 px-1 text-xs text-muted-foreground">
                      <History className="h-3.5 w-3.5 shrink-0" aria-hidden />
                      {SLIP_RETIRE_LINE}
                    </p>
                  )}
                  {rateable && t.explained && !signInNeeded && ((t.boardQuestionId && !t.boardTaken) || (t.explainedQuestionId && !t.moreTaken)) && (
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {/* Written board questions only (0286): first, as in the approved mockup. */}
                      {t.boardQuestionId && !t.boardTaken && (
                        <button
                          type="button"
                          disabled={sending}
                          onClick={() => void writeForBoard(i)}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-brand px-3.5 py-1.5 text-xs font-semibold text-brand-foreground shadow-sm transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                        >
                          <PenLine className="h-3.5 w-3.5" aria-hidden />
                          Write it for the board
                        </button>
                      )}
                      {t.explainedQuestionId && !t.moreTaken && (
                        <button
                          type="button"
                          disabled={sending}
                          onClick={() => void oneMoreLikeThis(i)}
                          className={
                            // Blue as a nudge, grey beside the blue board button (lib/chat/followUp, 2026-12-08).
                            nextQuestionIsPrimary({ boardButtonShown: Boolean(t.boardQuestionId && !t.boardTaken) })
                              ? "inline-flex min-h-9 items-center gap-1.5 rounded-full bg-brand px-3.5 py-1.5 text-xs font-semibold text-brand-foreground shadow-sm transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                              : "inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
                          }
                        >
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                          {NEXT_QUESTION_LABEL}
                        </button>
                      )}
                    </div>
                  )}
                  {/* V+ (0406, 0408): a lesson on the idea behind this, and the plan when they are stuck, under the latest explanation only. */}
                  {rateable && t.explained && !signInNeeded && i === lastExplainedAt && (
                    <VPlusTeach replyId={t.id} questionId={t.explainedQuestionId} disabled={sending} onGo={close} onShown={() => followRef.current.on && scrollList()} />
                  )}
                  {/* "Try it first" (2026-12-15): the offer before an explanation, the hint button first. */}
                  {t.tryFirst && choicesOpen(turns, i) && (
                    <VReplyChoices
                      label={TRY_FIRST_LINE}
                      choices={(["hint", "try", "explain"] as const).map((k) => ({ key: k, text: TRY_FIRST_BUTTONS[k], onTap: () => tryFirstChoice(i, k), disabled: sending && k !== "try" }))}
                    />
                  )}
                  {/* "How did you get it?" (2026-12-15): while the working is awaited, I guessed and Just explain. */}
                  {t.askFirst && workingFor === t.askFirst && (
                    <VReplyChoices
                      label="How did you get it?"
                      choices={(["guessed", "explain"] as const).map((k) => ({ key: k, text: ASK_FIRST_BUTTONS[k], onTap: () => askFirstChoice(i, k), disabled: sending }))}
                    />
                  )}
                  {/* V remembers the slip (2026-12-15): Yes, same, No, something else, Just explain, and Forget this. */}
                  {t.slip && !t.slipTaken && choicesOpen(turns, i) && (
                    <VReplyChoices
                      label="Is it the same thing here?"
                      choices={(["same", "other", "explain"] as const).map((k) => ({ key: k, text: SLIP_BUTTONS[k], onTap: () => slipChoice(i, k), disabled: sending }))}
                    >
                      <button type="button" disabled={sending} onClick={() => slipChoice(i, "forget")} aria-label="Forget this slip: V will not bring it up again" className="inline-flex min-h-9 items-center rounded px-1.5 text-xs font-medium text-muted-foreground underline underline-offset-2 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
                        {SLIP_BUTTONS.forget}
                      </button>
                    </VReplyChoices>
                  )}
                  {/* V knows what is on the screen (0400, lib/chat/onScreen). */}
                  {t.screenAsk && choicesOpen(turns, i) && (
                    <VReplyChoices
                      label={SCREEN_COPY.ask}
                      choices={(["yes", "different", "other"] as const).map((k) => ({ key: k, text: SCREEN_COPY[k], onTap: () => screenAskChoice(t.screenAsk!, k), disabled: sending }))}
                    />
                  )}
                  {t.screenRead && !t.reveal && choicesOpen(turns, i) && (
                    <VReplyChoices
                      label="Is this the question you meant?"
                      choices={[
                        {
                          key: "not",
                          text: SCREEN_COPY.notThis,
                          onTap: () => {
                            sendActivity({ kind: "surface_viewed", surface: "v_screen", action: "not_this", questionId: t.screenRead! });
                            void pickAnother(t.screenRead!, SCREEN_COPY.notThis);
                          },
                          disabled: sending,
                        },
                      ]}
                    />
                  )}
                  {t.screenPick && choicesOpen(turns, i) && (
                    <VReplyChoices
                      label={SCREEN_COPY.which}
                      choices={[
                        ...t.screenPick.map((p) => ({
                          key: p.id,
                          text: (
                            <>
                              <span className="line-clamp-2">{p.stem}</span>
                              <span className="block text-xs font-normal text-muted-foreground">{recentPickLine(p, Date.now())}</span>
                            </>
                          ),
                          onTap: () => screenPicked(p, p.id),
                          disabled: sending,
                        })),
                        { key: "none", text: SCREEN_COPY.none, onTap: () => screenPicked(null, t.screenPick![0].id), disabled: sending },
                      ]}
                    />
                  )}
                  {t.hintFor && !t.hintTaken && !t.reveal && i === lastReplyAt && (
                    <VReplyChoices
                      label="After the hint"
                      choices={(["try", "explain"] as const).map((k) => ({ key: k, text: HINT_BUTTONS[k], onTap: () => afterHint(i, k), disabled: sending && k !== "try" }))}
                    />
                  )}
                  {t.signIn && !t.reveal && (
                    <div className="mt-1">
                      <Button asChild variant="brand" size="sm" className="rounded-full">
                        <Link href={`/login?next=${encodeURIComponent(pathname)}`} onClick={close}>
                          <LogIn className="h-4 w-4" aria-hidden />
                          Sign in
                        </Link>
                      </Button>
                    </div>
                  )}
                  {t.offer && !t.reveal && (
                    <div>
                      <VPassOffer offer={t.offer} onPaid={() => afterPassBought(i)} onNavigate={close} />
                    </div>
                  )}
                  {t.hourlyOffer && (
                    <div>
                      <VHourlyOffer
                        pass={t.hourlyOffer.pass}
                        premiumLimit={t.hourlyOffer.premiumLimit}
                        onPaid={() => afterPassBought(i)}
                      />
                    </div>
                  )}
                  {t.card && !t.reveal && (
                    // data-turn-card: closeNotes scrolls a pick lesson's Your turn into view (2026-11-27).
                    <div data-turn-card={i}>
                      <VQuestionCard
                        // A pick lesson swaps Your turn to the part just read (2026-11-27): a new question, a fresh card.
                        key={t.card.id}
                        id={t.card.id}
                        kind={t.card.kind}
                        after={t.card.after}
                        heading={t.card.turn ? "Your turn" : undefined}
                        again={t.card.again === true}
                        onMore={t.card.kind === "try" ? () => void moreLike(t.card!.id) : undefined}
                        onNavigate={close}
                        onNotMine={
                          t.card.kind === "confirm" && t.card.photoId
                            ? () => void askTyped(NOT_MINE_MESSAGE, null, { photoId: t.card!.photoId, hideAsked: true })
                            : undefined
                        }
                      />
                    </div>
                  )}
                  {t.top && !t.reveal && <VTopQuestionsCard chapterId={t.top.chapterId} />}
                  {t.learnTry && !t.reveal && <VLearnQuestionCard chapter={t.learnTry.chapter} concept={t.learnTry.concept} lessonN={t.learnTry.n} />}
                  {lessonHere && (
                    // The full chat width, past the turn's 90% bubble cap (2026-11-22): "Go on: lesson 4" and
                    // "Explain more simply" missed sharing a row on a 390 px phone by about 12 px.
                    <div className="mt-2 flex w-full flex-wrap gap-1.5" role="group" aria-label={`${lessonHere.chapter} lesson`}>
                      {goOnLabel(lessonHere) && (
                        <button
                          type="button"
                          disabled={sending}
                          onClick={() => lessonGoOn(lessonHere)}
                          aria-label={goOnLabel(lessonHere)!.aria}
                          className="inline-flex min-h-9 items-center gap-1 rounded-full bg-brand px-3 py-1.5 text-xs font-semibold text-brand-foreground shadow-sm transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                        >
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                          {goOnLabel(lessonHere)!.text}
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={sending}
                        onClick={() => lessonSimpler(lessonHere)}
                        className="inline-flex min-h-9 items-center gap-1 rounded-full border border-brand-accent/25 bg-brand-accent/[0.06] px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-brand-accent/45 hover:bg-brand-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                      >
                        <Lightbulb className="h-3.5 w-3.5" aria-hidden />
                        Explain more simply
                      </button>
                      {[lessonOpenLink(lessonHere), lessonNotesLink(lessonHere)].map(
                        (link) =>
                          link && (
                            <Link
                              key={link.href}
                              href={link.href}
                              onClick={() => {
                                // Learn's lesson and the notes are counted apart (experiment v-learn-first).
                                const from = lessonHere.kind === "learn" && link.label === "Open the lesson" ? "lesson_learn" : "lesson_notes";
                                sendActivity({ kind: "surface_viewed", surface: "teach_chapter", action: "tap", from });
                                close();
                              }}
                              className="inline-flex min-h-9 items-center gap-1 rounded-full border border-brand-accent/25 bg-brand-accent/[0.06] px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-brand-accent/45 hover:bg-brand-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            >
                              <BookOpen className="h-3.5 w-3.5" aria-hidden />
                              {link.label}
                            </Link>
                          )
                      )}
                    </div>
                  )}
                  {t.plan && !t.reveal && <VPlanCard onNavigate={close} />}
                  {t.progress && <VProgressCard onNavigate={close} />}
                  {t.teachPick && choicesOpen(turns, i) && (
                    <VReplyChoices
                      label="Which chapter?"
                      choices={[
                        ...t.teachPick.map((p) => ({
                          key: p.chapterId,
                          text: p.name,
                          onTap: () => teachPicked(p),
                          disabled: sending,
                          aria: `Teach me ${p.name}${p.place ? `, ${p.place}` : ""}`,
                        })),
                        { key: "other", text: "Another chapter", onTap: () => teachPicked(null), disabled: sending },
                      ]}
                    />
                  )}
                  {n === 0 && panelGift && (
                    <VGiftCard gift={panelGift} opened={giftOpened} onOpen={openGift} onNavigate={close} />
                  )}
                  {/* V comes back (2026-12-26) stands in front of the check-in and the day card until it is answered. */}
                  {n === 0 && panelComeBack && (
                    <VComeBackCard
                      offer={panelComeBack}
                      disabled={sending}
                      onTry={() => tryComeBack(panelComeBack)}
                      onLater={() => laterComeBack(panelComeBack)}
                    />
                  )}
                  {/* V's check-in after 4+ days away (2026-11-21) stands in for the card; "Going well" shows it. */}
                  {n === 0 && !lessonAt && !panelComeBack && laterSaid && <VComeBackCard offer={laterSaid} later disabled onTry={() => {}} onLater={() => {}} />}
                  {n === 0 && !lessonAt && !panelComeBack && day && day.checkIn && (
                    <VCheckIn
                      day={day}
                      checkIn={day.checkIn}
                      onNavigate={close}
                      onOther={() => {
                        setDraft(CHECKIN_OTHER_DRAFT);
                        inputRef.current?.focus();
                      }}
                    />
                  )}
                  {n === 0 && !lessonAt && !panelComeBack && day && !day.checkIn && <VDayCard card={day} onNavigate={close} />}
                  {n === 0 && !lessonAt && !panelComeBack && !day && dayLoading && (
                    <div className="mt-2 h-44 animate-pulse rounded-xl border bg-muted/40" aria-hidden />
                  )}
                </div>
              );
            })}
            {sending && (
              <div className={MESSAGE_IN}>
                <VTurnHead avatar="think" />
                <div className={`${V_BUBBLE} flex w-fit items-center gap-1 py-3`} role="status">
                  <span className="sr-only">V is thinking</span>
                  <span aria-hidden className="v-typing-dot h-1.5 w-1.5 rounded-full bg-brand-accent" />
                  <span aria-hidden className="v-typing-dot h-1.5 w-1.5 rounded-full bg-brand-accent" />
                  <span aria-hidden className="v-typing-dot h-1.5 w-1.5 rounded-full bg-brand-accent" />
                </div>
              </div>
            )}
          </div>

          <div className="shrink-0 border-t border-border/70 bg-card shadow-[0_-12px_28px_-20px_rgb(15_29_74/0.35)]">
          <div className="relative">
            {/* The question just answered (0400): one small button, offered, never assumed. */}
            {justDone && !sending && (
              <div className="px-3 pt-3">
                <button
                  type="button"
                  onClick={tapJustAnswered}
                  className="flex min-h-11 w-full items-center gap-2 rounded-xl border border-brand-accent/40 bg-brand-accent/[0.06] px-3 py-2 text-left transition-colors hover:border-brand-accent/60 hover:bg-brand-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <CircleHelp className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-brand-accent">{SCREEN_COPY.button}</span>
                    <span className="line-clamp-1 text-xs text-muted-foreground">
                      <MathText text={justDone.stem} />
                    </span>
                  </span>
                </button>
              </div>
            )}
            {/* A chapter lesson's own buttons stand in for these while it is the latest reply (2026-11-21). */}
            {!lessonOpen && !lessonAt && (
            <div className="flex flex-wrap gap-2 px-3 pb-1 pt-3">
              {!intl && (
                <button
                  type="button"
                  onClick={openBuilder}
                  disabled={sending}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-brand px-3.5 py-1.5 text-xs font-semibold text-brand-foreground shadow-sm transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                >
                  <ListChecks className="h-3.5 w-3.5" aria-hidden />
                  Build a practice test
                </button>
              )}
              {showPath && (
                <button
                  type="button"
                  onClick={showPathCard}
                  disabled={sending}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-brand-accent/25 bg-brand-accent/[0.06] px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-brand-accent/45 hover:bg-brand-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                >
                  <CalendarCheck className="h-3.5 w-3.5" aria-hidden />
                  My plan for today
                </button>
              )}
              {/* Study with V (2026-12-31, 0401): a lesson at /study. A link, no message used. */}
              {features.study && signedIn && !intl && (
                <Link
                  href={STUDY_PATH}
                  prefetch={false}
                  onClick={() => {
                    markFromV(window.location.pathname + window.location.search);
                    close();
                  }}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-brand-accent/25 bg-brand-accent/[0.06] px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-brand-accent/45 hover:bg-brand-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden />
                  Study with V
                </Link>
              )}
              {features.explain && (
                <button
                  type="button"
                  onClick={startTeachChapter}
                  disabled={sending}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-brand-accent/25 bg-brand-accent/[0.06] px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-brand-accent/45 hover:bg-brand-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                >
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden />
                  Teach me a chapter
                </button>
              )}
              {showProgress && (
                <button
                  type="button"
                  onClick={showProgressCard}
                  disabled={sending}
                  className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-brand-accent/25 bg-brand-accent/[0.06] px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-brand-accent/45 hover:bg-brand-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                >
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden />
                  How&apos;s my progress
                </button>
              )}
            </div>
            )}
          </div>

          {signInNeeded ? (
            <div className="space-y-2 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 sm:pb-3">
              <p className="text-xs text-muted-foreground">Sign in to keep chatting with V. It&apos;s free.</p>
              <Button asChild variant="brand" className="w-full">
                <Link href={`/login?next=${encodeURIComponent(pathname)}`}>Sign in to keep chatting</Link>
              </Button>
            </div>
          ) : (
          <form
            className="px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 sm:pb-2"
            onSubmit={(e) => {
              e.preventDefault();
              void askTyped();
            }}
          >
            {replyingTo && (
              <div className="mb-2 flex items-start gap-2 rounded-xl border-l-2 border-brand-accent bg-brand-accent/[0.06] py-1.5 pl-3 pr-1">
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold text-brand-accent">Replying to V</p>
                  <p className="line-clamp-1 text-xs text-foreground">
                    <MathText text={quoteSnippet(replyingTo.text)} />
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setReplyingTo(null)}
                  aria-label="Cancel reply"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="h-3.5 w-3.5" aria-hidden />
                </button>
              </div>
            )}
            <PreviewSpot
              feature="photo_question"
              anchorRef={messageRowRef}
              available={signedIn && features.photo && !replyingTo && !workingFor}
              done={photoPicked || sending}
              pointer="down-right"
              onGotIt={() => focusIn(messageRowRef.current?.querySelector('button[aria-label="Send V a photo of a question"]'))}
            />
            <div ref={messageRowRef} className="flex items-center gap-2 rounded-full border border-input bg-background py-1 pl-4 pr-1 transition-shadow focus-within:border-brand-accent/60 focus-within:ring-2 focus-within:ring-ring">
              <input
                ref={inputRef}
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  // Escape cancels a reply first; the next one closes the window.
                  if (e.key === "Escape" && replyingTo) {
                    e.stopPropagation();
                    setReplyingTo(null);
                  }
                }}
                maxLength={CHAT_MESSAGE_MAX}
                placeholder={replyingTo ? "Type your reply" : workingFor ? "How you worked it out" : "Type your question"}
                aria-label={replyingTo ? "Type your reply to V" : workingFor ? "Tell V how you worked it out" : "Type your question for V"}
                className="h-9 min-w-0 flex-1 bg-transparent text-sm placeholder:text-muted-foreground focus-visible:outline-none"
              />
              {signedIn && features.photo && !replyingTo && !workingFor && (
                <>
                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    tabIndex={-1}
                    aria-hidden
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      // Cleared so the same photo can be picked again.
                      e.target.value = "";
                      if (file) {
                        setPhotoPicked(true);
                        void sendPhoto(file);
                      }
                    }}
                  />
                  <button
                    type="button"
                    disabled={sending}
                    onClick={() => photoInputRef.current?.click()}
                    aria-label="Send V a photo of a question"
                    title="Send a photo of a question"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
                  >
                    <Camera className="h-4 w-4" aria-hidden />
                  </button>
                </>
              )}
              <button
                type="submit"
                disabled={sending || !draft.trim()}
                aria-label="Send question"
                className="v-gradient inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition-[opacity,transform] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-95 disabled:pointer-events-none disabled:opacity-40 motion-reduce:transition-none"
              >
                <SendHorizontal className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <p className="mt-1.5 px-1 text-[11px] leading-snug text-muted-foreground">
              <VName /> can make errors. Chats are saved to improve <VName />.
            </p>
          </form>
          )}
          </div>
          </>
          )}
        </div>
      )}
    </VLauncher>
  );
}
