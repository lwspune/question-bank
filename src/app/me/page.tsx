import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseServerClient, createTypedServerClient } from "@/lib/supabase/server";
import { logActivityOnce } from "@/lib/activity/service";
import { surfaceViewedEvent } from "@/lib/activity/views";
import { getOwnWeekly } from "@/lib/goals/service";
import { loadMe } from "@/lib/me/load";
import { getOwnAnswerTotals } from "@/lib/celebrate/service";
import { buildPulse, readFocusExam } from "@/lib/pulse/build";
import { getOwnLadder } from "@/lib/drill/service";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { BackChapter } from "@/lib/basics/back";
import { basicsCheckOn } from "@/lib/basics/check";
import { loadBackToBasics } from "@/lib/basics/checkQuery";
import { readChatSettings } from "@/lib/chat/settingsAdmin";
import { comeBackOn } from "@/lib/chat/comeBack";
import { loadNoticed } from "@/lib/me/noticedServer";
import type { NoticedLine } from "@/lib/me/noticed";
import { headers } from "next/headers";
import { readCountry } from "@/lib/acquisition/country";
import { isIntlHost } from "@/lib/sites/intl";
import { studyOn, type HomeStudy } from "@/lib/study/core";
import { homeStudy } from "@/lib/study/service";
import MeView from "./MeView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Your dashboard",
  robots: { index: false },
};

/**
 * The student's signed-in home. What it reads lives in lib/me/load.ts and what
 * it shows in MeView, both shared with the staff view of a student's /me
 * (/dashboard/students/[id]/me), so the two cannot drift apart.
 */
export default async function MePage() {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/me");

  const db = createSupabaseServerClient();
  const now = new Date();
  // One weekly read, shared by the page and the pulse.
  const weekly = getOwnWeekly(db, user.id, now);
  // The drill ladder and exam focus, read once and shared by the pulse and
  // the "What V noticed" card.
  const ladder = getOwnLadder(db, user.id, now);
  const focusExam = readFocusExam(db, user.id);
  // One read of V's switches for the noticed card and the comeback offer (never throws: defaults on failure).
  const chatSettings = readChatSettings(createSupabaseAdminClient());
  const [, , data, pulse, noticed, back, study] = await Promise.all([
    // The once-a-day view records go alongside the reads, not before them.
    logActivityOnce(db, user.id, surfaceViewedEvent(user.id, "me", now)),
    // "On the site today": /api/me/pulse writes it, and with the pulse built
    // here the browser no longer calls that on Home.
    logActivityOnce(db, user.id, surfaceViewedEvent(user.id, "site", now)),
    loadMe(db, createTypedServerClient(), user, weekly, now),
    // The pulse (due count, week, tiles, Weak spots), built with the page so
    // its numbers are in the HTML (2026-11-08): the same builder as
    // /api/me/pulse. A failed read is null, and the cards fetch it as before.
    buildPulse(db, user.id, now, {
      week: weekly,
      answers: getOwnAnswerTotals(db),
      country: readCountry(await headers()),
      // V's gift, as /api/me/pulse reads it: www only.
      gift: !isIntlHost((await headers()).get("host")),
      ladder,
      focusExam,
      // V comes back (0385), as /api/me/pulse reads it: this page seeds the browser's pulse.
      comeBack: chatSettings.then((s) => comeBackOn(s.comeBack, user.id)),
    }).catch((e: unknown) => {
      console.error("me pulse failed", e instanceof Error ? e.message : e);
      return null;
    }),
    // "What V noticed about you" (2026-12-22, migration 0367), behind its
    // switch at /dashboard/chat. A failed read is no card, never a wrong one.
    readNoticed(),
    // Back to basics (2026-12-30, 0398), behind the same page's switches.
    readBack(),
    // Study with V (2026-12-31, 0401), behind the same page's switches; www only.
    readStudy(),
  ]);

  async function readBack(): Promise<BackChapter[]> {
    try {
      if (!basicsCheckOn(await chatSettings)) return [];
      const chapters = await loadBackToBasics(createSupabaseAdminClient(), user!.id);
      if (chapters.length > 0) {
        const view = surfaceViewedEvent(user!.id, "back_basics", now);
        await logActivityOnce(db, user!.id, { ...view, dedupeKey: `${view.dedupeKey}:shown`, metadata: { ...view.metadata, action: "shown" } });
      }
      return chapters;
    } catch (e: unknown) {
      console.error("me back to basics failed", e instanceof Error ? e.message : e);
      return [];
    }
  }

  async function readStudy(): Promise<HomeStudy | null> {
    try {
      if (!studyOn(await chatSettings) || isIntlHost((await headers()).get("host"))) return null;
      const [own, exam] = await Promise.all([ladder, focusExam]);
      const found = await homeStudy(db, user!.id, own.due, exam, now);
      if (found) {
        const view = surfaceViewedEvent(user!.id, "study", now);
        await logActivityOnce(db, user!.id, { ...view, dedupeKey: `${view.dedupeKey}:home:${found.kind}`, metadata: { ...view.metadata, action: `home_${found.kind}` } });
      }
      return found;
    } catch (e: unknown) {
      console.error("me study with v failed", e instanceof Error ? e.message : e);
      return null;
    }
  }

  async function readNoticed(): Promise<NoticedLine[]> {
    try {
      if (!(await chatSettings).noticedCard) return [];
      const [own, exam] = await Promise.all([ladder, focusExam]);
      return await loadNoticed(db, { events: own.events, focusExam: exam, now });
    } catch (e: unknown) {
      console.error("me noticed failed", e instanceof Error ? e.message : e);
      return [];
    }
  }

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-4xl space-y-6 px-4 pb-24 pt-6 sm:space-y-8 sm:px-6 sm:py-8">
        <MeView data={data} vapidKey={process.env.VAPID_PUBLIC_KEY ?? ""} initialPulse={pulse} noticed={noticed} back={back} study={study} />
      </main>
    </>
  );
}
