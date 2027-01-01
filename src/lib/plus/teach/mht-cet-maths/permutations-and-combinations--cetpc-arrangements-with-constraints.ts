import { step, teaching } from "../core";
import type { TeachSet } from "..";

const r = String.raw;

/** MHT-CET Maths, Permutations and Combinations: Arrangements with Constraints. */
export const TEACH: TeachSet = {
  "cetpc-arrangements-with-repeated-letters": teaching(
    r`Count each letter first. Then $n!$ divided by the factorial of every repeat.`,
    step(
      r`If letters were all different there would be $n!$ words. Swapping two equal letters gives no new word. So for a letter used $k$ times, divide by $k!$. ALL gives $\frac{3!}{2!} = 3$.`,
      r`How many different words use all the letters of APPLE?`,
      r`60`,
      [[r`120`, r`The two P's look the same. Swapping them gives nothing new.`], [r`20`, r`P comes twice, not three times.`]],
      r`5 letters, and only P repeats.`
    ),
    step(
      r`With several repeated letters, divide by a factorial for each one. Write the count of every letter before you start.`,
      r`How many different words use all the letters of LEVEL?`,
      r`30`,
      [[r`60`, r`Two letters repeat, not one. Divide for both.`], [r`120`, r`Equal letters cannot be told apart. Divide for L and for E.`]],
      r`L comes 2 times, E comes 2 times, V once.`
    ),
    step(
      r`If some items may go only in some places, fill those places on their own. Then fill the rest, and multiply the two counts.`,
      r`A 7-digit number uses 1, 1, 3, 3, 2, 2, 2. Odd digits go in places 1, 3, 5, 7. How many numbers?`,
      r`6`,
      [[r`144`, r`You ignored the repeats. Divide for each group.`], [r`210`, r`That lets any digit go anywhere.`]],
      r`Arrange 1, 1, 3, 3 in four places. The 2s fill the other three.`
    ),
    step(
      r`For the place of a word in a dictionary order, count the words that start with each earlier letter, block by block.`,
      r`With the letters A, A, B, C, how many words start with A?`,
      r`6`,
      [[r`3`, r`One A is used up. The letters left are A, B, C, all different.`], [r`12`, r`12 is the count of all the words, whatever the first letter.`]],
      r`Put A first and arrange A, B, C.`
    )
  ),

  "cetpc-fixed-positions-first": teaching(
    r`Fill the places with a rule first. Arrange the rest in what is left.`,
    step(
      r`A place with a rule has fewer choices, so fill it first. Then arrange the remaining letters in the other places.`,
      r`How many words from all letters of PLANE begin with a vowel?`,
      r`48`,
      [[r`120`, r`That ignores the rule. The first place has only some choices.`], [r`24`, r`That uses one vowel only for the first place. Count both.`]],
      r`First place: A or E. Then 4 letters in 4 places.`
    ),
    step(
      r`With two places under rules, fill both before the middle.`,
      r`From PLANE, how many words begin with a vowel and end with a consonant?`,
      r`36`,
      [[r`144`, r`Two letters are used at the ends, so only 3 are left for the middle.`], [r`6`, r`That is the choice for the two ends. Arrange the middle too.`]],
      r`First: 2 choices. Last: 3 choices. Middle: $3!$.`
    ),
    step(
      r`"Alternate" fixes the pattern. With one more of one kind, that kind must take both ends. Then arrange each kind in its own places.`,
      r`3 boys and 2 girls stand in a row, boys and girls alternately. How many ways?`,
      r`12`,
      [[r`120`, r`That is every order. Only one pattern, BGBGB, is allowed.`], [r`24`, r`A girl cannot start here. The boys would be left together.`]],
      r`Arrange the boys among 3 places and the girls among 2.`
    ),
    step(
      r`If one seat is taken and two people must sit side by side, list the pairs of free neighbouring seats. Do not guess their number.`,
      r`6 seats in a row, and seat 3 is taken. How many pairs of neighbouring seats are free?`,
      r`3`,
      [[r`5`, r`Pairs that use seat 3 are lost.`], [r`4`, r`Seats 2 and 4 are not neighbours, since seat 3 is between them.`]],
      r`The free seats are 1, 2, 4, 5, 6.`
    )
  ),

  "cetpc-together-block-method": teaching(
    r`Glue the group into one block. Arrange the blocks, then arrange inside each block.`,
    step(
      r`To keep people together, tie them into one block. Arrange the block with the others. Then the people inside the block can change places too.`,
      r`A, B, C, D stand in a row with A and B together. How many ways?`,
      r`12`,
      [[r`6`, r`Inside the block, AB and BA are different.`], [r`24`, r`That is every order, with no rule.`]],
      r`Three units: the block, C, D. Then 2 orders inside.`
    ),
    step(
      r`With two groups, make two blocks. Multiply the orders of the blocks by the orders inside each one.`,
      r`2 red and 3 blue books, all different, go on a shelf. Same colours stay together. How many ways?`,
      r`24`,
      [[r`12`, r`The two blocks can also change places.`], [r`120`, r`That mixes the colours freely.`]],
      r`$2!$ for the blocks, $2!$ for red, $3!$ for blue.`
    ),
    step(
      r`Only the group that must stay together is glued. Every other item stays on its own and counts as one unit.`,
      r`3 physics books stay together. 2 other books are free. All are different. How many ways?`,
      r`36`,
      [[r`12`, r`The 3 books inside can be in $3!$ orders, not 2.`], [r`6`, r`That moves only the units. Arrange inside the block too.`]],
      r`Units: 1 block and 2 books. Then arrange the block inside.`
    ),
    step(
      r`If the letters in a block are the same, there is only one way inside it. Outside, still divide for other repeats.`,
      r`How many words from all letters of BANANA have the three A's together?`,
      r`12`,
      [[r`72`, r`The A's look the same, so there is no $3!$ inside.`], [r`24`, r`The two N's are also equal. Divide for them.`]],
      r`Units: the AAA block, B, N, N.`
    )
  ),

  "cetpc-never-together-gap-and-complement": teaching(
    r`Apart = all minus together. Or arrange the others, then put these into the gaps.`,
    step(
      r`"Not side by side" for two items: count every order, then take away the orders where they are together.`,
      r`5 people stand in a row. A and B must not be side by side. How many ways?`,
      r`72`,
      [[r`96`, r`The block has 2 orders inside. Take away both.`], [r`48`, r`48 is the count where they are together. Take it from all.`]],
      r`All: $5!$. Together: $4! \times 2$.`
    ),
    step(
      r`For three or more apart, stand the others first. The gaps between them, and the two ends, are the only places for the rest. One per gap.`,
      r`4 boys stand in a row. How many gaps, ends included?`,
      r`5`,
      [[r`3`, r`Those are the gaps between them. Count both ends.`], [r`4`, r`There is one more gap than there are boys.`]],
      r`Draw 4 boys and count the spaces around them.`,
      { title: "3 boys make 4 gaps", items: [{ kind: "label", at: [1, 0], text: "B" }, { kind: "label", at: [3, 0], text: "B" }, { kind: "label", at: [5, 0], text: "B" }, { kind: "segment", from: [-0.3, -0.5], to: [0.3, -0.5], tone: "brand" }, { kind: "segment", from: [1.7, -0.5], to: [2.3, -0.5], tone: "brand" }, { kind: "segment", from: [3.7, -0.5], to: [4.3, -0.5], tone: "brand" }, { kind: "segment", from: [5.7, -0.5], to: [6.3, -0.5], tone: "brand" }] }
    ),
    step(
      r`Different people in different gaps: the order matters, so use $P$. With 3 boys there are 4 gaps.`,
      r`3 boys and 2 girls stand in a row with the girls apart. How many ways?`,
      r`72`,
      [[r`36`, r`The girls are different people. Swapping them is a new row.`], [r`12`, r`That places only the girls. The boys can be ordered too.`]],
      r`Boys: $3!$. Girls: $^4P_2$.`
    ),
    step(
      r`If the items put in the gaps are equal letters, their order does not matter. Use $C$ to pick the gaps.`,
      r`How many words from A, A, A, B, B have the B's apart?`,
      r`6`,
      [[r`12`, r`The B's are the same. Do not count their order.`], [r`10`, r`That is every word from these letters, with no rule.`]],
      r`The A's sit one way and make 4 gaps. Choose 2.`
    )
  ),
};
