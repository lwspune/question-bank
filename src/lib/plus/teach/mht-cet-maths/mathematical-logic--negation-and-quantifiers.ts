import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Mathematical Logic: Negation of Statements and Quantifiers. */
export const TEACH: TeachSet = {
  "mlog-de-morgan-laws": teaching(
    r`Negate each part and flip the sign: AND becomes OR, OR becomes AND. Two $\sim$ cancel.`,
    step(
      r`"I have a pen and a book." To make this wrong, missing just one of them is enough. So not (p and q) means not p OR not q.`,
      r`What is the negation of "x is even and x is more than 5"?`,
      r`x is not even or x is not more than 5`,
      [[r`x is not even and x is not more than 5`, r`You kept "and". One failing part is already enough.`], [r`x is even or x is more than 5`, r`You flipped the joining word but did not negate the parts.`]],
      r`Deny each part. Then ask: must both fail, or is one enough?`
    ),
    step(
      r`"I will have tea or coffee." To make this wrong, I must take neither. So not (p or q) means not p AND not q.`,
      r`What is the negation of "Asha sings or Asha dances"?`,
      r`Asha does not sing and does not dance`,
      [[r`Asha does not sing or does not dance`, r`You kept "or". To deny "one of them", both must fail.`], [r`Asha sings and Asha dances`, r`You changed the joining word but did not add "not".`]],
      r`An OR is false only in one case. What does Asha do then?`
    ),
    step(
      r`If a part already has a $\sim$, negating it gives two of them, and they cancel: $\sim (\sim q)$ is just $q$.`,
      r`What is the negation of $p \wedge \sim q$?`,
      r`$\sim p \vee q$`,
      [[r`$\sim p \vee \sim q$`, r`The part $\sim q$ must be negated too, and that gives back q.`], [r`$\sim p \wedge q$`, r`The parts are right, but AND must flip.`]],
      r`Negate p, negate $\sim q$, and change the joining sign.`
    ),
    step(
      r`With brackets, start from the sign outside. Flip it, then go inside and do the same again.`,
      r`What is the negation of $(p \vee q) \wedge r$?`,
      r`$(\sim p \wedge \sim q) \vee \sim r$`,
      [[r`$(\sim p \vee \sim q) \vee \sim r$`, r`The sign inside the bracket must flip too.`], [r`$(\sim p \wedge \sim q) \wedge \sim r$`, r`The outside AND must flip as well.`]],
      r`Outside AND becomes OR. Then negate the bracket, which has an OR.`
    )
  ),

  "mlog-negating-a-conditional": teaching(
    r`$\sim (p \to q)$ is $p \wedge \sim q$. The arrow goes away.`,
    step(
      r`"If you study, you will pass." To prove this wrong, show someone who studied and did not pass. So the negation of $p \to q$ is $p \wedge \sim q$.`,
      r`What is the negation of "If it rains, the match stops"?`,
      r`It rains and the match does not stop`,
      [[r`If it does not rain, the match does not stop`, r`That keeps an "if". A negation says the promise was broken.`], [r`It does not rain and the match stops`, r`The first part stays as it is. Only the second part is denied.`]],
      r`Say what happens when the promise is broken.`
    ),
    step(
      r`So keep the first part, join with AND, and negate the second part. If the second part has a $\sim$, it cancels.`,
      r`What is the negation of $p \to \sim q$?`,
      r`$p \wedge q$`,
      [[r`$\sim p \to q$`, r`There should be no arrow left in a negation.`], [r`$p \wedge \sim q$`, r`The second part is $\sim q$. Negate that.`]],
      r`Keep p. Use AND. What is not of $\sim q$?`
    ),
    step(
      r`The two parts can be big brackets. The rule does not change: the whole left side, AND the negation of the whole right side. If the answer needs both p and $\sim p$ to be true, it can never be true. That is called a contradiction.`,
      r`What is the negation of $(p \wedge q) \to (r \vee s)$?`,
      r`$(p \wedge q) \wedge (\sim r \wedge \sim s)$`,
      [[r`$(p \wedge q) \wedge (\sim r \vee \sim s)$`, r`Negating an OR turns it into AND.`], [r`$(\sim p \vee \sim q) \wedge (r \vee s)$`, r`You negated the left side. It is the right side that is denied.`]],
      r`Copy the left bracket. Then negate the right bracket with its sign flipped.`
    )
  ),

  "mlog-negating-a-biconditional": teaching(
    r`The negation of "p if and only if q" is: p without q, or q without p.`,
    step(
      r`$p \leftrightarrow q$ says p and q agree. To deny it, say they disagree: one is true and the other is not.`,
      r`Which is the negation of $p \leftrightarrow q$?`,
      r`$(p \wedge \sim q) \vee (q \wedge \sim p)$`,
      [[r`$\sim p \leftrightarrow \sim q$`, r`If p and q agree, their negations agree too. Nothing is denied.`], [r`$(p \wedge \sim q) \wedge (q \wedge \sim p)$`, r`Both cases cannot happen together. Only one of them is needed.`]],
      r`There are two ways to disagree. Either way will do.`
    ),
    step(
      r`In words, say it in two halves: the first without the second, OR the second without the first.`,
      r`"A shape is a square if and only if it is red." What is the negation?`,
      r`It is a square and not red, or it is red and not a square`,
      [[r`It is not a square if and only if it is not red`, r`This says the same as the first sentence.`], [r`It is not a square and it is not red`, r`Here the two still agree, as both are false.`]],
      r`The sentence fails for a blue square and also for a red circle. Which answer covers both?`
    ),
    step(
      r`There is a short form too. $\sim (p \leftrightarrow q)$ is the same as $p \leftrightarrow \sim q$. Put the $\sim$ on one side only.`,
      r`Which is the same as the negation of $p \leftrightarrow \sim q$?`,
      r`$p \leftrightarrow q$`,
      [[r`$\sim p \leftrightarrow q$`, r`This means the same as $p \leftrightarrow \sim q$, the very thing you are denying.`], [r`$p \to q$`, r`One arrow checks only one direction.`]],
      r`One more negation on a side that already has one: the two cancel.`
    )
  ),

  "mlog-negating-verbal-statements": teaching(
    r`Give letters to the positive parts, write the symbols, negate them, then put back the words.`,
    step(
      r`Do not negate a long sentence by ear. First give a letter to each simple part, without any "not". Then write the sentence in symbols.`,
      r`p: he is rich. q: he is happy. How is "he is rich but not happy" written?`,
      r`$p \wedge \sim q$`,
      [[r`$p \vee \sim q$`, r`"But" means both are true, so it is not OR.`], [r`$p \to \sim q$`, r`There is no "if" here. Both facts are stated.`]],
      r`"But" joins like "and".`
    ),
    step(
      r`Watch for a hidden "if". "I will go if you call" means: if you call, then I will go. The part after "if" comes first.`,
      r`What is the negation of "Ravi gets a prize if he wins"?`,
      r`Ravi wins and he does not get a prize`,
      [[r`Ravi gets a prize and he does not win`, r`The part after "if" is the first part. Keep that one true.`], [r`If Ravi does not win, he gets no prize`, r`A negation of an "if" sentence has no "if".`]],
      r`First find what comes after "if". Then show the promise broken.`
    ),
    step(
      r`After you write the symbols, negate them and read them back. In an "if" sentence, everything between "if" and "then" stays as it is.`,
      r`What is the negation of "If a number is more than 4 and less than 8, then it is even"?`,
      r`A number is more than 4 and less than 8, and it is not even`,
      [[r`A number is not more than 4 or not less than 8, and it is even`, r`You denied the "if" part and kept the "then" part. Do it the other way round.`], [r`If a number is more than 4 and less than 8, then it is not even`, r`That is still an "if" sentence. One bad example is all you claim.`]],
      r`Keep all of the "if" part. Deny only the "then" part, and join with "and".`
    )
  ),

  "mlog-negating-quantified-statements": teaching(
    r`"For all" becomes "there exists" and the other way round. Then negate the claim. Not $x \geq 3$ is $x < 3$.`,
    step(
      r`To deny "every student passed", you need only one student who did not. So "for all" turns into "there exists", and the claim is negated.`,
      r`What is the negation of "every bird can fly"?`,
      r`There is a bird that cannot fly`,
      [[r`No bird can fly`, r`That is too strong. One bird is enough to break "every".`], [r`There is a bird that can fly`, r`You changed "every" but did not negate the claim.`]],
      r`What is the smallest thing that would prove it wrong?`
    ),
    step(
      r`The other way round: to deny "there exists one", you must say that all of them fail. The signs are $\forall$, for all, and $\exists$, there exists. $x \in N$ means x is 1, 2, 3 and so on.`,
      r`What is the negation of $\exists x \in N$ such that $x + 3 = 1$?`,
      r`$\forall x \in N$, $x + 3 \neq 1$`,
      [[r`$\exists x \in N$ such that $x + 3 \neq 1$`, r`"There exists" must change to "for all".`], [r`$\forall x \in N$, $x + 3 = 1$`, r`The claim inside must be negated too.`]],
      r`Change $\exists$ to $\forall$. Then change "equals" to "does not equal".`
    ),
    step(
      r`With an inequality, think of all the other cases. Not "more than 10" means less than 10 or equal to 10.`,
      r`What is the negation of $\forall x \in A$, $x \geq 7$?`,
      r`$\exists x \in A$ such that $x < 7$`,
      [[r`$\exists x \in A$ such that $x \leq 7$`, r`7 itself satisfies $x \geq 7$, so it cannot be in the negation.`], [r`$\forall x \in A$, $x < 7$`, r`"For all" must change to "there exists".`]],
      r`Which numbers do not satisfy $x \geq 7$? And how many do you need?`
    ),
    step(
      r`To find the truth value: a "for all" claim fails if one number breaks it. A "there exists" claim holds if one number works.`,
      r`$A = \{1, 2, 3, 4\}$. Which of these is true?`,
      r`$\exists x \in A$ such that $x + 5 = 9$`,
      [[r`$\forall x \in A$, $x^2 - x > 0$`, r`Try $x = 1$. It gives 0, which is not more than 0.`], [r`$\exists x \in A$ such that $2x = 10$`, r`That needs $x = 5$, and 5 is not in A.`]],
      r`Put in the numbers of A only, one by one.`
    )
  ),
};
