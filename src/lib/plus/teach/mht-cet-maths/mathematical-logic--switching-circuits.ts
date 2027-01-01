import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Mathematical Logic: Switching Circuits. */
export const TEACH: TeachSet = {
  "mlog-series-parallel-translation": teaching(
    r`Series is and ($\wedge$). Parallel is or ($\vee$). $S_1'$ is not $p$ ($\sim p$).`,
    step(
      r`Think of current as water that must reach the lamp. Switches one after another are in series. The current has to pass through every one of them.`,
      r`$S_1, S_2, S_3$ are in series. $S_1$ and $S_3$ are closed, $S_2$ is open. The lamp is`,
      r`Off`,
      [[r`On, as two switches are closed`, r`One open switch breaks the only path.`], [r`On, as the first switch is closed`, r`The current still has to cross the other switches.`]],
      r`There is only one road to the lamp. Is it broken anywhere?`
    ),
    step(
      r`Switches on separate branches are in parallel. Each branch is its own road, so one closed road is enough. In logic, series is and ($\wedge$), parallel is or ($\vee$).`,
      r`$S_1$ and $S_2$ are in parallel. When is the lamp off?`,
      r`Only when both are open`,
      [[r`When $S_1$ is open`, r`The current can still go through $S_2$.`], [r`When any one is open`, r`That is how series behaves. Here there are two roads.`]],
      r`The lamp is off only if every road is broken.`
    ),
    step(
      r`Let $p$ mean "$S_1$ is closed" and $q$ mean "$S_2$ is closed". A switch $S_1'$ is closed exactly when $S_1$ is open. So it is $\sim p$, the word not.`,
      r`$S_1'$ is in series with $S_2$. Write the form.`,
      r`$\sim p \wedge q$`,
      [[r`$p \wedge q$`, r`You missed the dash on $S_1'$. It means not.`], [r`$\sim p \vee q$`, r`In series both are needed, so it is not or.`]],
      r`Write each switch first, then ask: one road or two?`
    ),
    step(
      r`In a bigger circuit, finish each branch on its own, then join the branches with $\vee$.`,
      r`$S_1, S_2$ in series form one branch. $S_1', S_2'$ in series form a parallel branch. When does the lamp glow?`,
      r`Both closed, or both open`,
      [[r`Exactly one of $S_1, S_2$ closed`, r`Then each branch has one open switch, so neither road is complete.`], [r`Always`, r`Try $S_1$ closed and $S_2$ open, and follow both roads.`]],
      r`The form is $(p \wedge q) \vee (\sim p \wedge \sim q)$. What makes each bracket true?`
    )
  ),

  "mlog-writing-the-symbolic-form": teaching(
    r`Split and rejoin makes an or bracket. In a line means and. Work from the inside out.`,
    step(
      r`First find where the wire splits and where it joins again. All that lies between is one bracket, joined by $\vee$. What comes after it is joined by $\wedge$.`,
      r`The wire splits: $S_1$ on one path, $S_2$ on the other. They rejoin, and then comes $S_3$. The form is`,
      r`$(p \vee q) \wedge r$`,
      [[r`$p \vee (q \wedge r)$`, r`$S_3$ comes after the rejoin, so it is not on the path of $S_2$ alone.`], [r`$(p \wedge q) \vee r$`, r`$S_1$ and $S_2$ are on separate paths, and $S_3$ is in line.`]],
      r`Bracket the split part first, then put $S_3$ after it.`
    ),
    step(
      r`Inside one path, switches in a line are joined by $\wedge$. A dashed switch keeps its letter: $S_3'$ is $\sim r$, never a new letter.`,
      r`Top path: $S_1$ then $S_2'$. Bottom path: $S_1'$ then $S_2$. The form is`,
      r`$(p \wedge \sim q) \vee (\sim p \wedge q)$`,
      [[r`$(p \wedge r) \vee (s \wedge q)$`, r`$S_1'$ and $S_2'$ are not new switches. Use not.`], [r`$(p \vee \sim q) \wedge (\sim p \vee q)$`, r`You swapped the signs. A line is and, two paths are or.`]],
      r`Write the top path, then the bottom path, then join the two.`
    ),
    step(
      r`A path may split again inside itself. Write that small inner bracket first. Then treat it like one switch.`,
      r`Top path: $S_1$, then $S_2$ and $S_3$ in parallel. Bottom path: $S_2'$. The form is`,
      r`$[p \wedge (q \vee r)] \vee \sim q$`,
      [[r`$[(p \wedge q) \vee r] \vee \sim q$`, r`$S_3$ shares its split with $S_2$ only, after $S_1$.`], [r`$[p \wedge (q \vee r)] \wedge \sim q$`, r`The top and bottom paths are in parallel, not in a line.`]],
      r`Inner bracket: $q \vee r$. It stands in a line after $S_1$.`
    ),
    step(
      r`Sometimes the choices use an arrow. The rule is $a \to b \equiv \sim a \vee b$: the part with not goes before the arrow.`,
      r`$S_1$ and $S_2'$ are in parallel. This is the same as`,
      r`$q \to p$`,
      [[r`$p \to q$`, r`That is not $p$ or $q$. Here the not is on $q$.`], [r`$\sim (q \vee p)$`, r`That turns the whole bracket into not. Only $S_2$ is dashed.`]],
      r`The form is $\sim q \vee p$. Match it with $\sim a \vee b$.`
    )
  ),

  "mlog-simplifying-a-circuit": teaching(
    r`Write the form, simplify it, then draw. $p \vee \sim p$ is always closed, $p \wedge \sim p$ is always open.`,
    step(
      r`$S_2$ and $S_2'$ are never open together. In parallel, one road is always closed: $q \vee \sim q = T$. In series, the road is always broken: $q \wedge \sim q = F$.`,
      r`$S_2$ is in series with a parallel pair $S_1, S_1'$. The simpler circuit is`,
      r`Only $S_2$`,
      [[r`Only $S_1$`, r`The pair is closed whatever $S_1$ does, so $S_1$ does not matter.`], [r`A lamp that always glows`, r`$S_2$ is still in line. If it is open, nothing passes.`]],
      r`First say what the pair $S_1, S_1'$ does on its own.`
    ),
    step(
      r`If the same switch is on both paths, take it out as common, like $ab + ac = a(b + c)$. So $(p \wedge q) \vee (p \wedge r) \equiv p \wedge (q \vee r)$.`,
      r`Simplify $(p \wedge q) \vee (p \wedge \sim q)$.`,
      r`$p$`,
      [[r`$q$`, r`$p$ is the common switch, and $q$ is the part that cancels.`], [r`$T$`, r`$q \vee \sim q$ is $T$, but it is still joined to $p$ by and.`]],
      r`Take $p$ out: $p \wedge (q \vee \sim q)$.`
    ),
    step(
      r`When no common switch is left to take out, test the two cases: the switch closed, and the switch open.`,
      r`$S_1$ is in parallel with a series pair $S_1, S_2$. This equals`,
      r`$S_1$ alone`,
      [[r`$S_1$ and $S_2$ in series`, r`With $S_1$ closed and $S_2$ open, the first path still works.`], [r`$S_1$ and $S_2$ in parallel`, r`Closing only $S_2$ lights nothing: the second path needs $S_1$ too.`]],
      r`The form is $p \vee (p \wedge q)$. Put $p$ true, then $p$ false.`
    ),
    step(
      r`With three paths, pair two that share a switch. You may use one path twice, because $a \vee a = a$.`,
      r`Simplify $(p \wedge q) \vee (p \wedge \sim q) \vee (\sim p \wedge q)$.`,
      r`$p \vee q$`,
      [[r`$p \wedge q$`, r`$p$ true with $q$ false already closes the middle path.`], [r`$T$`, r`Try $p$ false and $q$ false: all three paths are broken.`]],
      r`Paths 1 and 2 give $p$. Paths 1 and 3 give $q$.`
    )
  ),

  "mlog-equivalent-circuits": teaching(
    r`Equivalent means the lamps agree in every case. Simplify both. One different case proves they are not.`,
    step(
      r`Two circuits are equivalent when their lamps are on in exactly the same cases. How the drawings look does not matter.`,
      r`One circuit is $p \vee q$, another is $p \wedge q$. Which case shows they differ?`,
      r`$p$ true, $q$ false`,
      [[r`$p$ true, $q$ true`, r`Both lamps glow here, so this case shows no difference.`], [r`$p$ false, $q$ false`, r`Both lamps are off here, so they agree.`]],
      r`Look for a case where one lamp is on and the other is off.`
    ),
    step(
      r`To test a pair, write each as a form and simplify as far as you can. If you reach the same form, they are equivalent.`,
      r`Which is equivalent to $(p \wedge q) \vee (p \wedge r)$?`,
      r`$p \wedge (q \vee r)$`,
      [[r`$p \vee (q \wedge r)$`, r`This lets $p$ alone light the lamp. Each path of the given one needs two switches.`], [r`$p \wedge q \wedge r$`, r`This needs all three. One path of the given one needs only two.`]],
      r`$p$ is on both paths. Take it out.`
    ),
    step(
      r`To show two circuits are not equivalent, you need only one case where the lamps disagree.`,
      r`Which $p, q, r$ separates $p \vee (q \wedge r)$ from $p \wedge (q \vee r)$?`,
      r`F, T, T`,
      [[r`T, T, F`, r`Put these in: both come out true.`], [r`F, F, F`, r`Put these in: both come out false.`]],
      r`Try a case where $p$ is false, so the two forms may split.`
    ),
    step(
      r`Or also shares out over and: $p \vee (q \wedge r) \equiv (p \vee q) \wedge (p \vee r)$. Use it when the lone switch is outside the bracket.`,
      r`Which is equivalent to $(p \wedge q) \vee r$?`,
      r`$(p \vee r) \wedge (q \vee r)$`,
      [[r`$p \wedge (q \vee r)$`, r`In the given one, $r$ alone lights the lamp. Here it cannot.`], [r`$(p \wedge r) \vee (q \wedge r)$`, r`Here $r$ is needed on both paths. In the given one, $r$ alone is enough.`]],
      r`$r$ is the lone one. Join it with each switch in the bracket by or.`
    )
  ),
};
