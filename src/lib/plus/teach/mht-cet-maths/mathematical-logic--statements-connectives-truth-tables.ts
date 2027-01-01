import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Mathematical Logic: Statements, Connectives and Truth Tables. */
export const TEACH: TeachSet = {
  "mlog-statement-and-truth-value": teaching(
    r`A statement is a sentence that is either true or false. A false one still counts.`,
    step(
      r`Logic works with sentences that we can mark true or false. "Pune is in Maharashtra" is such a sentence, so it is a statement. An order or a question makes no claim.`,
      r`Which of these is a statement?`,
      r`Every triangle has 3 sides.`,
      [[r`Please shut the door.`, r`That is a request. It says nothing that can be true or false.`], [r`Where do you live?`, r`A question makes no claim.`]],
      r`Pick the sentence that you could answer with "true" or "false".`
    ),
    step(
      r`A false sentence is still a statement. "$2 + 2 = 9$" is wrong, but we can mark it F. This T or F is called its truth value.`,
      r`What can we say about "7 is an even number"?`,
      r`It is a statement with value F.`,
      [[r`It is not a statement, as it is wrong.`, r`A statement does not have to be right. It only has to be true or false.`], [r`It is a statement with value T.`, r`Can you split 7 into two equal whole numbers?`]],
      r`First ask if it makes a claim. Then ask if the claim is right.`
    ),
    step(
      r`"$x + 3 = 10$" is true for one $x$ and false for others. While $x$ is not fixed, we cannot mark it. This is an open sentence, and it is not a statement.`,
      r`Which of these is not a statement?`,
      r`$y - 1 > 4$`,
      [[r`$5 > 8$`, r`You can mark this one. It is false, so it is a statement.`], [r`$6 - 1 = 5$`, r`You can mark this one. It is true, so it is a statement.`]],
      r`Look for the one you cannot mark, because something in it is not fixed.`
    )
  ),

  "mlog-the-five-connectives": teaching(
    r`AND needs both true. OR fails only when both are false. IF THEN fails only for T then F. IF AND ONLY IF needs a match.`,
    step(
      r`Letters like p and q stand for statements, and we join them. $p \wedge q$ means p and q, and is true only when both are true. $\sim p$ means not p, and flips the value.`,
      r`p is T and q is F. Which of these is true?`,
      r`$p \wedge \sim q$`,
      [[r`$p \wedge q$`, r`AND needs both parts true, and q is false.`], [r`$\sim p \wedge q$`, r`Here not p is F and q is F, so AND gives F.`]],
      r`Write T or F under each letter, flip where you see $\sim$, then look for two T.`
    ),
    step(
      r`$p \vee q$ means p or q. It is false only when both are false. When both are true, it is still true.`,
      r`Which of these is false?`,
      r`$(3 > 5) \vee (2 > 7)$`,
      [[r`$(3 > 1) \vee (2 > 1)$`, r`Both parts are true, and OR stays true then.`], [r`$(3 > 5) \vee (2 > 1)$`, r`One part is true, and that is enough for OR.`]],
      r`Find the one where neither side is true.`
    ),
    step(
      r`$p \to q$ means "if p then q". It is false in one case only: p is true and q is false. In every other case it is true.`,
      r`p is F and q is T. What are $p \to q$ and $q \to p$?`,
      r`$p \to q$ is T, $q \to p$ is F`,
      [[r`Both are F`, r`$p \to q$ starts with a false part, so it is not the bad case.`], [r`$p \to q$ is F, $q \to p$ is T`, r`The order matters. The bad case starts with a true part.`]],
      r`The bad case is T then F. See which arrow starts with T.`
    ),
    step(
      r`$p \leftrightarrow q$ means "p if and only if q". It is true when both sides have the same value, even if both are false.`,
      r`p is T, q is F, r is F. Which of these is true?`,
      r`$q \leftrightarrow r$`,
      [[r`$p \leftrightarrow q$`, r`p is T and q is F. The two sides differ.`], [r`$q \vee r$`, r`OR needs at least one true part.`]],
      r`For each one, write the two values side by side. Then use the rule of that sign.`
    )
  ),

  "mlog-conditional-and-vacuous-truth": teaching(
    r`$p \to q$ is false only for T then F. It is the same as $\sim p \vee q$.`,
    step(
      r`Think of a promise: "If it rains, I will bring an umbrella." The promise is false only if I have broken it. If I have not broken it, it is true.`,
      r`It does not rain, and I bring no umbrella. What is the value of the promise?`,
      r`True, though I brought no umbrella`,
      [[r`False, as I brought no umbrella`, r`The promise only talks about a rainy day.`], [r`It has no value on a dry day`, r`In logic every statement is marked T or F.`]],
      r`Ask one thing: on this day, did I fail to do what I had promised?`
    ),
    step(
      r`So if the first part is false, $p \to q$ is true, whatever comes after. Check the pattern of T and F, not whether the words make sense.`,
      r`Which of these statements is false?`,
      r`If $1 + 1 = 2$, then $5 < 3$.`,
      [[r`If $1 + 1 = 3$, then $5 < 3$.`, r`The first part is false, so the promise cannot be broken.`], [r`If $1 + 1 = 3$, then $5 > 3$.`, r`A false first part can never give a false arrow.`]],
      r`Look for a true first part with a false second part.`
    ),
    step(
      r`Some questions chain them: (C) says "if both (A) and (B) are true, then ...". So find (A) and (B) first. That tells you the value of the first part of (C).`,
      r`(A) is T and (B) is F. (C) says: if (A) and (B) are both true, then $2 = 9$. What is (C)?`,
      r`True`,
      [[r`False, as $2 = 9$ is wrong`, r`Look at the first part of (C) before you judge.`], [r`It cannot be decided`, r`Both parts of (C) can be marked T or F.`]],
      r`(B) is false. So is "(A) and (B) are both true" right or wrong?`
    ),
    step(
      r`In every case, $p \to q$ gives the same value as $\sim p \vee q$. So an arrow can be changed into an OR: flip the first part and keep the second.`,
      r`Which is the same as $q \to p$?`,
      r`$\sim q \vee p$`,
      [[r`$\sim p \vee q$`, r`That is $p \to q$. Here the first part is q.`], [r`$q \wedge \sim p$`, r`The arrow turns into OR, and the flip goes on the first part.`]],
      r`Which letter comes first in this arrow? Put not on it, then use OR.`
    )
  ),

  "mlog-evaluating-statement-patterns": teaching(
    r`Put in T and F, flip for each $\sim$, and work from the inner bracket outwards.`,
    step(
      r`When the values are given, put T or F in place of each letter. Work inside the brackets first, one step at a time.`,
      r`p is T, q is F, r is F. Which of these is true?`,
      r`$(p \vee q) \wedge \sim r$`,
      [[r`$(p \wedge q) \vee r$`, r`$p \wedge q$ is F here, and r is F too.`], [r`$(p \vee q) \wedge r$`, r`AND needs both sides, and r is F.`]],
      r`First find each bracket. Then join it with what is outside.`
    ),
    step(
      r`A $\sim$ acts only on what is right next to it. $\sim (p \wedge q)$ flips the whole bracket. $\sim p \wedge q$ flips p alone.`,
      r`p is F and q is F. What are $\sim (p \wedge q)$ and $\sim p \wedge q$, in this order?`,
      r`T and F`,
      [[r`T and T`, r`In the second one only p is flipped, and q stays F.`], [r`F and F`, r`In the first one, find the bracket and then flip it.`]],
      r`First one: find $p \wedge q$, then flip. Second one: flip p, then AND it with q.`
    ),
    step(
      r`For a long pattern, find each side of the main arrow on its own. Write down what you get, then use the arrow last.`,
      r`p is T, q is F, r is T. How does $(p \wedge \sim q) \to (q \vee \sim r)$ work out?`,
      r`$T \to F$, so F`,
      [[r`$F \to F$, so T`, r`$\sim q$ is T here, so check the left side again.`], [r`$T \to T$, so T`, r`r is T, so $\sim r$ is F. Check the right side.`]],
      r`Left side: p AND not q. Right side: q OR not r.`
    ),
    step(
      r`A question may also ask for the dual. To get it, swap every $\wedge$ with $\vee$. The $\sim$ signs stay where they are. Then put the values in.`,
      r`What is the dual of $\sim p \vee (q \wedge r)$?`,
      r`$\sim p \wedge (q \vee r)$`,
      [[r`$p \wedge (q \vee r)$`, r`The $\sim$ on p stays. Only the joining signs change.`], [r`$\sim p \wedge (q \wedge r)$`, r`Swap both signs, also the one inside the bracket.`]],
      r`There are two joining signs. Change each to the other one.`
    )
  ),

  "mlog-building-the-truth-table": teaching(
    r`$n$ letters give $2^n$ rows. For two letters go TT, TF, FT, FF, and read the last column.`,
    step(
      r`If no values are given, we try every case. One letter has 2 cases. Each new letter doubles them, so $n$ letters need $2^n$ rows.`,
      r`How many rows are needed for $(p \wedge q) \to (r \vee \sim p)$?`,
      r`8`,
      [[r`16`, r`p comes twice, but each letter is counted once.`], [r`6`, r`Each letter doubles the rows. It is not 2 times the letters.`]],
      r`Count the different letters, then double once for each.`
    ),
    step(
      "For two letters, keep the rows in this order. Options such as TFTT are read from top to bottom in it.\n| $p$ | $q$ |\n|---|---|\n| T | T |\n| T | F |\n| F | T |\n| F | F |",
      r`What is the column of $p \wedge \sim q$, from top to bottom?`,
      r`FTFF`,
      [[r`TFFF`, r`That is $p \wedge q$. Flip q first.`], [r`FFTF`, r`That is $\sim p \wedge q$. The flip belongs to q.`]],
      r`It is T only where p is T and q is F. Find that row.`
    ),
    step(
      r`For a longer pattern, fill one column for each small piece, from the inside out. For $(p \vee q) \to p$, the column of $p \vee q$ is TTTF.`,
      r`With rows TT, TF, FT, FF, what is the last column of $(p \vee q) \to p$?`,
      r`TTFT`,
      [[r`TTFF`, r`In the last row both sides are F, and that makes the arrow true.`], [r`TTTF`, r`That is only $p \vee q$. Now compare it with p, row by row.`]],
      r`The column of p is TTFF. The arrow is F only where the left is T and p is F.`
    )
  ),

  "mlog-reading-the-last-column": teaching(
    r`All T is a tautology, all F a contradiction, mixed a contingency. Same column in every row means equivalent.`,
    step(
      r`Now we read the last column. All T means a tautology: it is always true. All F means a contradiction. A mix of T and F is a contingency.`,
      r`The last column of a pattern is TFTT. What is the pattern?`,
      r`A contingency`,
      [[r`A tautology`, r`One row is F, and that is enough to stop it.`], [r`A contradiction`, r`That needs F in every row.`]],
      r`Are all four letters in the column the same?`
    ),
    step(
      r`$p \vee \sim p$ is always true, as one of the two must hold. $p \wedge \sim p$ is always false, as both cannot hold together.`,
      r`Which of these is a tautology?`,
      r`$(p \wedge q) \to p$`,
      [[r`$p \to (p \wedge q)$`, r`Take p true and q false. It becomes T then F.`], [r`$(p \wedge q) \wedge \sim p$`, r`This needs p and not p together, so it is never true.`]],
      r`Try p true with q false in each one.`
    ),
    step(
      r`A quick test for an arrow: try to make it false. That needs a true left side and a false right side. If that can never happen, it is a tautology.`,
      r`What would it take to make $(p \wedge q) \to q$ false?`,
      r`$p \wedge q$ true with q false, which cannot happen`,
      [[r`$p \wedge q$ true with q false, which can happen`, r`Think again. If $p \wedge q$ is true, what must q be?`], [r`$p \wedge q$ false with q false, which cannot happen`, r`That is F then F, and this arrow is true.`]],
      r`The bad case is a true left side and a false right side. Can both happen here?`
    ),
    step(
      r`Two patterns are equivalent, written $A \equiv B$, if their columns match in every row. One row that differs is enough to say no.`,
      r`Which is equivalent to $\sim (p \wedge \sim q)$?`,
      r`$p \to q$`,
      [[r`$q \to p$`, r`Try p true and q false. The two values differ.`], [r`$p \wedge q$`, r`Try p false and q false. One is T and the other F.`]],
      r`Find the one row where $\sim (p \wedge \sim q)$ is false. Then look for the same.`
    )
  ),

  "mlog-truth-value-of-a-mathematical-claim": teaching(
    r`Mark each maths claim T or F on its own first. Only then use the logic.`,
    step(
      r`Sometimes p and q are maths facts. Then the real work is the maths. Settle each letter first and write T or F beside it.`,
      r`p: 51 is a prime number. q: $\sqrt{9}$ is irrational. What are p and q?`,
      r`p is F, q is F`,
      [[r`p is T, q is F`, r`Try dividing 51 by 3.`], [r`p is F, q is T`, r`$\sqrt{9}$ is a whole number, so it is not irrational.`]],
      r`Check if 51 has a small factor. Then find the value of $\sqrt{9}$.`
    ),
    step(
      r`Here is a fact you may need: a complex cube root $\omega$ of 1 gives $1 + \omega + \omega^2 = 0$. Mark p and q, then work out each option.`,
      r`p: $1 + \omega + \omega^2 = 1$, where $\omega$ is a complex cube root of 1. q: 2 is a prime. Which is true?`,
      r`$\sim p \wedge q$`,
      [[r`$p \wedge q$`, r`Check p again. What do the three cube roots of 1 add up to?`], [r`$p \vee \sim q$`, r`Here neither side holds. Check p and $\sim q$ one by one.`]],
      r`The three cube roots of 1 add up to 0. Now mark p and q.`
    ),
    step(
      r`A claim about all numbers of some kind is false if even one of them breaks it. So look for one that fails, not for many that work.`,
      r`What is the truth value of "every prime number is odd"?`,
      r`F, because 2 is an even prime`,
      [[r`T, because 3, 5 and 7 are odd`, r`A few cases that work prove nothing. Try the smallest prime.`], [r`F, because 9 is not a prime`, r`9 is not a prime, so the claim says nothing about it.`]],
      r`Write the primes from the very first one and check each.`
    ),
    step(
      r`Watch the words. "But" joins two claims just like "and". A real number is also a complex number, with imaginary part 0.`,
      r`What is the value of "7 is odd, but 7 is not a complex number"?`,
      r`False, as the second part is false`,
      [[r`True, as 7 is real and so not complex`, r`Real numbers sit inside the complex numbers: $7 = 7 + 0i$.`], [r`True, as "but" needs only the first part`, r`In logic "but" works the same as "and".`]],
      r`Mark the two parts one by one, then join them with AND.`
    )
  ),
};
