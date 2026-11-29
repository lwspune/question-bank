/**
 * Notes subjects that show the chapter's Top 10 PYQs on their chapter pages
 * (rendered by NotesChapterLanding, read by lib/homework/chapterTop). The list
 * comes from the subject's homework plan, found by exam and subject, so a
 * subject needs a published plan first.
 *
 * NDA Maths first (2026-11-04), CDS Maths (2026-11-05), JEE Mains Maths,
 * Physics and Chemistry (2026-11-06; a JEE chapter left out of its plan, as off
 * the 2024 syllabus, shows no section), NDA Physics, Chemistry, Biology and
 * Geography (2026-11-15). Then 29 more (2026-11-29, owner OK'd): MHT-CET,
 * NEET, the rest of CDS and SSC CGL Tier I and II. The core-update audit found
 * the Top 10, which only we have, had no indexed page for those exams: the
 * Homework tab's copy is noindex, and only board exams have a /board page.
 *
 * Board exams (HSC 12, CBSE 12) stay out: their /board chapter page shows the
 * same list. Adding a subject changes its shipped notes pages, so it is the
 * owner's call each time. Spec: tests/notes-top-pyqs-subjects.test.ts.
 */
export const TOP_PYQS_SUBJECTS: ReadonlySet<string> = new Set([
  "nda-maths",
  "nda-physics",
  "nda-chemistry",
  "nda-biology",
  "nda-geography",
  "cds-maths",
  "jee-mains-maths",
  "jee-mains-physics",
  "jee-mains-chemistry",
  // 2026-11-29
  "mht-cet-maths",
  "mht-cet-physics",
  "mht-cet-chemistry",
  "neet-physics",
  "neet-chemistry",
  "neet-botany",
  "neet-zoology",
  "cds-physics",
  "cds-chemistry",
  "cds-biology",
  "cds-english",
  "cds-geography",
  "cds-polity",
  "cds-history",
  "cds-economics",
  "ssc-cgl-maths",
  "ssc-cgl-reasoning",
  "ssc-cgl-english",
  "ssc-cgl-static-gk",
  "ssc-cgl-physics",
  "ssc-cgl-chemistry",
  "ssc-cgl-biology",
  "ssc-cgl-geography",
  "ssc-cgl-history",
  "ssc-cgl-polity",
  "ssc-cgl-economics",
  "ssc-cgl-tier-2-maths",
  "ssc-cgl-tier-2-reasoning",
  "ssc-cgl-tier-2-english",
]);
