import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Mathematical Logic: Logical Equivalence and Algebra of Statements. */
export const TEACH: TeachSet = {
  "mlog-logical-equivalence-defined": teaching(
    r`$A \equiv B$ means the same value in every row. One different row is enough to say no.`,
    step(
      r`$A \equiv B$ means A and B have the same value in every row. So you may put one in place of the other anywhere.`,
      r`$A \equiv B$, and in one row A is F. What is $A \vee B$ in that row?`,
      r`F`,
      [[r`T`, r`B cannot differ from A in any row.`], [r`It depends on the row`, r`Equivalent patterns agree in every single row, so B is known.`]],
      r`First say what B is in that row. Then use OR.`
    ),
    step(
      r`To show two patterns are not equivalent, one row is enough. Find values of p and q where they differ.`,
      r`Which values show that $p \to q$ and $q \to p$ are not equivalent?`,
      r`p is T, q is F`,
      [[r`p is T, q is T`, r`Both arrows are true here, so this row shows no difference.`], [r`p is F, q is F`, r`Both arrows are true here as well.`]],
      r`Work out both arrows for each choice and look for one T and one F.`
    ),
    step(
      r`To say "yes, equivalent", all rows must match. For $\sim (p \leftrightarrow q)$, the value is T exactly when p and q differ.`,
      r`Which is equivalent to $\sim (p \leftrightarrow q)$?`,
      r`$p \leftrightarrow \sim q$`,
      [[r`$\sim p \leftrightarrow \sim q$`, r`This is T when p and q are the same. We need the opposite.`], [r`$\sim p \to q$`, r`This is also T when both are true.`]],
      r`You need T for "p, q different" and F for "p, q same". Test both cases.`
    )
  ),

  "mlog-algebra-of-statements-laws": teaching(
    r`$p \vee \sim p$ is T, $p \wedge \sim p$ is F, $p \wedge (p \vee q)$ is p. Clear arrows first with $\sim p \vee q$.`,
    step(
      r`Some laws shorten a pattern. A letter with its own negation gives F with AND, and T with OR. Also $p \wedge T$ is p, and $p \vee F$ is p.`,
      r`What is $q \vee (p \wedge \sim p)$ equal to?`,
      r`$q$`,
      [[r`$T$`, r`$p \wedge \sim p$ can never be true, so it does not give T.`], [r`$F$`, r`The bracket is F, but q is still joined to it with OR.`]],
      r`First replace the bracket by T or F. Then simplify what is left.`
    ),
    step(
      r`Absorption: in $p \wedge (p \vee q)$, if p is true the whole is true, and if p is false the whole is false. So it is just p.`,
      r`What is $a \vee (a \wedge \sim b)$ equal to?`,
      r`$a$`,
      [[r`$a \wedge \sim b$`, r`Try a true and b true. The whole is true, but this is false.`], [r`$a \vee \sim b$`, r`Try a false and b false. The whole is false, but this is true.`]],
      r`Put a as true, then as false, and see what the whole gives.`
    ),
    step(
      r`You can also open brackets, both ways. $p \vee (q \wedge r)$ is the same as $(p \vee q) \wedge (p \vee r)$.`,
      r`What is $(p \vee q) \wedge (p \vee \sim q)$ equal to?`,
      r`$p$`,
      [[r`$q$`, r`Take p out. What is left inside is q and not q.`], [r`$T$`, r`$q \wedge \sim q$ is F, not T.`]],
      r`Go backwards: it is $p \vee (q \wedge \sim q)$.`
    ),
    step(
      r`The other laws cannot work through an arrow. So first change $p \to q$ into $\sim p \vee q$. De Morgan: a $\sim$ taken inside a bracket swaps AND and OR, and goes on each part.`,
      r`What is $(p \wedge q) \to r$ equal to?`,
      r`$\sim p \vee \sim q \vee r$`,
      [[r`$(\sim p \wedge \sim q) \vee r$`, r`Negating an AND gives an OR.`], [r`$p \wedge q \wedge \sim r$`, r`That is the negation of the arrow, not the arrow itself.`]],
      r`Write $\sim (p \wedge q) \vee r$ and then use De Morgan.`
    )
  ),

  "mlog-simplifying-a-statement-pattern": teaching(
    r`Clear arrows, push $\sim$ inside, then look for a letter meeting its own negation.`,
    step(
      r`Work in this order: remove arrows, take $\sim$ inside, then shorten. Here is the first move: $\sim (p \to q)$ is $p \wedge \sim q$.`,
      r`What is $\sim (p \to q) \vee \sim p$ equal to?`,
      r`$\sim q \vee \sim p$`,
      [[r`$\sim q$`, r`The part $\sim p$ is still there. When p is false the whole is true.`], [r`$F$`, r`The two halves are joined by OR, so p and $\sim p$ do not cancel to F.`]],
      r`You get $(p \wedge \sim q) \vee \sim p$. Share the $\sim p$ into both parts of the AND.`
    ),
    step(
      r`When the same letter is in two brackets, take it out, like a common factor. Then look at what is left inside.`,
      r`What is $(p \wedge q) \vee (p \wedge \sim q)$ equal to?`,
      r`$p$`,
      [[r`$q$`, r`The letter q appears with both signs, so it drops out.`], [r`$T$`, r`Inside you get T, but p is still joined to it with AND.`]],
      r`It is $p \wedge (q \vee \sim q)$.`
    ),
    step(
      r`For a long chain of ANDs, shorten two parts at a time. If a part turns into F, the whole chain is F.`,
      r`What is $(p \vee q) \wedge \sim p \wedge \sim q$ equal to?`,
      r`$F$`,
      [[r`$\sim p \wedge \sim q$`, r`The first bracket cannot be dropped: it clashes with the other two.`], [r`$T$`, r`Try any values of p and q. It is never true.`]],
      r`$\sim p \wedge \sim q$ is the same as $\sim (p \vee q)$.`
    ),
    step(
      r`You may stop as soon as you reach one of the options. Start with the part that looks easiest.`,
      r`What is $[\sim (p \to q) \vee \sim r] \wedge p$ equal to?`,
      r`$p \wedge (\sim q \vee \sim r)$`,
      [[r`$p \wedge (\sim q \wedge \sim r)$`, r`The two parts in the bracket were joined by OR.`], [r`$\sim q \vee \sim r$`, r`The p outside is joined with AND and must stay.`]],
      r`First part: $p \wedge \sim q$. Then see what p can do for the whole.`
    )
  ),

  "mlog-tautology-contradiction-contingency": teaching(
    r`Simplify. Only T left: tautology. Only F left: contradiction. A letter still changes it: contingency.`,
    step(
      r`You need not build the table. Simplify the pattern. If only T is left, it is a tautology. If only F is left, it is a contradiction.`,
      r`What is $(p \wedge \sim q) \wedge (\sim p \wedge q)$?`,
      r`A contradiction`,
      [[r`A tautology`, r`One part needs p and another needs not p.`], [r`A contingency`, r`Group p with $\sim p$. No letter survives.`]],
      r`Put p next to $\sim p$ and q next to $\sim q$.`
    ),
    step(
      r`Sometimes you cannot reach only T or only F. If the value still changes with a letter, it is a contingency.`,
      r`$(p \vee \sim p) \wedge q$ is what kind of pattern?`,
      r`A contingency`,
      [[r`A tautology`, r`The bracket is T, but the whole still depends on q.`], [r`A contradiction`, r`It is true whenever q is true.`]],
      r`Replace the bracket with T and see what is left.`
    ),
    step(
      r`For arrows, use $p \to q \equiv \sim p \vee q$, one arrow at a time. Two more laws help: T OR anything is T, and F AND anything is F.`,
      r`What is $p \to (q \to p)$?`,
      r`A tautology`,
      [[r`A contingency`, r`Two letters do not make it a contingency. Check if a letter meets its negation.`], [r`A contradiction`, r`Try p false. A false first part makes the arrow true.`]],
      r`Change both arrows into ORs.`
    )
  ),

  "mlog-finding-r-for-a-tautology": teaching(
    r`$X \to r$ is a tautology when r is true wherever X is true. Simplify X first.`,
    step(
      r`In $X \to r$, X is the whole left side. The arrow is false only if X is true and r is false. To make it a tautology, r must be true in every row where X is true.`,
      r`$(p \wedge q) \to r$ must be a tautology. Which can r be?`,
      r`$p \vee q$`,
      [[r`$\sim p$`, r`Take p and q both true. Then r is false.`], [r`$p \to \sim q$`, r`With p and q both true, this is false.`]],
      r`Only one row makes the left side true. Check each r in that row.`
    ),
    step(
      r`First simplify the left side: remove the arrow, open the bracket, and drop any part that is F. Then see where it is true.`,
      r`$[(p \to q) \wedge \sim q] \to r$ is a tautology. Which can r be?`,
      r`$\sim p$`,
      [[r`$q$`, r`The left side is true only when q is false.`], [r`$p \vee q$`, r`In the row where the left side is true, p and q are both false.`]],
      r`Write $(\sim p \vee q) \wedge \sim q$ and open it. One part is F.`
    ),
    step(
      r`r need not be true everywhere. It may be false in rows where X is false, as the arrow is true there anyway.`,
      r`$[(p \vee q) \wedge \sim p] \to r$ is a tautology. Which can r be?`,
      r`$q$`,
      [[r`$p$`, r`The left side needs p to be false.`], [r`$\sim q$`, r`If p is false, the OR forces q to be true.`]],
      r`Find the values of p and q that make the left side true.`
    )
  ),

  "mlog-dual-of-a-statement": teaching(
    r`Dual: swap $\wedge$ with $\vee$, and T with F. Keep every letter and $\sim$. Remove arrows first.`,
    step(
      r`The dual is a swap: every AND becomes OR, and every OR becomes AND. Letters and $\sim$ signs do not change.`,
      r`What is the dual of $p \wedge \sim q$?`,
      r`$p \vee \sim q$`,
      [[r`$\sim p \vee q$`, r`That is the negation. A dual leaves every $\sim$ alone.`], [r`$\sim p \wedge q$`, r`You changed the letters. Only the joining sign changes.`]],
      r`Keep p and $\sim q$ as they are. Change what joins them.`
    ),
    step(
      r`T and F also swap: T stands for a tautology and F for a contradiction. Brackets stay where they are.`,
      r`What is the dual of $(p \vee F) \wedge q$?`,
      r`$(p \wedge T) \vee q$`,
      [[r`$(p \wedge F) \vee q$`, r`F must be swapped as well.`], [r`$(p \vee T) \wedge q$`, r`The joining signs must be swapped too.`]],
      r`There are three things to swap here. Go from left to right.`
    ),
    step(
      r`An arrow has no swap of its own. First write it with OR, then take the dual. "p only if q" is $p \to q$.`,
      r`What is the dual of "p only if q"?`,
      r`$\sim p \wedge q$`,
      [[r`$p \wedge \sim q$`, r`That is the negation of the arrow.`], [r`$\sim p \vee q$`, r`That is the arrow itself. Now swap the sign.`]],
      r`First write $p \to q$ with an OR. Then change only the OR.`
    )
  ),
};
