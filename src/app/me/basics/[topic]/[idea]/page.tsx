import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import IdeaNote from "@/components/basics/IdeaNote";
import { getSessionUser } from "@/lib/auth";
import { logActivityOnce } from "@/lib/activity/service";
import { surfaceViewedEvent } from "@/lib/activity/views";
import { BACK_PATH, backConcept, backHref } from "@/lib/basics/back";
import { basicsCheckOn } from "@/lib/basics/check";
import { getBackIdea, getIdeaNote } from "@/lib/basics/checkService";
import { conceptNotesHref } from "@/lib/basics/service";
import { readChatSettings } from "@/lib/chat/settingsAdmin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import LessonFirst from "./LessonFirst";
import TryBasics from "./TryBasics";

/**
 * `/me/basics/<topic>/<idea>` (2026-12-30, 0398): one idea from Back to basics:
 * its lesson's video or its Learn lesson when there is one (2027-01-02,
 * lib/basics/teach), else a short read from our notes, then up to three quick
 * questions on it. The notes page itself stays the full one. Per student: never cached or indexed.
 */
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Back to basics", robots: { index: false } };

export default async function BackIdeaPage(props: { params: Promise<{ topic: string; idea: string }> }) {
  const { topic, idea } = await props.params;
  const concept = backConcept(topic, idea);
  if (!concept) notFound();
  const user = await getSessionUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(backHref(concept))}`);
  if (!basicsCheckOn(await readChatSettings(createSupabaseAdminClient()))) redirect("/me");

  const now = new Date();
  const [page, note] = await Promise.all([getBackIdea(user.id, concept, now), getIdeaNote(concept)]);
  if (!page) notFound();
  const view = surfaceViewedEvent(user.id, "back_basics", now);
  await logActivityOnce(createSupabaseServerClient(), user.id, {
    ...view,
    dedupeKey: `${view.dedupeKey}:idea:${concept}`,
    metadata: { ...view.metadata, action: "idea", concept, teach: page.teach.kind },
  });
  const notesHref = conceptNotesHref(concept);
  const { teach } = page;
  const read = (
    <>
      {note && <IdeaNote note={note} />}
      {notesHref && (
        <Link
          href={notesHref}
          prefetch={false}
          className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-brand-accent underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Read the full note
        </Link>
      )}
    </>
  );

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-2xl px-4 pb-24 pt-6 sm:px-6 sm:py-8">
        <Link
          href={BACK_PATH}
          prefetch={false}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden />
          Back to basics
        </Link>
        <p className="mt-1 text-sm text-muted-foreground">
          {page.chapter} · {page.place}
        </p>
        <h1 className="text-2xl font-semibold tracking-tight">{page.name}</h1>
        {teach.kind === "read" ? (
          <div className="mt-4">{read}</div>
        ) : (
          <>
            <LessonFirst target={teach.target} title={teach.title} minutes={teach.kind === "watch" ? teach.minutes : null} />
            {(note || notesHref) && (
              <details className="mt-3">
                <summary className="inline-flex min-h-11 cursor-pointer items-center rounded text-sm font-medium text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  Read a short note instead
                </summary>
                <div className="mt-1">{read}</div>
              </details>
            )}
          </>
        )}
        <TryBasics basics={page.basics} answeredToday={page.answeredToday} lessonFirst={teach.kind !== "read"} />
      </main>
    </>
  );
}
