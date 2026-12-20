/**
 * Shared contexts as sets (README.md). A passage, case study, table or
 * direction stored on several questions of one paper is only shown once where
 * the questions carry one `set_id`; rows that share the text without one show it
 * above every question. Pure: plans the sets, writes nothing.
 */
import { createHash } from "node:crypto";

export type ContextRow = {
  id: string;
  examId: string;
  chapterId: string | null;
  context: string | null;
  sourceFile: string | null;
  pyqYear: number | null;
  pyqNote: string | null;
  questionNumber: string | null;
  setId: string | null;
};

export type PlannedSet = { setId: string; ids: string[] };
export type HeldGroup = { ids: string[]; reason: string };

/** One paper's chapter and one context: the rows that should be one set. */
function groupKey(r: ContextRow): string {
  return [r.examId, r.sourceFile ?? "", r.pyqYear ?? "", r.pyqNote ?? "", r.chapterId ?? "", (r.context ?? "").trim()].join("\u0001");
}

function byNumber(a: ContextRow, b: ContextRow): number {
  const na = Number.parseFloat(a.questionNumber ?? "");
  const nb = Number.parseFloat(b.questionNumber ?? "");
  if (Number.isFinite(na) && Number.isFinite(nb) && na !== nb) return na - nb;
  return (a.questionNumber ?? "").localeCompare(b.questionNumber ?? "") || a.id.localeCompare(b.id);
}

/**
 * Rows with the same exam, paper (source file, year, note), chapter and context,
 * no set id yet, two or more of them. The set id is derived from that key, so a
 * re-run plans the same id. A group is held back, never guessed, when the same
 * context already sits on a set row there (it would split one passage in two)
 * or when it prints one question number twice (two papers stored under one name).
 */
export function planSharedContextSets(rows: readonly ContextRow[]): { sets: PlannedSet[]; held: HeldGroup[] } {
  const open = new Map<string, ContextRow[]>();
  const existing = new Map<string, string>();
  for (const r of rows) {
    if (!(r.context ?? "").trim()) continue;
    const key = groupKey(r);
    if (r.setId) {
      if (!existing.has(key)) existing.set(key, r.setId);
      continue;
    }
    const list = open.get(key) ?? [];
    list.push(r);
    open.set(key, list);
  }
  const sets: PlannedSet[] = [];
  const held: HeldGroup[] = [];
  for (const [key, list] of open) {
    if (list.length < 2) continue;
    const ordered = [...list].sort(byNumber);
    const ids = ordered.map((r) => r.id);
    const onSet = existing.get(key);
    if (onSet) {
      held.push({ ids, reason: `the same context already sits on a set (${onSet})` });
      continue;
    }
    const seen = new Set<string>();
    const twice = ordered.find((r) => {
      const n = r.questionNumber?.trim();
      if (!n) return false;
      if (seen.has(n)) return true;
      seen.add(n);
      return false;
    });
    if (twice) {
      held.push({ ids, reason: `prints question number ${twice.questionNumber!.trim()} twice` });
      continue;
    }
    sets.push({ setId: `ctx:${createHash("sha256").update(key).digest("hex").slice(0, 24)}`, ids });
  }
  sets.sort((a, b) => a.setId.localeCompare(b.setId));
  return { sets, held };
}
