import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Mathematical Logic: Finding Truth Values of Component Statements. */
export const TEACH: TeachSet = {
  "mlog-forced-row-false-conditional": teaching(
    r`A false $X \to Y$ means X is T and Y is F. Then open each side: AND true gives all T, OR false gives all F.`,
    step(
      r`$X \to Y$ is false in only one case. So when a question says an arrow is false, you get two facts at once: the left side X is T and the right side Y is F.`,
      r`$p \to \sim q$ is false. What are p and q?`,
      r`p is T, q is T`,
      [[r`p is T, q is F`, r`It is $\sim q$ that is F. So look at q again.`], [r`p is F, q is T`, r`The left side of a false arrow is the true one.`]],
      r`Here X is p and Y is $\sim q$. Mark X as T and Y as F.`
    ),
    step(
      r`Now open the two sides. If an AND is true, every part is true. If an OR is false, every part is false.`,
      r`$(p \wedge q) \to (r \vee s)$ is false. What are p, q, r, s in order?`,
      r`T, T, F, F`,
      [[r`T, T, T, T`, r`The right side must be false, not true.`], [r`F, F, T, T`, r`You swapped the sides. The left side of a false arrow is true.`]],
      r`$p \wedge q$ is T. $r \vee s$ is F. What does each one force?`
    ),
    step(
      r`A $\sim$ inside turns the value over. If $\sim t$ must be F, then $t$ itself is T. Check each letter for a $\sim$ before you write it.`,
      r`$(p \wedge \sim q) \to (r \vee \sim s)$ is false. What are p, q, r, s in order?`,
      r`T, F, F, T`,
      [[r`T, F, F, F`, r`$\sim s$ is F, so s is the other value.`], [r`T, T, F, T`, r`$\sim q$ is T here. So what is q?`]],
      r`First mark $p$, $\sim q$, $r$, $\sim s$. Then turn over the ones with $\sim$.`
    ),
    step(
      r`A true OR or a true arrow forces nothing alone, because three cases give T. So use a sure part first, then come back to it.`,
      r`$[(p \vee q) \wedge \sim q] \to r$ is false. What are p, q, r?`,
      r`T, F, F`,
      [[r`F, F, F`, r`Then $p \vee q$ is F, so the left side is not true.`], [r`T, T, F`, r`Then $\sim q$ is F, so the left side is not true.`]],
      r`The left side is T, so both parts of the AND are T. Start with $\sim q$.`
    )
  ),

  "mlog-forced-values-biconditional": teaching(
    r`$X \leftrightarrow Y$ true: the sides match. False: the sides differ.`,
    step(
      r`$X \leftrightarrow Y$ only asks if the two sides match. True means the same value. False means different values. So one side tells you the other.`,
      r`p is T, and $p \leftrightarrow q$ is false. What is q?`,
      r`q is F`,
      [[r`q is T`, r`False means the two sides do not match.`], [r`q can be T or F`, r`One side is known, so the other is fixed.`]],
      r`The sides must differ. One side is T.`
    ),
    step(
      r`A side can be a whole bracket. Find the value of the bracket you know, then match it. Some letters may stay unknown, and that is fine.`,
      r`q is F, and $(p \wedge q) \leftrightarrow r$ is true. What is r?`,
      r`F`,
      [[r`T`, r`Work out $p \wedge q$ first. One false part is enough.`], [r`It depends on p`, r`With q false, the AND has the same value for every p.`]],
      r`What is $p \wedge q$ when q is false? Then r must match it.`
    ),
    step(
      r`$(p \vee \sim q) \wedge (\sim p \vee q)$ is a well known pair. $p \vee \sim q$ is false only when q is T and p is F, just like $q \to p$. The other bracket is $p \to q$. So both are true exactly when p and q match.`,
      r`$(p \vee \sim q) \wedge (\sim p \vee q)$ is true, and p is F. What is q?`,
      r`F`,
      [[r`T`, r`Then $\sim p \vee q$ is fine, but $p \vee \sim q$ fails.`], [r`It can be T or F`, r`Try q true in the first bracket and see.`]],
      r`The whole thing is true only when the two letters have the same value.`
    ),
    step(
      r`If neither side is known, try both values of one letter. For $p \leftrightarrow q$ to be false, only the mixed cases work.`,
      r`$p \leftrightarrow (q \to p)$ is false. What are p and q?`,
      r`p is F, q is F`,
      [[r`p is T, q is F`, r`Then $q \to p$ is T, so both sides match.`], [r`p is F, q is T`, r`Then $q \to p$ is F, so both sides match.`]],
      r`For each option, find $q \to p$ and see if it differs from p.`
    )
  ),

  "mlog-chaining-two-givens": teaching(
    r`Start with the fact that forces the most: a false arrow. Then use the other fact to get the last letter.`,
    step(
      r`With two facts, start with the one that forces the most. A false arrow gives two letters at once. The second fact then gives the third.`,
      r`$p \to r$ is false, and $p \leftrightarrow q$ is false. What are p, q, r?`,
      r`T, F, F`,
      [[r`T, T, F`, r`The second fact is false, so q must differ from p.`], [r`F, F, T`, r`In a false arrow the left side is true.`]],
      r`Get p and r from the first fact. Then make q differ from p.`
    ),
    step(
      r`The first side of the arrow can carry a $\sim$. If $\sim p \to q$ is false, then $\sim p$ is T and q is F.`,
      r`$\sim p \to q$ is false, and $q \leftrightarrow r$ is false. What are p, q, r?`,
      r`F, F, T`,
      [[r`T, F, T`, r`$\sim p$ is the true part, so p itself is the other value.`], [r`F, F, F`, r`q and r must be different here.`]],
      r`First fact: mark p and q. Second fact: r does not match q.`
    ),
    step(
      r`Some questions hide the signs as $*$. Put the known values in, then try each choice until every fact fits.`,
      r`p is T and q is F. $p * q$ is false and $q * p$ is true. Which sign is $*$?`,
      r`$\to$`,
      [[r`$\wedge$`, r`F AND T is F, so $q * p$ would not be true.`], [r`$\vee$`, r`OR with one true part is true, so the first fact fails.`]],
      r`You need a sign where the order of the two letters matters.`
    )
  ),

  "mlog-testing-the-options": teaching(
    r`Find the letters first, then test each option. A false first part makes an arrow true at once.`,
    step(
      r`Many questions end with "which is true?". First find the letters. Then test each option. If an arrow starts with a false part, it is true at once.`,
      r`p is T, q is F, r is F. Which of these is true?`,
      r`$q \to (p \wedge r)$`,
      [[r`$p \to (q \wedge r)$`, r`It starts true and ends false.`], [r`$p \wedge (q \vee r)$`, r`q and r are both false, so the OR is false.`]],
      r`Look for an arrow that starts with a false letter.`
    ),
    step(
      r`Read what is asked. It may be "which is NOT true?". Then all the other options are true, and you want the one that is not.`,
      r`p is F, q is F, r is T. Which of these is not true?`,
      r`$r \to (p \vee q)$`,
      [[r`$p \to r$`, r`This starts false, so it is true. The question wants the false one.`], [r`$\sim q \wedge r$`, r`$\sim q$ is T and r is T, so this one is true.`]],
      r`Put T or F under each letter and look for the option that comes out F.`
    ),
    step(
      r`If three ANDs joined by OR give F, every one of them is false. Check which pair of values is not listed.`,
      r`$(p \wedge q) \vee (\sim p \wedge q) \vee (p \wedge \sim q)$ is false. What are p and q?`,
      r`p is F, q is F`,
      [[r`p is T, q is T`, r`Then $p \wedge q$ is true, so the whole is true.`], [r`p is F, q is T`, r`Then $\sim p \wedge q$ is true.`]],
      r`Each bracket covers one case. Find the case that no bracket covers.`
    )
  ),
};
