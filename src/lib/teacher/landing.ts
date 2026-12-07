/**
 * www's page about the teacher site, /question-paper-generator
 * (TEACHER_SITE_SPEC.md Phase 4). The teacher host starts at zero in search, so
 * this www page carries the search demand and links across.
 *
 * TEACHER_SITE_LIVE holds back everything that sends a visitor to the teacher
 * host before it resolves: the "For teachers" banners keep their old link, and
 * the page is not indexed and stays out of the sitemap, llms.txt and V's facts.
 * Flip it in the launch push (the spec's launch step), with DNS and the
 * certificate in place. Pure; spec tests/teacher-landing.test.ts.
 */
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/brand";
import type { FaqEntry } from "@/lib/blog/faq";
import { formatPrice, type Plan } from "@/lib/billing/plans";
import { TEACHER_ORIGIN } from "@/lib/sites/teacher";

/** On since the launch push (2026-12-06): the teacher host resolves and sign-in works there. */
export const TEACHER_SITE_LIVE = true;

export const TEACHER_LANDING_PATH = "/question-paper-generator";

/** Where the page's buttons go on the teacher host. */
export const TEACHER_SITE_LINKS = {
  make: `${TEACHER_ORIGIN}/browse`,
  plan: `${TEACHER_ORIGIN}/pricing`,
} as const;

type BannerLink = { href: string; label: string };

/** A "For teachers" banner's button: its old link until launch, this page after. */
export function forTeachersLink(fallback: BannerLink, live: boolean = TEACHER_SITE_LIVE): BannerLink {
  return live ? { href: TEACHER_LANDING_PATH, label: "Make a question paper" } : fallback;
}

/** V's line about the page (lib/chat/facts NAV_FACTS), once live. */
export function teacherLandingNavFacts(live: boolean = TEACHER_SITE_LIVE): string[] {
  if (!live) return [];
  return [
    `${TEACHER_LANDING_PATH}: for teachers and coaching institutes: what our teacher site createquestionpaper.pyqvault.com does (make a question paper and its answer key from real past-year questions, by filters or by asking its assistant in plain words; the first paper free, then the Teacher Plan). Send a teacher here; a student builds a practice paper on /browse.`,
  ];
}

/** llms.txt's Sections line for the page, once live. */
export function teacherLandingHubs(live: boolean = TEACHER_SITE_LIVE): [path: string, title: string, blurb: string][] {
  if (!live) return [];
  return [
    [
      TEACHER_LANDING_PATH,
      "Question paper generator for teachers",
      "make a question paper and answer key from real previous year questions, on the teacher site",
    ],
  ];
}

/** The page's sitemap entry, once live. */
export function teacherLandingSitemap(buildDate: Date, live: boolean = TEACHER_SITE_LIVE): MetadataRoute.Sitemap {
  if (!live) return [];
  return [{ url: `${SITE_URL}${TEACHER_LANDING_PATH}`, lastModified: buildDate, changeFrequency: "monthly", priority: 0.7 }];
}

/**
 * The teacher host's own robots.txt: closed until live, then open except the private pages, the
 * API and /browse's filter space (`/browse?`, a plain prefix as on intl: not every crawler reads `*`).
 */
export function teacherHostRobots(live: boolean = TEACHER_SITE_LIVE): string {
  if (!live) return "User-agent: *\nDisallow: /\n";
  const closed = ["/api/", "/account", "/papers", "/settings", "/welcome", "/browse?"];
  return [
    "User-agent: *",
    "Allow: /",
    ...closed.map((p) => `Disallow: ${p}`),
    "",
    `Sitemap: ${TEACHER_ORIGIN}/sitemap.xml`,
    "",
  ].join("\n");
}

/** The teacher host's sitemap: its home, and once live its pricing page (the builder stays noindex). */
export function teacherHostSitemapXml(live: boolean = TEACHER_SITE_LIVE): string {
  const paths = live ? ["/", "/pricing"] : ["/"];
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => `  <url><loc>${TEACHER_ORIGIN}${p}</loc></url>\n`).join("") +
    "</urlset>\n"
  );
}

/** Metadata for the teacher host's home and pricing pages: noindex until live. */
export function teacherIndexing(live: boolean = TEACHER_SITE_LIVE): { robots?: { index: false; follow: false } } {
  return live ? {} : { robots: { index: false, follow: false } };
}

/** "₹1,999 for a year", or null while no Teacher Plan is on sale. */
export function teacherPlanLine(plan: Plan | null): string | null {
  if (!plan) return null;
  const length =
    plan.durationDays === 365 ? "for a year" : plan.durationDays ? `for ${plan.durationDays} days` : "once";
  return `${formatPrice(plan.amountPaise, plan.currency)} ${length}`;
}

/** Shown on the page and as its FAQPage JSON-LD, from this one list. No prices: those are the plan row's. */
export const TEACHER_LANDING_FAQ: readonly FaqEntry[] = [
  {
    q: "Is it free?",
    a: "Your first question paper and its answer key are free, as a PDF with the PYQ Vault mark. The Teacher Plan gives unlimited papers in Word or PDF, without our mark and with your own name and logo.",
  },
  {
    q: "Are the questions written by AI?",
    a: "No. Every question was asked in a real exam, and its answer comes from the official key where one was published. The assistant only picks questions from the bank. It never writes one.",
  },
  {
    q: "Which exams can I make papers for?",
    a: "Entrance exams such as JEE Main, NEET, MHT-CET, NDA and CDS, school boards such as CBSE, ICSE, ISC and the Maharashtra and UP boards, and government exams such as SSC, UPSC and MPSC. The full list is on this page.",
  },
  {
    q: "Can I edit the paper before printing?",
    a: "Yes. On the Teacher Plan you can download Word, so you can change any question, add your own and set the layout. PDF is ready to print as it is.",
  },
  {
    q: "How does the assistant work?",
    a: "Type what you want, such as 20 hard trigonometry questions from 2018 to 2024. It adds matching questions to your paper, and you see each one before you download. Remove any you do not want, or undo the last change.",
  },
  {
    q: "Do I need an account?",
    a: "You can look through the questions without one. A free teacher account is needed to download a paper and to use the assistant.",
  },
];
