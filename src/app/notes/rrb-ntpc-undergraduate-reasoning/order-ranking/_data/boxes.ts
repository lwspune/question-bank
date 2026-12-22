import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_ROR_BOXES_NOTE: SubtopicNote = {
  subtopicName: "Box Stacking",
  title: "Box Stacking",
  oneLineDefinition:
    "Six or seven boxes kept one over the other, placed level by level from clues about how many boxes lie above, below or between them.",
  whyItMatters:
    "68 questions in the bank, the largest group in the chapter: 58 MODERATE and 10 EASY, with seven boxes in 62 of them and six in the rest. 19 are settled by turning the counting clues into place numbers, 30 also need a pair kept one immediately above the other, and 19 need an order chain or a test of two places. A stack is a row stood on its end, so the seating tools carry straight over.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurorbx-number",
      name: "Turning stack clues into place numbers",
      intuition:
        "Number the places before you read the clues: 1 at the top or 1 at the bottom, whichever the first clue talks about. Then every clue is a number. Most clues of this kind give a count of boxes on one side, and a count always lands on one place.",
      definition:
        "- **Pick one numbering and keep it.** Some stems speak of the top and some of the bottom. Mixing the two in one puzzle is the commonest slip.\n" +
        "- **\"Only \\(k\\) boxes are kept above X\"** puts X in place \\(k + 1\\) from the top. **\"Only \\(k\\) below\"** puts X in place \\(k + 1\\) from the bottom.\n" +
        "- **\"No box is kept above X\"** puts X at the top. **\"Only Y is kept above X\"** puts Y at the top and X second.\n" +
        "- **\"Only \\(m\\) boxes are kept between X and Y\"** puts them \\(m + 1\\) places apart. With X placed, try both sides: one side usually falls off the stack (place 0 or place 8 in a stack of 7).\n" +
        "- **\"Second above M\"** is two places higher than M, with one box between.\n" +
        "- **Before and after:** in a stack, read \"before\" as above and \"after\" as below. If that reading breaks a clue, try the other.",
      formula: {
        label: "Places in a stack",
        latex: "\\text{from bottom} = n - (\\text{from top}) + 1 \\qquad m \\text{ boxes between: } m + 1 \\text{ places apart}",
        symbols: [
          { symbol: "n", meaning: "number of boxes in the stack" },
          { symbol: "m", meaning: "number of boxes between two named boxes" },
        ],
      },
      authoredExample: {
        prompt:
          "Seven boxes P, Q, R, S, T, U and V are kept one over the other. Only two boxes are kept above R. Only two boxes are kept between R and T. No box is kept below V. Only one box is kept between T and P. U is kept immediately below S. How many boxes are kept between U and Q?",
        steps: [
          "Number the places 1 (top) to 7 (bottom). Two boxes above R: R is in place 3.",
          "Two boxes between R and T: T is in place 6 (place 0 does not exist). V is at the bottom, place 7.",
          "One box between T and P: P is in place 4 (place 8 does not exist).",
          "Places 1, 2 and 5 are left. S with U immediately below it needs two places one over the other: 1 and 2. Q takes place 5.",
          "Stack from the top: S, U, R, P, Q, T, V. Between U (2) and Q (5) are R and P.",
        ],
        answer: "Two",
      },
      selfCheckExample: {
        prompt:
          "Six boxes A, B, C, D, E and F are kept one over the other. C is kept second from the top. Only one box is kept below E. Only one box is kept between E and A. No box is kept below F. D is kept above B. Which box is kept immediately above A?",
        steps: [
          "Number the places 1 (bottom) to 6 (top). C, second from the top, is in place 5. E is in place 2, and F at the bottom, place 1.",
          "One box between E and A: A is in place 4 (place 0 does not exist).",
          "Places 3 and 6 are left, with D above B: B is 3 and D is 6.",
          "Stack from the bottom: F, E, B, A, C, D. Immediately above A is C.",
        ],
        answer: "C",
      },
      practiceSet: [
        { prompt: "In a stack of 7 boxes, only four boxes are kept above K. Counting from the top, which place is K in?", answer: "5th" },
        { prompt: "In a stack of 7 boxes, M is third from the top. Which place is it from the bottom?", answer: "5th", method: "\\(7 - 3 + 1 = 5\\)." },
        { prompt: "In a stack of 6 boxes, only G is kept above H. Which places, counted from the top, do G and H take?", answer: "G 1st and H 2nd" },
        {
          prompt: "In a stack of 7 boxes numbered 1 at the bottom, R is in place 6 and only two boxes are kept between R and S. Which place is S in?",
          answer: "Place 3",
          method: "Place 9 does not exist, so \\(6 - 3 = 3\\).",
        },
      ],
      pyqExampleId: "0f0b45be-8e55-4703-a5dc-fa0c30f74604",
      traps: [
        {
          title: "Switching from top numbering to bottom numbering halfway",
          body:
            "If you start with 1 at the top, \"second from the bottom\" in a stack of 7 is place 6, not place 2. Convert every clue into the numbering you chose.",
        },
        {
          title: "Putting X in place k when only k boxes are above it",
          body:
            "Three boxes above C fill places 1 to 3 from the top, so C is in place 4. The place is one more than the count.",
        },
        {
          title: "Reading second above as having two boxes between",
          body:
            "The box second above M is two places higher, so exactly one box sits between them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurorbx-pairs",
      name: "Pairs and blocks in the free places",
      intuition:
        "After the counting clues, three or four places are left. A pair such as \"G is kept immediately above E\" needs two free places one directly over the other, and usually only one such pair of places is free.",
      definition:
        "- **\"G is kept immediately above E\"** names the higher box first: G, then E directly under it.\n" +
        "- **List the free places** after the anchors and look for two that touch. Seven places with three or four taken rarely leave more than one touching pair.\n" +
        "- **\"Only W is kept between X and Y\"** is a block of three with W in the middle.\n" +
        "- **\"H is not kept immediately above or below J\"** rules out the two places next to J, and that settles the last two boxes.\n" +
        "- **Fast route:** when the pair's places are forced, the last one or two boxes take what is left. Answer as soon as the box the question asks about is placed.",
      authoredExample: {
        prompt:
          "Seven boxes A, B, C, D, E, F and G are kept one over the other. Only three boxes are kept below D. Only one box is kept above F. Only two boxes are kept between F and B. G is kept immediately above C. E is not kept immediately above D. Which box is kept immediately above D?",
        steps: [
          "Number the places 1 (top) to 7. Three boxes below D: D is in place 4. One box above F: F is in place 2.",
          "Two boxes between F and B: B is in place 5 (place \\(-1\\) does not exist).",
          "Free places: 1, 3, 6, 7. G directly above C needs two touching places: only 6 and 7.",
          "A and E take 1 and 3. E is not immediately above D (place 3), so E is in place 1 and A in place 3.",
          "Stack from the top: E, F, A, D, B, G, C.",
        ],
        answer: "A",
      },
      selfCheckExample: {
        prompt:
          "Six boxes L, M, N, O, P and Q are kept one over the other. Q is kept at the top. Only two boxes are kept below N. L is kept immediately above N. M is kept immediately below O. Which box is kept at the bottom?",
        steps: [
          "Number the places 1 (top) to 6. Q is 1, N is 4 and L is 3.",
          "Free places: 2, 5, 6. O with M directly under it needs two touching places: 5 and 6. P takes place 2.",
          "Stack from the top: Q, P, L, N, O, M.",
        ],
        answer: "M",
      },
      practiceSet: [
        { prompt: "In a stack of 7 numbered from the top, places 1, 3, 4 and 7 are taken. Which two free places can hold a box kept immediately above another?", answer: "Places 5 and 6" },
        { prompt: "U is kept immediately above V, and V is in place 4 counted from the top. Which place is U in?", answer: "Place 3 from the top" },
        { prompt: "In a stack, X is at the top and only W is kept between X and Y. Which places, from the top, do W and Y take?", answer: "W 2nd and Y 3rd" },
        { prompt: "In a stack of 7, J is in place 6 from the top and H is not kept immediately above or below J. Which places are ruled out for H?", answer: "Places 5 and 7" },
      ],
      pyqExampleId: "43940aab-f19a-48ea-b12e-6ef455495b23",
      traps: [
        {
          title: "Putting the pair upside down",
          body:
            "\"G is kept immediately above E\" puts G on top of E. If you number from the bottom, G takes the higher number.",
        },
        {
          title: "Using a not-immediately clue to rule out only one place",
          body:
            "\"H is not kept immediately above or below J\" rules out both places next to J. \"Not immediately above\" alone rules out just the place directly over J.",
        },
        {
          title: "Placing the pair before the counting clues",
          body:
            "A pair has many possible places at the start. Place every counting clue first, then the pair has to go in the one touching gap left.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurorbx-chain",
      name: "Order chains and testing two places",
      intuition:
        "\"E is kept below A but above D\" gives an order, not places. Hold it back: once the other clues have placed four boxes, three places are left, and the chain fills them from the top down. A gap clue with room on both sides is tested the same way: try each place, and one runs into a taken place.",
      definition:
        "- **Order chain:** \"E is kept at some place below A but above D\" means A, then E, then D from the top, with any boxes between. When three places remain for them, the highest gets A.\n" +
        "- **Somewhere is not immediately:** a chain allows gaps.\n" +
        "- **Two places:** when a gap clue leaves room on both sides, write both. Push each with the next clue until one fails: a box sent onto a taken place, past the top or below the bottom, or a pair with no touching places.\n" +
        "- **Speed move:** if both cases give the same answer to the question, stop and mark it.",
      authoredExample: {
        prompt:
          "Seven boxes J, K, L, M, N, O and P are kept one over the other. No box is kept above N. Only two boxes are kept above K. Only one box is kept between K and O. M is kept immediately below K. J is kept at some place below L but above P. How many boxes are kept between L and J?",
        steps: [
          "Number the places 1 (top) to 7. N is in place 1 and K in place 3. M, directly under K, is in place 4.",
          "One box between K and O: O is in place 1 or 5. Place 1 is N's, so O is in place 5.",
          "Places 2, 6 and 7 are left for L, J and P in that order: L 2, J 6, P 7.",
          "Stack from the top: N, L, K, M, O, J, P. Between L (2) and J (6) are K, M and O.",
        ],
        answer: "Three",
      },
      selfCheckExample: {
        prompt:
          "Six boxes A, B, C, D, E and F are kept one over the other. Only one box is kept below B. Only two boxes are kept between B and D. C is kept at some place above E but below F. A is kept immediately above D. How many boxes are kept between C and A?",
        steps: [
          "Number the places 1 (bottom) to 6. B is in place 2, and D, three places away, in place 5. A is in place 6.",
          "Places 1, 3 and 4 are left for E, C and F from the bottom up: E 1, C 3, F 4.",
          "Stack from the bottom: E, B, C, F, D, A. Between C (3) and A (6) are F and D.",
        ],
        answer: "Two",
      },
      practiceSet: [
        { prompt: "In a stack, the free places counted from the top are 2, 5 and 7. P is kept above Q, and Q above R. Which box takes place 5?", answer: "Q" },
        { prompt: "In a stack of 7 numbered from the top, X is in place 2 and only three boxes are kept between X and Y. Which place is Y in?", answer: "Place 6" },
        { prompt: "In a stack of 7 numbered from the bottom, Z is in place 4 and only one box is kept between Z and W. Which two places could W be in?", answer: "Place 2 or place 6" },
        { prompt: "In a stack, F is kept at some place below G. Must F be directly under G?", answer: "No, it can be any place below G" },
      ],
      pyqExampleId: "d748883b-1a5b-41d8-ac0a-64b359115493",
      traps: [
        {
          title: "Filling the chain from the wrong end",
          body:
            "\"E below A but above D\" puts A highest. If you number from the bottom, A gets the largest free number, not the smallest.",
        },
        {
          title: "Placing a chain too early",
          body:
            "A chain placed in the first minute has many fits and invites a wrong guess. Place every fixed clue first; the chain then has exactly three places to fill.",
        },
        {
          title: "Dropping a case without a clue that kills it",
          body:
            "Reject a place only when a clue truly fails there (a taken place, a box off the stack). A case that merely looks unlikely may be the one the key uses.",
        },
      ],
    },
  ],
};
