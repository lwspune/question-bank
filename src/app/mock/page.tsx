import type { Metadata } from "next";
import { fitTitle } from "@/lib/seo/title";
import Link from "next/link";
import { ArrowRight, ChevronRight, Compass, History, Landmark, Shield, Stethoscope, Timer } from "lucide-react";
import GuideShell from "@/app/guide/_components/GuideShell";
import GuideHero from "@/app/guide/_components/GuideHero";
import GuideJsonLd from "@/app/guide/_components/GuideJsonLd";
import ExamFeedList from "@/components/exam/ExamFeedList";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { getPublishedMocks } from "@/lib/mocks/query";
import { mockSideNav, mockExamNames, buildMockCatalogueEntries, mockCardMetaLine, mockCardFallbackCopy } from "@/lib/mocks/mocksNav";

// Public catalogue — anon + stable, cacheable. New mocks appear on revalidation.
export const revalidate = 3600;

// Derived from the registry (pure, no DB) so the exam list in the indexed title
// cannot go stale the way the hardcoded "NDA & NEET" did when CDS shipped.
const EXAMS = mockExamNames();

const PAGE_INTRO =
  "Real past papers, the full paper as it was set, timed the way it was sat. We use the official " +
  "marking scheme, so the score you get is the score you would have got. Pick an exam to " +
  "see what's available.";

// On-page line, kept short (2026-10-04: walls of intro text were half of why
// the site felt unfinished). PAGE_INTRO stays the meta/JSON-LD description.
const PAGE_LEDE = "Real past papers, timed and marked exactly as they were sat.";

export const metadata: Metadata = {
  title: { absolute: fitTitle("Timed Mock Tests from Past Papers", [{ text: "NDA, MHT-CET, JEE, NEET & more", optional: true }]) },
  description: `Take ${EXAMS} mock tests online: real past papers served whole, plus full-length practice papers built to the exam blueprint. Official marking, live timer, instant scoring. Free, from PYQ Vault.`,
  alternates: { canonical: "/mock" },
};

/**
 * /mock is the cross-exam entry point: an exam PICKER, matching /notes' index
 * and /guide's picker. Until 2026-08-29 it rendered every published mock as one
 * flat exam -> year -> card list — 63 cards under 29 headings, ~7 screens on
 * desktop and ~11 on mobile — which made it the only cross-exam surface on the
 * site that dumped every leaf. The per-exam listing at /mock/exam/[slug] already
 * existed and was linked from nowhere but the rail, which is a Sheet below `lg`.
 *
 * COPY here is deliberately qualitative. Every NUMBER on a card — the mock
 * count, the year span, how many papers a sitting is — is derived from the rows
 * this page already fetches (buildMockExamCards), so a new sitting updates the
 * card by itself. /guide's picker hand-writes its meta line and this project has
 * watched that class of string go stale, so nothing countable is typed here.
 *
 * An exam with mocks but no COPY entry still renders, with its display name and
 * a neutral blurb, because silently omitting a shipped exam is the worse failure.
 */
type ExamCopy = {
  /** Short qualifier under the exam name — no counts, no years. */
  tagline: string;
  blurb: string;
  icon: typeof Shield;
};

const COPY: Record<string, ExamCopy> = {
  nda: {
    tagline: "Paper I & Paper II",
    blurb:
      "Paper I Mathematics and Paper II General Ability Test (English and all eight General Knowledge subjects) in the printed order, on the official UPSC marking scheme with a live timer.",
    icon: Shield,
  },
  cds: {
    // Was "English" only, which went stale the day General Knowledge and
    // Elementary Mathematics shipped (2026-09-06) — the exact class of
    // hand-typed string this file's own header warns about.
    tagline: "English · GK · Maths",
    blurb:
      "The full CDS papers: English with its comprehension, cloze and error-spotting sets kept together, General Knowledge and Elementary Mathematics, marked the way CDS marks them.",
    icon: Compass,
  },
  neet: {
    tagline: "Full paper, incl. Re-NEET",
    blurb:
      "Complete NEET (UG) papers in Physics, Chemistry, Botany and Zoology, including the Re-NEET sittings, with officially dropped questions awarded to everyone exactly as the NTA did.",
    icon: Stethoscope,
  },
  // Collapsed families (one card opens the family page) — keyed by family slug.
  mpsc: {
    tagline: "Prelims & Mains",
    blurb:
      "Maharashtra Public Service Commission papers (the State Services, Group B & C, Forest and Agriculture Service Prelims, and the Mains language papers) on each paper's own printed marking scheme.",
    icon: Landmark,
  },
};

export default async function MockCatalogue() {
  const mocks = await getPublishedMocks(createSupabaseAnonClient());
  const entries = buildMockCatalogueEntries(mocks);

  return (
    <GuideShell
      wide
      guideTitle="Mock Tests"
      sideNavLabel="Exams"
      sideNav={mockSideNav()} mineFirst
      breadcrumbs={[{ href: "/mock", label: "Mocks" }, { label: "All exams" }]}
    >
      <GuideJsonLd
        type="CollectionPage"
        path="/mock"
        headline={`${EXAMS} Mock Tests`}
        description={PAGE_INTRO}
      />

      <GuideHero
        eyebrow="Timed mock tests"
        title="Mock Tests"
        subtitle={PAGE_LEDE}
      >
        <Link
          href="/mock/attempts"
          className="inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <History className="h-4 w-4" aria-hidden />
          My attempts
        </Link>
      </GuideHero>

      <ExamFeedList
        className="mt-5 grid gap-2 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        items={entries.map((entry) => {
          const card = entry.card;
          const slug = entry.kind === "family" ? entry.family.slug : card.slug;
          // Hand-written copy where there is some, else wording read off the
          // card's own mock types (a board exam's are chapter tests).
          const copy = COPY[slug] ?? { ...mockCardFallbackCopy(card), icon: Timer };
          const Icon = copy.icon;
          return {
            key: slug,
            // A family card orders by ANY of its members, so a student whose
            // target is one MPSC exam still sees MPSC in their tier.
            slugs: entry.kind === "family" ? entry.memberSlugs : [card.slug],
            // On a phone each card is a compact row (UI audit wave 2, 2026-12-23):
            // the blurb repeats on nearly every card and the whole card is the
            // link, so both the blurb and the "Open" line go; a chevron stays.
            node: (
              <Link
                href={`/mock/exam/${slug}`}
                className="group relative flex h-full flex-col rounded-lg border bg-card py-3.5 pl-4 pr-10 sm:p-6 transition-colors hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg icon-tile">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {copy.tagline}
                    </p>
                    <h2 className="text-base font-semibold leading-tight sm:text-lg">
                      {card.displayName} mock tests
                    </h2>
                  </div>
                </div>

                <p className="mt-4 flex-1 text-sm text-muted-foreground max-sm:hidden">
                  {copy.blurb}
                </p>

                <p className="mt-1.5 pl-[3.25rem] text-xs font-medium text-muted-foreground tabular-nums sm:mt-4 sm:pl-0">
                  {mockCardMetaLine(card)}
                </p>

                <ChevronRight
                  className="absolute right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground sm:hidden"
                  aria-hidden
                />
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand-accent max-sm:hidden">
                  Open {card.displayName} mocks
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            ),
          };
        })}
      />
    </GuideShell>
  );
}
