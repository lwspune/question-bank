import type { ExamFamilyNode } from "./examFamily";

/**
 * The order exam cards are shown in on the homepage and the bare /browse page,
 * most-chosen first. A family card is named by its key, a single exam by slug.
 * The PYQs Exams menu orders the exams under each heading by it too.
 *
 * WHY NOT THE REGISTRY ORDER: that order is NDA first, from when NDA was most
 * of the bank.
 *
 * MEASURED 2026-12-14: students who signed up from 14 Nov to 13 Dec 2026 (IST)
 * and picked the exam, counted once per card (a student who picked SSC CGL and
 * CHSL counts once for SSC). The number after each line is that count. Cards
 * with no picks keep the order they were added in, at the end. Worksheets
 * 11+12 is an NDA maths course whose generic name likely draws board students
 * who mean "Class 11-12 worksheets", so its count is not clean demand.
 *
 * A dated snapshot, so re-measure it each season (the query: distinct
 * student_profiles.user_id per card over unnest(target_exams), family members
 * mapped to their card by groupExamFamilies). The test fails when a card
 * appears or disappears without this list following.
 *
 * Pure. Spec: tests/exam-demand-order.test.ts.
 */
export const EXAM_DEMAND_ORDER: readonly string[] = [
  "Maharashtra State Board", // 906
  "SSC", // 330
  "mht-cet", // 270
  "CBSE", // 261
  "jee-mains", // 201
  "UP Board", // 196
  "nda", // 144
  "cds", // 137
  "MPSC", // 129
  "RRB NTPC", // 56
  "Homi Bhabha", // 55
  "neet", // 47
  "worksheets-11-12", // 40
  "afcat", // 38
  "Sainik & Military Schools", // 36
  "uceed", // 35
  "CTET", // 33
  "ugc-net", // 22
  "Bihar Board", // 21
  "upsc-cse", // 16
  "capf-ac", // 14
  "MP Board", // 14
  "clat", // 11
  "foundation-course", // 11
  "spi", // 11
  "CISCE", // 10
  "iiser-iat", // 9
  "IPMAT", // 9
  "cuet-ug", // 8
  "MH Scholarship", // 8
  "AP EAPCET", // 7
  "jee-advanced", // 7
  "Karnataka Board", // 6
  "kcet", // 5
  "rpsc-ras", // 5
  "bpsc-aedo", // 0, added 2026-12-28
  "gate-cs", // 3; the "GATE" family key once a second branch joins
  "KEAM", // 3
  "tamil-nadu-12", // 3
  "TS EAPCET", // 3
  "Rajasthan Board", // 2
  "telangana-12", // 1
  "wbjee", // 1
  "kerala-12", // 0
  "nest", // 0, added 2026-12-14
  "isi-bstat-bmath", // 0, added 2026-12-14
  "cmi-entrance", // 0, added 2026-12-14
  "bitsat", // 0, added 2026-12-31
  "cusat-cat", // 0, added 2026-12-14
  "ailet", // 0, added 2026-12-14
];

function keyOf<T>(node: ExamFamilyNode<T>): string | undefined {
  return node.kind === "family" ? node.key : node.entry?.slug;
}

/** `nodes` reordered by EXAM_DEMAND_ORDER; unlisted nodes keep their order, last. */
export function sortByDemand<T>(nodes: readonly ExamFamilyNode<T>[]): ExamFamilyNode<T>[] {
  const rank = (n: ExamFamilyNode<T>) => {
    const i = EXAM_DEMAND_ORDER.indexOf(keyOf(n) ?? "");
    return i === -1 ? EXAM_DEMAND_ORDER.length : i;
  };
  return nodes
    .map((node, index) => ({ node, index }))
    .sort((a, b) => rank(a.node) - rank(b.node) || a.index - b.index)
    .map((x) => x.node);
}

/**
 * `nodes` with the card holding `slug` moved to the front: the visitor's chosen
 * exam (the `qb_exam` cookie), or the family card that has it as a class. No
 * choice, or an exam not on the page, leaves the order as it is.
 */
export function withChosenExamFirst<T extends { slug: string }>(
  nodes: readonly ExamFamilyNode<T>[],
  slug: string | null
): ExamFamilyNode<T>[] {
  if (!slug) return [...nodes];
  const holds = (n: ExamFamilyNode<T>) =>
    n.kind === "family" ? n.members.some((m) => m.item.slug === slug) : n.item.slug === slug;
  const i = nodes.findIndex(holds);
  if (i <= 0) return [...nodes];
  return [nodes[i], ...nodes.slice(0, i), ...nodes.slice(i + 1)];
}
