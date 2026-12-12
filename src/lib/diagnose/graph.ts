/**
 * The skill graph behind prerequisite diagnosis (knowledge-graph pilot). A skill is one Learn
 * concept, named `<learn chapter slug>/<code>` ("compound-and-multiple-angles/C04"), because
 * Learn concepts are exam-independent and their codes are stable across re-imports (the
 * importer upserts on chapter + code). Edges come from two tables: Concept Ladder's in-chapter
 * links (learn_concept_prereqs) and ours across chapters (learn_concept_cross_prereqs, 0349).
 */
export type SkillId = string;

/** skill -> the skills it needs, in the order the edges were given. */
export type SkillGraph = ReadonlyMap<SkillId, readonly SkillId[]>;

export function skillId(chapter: string, code: string): SkillId {
  return `${chapter}/${code}`;
}

export function buildGraph(edges: readonly { skill: SkillId; needs: SkillId }[]): Map<SkillId, SkillId[]> {
  const graph = new Map<SkillId, SkillId[]>();
  for (const { skill, needs } of edges) {
    const list = graph.get(skill) ?? [];
    if (!list.includes(needs)) list.push(needs);
    graph.set(skill, list);
    if (!graph.has(needs)) graph.set(needs, []);
  }
  return graph;
}

/**
 * The start skills (depth 0) and every prerequisite reachable within `maxDepth` steps, each at
 * its shortest depth. Breadth-first, so a cycle cannot loop it, and the map's order is
 * start skills first, then nearer prerequisites before farther ones.
 */
export function ancestorsWithin(graph: SkillGraph, start: readonly SkillId[], maxDepth: number): Map<SkillId, number> {
  const depth = new Map<SkillId, number>();
  let frontier: SkillId[] = [];
  for (const s of start) {
    if (!depth.has(s)) {
      depth.set(s, 0);
      frontier.push(s);
    }
  }
  for (let d = 1; d <= maxDepth && frontier.length; d++) {
    const next: SkillId[] = [];
    for (const s of frontier) {
      for (const p of graph.get(s) ?? []) {
        if (!depth.has(p)) {
          depth.set(p, d);
          next.push(p);
        }
      }
    }
    frontier = next;
  }
  return depth;
}

/** One cycle in the graph (its skills, in order), or null when there is none. */
export function findCycle(graph: SkillGraph): SkillId[] | null {
  const state = new Map<SkillId, "open" | "done">();
  const path: SkillId[] = [];

  function visit(s: SkillId): SkillId[] | null {
    state.set(s, "open");
    path.push(s);
    for (const p of graph.get(s) ?? []) {
      if (state.get(p) === "open") return path.slice(path.indexOf(p));
      if (!state.has(p)) {
        const found = visit(p);
        if (found) return found;
      }
    }
    path.pop();
    state.set(s, "done");
    return null;
  }

  for (const s of graph.keys()) {
    if (!state.has(s)) {
      const found = visit(s);
      if (found) return found;
    }
  }
  return null;
}
