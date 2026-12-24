/**
 * One board past paper's page, shared by its own URL and, for a fully
 * translated paper, its one-language URL `<paper>/<lang>` (2026-12-06,
 * lib/questionPapers/paperLanguages). The paper's own URL renders exactly as
 * it always did, plus hreflang and a link to the other language.
 */
import type { Metadata } from "next";
import AppHeader from "@/components/AppHeader";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import { examDefaultLang, getExamBySlug, hasQuestionPapers } from "@/lib/exam/examContext";
import { slugify } from "@/lib/board/query";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import {
  getPaperGroup,
  getPaperLanguages,
  getPublishedPapersFor,
  type PaperListingWithExam,
} from "@/lib/questionPapers/query";
import { groupLabel } from "@/lib/questionPapers/listing";
import { paperOfferFacts, paperOfferLead } from "@/lib/billing/passOfferLead";
import {
  hreflangAlternates,
  langLinkLabel,
  langPairFor,
  localizedPaperName,
  paperLangPath,
  paperPageCopy,
  type PaperLangPair,
  type PaperLangRow,
} from "@/lib/questionPapers/paperLanguages";
import { paperNextStep } from "@/lib/questionPapers/paperNav";
import PaperNextStep from "./PaperNextStep";
import type { PrintedLang } from "@/lib/i18n/bilingual";
import PaperReader from "./PaperReader";
import { StepsEligibleProvider } from "@/components/steps/StepsEligible";
import { stepsEligible } from "@/lib/steps/core";

export type PaperParams = { examSlug: string; subjectSlug: string; paperSlug: string };

async function paperLanguageRows(): Promise<PaperLangRow[]> {
  try {
    return await getPaperLanguages();
  } catch (err) {
    // The paper still renders without its second language: a failed read must
    // never take the paper page down.
    console.warn(`[question-papers] languages omitted: ${(err as Error).message}`);
    return [];
  }
}

export async function loadPaper(params: PaperParams) {
  const exam = getExamBySlug(params.examSlug);
  if (!exam || !hasQuestionPapers(exam)) return null;
  // The exam id comes from the published list itself, not the shared exam-id
  // map, whose failed read is cached as a blank (SUGGESTIONS.md backfill ledger).
  const isThisPaper = (p: PaperListingWithExam) =>
    p.examName === exam.examName && p.groupSlug === params.paperSlug && slugify(p.subjectName) === params.subjectSlug;
  const published = await getPublishedPapersFor(isThisPaper);
  const listed = published.find(isThisPaper);
  if (!listed) return null;
  const [sets, langRows] = await Promise.all([
    getPaperGroup(createSupabaseAnonClient(), listed.examId, params.paperSlug, { subjectId: listed.subjectId }),
    paperLanguageRows(),
  ]);
  const examDefault = examDefaultLang(exam);
  const pair: PaperLangPair | null = langPairFor(langRows, listed, examDefault);
  if (sets.length === 0) return null;
  const first = sets[0];
  // A CBSE group is named by its code; a Maharashtra paper by its own title,
  // which names every subject it covers ("History and Political Science").
  const name =
    first.setNumber === null
      ? `${first.title} question paper`
      : `${exam.displayName} ${first.subjectName} ${first.year} question paper (${groupLabel(first)})`;
  // The pass offer's lead (2026-10-14), from the list already in hand.
  const facts = paperOfferFacts(published, listed.examId, listed.subjectId);
  const offer = facts ? paperOfferLead(facts) : null;
  // The end-of-paper card (2026-12-24), from the same list: the subject's other
  // papers, and which of them have a second-language URL.
  const subjectPapers = published.filter((p) => p.examId === listed.examId && p.subjectId === listed.subjectId);
  const nextStep = paperNextStep(subjectPapers, params.paperSlug);
  const altLangOf = new Map<string, PrintedLang>();
  for (const p of subjectPapers) {
    const alt = langPairFor(langRows, p, examDefault)?.alternate;
    if (alt) altLangOf.set(p.groupSlug, alt);
  }
  return { exam, sets, first, name, offer, pair, nextStep, altLangOf };
}

export type LoadedPaper = NonNullable<Awaited<ReturnType<typeof loadPaper>>>;

const basePath = (p: PaperParams) => `/question-papers/${p.examSlug}/${p.subjectSlug}/${p.paperSlug}`;

/** The name in the page's language; null `lang` = the paper's own URL (English chrome). */
function pageName(data: LoadedPaper, params: PaperParams, lang: PrintedLang | null): string {
  if (!lang) return data.name;
  // The paper's own URL already carries the English name, so the English page says which it is.
  if (lang === "en") return `${data.name} in English`;
  return localizedPaperName(lang, {
    examSlug: params.examSlug,
    subjectName: data.first.subjectName,
    year: data.first.year,
    sitting: data.first.sitting,
    englishName: data.name,
  });
}

export function paperMetadata(data: LoadedPaper | null, params: PaperParams, lang: PrintedLang | null): Metadata {
  if (!data) return { title: "Question paper" };
  const { first, sets, pair } = data;
  const base = basePath(params);
  const name = pageName(data, params, lang);
  const setsNote = sets.length > 1 ? `, sets ${sets.map((s) => s.setNumber).join(", ")}` : "";
  const hoursN = first.durationMinutes ? first.durationMinutes / 60 : null;
  const languages = pair ? hreflangAlternates(base, pair) : undefined;

  if (lang && lang !== "en") {
    const copy = paperPageCopy(lang);
    return {
      title: `${name} ${copy.withAnswers}`,
      description:
        `${name}${setsNote}. ${copy.maxMarks} ${first.totalMarks}${hoursN ? `, ${copy.time(hoursN)}` : ""}. ` +
        copy.asPrinted,
      alternates: { canonical: paperLangPath(base, lang), languages },
    };
  }
  if (lang === "en") {
    return {
      title: `${name} with answers`,
      description:
        `${name}${setsNote}. ` +
        `${first.totalMarks} marks${hoursN ? `, ${hoursN} hours` : ""}. ` +
        "Every question of the English-medium print, with its marks and a model answer.",
      alternates: { canonical: paperLangPath(base, lang), languages },
    };
  }
  return {
    title: `${name} with answers`,
    description:
      `${name}${setsNote}. ` +
      `${first.totalMarks} marks${hoursN ? `, ${hoursN} hours` : ""}. ` +
      "Every question as printed, with its marks and a model answer.",
    alternates: { canonical: base, languages },
  };
}

const LANG_NAMES: Record<PrintedLang, string> = { en: "English", hi: "हिन्दी", mr: "मराठी", ml: "മലയാളം", te: "తెలుగు", bn: "বাংলা" };

export function PaperPageView({
  data,
  params,
  lang,
}: {
  data: LoadedPaper;
  params: PaperParams;
  /** Null = the paper's own URL; a language = its one-language URL. */
  lang: PrintedLang | null;
}) {
  const { exam, sets, first, offer, pair, nextStep, altLangOf } = data;
  const base = basePath(params);
  const name = pageName(data, params, lang);
  const copy = paperPageCopy(lang ?? "en");
  const langLink = !pair
    ? null
    : lang
      ? {
          href: base,
          label: langLinkLabel(pair.originalView, pair.translated),
          target: pair.originalView,
          htmlLang: pair.original,
        }
      : {
          href: paperLangPath(base, pair.alternate),
          label: langLinkLabel(pair.alternate),
          target: pair.alternate,
          htmlLang: pair.alternate,
        };

  return (
    <>
      <AppHeader />
      {/* Wider on a desktop for the side column; the paper keeps its 3xl reading width. */}
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:max-w-6xl">
        <Breadcrumbs
          className="mb-4"
          items={[
            { href: "/question-papers", label: "Question papers" },
            { href: `/question-papers/${params.examSlug}`, label: exam.displayName },
            { href: `/question-papers/${params.examSlug}/${params.subjectSlug}`, label: first.subjectName },
            lang
              ? { href: base, label: `${first.year} ${groupLabel(first)}` }
              : { label: `${first.year} ${groupLabel(first)}` },
            ...(lang ? [{ label: LANG_NAMES[lang] }] : []),
          ]}
        />
        <header className="mb-6 lg:max-w-3xl" lang={lang ?? undefined}>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">{name}</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {copy.maxMarks} {first.totalMarks}
            {first.durationMinutes ? ` · ${copy.time(first.durationMinutes / 60)}` : ""}
            {sets.length > 1 ? ` · ${sets.length} sets` : ""}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">{copy.intro}</p>
        </header>

        <StepsEligibleProvider value={stepsEligible(exam.examName, first.subjectName)}>
        <PaperReader
          examName={exam.examName}
          examSlug={params.examSlug}
          offer={offer}
          supabaseUrl={process.env.NEXT_PUBLIC_SUPABASE_URL!}
          pinnedLang={lang}
          langLink={langLink}
          orLabel={copy.or}
          jumpToLabel={copy.jumpTo}
          sectionsLabel={copy.sectionsLabel}
          nextStep={
            <PaperNextStep
              step={nextStep}
              examSlug={params.examSlug}
              subjectSlug={params.subjectSlug}
              subjectName={first.subjectName}
              lang={lang}
              inLang={new Set([...altLangOf].filter(([, l]) => l === lang).map(([g]) => g))}
            />
          }
          sets={sets.map((s) => ({
            slug: s.slug,
            setNumber: s.setNumber,
            paperCode: s.paperCode,
            title: s.title,
            sections: s.sections,
            items: s.items,
          }))}
        />
        </StepsEligibleProvider>
      </main>
      <Footer />
    </>
  );
}
