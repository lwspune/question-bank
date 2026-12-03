/**
 * Sort one exam-twin run's passes into the pairs accepted as they stand and
 * the pairs a person reads (scripts/cross-exam/README.md, "Calibration").
 *
 * Two passes (agents): firm in both with the same kind is accepted; firm in
 * both with different kinds, or firm in one only, is read; unsure only is
 * dropped. One pass (the main session alone, no agents): its firm pairs are
 * already a person's verdicts, so they are accepted, and its unsure pairs are
 * read a second time.
 */
import type { SettledPair } from "@/lib/crossExam/settled";
import type { TwinKind } from "@/lib/crossExam/summary";

export type PassPair = { board: string; target: string; kind: TwinKind; why: string };
export type Pass = { matches: PassPair[]; unsure: { board: string; target: string; why: string }[] };
export type ReviewItem = { source: string; target: string; a?: TwinKind; b?: TwinKind; why: string };

export function sortPasses(A: Pass, B: Pass | null): { accepted: SettledPair[]; review: ReviewItem[] } {
  const accepted: SettledPair[] = [];
  const review: ReviewItem[] = [];
  const key = (m: { board: string; target: string }) => `${m.board}>${m.target}`;
  if (B === null) {
    for (const m of A.matches) accepted.push({ source: m.board, target: m.target, kind: m.kind, why: m.why });
    const firm = new Set(A.matches.map(key));
    for (const u of A.unsure) if (!firm.has(key(u))) review.push({ source: u.board, target: u.target, a: undefined, b: undefined, why: u.why });
  } else {
    const a = new Map(A.matches.map((m) => [key(m), m]));
    const b = new Map(B.matches.map((m) => [key(m), m]));
    for (const k of new Set([...a.keys(), ...b.keys()])) {
      const x = a.get(k);
      const y = b.get(k);
      const [source, target] = k.split(">");
      if (x && y && x.kind === y.kind) accepted.push({ source, target, kind: x.kind, why: x.why });
      else review.push({ source, target, a: x?.kind, b: y?.kind, why: (x ?? y)!.why });
    }
  }
  review.sort((x, y) => x.target.localeCompare(y.target) || x.source.localeCompare(y.source));
  return { accepted, review };
}
