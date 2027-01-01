/** Which ideas have a step-by-step teaching, each chapter's loaded only when one of its ideas is taught. */
import type { Teaching } from "./core";

/** Idea slug -> teaching. */
export type TeachSet = Record<string, Teaching>;
/** By notes topic (the first half of an idea). */
const TOPICS: Record<string, () => Promise<TeachSet>> = {
  "magnitude-unit-vectors": () => import("./mht-cet-maths/vectors-magnitude").then((m) => m.MAGNITUDE),
  "section-formula-geometry": () => import("./mht-cet-maths/vectors-section").then((m) => m.SECTION),
  "linear-combinations-coplanarity": () => import("./mht-cet-maths/vectors-combinations").then((m) => m.COMBINATIONS),
  "dot-product": () => import("./mht-cet-maths/vectors-dot").then((m) => m.DOT),
  "cross-product": () => import("./mht-cet-maths/vectors-cross").then((m) => m.CROSS),
  "scalar-triple-product": () => import("./mht-cet-maths/vectors-triple").then((m) => m.TRIPLE),
};

export async function getTeaching(idea: string): Promise<Teaching | null> {
  const [topic, slug] = idea.split("/");
  const set = Object.hasOwn(TOPICS, topic) ? await TOPICS[topic]() : null;
  return set?.[slug] ?? null;
}
