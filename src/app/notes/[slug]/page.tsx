import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NotesExamHub, { buildExamHubMetadata } from "@/app/notes/_components/NotesExamHub";
import NotesSubjectLanding, { buildSubjectMetadata } from "@/app/notes/_components/NotesSubjectLanding";
import { getNotesExamGroup, notesExamSlugs } from "@/lib/notes/notesNav";
import { notesSubjectRoutes } from "@/lib/notes/chapterIndex";

// One route for /notes/<exam> (an exam hub) and /notes/<subject> (a subject's chapter index),
// ARCHITECTURE_SPEC.md 1.7. The two name sets never overlap: tests/notes-url-inventory.test.ts.
export const revalidate = 86400;

type Params = { slug: string };

const isSubject = (slug: string) => notesSubjectRoutes().includes(slug);

export function generateStaticParams(): Params[] {
  return [...notesExamSlugs(), ...notesSubjectRoutes()].map((slug) => ({ slug }));
}

export async function generateMetadata(props: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await props.params;
  if (getNotesExamGroup(slug)) return buildExamHubMetadata(slug);
  if (isSubject(slug)) return buildSubjectMetadata(slug);
  return {};
}

export default async function Page(props: { params: Promise<Params> }) {
  const { slug } = await props.params;
  if (getNotesExamGroup(slug)) return <NotesExamHub examSlug={slug} />;
  if (isSubject(slug)) return <NotesSubjectLanding subjectRoute={slug} />;
  notFound();
}
