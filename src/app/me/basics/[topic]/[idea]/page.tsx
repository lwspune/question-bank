import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import RichText from "@/components/math/RichText";
import KatexRenderer from "@/components/math/KatexRenderer";
import FormulaBlock from "@/app/notes/_components/FormulaBlock";
import ReferenceTableBlock from "@/app/notes/_components/ReferenceTableBlock";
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
import TryBasics from "./TryBasics";

/**
 * `/me/basics/<topic>/<idea>` (2026-12-30, 0398): one idea from Back to basics:
 * a short read from our notes, then up to three quick questions on it. The
 * notes page itself stays the full one. Per student: never cached or indexed.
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
    metadata: { ...view.metadata, action: "idea", concept },
  });
  const notesHref = conceptNotesHref(concept);
  const trap = note?.traps?.[0];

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
        {note && (
          <div className="mt-4 space-y-4 font-serif text-base leading-relaxed">
            <div>
              <KatexRenderer text={note.intuition} />
            </div>
            <div>
              <RichText text={note.definition} />
            </div>
            {note.kind === "formula" && note.formula && <FormulaBlock formula={note.formula} />}
            {note.kind === "reference" && <ReferenceTableBlock table={note.table} />}
            {trap && (
              <div>
                <p className="font-semibold">
                  Watch out: <KatexRenderer text={trap.title} />
                </p>
                <div>
                  <KatexRenderer text={trap.body} />
                </div>
              </div>
            )}
          </div>
        )}
        {notesHref && (
          <Link
            href={notesHref}
            prefetch={false}
            className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-brand-accent underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Read the full note
          </Link>
        )}
        <TryBasics basics={page.basics} answeredToday={page.answeredToday} />
      </main>
    </>
  );
}
