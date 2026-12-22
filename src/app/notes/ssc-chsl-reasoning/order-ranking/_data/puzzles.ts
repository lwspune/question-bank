import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_ROR_PUZZLES_NOTE: SubtopicNote = {
  subtopicName: "Comparison and Ordering Puzzles",
  title: "Comparison and Ordering Puzzles",
  oneLineDefinition:
    "Putting things in order from comparison clues such as more than, less than only and the maximum, and solving small puzzles by placing the certain clues first.",
  whyItMatters:
    "Nine questions in the CHSL bank, all from the 2025 shifts: six EASY and three MODERATE. Six compare sizes such as lengths, prices and depths, and three of those ask which printed value is possible. Three are puzzles: a stack of six boxes, five birth years and a grid of cities and colours. None needs a full diagram, only one line of letters in order.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrorpz-chain",
      name: "One chain from comparison clues",
      intuition:
        "Every clue says that one thing is bigger than another. Write the things in one line from biggest to smallest, fixing first the clues that name an exact place, and the rest fall into the gaps.",
      definition:
        "- Write the line from the largest at the top to the smallest at the bottom.\n" +
        "- **Place the exact clues first:** 'the maximum', 'second longest', 'no one is less than M' (M is last), 'less than only C' (C is first and this one second).\n" +
        "- **'More than only k'** of \\(n\\) things means exactly \\(k\\) lie below it, so it is \\((n - k)\\)th from the top.\n" +
        "- Then add the chains: 'G is longer than H and K but shorter than L' puts L above G, and H and K below it.\n" +
        "- **'How many are more than X'** is X's place from the top minus 1.\n" +
        "- **Speed move:** you rarely need the full order. If the question asks about one item, stop as soon as its place is fixed, even when two others can still swap.",
      authoredExample: {
        prompt:
          "Six bags P, Q, R, S, T and U are weighed, and no two weigh the same. U is the heaviest. Q is heavier than only two bags. T is heavier than Q. S is lighter than R but heavier than P. Which bag is the lightest, and how many bags are heavier than S?",
        steps: [
          "U is 1st. Q has exactly two bags below it, so Q is \\(6 - 2 = 4\\)th.",
          "T is above Q, so T is 2nd or 3rd. R, S and P take the other places with R above S above P.",
          "If T is 2nd: R 3rd, S 5th, P 6th. If T is 3rd: R 2nd, S 5th, P 6th.",
          "Both orders put S 5th and P 6th, so the answers do not depend on where T is.",
        ],
        answer: "P is the lightest, and 4 bags are heavier than S",
      },
      selfCheckExample: {
        prompt:
          "Five pencils J, K, L, M and N are compared by length, and no two are equal. K is the longest. L is longer than only M. N is shorter than J. How many pencils are longer than N?",
        steps: [
          "K is 1st. L has only M below it, so L is 4th and M 5th.",
          "J and N fill the 2nd and 3rd places, with J above N: J 2nd, N 3rd.",
          "Above N are K and J.",
        ],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Seven runners have different times. A is faster than only 2 of them. In which place from the fastest is A?", answer: "5th", method: "\\(7 - 2 = 5\\)." },
        { prompt: "Five boxes have different weights. Box B is lighter than only box C. What is B's place from the heaviest?", answer: "2nd" },
        { prompt: "Six towers have different heights, and no tower is shorter than tower T. How many towers are taller than T?", answer: "5" },
        { prompt: "P is taller than Q, and R is shorter than Q. Who is the shortest of the three?", answer: "R" },
      ],
      pyqExampleId: "f3196169-fad5-481f-bc55-a9430e416cd7",
      traps: [
        {
          title: "Reading 'more than only three' as three above it",
          body:
            "'More than only three' means exactly three are smaller. In a group of five that is 2nd from the top, not 4th.",
        },
        {
          title: "Choosing a pair when only one of its two fits",
          body:
            "When the question asks which two are less than B, both items of the chosen option must be below B. An option with one item above B is wrong, even if the other is right.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrorpz-value",
      name: "Which value is possible",
      intuition:
        "These questions give one or two real sizes and ask what another could be. The chain tells you only which side of a known size it lies on, and that is enough to strike out the wrong options.",
      definition:
        "- Build the chain as usual, then find the item asked about and the item with the known size.\n" +
        "- If the asked item is above the known one, its size is **more** than the known size; if below, **less**.\n" +
        "- Strike out every option on the wrong side, and also any option **equal** to a known size, since no two are the same.\n" +
        "- When the item sits between two known sizes, the answer lies strictly between them.\n" +
        "- **Speed move:** you need only the item's side of the known size, not its exact place. Often a single clue settles it.",
      authoredExample: {
        prompt:
          "Five ropes A, B, C, D and E have different lengths. C is the longest. B is longer than D but shorter than A. D is 18 m long and A is 30 m long. Which of 16 m, 18 m, 25 m and 32 m could be the length of B?",
        steps: [
          "B lies between D and A, so B is more than 18 m and less than 30 m.",
          "16 m is too short, 18 m equals D, and 32 m is too long.",
        ],
        answer: "25 m",
      },
      selfCheckExample: {
        prompt:
          "Four jars W, X, Y and Z hold different amounts of water. X holds the most and Z the least. Y holds more than only one jar. X holds 2 litres. Which of 2.5 litres, 2 litres and 1.5 litres could Y hold?",
        steps: [
          "Y has one jar below it, so Y is 3rd. That puts W 2nd, below X.",
          "So Y holds less than X's 2 litres: 2.5 is too much and 2 equals X.",
        ],
        answer: "1.5 litres",
      },
      practiceSet: [
        { prompt: "Five weights are all different, and P is heavier than Q. Q weighs 40 kg. Can P weigh 40 kg?", answer: "No" },
        {
          prompt: "Five dams have different depths, and dam R is deeper than exactly four of the others. Dam S is 200 m deep. Could R be 180 m deep?",
          answer: "No",
          method: "R is the deepest, so it is deeper than 200 m.",
        },
        { prompt: "A is shorter than B, and B is 75 cm tall. Which of 70 cm, 75 cm and 80 cm could be A's height?", answer: "70 cm" },
      ],
      pyqExampleId: "fe95d9a9-f7d0-4149-bb43-7a29511cc338",
      traps: [
        {
          title: "Picking the option equal to the given size",
          body:
            "When no two items are the same, an option equal to a known size can never be the answer. The setters often print it as the closest-looking choice.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrorpz-place",
      name: "Small puzzles: fix the certain clues first",
      intuition:
        "A puzzle gives a handful of clues of three kinds: some fix a place outright, some rule a place out, and some only link two people. Use them in that order, and test cases only when a link has two possible places.",
      definition:
        "- **Fixed clues first:** 'A lives in Chennai', 'Avi is the oldest', 'born in a leap year' when only one year in the range is one.\n" +
        "- **Ruling-out clues next:** 'not on floor 5', 'not born in 2002'.\n" +
        "- **Linking clues last:** 'just above', 'three boxes between'. Write each case for the anchor person and drop the ones that break a clue.\n" +
        "- In a stack numbered from the bottom, **'just below'** is one place down, while **'below'** alone is any lower place. **'k boxes between'** means the two places differ by \\(k + 1\\).\n" +
        "- **Leap years** between 2001 and 2099 are the years divisible by 4, such as 2004, 2008 and 2012.\n" +
        "- **Grids:** for a person-and-two-details puzzle, list what is known, cross out, and when two people are left for two places, the one clue that names one of them settles both.",
      authoredExample: {
        prompt:
          "A, B, C, D and E live on the five floors of a building, one on each; floor 1 is the lowest and floor 5 the top. C lives on an even-numbered floor, just above A. Two floors lie between B and C. B lives below A. D does not live on the top floor. Who lives on the top floor?",
        steps: [
          "C is on floor 2 or 4, with A just below.",
          "Case C on 2: A is on 1 and B, three floors from C, is on 5. B is not below A, so this case fails.",
          "Case C on 4: A is on 3 and B is on 1, below A. Floors 2 and 5 are left.",
          "D is not on the top floor, so D is on 2 and E on 5.",
        ],
        answer: "E",
      },
      selfCheckExample: {
        prompt:
          "Four cousins P, Q, R and S were born in four consecutive years from 2010 to 2013, one a year. Q was born in a leap year. P is older than R. S was born neither in 2010 nor in 2011. Who was born in 2010?",
        steps: [
          "The only leap year from 2010 to 2013 is 2012, so Q was born in 2012.",
          "S is not 2010 or 2011, and 2012 is taken, so S was born in 2013.",
          "P and R share 2010 and 2011, and P is older, so P was born in 2010.",
        ],
        answer: "P",
      },
      practiceSet: [
        { prompt: "Seven boxes are stacked and numbered from 1 at the bottom. Box K is in place 6, and box L is just below K. Which place is L in?", answer: "5" },
        { prompt: "In a stack numbered from the bottom, box X is in place 2 and box Y is above it, with two boxes between them. Which place is Y in?", answer: "5" },
        { prompt: "Which of 2005, 2006, 2007 and 2008 is a leap year?", answer: "2008" },
        {
          prompt: "Four friends live in Pune, Goa, Agra and Surat, one in each. Raj lives in Pune, Sia in Goa and Tom in Agra. Where does the fourth friend, Uma, live?",
          answer: "Surat",
        },
      ],
      pyqExampleId: "006b3687-d257-44de-888b-65a78eb2aa91",
      traps: [
        {
          title: "Treating 'below' as 'just below'",
          body:
            "'L is below O' allows any lower place; 'L is just below O' allows only the place right under O. Mixing them throws away cases you needed, or keeps ones you should drop.",
        },
        {
          title: "Counting places instead of the boxes between",
          body:
            "Three boxes between X and Y means their places differ by 4, not 3. X in place 6 and Y in place 2 have boxes 3, 4 and 5 between them.",
        },
      ],
    },
  ],
};
