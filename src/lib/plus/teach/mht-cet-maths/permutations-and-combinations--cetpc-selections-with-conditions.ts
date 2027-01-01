import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Permutations and Combinations: Selections with Conditions. */
export const TEACH: TeachSet = {
  "cetpc-at-least-at-most-by-cases": teaching(
    r`Write every allowed case, count each by multiplying, then add the cases.`,
    step(
      r`"At least 2 girls" is not one number. It means 2, or 3, or more, as far as the team allows. "At most 2" means 0, 1 or 2.`,
      r`A team of 4 has at most one boy. How many boys can it have?`,
      r`0 or 1`,
      [[r`Exactly 1`, r`A team with no boy also has at most one.`], [r`1, 2, 3 or 4`, r`That is "at least one". At most puts a top limit.`]],
      r`"At most one" means one or fewer.`
    ),
    step(
      r`In one case, choose each group separately and multiply. For 2 women and 2 men from 4 women and 5 men it is $^4C_2 \times {}^5C_2 = 60$.`,
      r`From 3 women and 4 men, choose 2 women and 1 man. How many ways?`,
      r`12`,
      [[r`7`, r`You added. Both choices happen, so multiply.`], [r`24`, r`The order of the two women does not matter.`]],
      r`Count the ways to pick the women, and the ways to pick the man. Both happen together.`
    ),
    step(
      r`Now add the cases, as they can never happen together. Never pick the "must" people first and then fill from the rest, since that counts teams twice.`,
      r`From 3 women and 4 men, choose 3 people with at least 2 women. How many ways?`,
      r`13`,
      [[r`15`, r`Picking 2 women and then any 1 more counts the all-women team three times.`], [r`12`, r`You left out the case with 3 women.`]],
      r`Cases: 2 women and 1 man, or 3 women.`
    ),
    step(
      r`With two conditions, keep only the cases that pass both. Write the girls and boys in each case and cross out the bad ones.`,
      r`A committee of 5 has at least 2 girls and at most 2 boys. How many girls can it have?`,
      r`3, 4 or 5`,
      [[r`2, 3, 4 or 5`, r`With 2 girls there are 3 boys, which is too many.`], [r`Only 3`, r`4 or 5 girls also leave 2 boys or fewer.`]],
      r`Try 2, 3, 4 and 5 girls. Count the boys each time.`
    )
  ),

  "cetpc-complement-subtract-the-forbidden": teaching(
    r`Allowed = all choices minus the bad ones, when the bad case is easy to count.`,
    step(
      r`"At least one woman" has many cases. The opposite is a single case: no woman. So count all teams and take away the teams with no woman.`,
      r`From 4 men and 3 women, choose 2 people with at least one woman. How many ways?`,
      r`15`,
      [[r`6`, r`6 is the teams with no woman. Take it from all teams.`], [r`18`, r`Picking a woman and then anyone counts a pair of women twice.`]],
      r`All: $^7C_2$. No woman: $^4C_2$.`
    ),
    step(
      r`If two people refuse to be together, the bad teams are those with both of them. Teams with only one of them are fine.`,
      r`From 8 people choose 3. A and B must not both be in. How many ways?`,
      r`50`,
      [[r`20`, r`You removed every team with A or with B. Remove only those with both.`], [r`6`, r`6 is the number of bad teams. Take it from all teams.`]],
      r`All: $^8C_3$. Both in: choose the third from 6.`
    ),
    step(
      r`"Always in" people are already picked, so make the list and the team smaller. "Never in" people leave the list, so make only the list smaller.`,
      r`From 10 people choose 4. A is always in and B is never in. How many ways?`,
      r`56`,
      [[r`84`, r`B is not allowed, so it must leave the list too.`], [r`70`, r`A is already picked, so only 3 more are needed.`]],
      r`Cross A and B off the list. How many places in the team are still empty?`
    )
  ),

  "cetpc-select-then-assign-a-role": teaching(
    r`Count the teams, then multiply by the ways to fill the role inside a team.`,
    step(
      r`First choose the team. Then choose the captain from the team members. A team of 3 has 3 choices of captain.`,
      r`From 6 players, choose a team of 3 with one captain among them. How many ways?`,
      r`60`,
      [[r`20`, r`That is the teams only. Each team can have different captains.`], [r`120`, r`The captain must be one of the 3 in the team.`]],
      r`Count the teams first. Then count who can be captain in one team.`
    ),
    step(
      r`With cases, add all the teams first. Every team has the same size, so the captain multiplies the total.`,
      r`5 girls and 2 boys. Choose 3 with at most one boy, then a captain from them. How many ways?`,
      r`90`,
      [[r`30`, r`30 is the teams. Now give each a captain.`], [r`70`, r`The captain applies to the team with no boy too.`]],
      r`Teams: no boy $^5C_3$, one boy $^2C_1 \times {}^5C_2$.`
    ),
    step(
      r`For two different roles, like captain and vice captain, order matters: use $^kP_2$ for a team of $k$. Two equal roles use $^kC_2$.`,
      r`From 5 players choose 3, then a captain and a vice captain from them. How many ways?`,
      r`60`,
      [[r`30`, r`Swapping the captain and vice captain is a new choice.`], [r`90`, r`One player cannot hold both roles.`]],
      r`First count the teams. Then pick a captain from the 3, and a vice captain from those left.`
    )
  ),
};
