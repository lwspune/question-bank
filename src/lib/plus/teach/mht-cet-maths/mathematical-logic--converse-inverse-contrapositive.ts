import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Mathematical Logic: Converse, Inverse and Contrapositive. */
export const TEACH: TeachSet = {
  "mlog-the-three-relatives": teaching(
    r`Converse swaps. Inverse negates. Contrapositive swaps and negates.`,
    step(
      r`Take "if it is a dog, then it is an animal", written $p \to q$. Swap the two halves and you get the converse, $q \to p$.`,
      r`What is the converse of "if it rains, the road is wet"?`,
      r`If the road is wet, it rains`,
      [[r`If it does not rain, the road is not wet`, r`You negated both halves. A converse only swaps them.`], [r`If the road is not wet, it does not rain`, r`You swapped and also negated. A converse only swaps.`]],
      r`Keep both halves as they are. Change only their places.`
    ),
    step(
      r`Keep the order but negate both halves, and you get the inverse: $\sim p \to \sim q$. Two nots cancel: $\sim (\sim q)$ is just $q$.`,
      r`What is the inverse of $a \to \sim b$?`,
      r`$\sim a \to b$`,
      [[r`$b \to \sim a$`, r`That swaps the halves. An inverse keeps the order.`], [r`$\sim a \to \sim b$`, r`The second half is $\sim b$. Negating it changes it.`]],
      r`Stay in order. Put not on a, then put not on $\sim b$.`
    ),
    step(
      r`Do both, swap and negate, and you get the contrapositive: $\sim q \to \sim p$.`,
      r`What is the contrapositive of $\sim q \to p$?`,
      r`$\sim p \to q$`,
      [[r`$p \to \sim q$`, r`That is the converse. Negate both halves too.`], [r`$q \to \sim p$`, r`That is the inverse. Swap the halves too.`]],
      r`First swap the halves. Then negate each one.`
    ),
    step(
      r`An answer may not show an arrow. Use $A \to B \equiv \sim A \vee B$ to turn your arrow into an OR.`,
      r`The contrapositive of $\sim q \to p$ is $\sim p \to q$. Which is the same as this?`,
      r`$p \vee q$`,
      [[r`$\sim p \vee q$`, r`In the OR form the first part gets one more $\sim$.`], [r`$p \wedge q$`, r`An arrow becomes an OR, not an AND.`]],
      r`Negate the first part $\sim p$, then join it to q with OR.`
    )
  ),

  "mlog-only-contrapositive-is-equivalent": teaching(
    r`Only the contrapositive always matches $p \to q$. The converse and inverse match each other.`,
    step(
      r`"If it is a dog, it is an animal" is true. "If it is not an animal, it is not a dog" is also true. The contrapositive always has the same value.`,
      r`What is the truth value of the contrapositive of "if 9 is odd, then 9 is a prime number"?`,
      r`False`,
      [[r`True`, r`Check the first arrow. Its first half is true, but 9 is not prime.`], [r`It cannot be found`, r`Both halves are facts you can check, so the value is fixed.`]],
      r`You need not write the contrapositive. Find the value of the first arrow.`
    ),
    step(
      r`The converse can differ. "If it is an animal, it is a dog" is false, as a cat is an animal. So a true arrow says nothing about its converse.`,
      r`"If a number is a multiple of 10, it is even." Which is also true?`,
      r`If a number is not even, it is not a multiple of 10`,
      [[r`If a number is even, it is a multiple of 10`, r`Try the number 4. It is even but not a multiple of 10.`], [r`If a number is not a multiple of 10, it is not even`, r`Try the number 4 again. It is not a multiple of 10, but it is even.`]],
      r`Only one form always keeps the truth: swap and negate.`
    ),
    step(
      r`So there are two pairs that mean the same: the arrow with its contrapositive, and the converse with the inverse.`,
      r`Which has the same meaning as the converse $q \to p$?`,
      r`$\sim p \to \sim q$`,
      [[r`$\sim q \to \sim p$`, r`That is the contrapositive of $p \to q$, not of $q \to p$.`], [r`$p \to q$`, r`A converse does not mean the same as the first arrow.`]],
      r`Take $q \to p$ and write its contrapositive.`
    )
  ),

  "mlog-convert-to-conditional-first": teaching(
    r`$\sim a \vee b$ is $a \to b$. Write the arrow first, then swap or negate.`,
    step(
      r`You can only swap the halves of an arrow. So turn an OR into an arrow first: $\sim a \vee b$ is the same as $a \to b$.`,
      r`Which arrow is the same as $p \vee q$?`,
      r`$\sim p \to q$`,
      [[r`$p \to q$`, r`That is $\sim p \vee q$. Here p has no $\sim$.`], [r`$p \to \sim q$`, r`That is $\sim p \vee \sim q$, a different OR.`]],
      r`The part that moves to the front of the arrow gets negated.`
    ),
    step(
      r`Now swap and negate as usual. If a half is a bracket, negate it with De Morgan: change AND to OR (or OR to AND) and negate each part.`,
      r`What is the contrapositive of $\sim p \vee (q \wedge r)$?`,
      r`$(\sim q \vee \sim r) \to \sim p$`,
      [[r`$(\sim q \wedge \sim r) \to \sim p$`, r`Negating an AND gives an OR.`], [r`$(q \wedge r) \to p$`, r`That is the converse. Negate both halves too.`]],
      r`First write it as $p \to (q \wedge r)$. Then swap and negate.`
    ),
    step(
      r`For "the negation of the inverse", go in order: write the arrow, make the inverse, then negate it. Remember $\sim (A \to B) \equiv A \wedge \sim B$.`,
      r`What is the negation of the inverse of $\sim a \vee b$?`,
      r`$\sim a \wedge b$`,
      [[r`$a \wedge \sim b$`, r`That negates $a \to b$ itself. Make the inverse first.`], [r`$b \to a$`, r`A negation has no arrow left.`]],
      r`The arrow is $a \to b$. Its inverse is $\sim a \to \sim b$. Now negate that.`
    )
  ),

  "mlog-compound-relatives": teaching(
    r`Do one step, write it down, then do the next step on what you wrote.`,
    step(
      r`"The negation of the contrapositive" is two steps. Make the contrapositive and write it down. Then negate that line, not the first one.`,
      r`What is the negation of the contrapositive of $a \to b$?`,
      r`$\sim b \wedge a$`,
      [[r`$b \wedge \sim a$`, r`That negates the converse. Contrapositive also negates both halves.`], [r`$a \to \sim b$`, r`A negation of an arrow has no arrow.`]],
      r`First write $\sim b \to \sim a$. Then keep the left and deny the right.`
    ),
    step(
      r`Take care with brackets. Write the whole new left and right side before you negate. Two $\sim$ on the same part cancel.`,
      r`The contrapositive of $p \to (q \wedge r)$ is $(\sim q \vee \sim r) \to \sim p$. What is its negation?`,
      r`$(\sim q \vee \sim r) \wedge p$`,
      [[r`$(q \wedge r) \wedge \sim p$`, r`You negated the left side. Keep it, and negate the right side.`], [r`$(\sim q \vee \sim r) \wedge \sim p$`, r`The right side is $\sim p$. Its negation is not $\sim p$.`]],
      r`The negation of $A \to B$ is $A \wedge \sim B$. Here B is $\sim p$.`
    ),
    step(
      r`One short cut: the contrapositive of the inverse is just the converse, because swapping and negating undoes the inverse's $\sim$.`,
      r`What is the contrapositive of the inverse of $\sim p \to q$?`,
      r`$q \to \sim p$`,
      [[r`$\sim q \to p$`, r`That is only the contrapositive of the first arrow.`], [r`$p \to \sim q$`, r`That is only the inverse. There is one more step.`]],
      r`The inverse is $p \to \sim q$. Now swap and negate that line.`
    )
  ),

  "mlog-necessary-and-sufficient": teaching(
    r`"p only if q", "q is necessary for p" and "p is sufficient for q" all mean $p \to q$.`,
    step(
      r`"I get a licence only if I am 18" means: if I have a licence, then I am 18. So "p only if q" is $p \to q$, not the other way.`,
      r`p: you get a seat. q: you have a ticket. How is "you get a seat only if you have a ticket" written?`,
      r`$p \to q$`,
      [[r`$q \to p$`, r`That says every ticket gets a seat. The sentence does not promise that.`], [r`$\sim p \to \sim q$`, r`That says no seat means no ticket. It is the inverse.`]],
      r`Ask what you can be sure of if someone has a seat.`
    ),
    step(
      r`The same arrow in other words: "q is necessary for p" and "p is sufficient for q". Necessary goes after the arrow, sufficient goes before it.`,
      r`p: it is a rectangle. q: it is a square. Which is true?`,
      r`p is necessary for q`,
      [[r`q is necessary for p`, r`That says every rectangle is a square. It is not.`], [r`p is sufficient for q`, r`Being a rectangle is not enough to be a square.`]],
      r`Every square is a rectangle. Write that as an arrow, minding which letter is which.`
    ),
    step(
      r`"q if p" also means $p \to q$: the part after "if" goes first. Write the symbols before you take a converse or a negation.`,
      r`p: I study. q: I pass. What is the negation of the converse of "I pass if I study"?`,
      r`I pass and I do not study`,
      [[r`I study and I do not pass`, r`That negates the sentence itself. Take the converse first.`], [r`If I do not pass, I do not study`, r`That is the contrapositive. A negation has no "if".`]],
      r`The sentence is $p \to q$. Write its converse. The negation of $A \to B$ is $A \wedge \sim B$.`
    ),
    step(
      r`$p \leftrightarrow q$ goes both ways. We say "p if and only if q", or "p is necessary and sufficient for q".`,
      r`Here x is a real number. p: $x = 2$. q: $x^2 = 4$. Which is true?`,
      r`p is sufficient for q, but not necessary`,
      [[r`p is necessary for q, but not sufficient`, r`You swapped the two words. If $x = 2$, then $x^2 = 4$ is sure.`], [r`p is necessary and sufficient for q`, r`That needs both arrows. Does $x^2 = 4$ force x to be 2?`]],
      r`Test each way. Does p always give q? Does q always give p?`
    )
  ),
};
