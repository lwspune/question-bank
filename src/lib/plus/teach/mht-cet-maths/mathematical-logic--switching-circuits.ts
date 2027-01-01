import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/**
 * Circuit drawings. A switch is its name ("1", "2'"), with "on" or "off" after
 * a space when the question says which; series and parallel join them.
 */
type Part = string | { series: Part[] } | { parallel: Part[] };
const series = (...parts: Part[]): Part => ({ series: parts });
const parallel = (...parts: Part[]): Part => ({ parallel: parts });
const SUB = ["", "₁", "₂", "₃"];

type Box = { w: number; up: number; down: number };
const GAP = 0.3;
function size(p: Part): Box {
  if (typeof p === "string") return { w: 2.4, up: 1.15, down: 0.15 };
  const all = ("series" in p ? p.series : p.parallel).map(size);
  if ("series" in p) return { w: all.reduce((s, b) => s + b.w, 0), up: Math.max(...all.map((b) => b.up)), down: Math.max(...all.map((b) => b.down)) };
  const h = all.reduce((s, b) => s + b.up + b.down, 0) + GAP * (all.length - 1);
  const mid = rows(all).mid;
  return { w: Math.max(...all.map((b) => b.w)) + 0.8, up: -mid, down: h + mid };
}
/** The wire of each stacked branch, going down from the top edge, and the wire half way. */
function rows(all: Box[]) {
  let top = 0;
  const at = all.map((b) => {
    const y = top - b.up;
    top = y - b.down - GAP;
    return y;
  });
  return { at, mid: (at[0] + at[at.length - 1]) / 2 };
}

type Wire = [number, number, number, number];
type Ink = { wires: Wire[]; rest: object[] };
function put(p: Part, x: number, y: number, ink: Ink) {
  if (typeof p === "string") {
    const [name, state] = p.split(" ");
    const [a, b] = [x + 0.6, x + 1.8];
    ink.wires.push([x, y, a, y], [b, y, x + 2.4, y]);
    if (state === "on") ink.wires.push([a, y, b, y]);
    else ink.rest.push({ kind: "segment", from: [a, y], to: [b - 0.2, y + 0.55] });
    ink.rest.push({ kind: "point", at: [a, y], tone: "fg" }, { kind: "point", at: [b, y], tone: "fg" });
    ink.rest.push({ kind: "label", at: [x + 1.2, y + 0.95], text: "S" + SUB[Number(name[0])] + (name.endsWith("'") ? "′" : "") });
  } else if ("series" in p) {
    for (const q of p.series) {
      put(q, x, y, ink);
      x += size(q).w;
    }
  } else {
    const all = p.parallel.map(size);
    const w = size(p).w;
    const { at, mid } = rows(all);
    const ys = at.map((v) => y + v - mid);
    p.parallel.forEach((q, i) => {
      const from = x + (w - all[i].w) / 2;
      ink.wires.push([x, ys[i], from, ys[i]], [from + all[i].w, ys[i], x + w, ys[i]]);
      put(q, from, ys[i], ink);
    });
    for (const side of [x, x + w]) ink.wires.push([side, ys[ys.length - 1], side, ys[0]]);
  }
}

/** Wires that run on in one line are drawn as one. */
function joined(wires: Wire[]): Wire[] {
  const round = (n: number) => Math.round(n * 100) / 100;
  const out: Wire[] = [];
  for (const flat of [true, false]) {
    const lines = new Map<number, [number, number][]>();
    for (const w of wires.map((v) => v.map(round))) {
      if ((w[1] === w[3]) !== flat) continue;
      const key = flat ? w[1] : w[0];
      lines.set(key, [...(lines.get(key) ?? []), flat ? [w[0], w[2]] : [w[1], w[3]]]);
    }
    for (const [key, spans] of lines) {
      const runs: [number, number][] = [];
      for (const [a, b] of spans.sort((m, n) => m[0] - n[0])) {
        const last = runs[runs.length - 1];
        if (last && a <= last[1] + 0.02) last[1] = Math.max(last[1], b);
        else runs.push([a, b]);
      }
      for (const [a, b] of runs) if (b - a > 0.01) out.push(flat ? [a, key, b, key] : [key, a, key, b]);
    }
  }
  return out;
}

/** One circuit with its lamp, or two of them one under the other. */
function circuit(title: string, ...nets: Part[]) {
  const ink: Ink = { wires: [], rest: [] };
  let top = 0;
  for (const net of nets) {
    const { w, up, down } = size(net);
    const y = top - up;
    const from = (9 - w) / 2;
    put(net, from, y, ink);
    ink.wires.push([0, y, from, y], [from + w, y, 9.4, y], [10.4, y, 11, y]);
    ink.rest.push({ kind: "circle", center: [9.9, y], r: 0.5, tone: "fg" }, { kind: "label", at: [9.9, y + 0.95], text: "L" });
    top = y - down - 0.9;
  }
  const wires = joined(ink.wires).map(([a, b, c, d]) => ({ kind: "segment", from: [a, b], to: [c, d] }));
  // A figure holds 40 items at most: two big circuits go without the contact dots.
  const rest = wires.length + ink.rest.length > 40 ? ink.rest.filter((i) => !("kind" in i && i.kind === "point")) : ink.rest;
  const items = JSON.parse(JSON.stringify([...wires, ...rest], (_, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v)));
  return { title, items };
}

/** MHT-CET Maths, Mathematical Logic: Switching Circuits. */
export const TEACH: TeachSet = {
  "mlog-series-parallel-translation": teaching(
    r`Series is and ($\wedge$). Parallel is or ($\vee$). $S_1'$ is not $p$ ($\sim p$).`,
    step(
      r`Think of current as water that must reach the lamp. A closed switch lets it pass. An open switch blocks it. Switches one after another are in series. The current has to pass through every one of them.`,
      r`In the circuit drawn, $S_1$ and $S_3$ are closed and $S_2$ is open. The lamp is`,
      r`Off`,
      [[r`On, as two switches are closed`, r`One open switch breaks the only path.`], [r`On, as the first switch is closed`, r`The current still has to cross the other switches.`]],
      r`There is only one road to the lamp. Is it broken anywhere?`,
      circuit("Three switches in series", series("1 on", "2 off", "3 on"))
    ),
    step(
      r`Switches on separate branches are in parallel. Each branch is its own road, so one closed road is enough. In logic, series is and ($\wedge$), parallel is or ($\vee$).`,
      r`$S_1$ and $S_2$ are in parallel. When is the lamp off?`,
      r`Only when both are open`,
      [[r`When $S_1$ is open`, r`The current can still go through $S_2$.`], [r`When any one is open`, r`That is how series behaves. Here there are two roads.`]],
      r`The lamp is off only if every road is broken.`,
      circuit("Two switches in parallel", parallel("1", "2"))
    ),
    step(
      r`Let $p$ mean "$S_1$ is closed" and $q$ mean "$S_2$ is closed". A switch with a dash, $S_1'$, is closed exactly when $S_1$ is open. So it is $\sim p$. The sign $\sim$ means not.`,
      r`$S_1'$ is in series with $S_2$. Write it in logic.`,
      r`$\sim p \wedge q$`,
      [[r`$p \wedge q$`, r`You missed the dash on $S_1'$. It means not.`], [r`$\sim p \vee q$`, r`In series both are needed, so it is not or.`]],
      r`Write each switch first, then ask: one road or two?`,
      circuit("Two switches in series", series("1'", "2"))
    ),
    step(
      r`In a bigger circuit, finish each branch on its own, then join the branches with $\vee$.`,
      r`$S_1, S_2$ in series form one branch. $S_1', S_2'$ in series form a parallel branch. When does the lamp glow?`,
      r`Both closed, or both open`,
      [[r`Exactly one of $S_1, S_2$ closed`, r`Then each branch has one open switch, so neither road is complete.`], [r`Always`, r`Try $S_1$ closed and $S_2$ open, and follow both roads.`]],
      r`The form is $(p \wedge q) \vee (\sim p \wedge \sim q)$. What makes each bracket true?`,
      circuit("Two branches", parallel(series("1", "2"), series("1'", "2'")))
    )
  ),

  "mlog-writing-the-symbolic-form": teaching(
    r`Split and rejoin makes an or bracket. In a line means and. Work from the inside out.`,
    step(
      r`Let $p, q, r$ mean $S_1, S_2, S_3$ are closed. Where the wire splits and joins again, that part is one bracket, joined by $\vee$. What comes after it is joined by $\wedge$.`,
      r`The wire splits: $S_1$ on one path, $S_2$ on the other. They rejoin, and then comes $S_3$. The form is`,
      r`$(p \vee q) \wedge r$`,
      [[r`$p \vee (q \wedge r)$`, r`$S_3$ comes after the rejoin, so it is not on the path of $S_2$ alone.`], [r`$(p \wedge q) \vee r$`, r`$S_1$ and $S_2$ are on separate paths, and $S_3$ is in line.`]],
      r`Bracket the split part first, then put $S_3$ after it.`,
      circuit("A split, then one switch", series(parallel("1", "2"), "3"))
    ),
    step(
      r`Inside one path, switches in a line are joined by $\wedge$. A switch with a dash keeps its letter: $S_3'$ is $\sim r$, never a new letter.`,
      r`The form of the circuit drawn is`,
      r`$(p \wedge \sim q) \vee (\sim p \wedge q)$`,
      [[r`$(p \wedge r) \vee (s \wedge q)$`, r`$S_1'$ and $S_2'$ are not new switches. Use not.`], [r`$(p \vee \sim q) \wedge (\sim p \vee q)$`, r`You swapped and with or. A line is and, two paths are or.`]],
      r`Write the top path, then the bottom path, then join the two.`,
      circuit("Two paths", parallel(series("1", "2'"), series("1'", "2")))
    ),
    step(
      r`A path may split again inside itself. Write that small inner bracket first. Then treat it like one switch.`,
      r`Which form fits the circuit drawn?`,
      r`$[p \wedge (q \vee r)] \vee \sim q$`,
      [[r`$[(p \wedge q) \vee r] \vee \sim q$`, r`$S_3$ shares its split with $S_2$ only, after $S_1$.`], [r`$[p \wedge (q \vee r)] \wedge \sim q$`, r`The top and bottom paths are in parallel, not in a line.`]],
      r`Inner bracket: $q \vee r$. It stands in a line after $S_1$.`,
      circuit("A split inside a path", parallel(series("1", parallel("2", "3")), "2'"))
    ),
    step(
      r`Sometimes the choices use an arrow. The rule is $a \to b \equiv \sim a \vee b$. So take the part with not, drop its not, and put it before the arrow.`,
      r`$S_1$ and $S_2'$ are in parallel. This is the same as`,
      r`$q \to p$`,
      [[r`$p \to q$`, r`That means $\sim p \vee q$. Here the not is on $q$, not on $p$.`], [r`$\sim (q \vee p)$`, r`That turns the whole bracket into not. Only $S_2$ is dashed.`]],
      r`The form is $\sim q \vee p$. Match it with $\sim a \vee b$.`,
      circuit("Two switches in parallel", parallel("1", "2'"))
    )
  ),

  "mlog-simplifying-a-circuit": teaching(
    r`Write the form, simplify it, then draw. $p \vee \sim p$ is always closed, $p \wedge \sim p$ is always open.`,
    step(
      r`Let $p, q$ mean $S_1, S_2$ are closed. $S_2$ and $S_2'$ are never open together. In parallel, one road is always closed: $q \vee \sim q = T$. In series, the road is always broken: $q \wedge \sim q = F$. Here $T$ means always closed and $F$ means always open.`,
      r`$S_2$ is in series with a parallel pair $S_1, S_1'$. The simpler circuit is`,
      r`Only $S_2$`,
      [[r`Only $S_1$`, r`The pair is closed whatever $S_1$ does, so $S_1$ does not matter.`], [r`A lamp that always glows`, r`$S_2$ is still in line. If it is open, nothing passes.`]],
      r`First say what the pair $S_1, S_1'$ does on its own.`,
      circuit("A pair, then one switch", series(parallel("1", "1'"), "2"))
    ),
    step(
      r`If the same switch is on both paths, take it out as common, like $ab + ac = a(b + c)$. So $(p \wedge q) \vee (p \wedge r) \equiv p \wedge (q \vee r)$.`,
      r`Simplify $(p \wedge q) \vee (p \wedge \sim q)$.`,
      r`$p$`,
      [[r`$q$`, r`$p$ is the common switch, and $q$ is the part that cancels.`], [r`$T$`, r`$q \vee \sim q$ is $T$, but it is still joined to $p$ by and.`]],
      r`Take $p$ out: $p \wedge (q \vee \sim q)$.`,
      circuit("Two paths", parallel(series("1", "2"), series("1", "2'")))
    ),
    step(
      r`Sometimes one path is just a single switch. Then test two cases: that switch closed, and that switch open. See what the lamp does each time.`,
      r`$S_1$ is in parallel with a series pair $S_1, S_2$. This equals`,
      r`$S_1$ alone`,
      [[r`$S_1$ and $S_2$ in series`, r`With $S_1$ closed and $S_2$ open, the first path still works.`], [r`$S_1$ and $S_2$ in parallel`, r`Closing only $S_2$ lights nothing: the second path needs $S_1$ too.`]],
      r`The form is $p \vee (p \wedge q)$. Put $p$ true, then $p$ false.`,
      circuit("A single switch beside a pair", parallel("1", series("1", "2")))
    ),
    step(
      r`With three paths, pair two that share a switch. You may use one path twice, because $a \vee a = a$.`,
      r`Simplify $(p \wedge q) \vee (p \wedge \sim q) \vee (\sim p \wedge q)$.`,
      r`$p \vee q$`,
      [[r`$p \wedge q$`, r`$p$ true with $q$ false already closes the middle path.`], [r`$T$`, r`Try $p$ false and $q$ false: all three paths are broken.`]],
      r`Pair path 1 with path 2, then path 1 with path 3. What does each pair give?`,
      circuit("Three paths", parallel(series("1", "2"), series("1", "2'"), series("1'", "2")))
    )
  ),

  "mlog-equivalent-circuits": teaching(
    r`Equivalent means the lamps agree in every case. Simplify both. One different case proves they are not.`,
    step(
      r`Two circuits are equivalent when their lamps are on in exactly the same cases. How the drawings look does not matter.`,
      r`One circuit is $p \vee q$, another is $p \wedge q$. Which case shows they differ?`,
      r`$p$ true, $q$ false`,
      [[r`$p$ true, $q$ true`, r`Both lamps glow here, so this case shows no difference.`], [r`$p$ false, $q$ false`, r`Both lamps are off here, so they agree.`]],
      r`Look for a case where one lamp is on and the other is off.`,
      circuit("Two circuits", parallel("1", "2"), series("1", "2"))
    ),
    step(
      r`To test a pair, write each as a form and simplify as far as you can. If you reach the same form, they are equivalent.`,
      r`Which is equivalent to $(p \wedge q) \vee (p \wedge r)$?`,
      r`$p \wedge (q \vee r)$`,
      [[r`$p \vee (q \wedge r)$`, r`This lets $p$ alone light the lamp. Each path of the given one needs two switches.`], [r`$p \wedge q \wedge r$`, r`This needs all three. One path of the given one needs only two.`]],
      r`$p$ is on both paths. Take it out.`,
      circuit("Two paths", parallel(series("1", "2"), series("1", "3")))
    ),
    step(
      r`To show two circuits are not equivalent, you need only one case where the lamps disagree.`,
      r`For which $p, q, r$ do $p \vee (q \wedge r)$ and $p \wedge (q \vee r)$ differ? T is true, F is false.`,
      r`F, T, T`,
      [[r`T, T, F`, r`Put these in: both come out true.`], [r`F, F, F`, r`Put these in: both come out false.`]],
      r`Try a case where $p$ is false, so the two forms may differ.`,
      circuit("Two circuits", parallel("1", series("2", "3")), series("1", parallel("2", "3")))
    ),
    step(
      r`You can open a bracket with or outside too: $p \vee (q \wedge r) \equiv (p \vee q) \wedge (p \vee r)$. Use it when the lone switch is outside the bracket.`,
      r`Which is equivalent to $(p \wedge q) \vee r$?`,
      r`$(p \vee r) \wedge (q \vee r)$`,
      [[r`$p \wedge (q \vee r)$`, r`In the given one, $r$ alone lights the lamp. Here it cannot.`], [r`$(p \wedge r) \vee (q \wedge r)$`, r`Here $r$ is needed on both paths. In the given one, $r$ alone is enough.`]],
      r`$r$ is the lone one. Join it with each switch in the bracket by or.`,
      circuit("A path and a single switch", parallel(series("1", "2"), "3"))
    )
  ),
};
