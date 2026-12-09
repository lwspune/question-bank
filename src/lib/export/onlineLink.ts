import { SITE_URL } from "@/lib/brand";
import { dayHref, planHref } from "@/lib/homework/links";
import { EMPTY_FILTERS, buildSearchParams, parseFilters, type Filters } from "@/lib/questions/filters";
import { slugify } from "@/lib/slug";

/**
 * The online link printed in a downloaded PDF (owner, 2026-12-09). Until now
 * the footer named www.pyqvault.com as plain text nobody could tap, and the
 * free download already carries the answer key, so the link offers what paper
 * cannot: a timer and a score for a past paper, answers checked one by one and
 * V's explanations for everything else.
 *
 * Only a branded download carries it (free and pass downloads; institute staff
 * and teacher-site papers never), only while the owner's "site URL" switch is
 * on, and only for half of accounts: the growth experiment "pdf-online-link"
 * compares the halves. Every link is tagged utm_source=pdf, which visits
 * (site_events) and signups already record. Pure. Spec: tests/pdf-online-link.test.ts.
 */

const ORIGIN = SITE_URL;
const HOST = new URL(SITE_URL).host;

export type OnlineLinkSource =
  | { mode: "mock"; slug: string }
  | { mode: "board"; exam: string; subjectName: string; groupSlug: string }
  | { mode: "top"; plan: string }
  | { mode: "homework"; plan: string; day: number }
  | { mode: "filters"; search: string }
  | { mode: "ids" }
  | { mode: "formula"; subjectRoute: string; chapterSlug: string };

export type OnlineLinkKind = "paper" | "key" | "formula";

export type OnlineLink = {
  /** The full address, tagged, for the PDF's clickable link. */
  url: string;
  /** The address as printed, without the query: readable on a printed copy. */
  shown: string;
  /** The sentence before the address. */
  lead: string;
};

export type PdfLinkArm = "link" | "none";

/**
 * The half an account is in. The SECOND-TO-LAST character of the id, so it
 * never lines up with the PYQs tab split (the last character) or the
 * practice-first split (the first). Odd: the link. Even or unreadable: none.
 * The readout recomputes it in SQL from user_id alone.
 */
export function pdfLinkArm(userId: string): PdfLinkArm {
  const digit = parseInt(userId.charAt(userId.length - 2), 16);
  return !Number.isNaN(digit) && digit % 2 === 1 ? "link" : "none";
}

/** Whether this download prints the link. A switch left out counts as on. */
export function wantsOnlineLink(input: { branded: boolean; siteUrl: boolean | undefined; userId: string | null }): boolean {
  if (!input.branded || input.siteUrl === false || !input.userId) return false;
  return pdfLinkArm(input.userId) === "link";
}

export const ONLINE_LINK_COPY = {
  mockPaper: "Take this paper online: timed and scored, with every solution explained.",
  boardPaper: "Do this paper online: check each answer, and ask V to explain any solution.",
  practicePaper: "Practise these questions online: check each answer as you go, and ask V to explain any solution.",
  key: "Got one wrong? Open it online and ask V to explain the solution step by step.",
  formula: "Practise this chapter online: notes, worked examples and past questions, with V to explain any step.",
} as const;

function pathOf(source: OnlineLinkSource): { path: string; query: string } {
  switch (source.mode) {
    case "mock":
      return { path: `/mock/${source.slug}`, query: "" };
    case "board":
      return { path: `/question-papers/${source.exam}/${slugify(source.subjectName)}/${source.groupSlug}`, query: "" };
    case "top":
      return { path: planHref(source.plan), query: "" };
    case "homework":
      return { path: dayHref(source.plan, source.day), query: "" };
    case "filters":
      return { path: "/browse", query: source.search };
    case "ids":
      return { path: "/browse", query: "" };
    case "formula":
      return { path: `/notes/${source.subjectRoute}/${source.chapterSlug}`, query: "" };
  }
}

function leadOf(source: OnlineLinkSource, kind: OnlineLinkKind): string {
  if (kind === "formula") return ONLINE_LINK_COPY.formula;
  if (kind === "key") return ONLINE_LINK_COPY.key;
  if (source.mode === "mock") return ONLINE_LINK_COPY.mockPaper;
  if (source.mode === "board") return ONLINE_LINK_COPY.boardPaper;
  return ONLINE_LINK_COPY.practicePaper;
}

export function onlineLinkFor(source: OnlineLinkSource, kind: OnlineLinkKind): OnlineLink {
  const { path, query } = pathOf(source);
  const params = new URLSearchParams(query);
  params.set("utm_source", "pdf");
  params.set("utm_medium", "download");
  params.set("utm_campaign", `${source.mode}-${kind}`);
  return { url: `${ORIGIN}${path}?${params.toString()}`, shown: `${HOST}${path}`, lead: leadOf(source, kind) };
}

/**
 * The /browse query for a filtered download's own filters. The request body is
 * untrusted, so it is printed, re-read by /browse's own parser and printed
 * again; anything malformed gives the bare /browse.
 */
export function browseSearch(filters: unknown): string {
  if (!filters || typeof filters !== "object") return "";
  try {
    const raw = buildSearchParams({ ...EMPTY_FILTERS, ...(filters as Partial<Filters>), page: 1 });
    return buildSearchParams({ ...parseFilters(raw), page: 1 }).toString();
  } catch {
    return "";
  }
}

const ESC: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ESC[c]);

/**
 * The link as PDF HTML: one line under the title of a paper, a key or a
 * formula sheet. Not a box after the last question: measured on a 12-question
 * paper, that box spilled onto a page of its own, a blank sheet for anyone who
 * prints. Chromium keeps <a href> as a link in the printed PDF. Styles are
 * inline so a PDF without the link carries nothing of it.
 */
export function onlineLinkHtml(link: OnlineLink): string {
  const a =
    `<a class="pdf-link" href="${esc(link.url)}"` +
    ` style="color:#1D4ED8;text-decoration:underline;font-weight:600">${esc(link.shown)}</a>`;
  return `<div style="font-size:8.5pt;color:#1D4ED8;margin-top:3pt">${esc(link.lead)} ${a}</div>`;
}
