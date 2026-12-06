import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { loadPaper, paperMetadata, PaperPageView, type PaperParams } from "@/app/question-papers/_components/PaperPage";
import { isLangSegment } from "@/lib/questionPapers/paperLanguages";

/**
 * A fully translated paper in its OTHER language alone (2026-12-06,
 * lib/questionPapers/paperLanguages): UP Board's English print at `/en`, MH
 * SSC's Marathi at `/mr`. Its own URL so Google indexes that language; the
 * paper's URL and this one name each other with hreflang. Only the language
 * the database lists for this paper exists; any other segment is a 404.
 */
export const revalidate = 86400;

type Params = PaperParams & { lang: string };

export function generateStaticParams(): Params[] {
  return [];
}

async function load(params: Params) {
  if (!isLangSegment(params.lang)) return null;
  const data = await loadPaper(params);
  if (!data?.pair || data.pair.alternate !== params.lang) return null;
  return { data, lang: params.lang };
}

export async function generateMetadata(props: { params: Promise<Params> }): Promise<Metadata> {
  const params = await props.params;
  const found = await load(params);
  return found ? paperMetadata(found.data, params, found.lang) : { title: "Question paper" };
}

export default async function PaperLangPage(props: { params: Promise<Params> }) {
  const params = await props.params;
  const found = await load(params);
  if (!found) notFound();
  return <PaperPageView data={found.data} params={params} lang={found.lang} />;
}
