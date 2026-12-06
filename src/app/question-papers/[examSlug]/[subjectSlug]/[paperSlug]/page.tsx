import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { loadPaper, paperMetadata, PaperPageView, type PaperParams } from "@/app/question-papers/_components/PaperPage";

/**
 * One board past paper (a CBSE group shows its sets as tabs). Rendered on
 * first visit and cached for a day, never built ahead: there are ~100 of them
 * and a build reads production (the 2026-10-04 and 10-09 outages). A fully
 * translated paper also has a one-language URL, ./[lang] (2026-12-06).
 */
export const revalidate = 86400;

export function generateStaticParams(): PaperParams[] {
  return [];
}

export async function generateMetadata(props: { params: Promise<PaperParams> }): Promise<Metadata> {
  const params = await props.params;
  return paperMetadata(await loadPaper(params), params, null);
}

export default async function PaperPage(props: { params: Promise<PaperParams> }) {
  const params = await props.params;
  const data = await loadPaper(params);
  if (!data) notFound();
  return <PaperPageView data={data} params={params} lang={null} />;
}
