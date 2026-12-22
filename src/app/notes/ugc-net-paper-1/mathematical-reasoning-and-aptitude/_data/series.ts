import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_MR_SERIES_NOTE: SubtopicNote = {
  subtopicName: "Series and coding",
  title: "Series and coding",
  oneLineDefinition:
    "A series follows a rule found by taking differences or trying powers, and a code follows a rule found by setting a word against its code letter by letter.",
  whyItMatters:
    "38 questions, the biggest page of the chapter, from all 20 shifts. Fifteen are number series: the next or missing term, the one wrong term, or which listed numbers occur. Four are letter or letter-number series. Fifteen code a word by shifting its letters, by opposite letters or by adding letter positions, often as a match-the-list. Four decode sentences through the words they share.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ugnmrse-differences",
      name: "Number series by differences",
      intuition:
        "Write the gaps between the terms under the series. If the gaps follow a simple rule, so does the series, and the next gap gives the next term.",
      definition:
        "- **First differences** constant: add the same number each time. If the differences themselves rise steadily, take differences again.\n" +
        "- **Alternating rules:** two operations in turn (halve, then triple), or a sign that flips (+1, −2, +3, −4). Look at the odd and even places separately.\n" +
        "- **Multiply and add:** each term may be the one before times 2 plus 1, or a similar step. Try this when the terms roughly double.\n" +
        "- **Fractions:** numerators and denominators can run as two separate series.\n" +
        "- **The wrong term:** find the rule from most of the terms; the one that breaks it is wrong. Check that the corrected term also leads to the term after it.\n" +
        "- **Which numbers occur:** extend the series past the largest option, or find the rule for the \\(n\\)th term.",
      authoredExample: {
        prompt: "Find the missing term: 3, 8, 17, 30, ?, 68.",
        steps: [
          "Differences: 5, 9, 13. They rise by 4, so the next two are 17 and 21.",
          "Missing term \\(= 30 + 17 = 47\\).",
          "Check: \\(47 + 21 = 68\\), the last term.",
        ],
        answer: "47",
      },
      selfCheckExample: {
        prompt: "Find the wrong term: 2, 5, 11, 23, 48, 95.",
        steps: [
          "Each term is the one before times 2 plus 1: 2, 5, 11, 23, then 47.",
          "The series shows 48, and \\(47 \\times 2 + 1 = 95\\) fits the next term, so 48 is the wrong one.",
        ],
        answer: "48",
      },
      practiceSet: [
        { prompt: "Find the next term: 5, 9, 17, 33, ?", answer: "65", method: "Times 2, minus 1." },
        { prompt: "Find the next term: 80, 40, 120, 60, 180, ?", answer: "90", method: "Halve, then triple." },
        { prompt: "Find the missing term: \\(\\frac{1}{2}, \\frac{2}{3}, \\frac{3}{4}, ?, \\frac{5}{6}\\)", answer: "\\(\\frac{4}{5}\\)" },
        { prompt: "Which of 41, 43 and 45 occurs in the series 3, 7, 11, 15, ...?", answer: "43", method: "The terms are 3 more than a multiple of 4." },
      ],
      pyqExampleId: "1797608b-b1cb-4ab5-90ca-1cc5a7634ce5",
      traps: [
        {
          title: "Stopping at the first differences",
          body:
            "If the first differences are not constant, take their differences too before guessing. Many papers' series rise by a steady second difference.",
        },
        {
          title: "Blaming the wrong neighbour",
          body:
            "A single wrong term spoils two gaps: the one before it and the one after it. The term to change is the one between the two odd gaps.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnmrse-powers",
      name: "Series built on squares, cubes and powers",
      intuition:
        "When the terms sit close to 1, 8, 27, 64, 125 or to 1, 4, 9, 16, 25, the series is usually those powers with something added or taken away.",
      definition:
        "- **Know the squares to 30 and the cubes to 12.** They are what you recognise.\n" +
        "- **Write \\(n = 1, 2, 3, \\dots\\) under the terms** and compare each term with \\(n^2\\) and \\(n^3\\).\n" +
        "- **Forms the papers use:** \\(n^2 + n\\), \\(n^2(n+1)\\), \\(n^3 - 1\\), \\(n^3 + n\\), \\(n^n - 1\\).\n" +
        "- **Differences that are squares:** 9, 25, 49, 121 are the squares of the primes 3, 5, 7, 11, so the rule lives in the differences.\n" +
        "- Test a rule on every given term, not only the first two.",
      formula: {
        label: "Common power forms",
        latex: "n^2 + n,\\quad n^2(n+1),\\quad n^3 - 1,\\quad n^3 + n,\\quad n^n - 1",
      },
      authoredExample: {
        prompt: "Find the next term: 2, 9, 28, 65, 126, ?",
        steps: [
          "Each term is one more than a cube: \\(1 + 1, 8 + 1, 27 + 1, 64 + 1, 125 + 1\\).",
          "The next term is \\(6^3 + 1 = 217\\).",
        ],
        answer: "217",
      },
      selfCheckExample: {
        prompt: "Which of 99, 110 and 143 occur in the series 0, 3, 8, 15, 24, ...?",
        steps: [
          "The terms are \\(n^2 - 1\\): \\(1 - 1, 4 - 1, 9 - 1, 16 - 1, 25 - 1\\).",
          "\\(99 = 10^2 - 1\\) and \\(143 = 12^2 - 1\\) occur; 110 does not, since \\(11^2 - 1 = 120\\).",
        ],
        answer: "99 and 143",
      },
      practiceSet: [
        { prompt: "Find the next term: 1, 4, 27, 256, ?", answer: "3125", method: "\\(n^n\\)." },
        { prompt: "Find the next term: 0, 6, 24, 60, 120, ?", answer: "210", method: "\\(n^3 - n\\)." },
        { prompt: "Find the next term: 2, 6, 12, 20, 30, ?", answer: "42", method: "\\(n^2 + n\\)." },
        { prompt: "Find the missing term: 1, 8, 27, ?, 125", answer: "64" },
      ],
      pyqExampleId: "dd7d3005-b0e3-4f51-9924-7c5564b25a28",
      traps: [
        {
          title: "Picking an option one away from a term",
          body:
            "In the series \\(n^2 + 1\\) (2, 5, 10, 17, 26, 37, 50), the options often include 49 or 51 next to the true term 50. Work the exact term out.",
        },
        {
          title: "Trusting a rule that fits only two terms",
          body:
            "2, 6, 12 fits both \\(n^2 + n\\) and \"times 3, then times 2\", but only \\(n^2 + n\\) gives the next term, 20. Test every term.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnmrse-letters",
      name: "Letter and letter-number series",
      intuition:
        "Break each term into its parts. Each part, a leading number, a letter or a trailing number, makes its own simple series.",
      definition:
        "- **Letter positions:** A = 1, B = 2, ..., Z = 26. Counting past Z wraps round to A.\n" +
        "- **Terms like 2A11:** treat the leading number, the letter and the trailing number as three series with three rules.\n" +
        "- **Groups of letters like ABCDE:** take letters 1, 3 and 5 as one run and letters 2 and 4 as another when one rule does not fit.\n" +
        "- **Blanks in a repeating string:** find the block that repeats, then check the whole string with the blanks filled.",
      authoredExample: {
        prompt: "Find the next term: 3B4, 6E8, 12H12, 24K16, ?",
        steps: [
          "Leading numbers: 3, 6, 12, 24 double, so the next is 48.",
          "Letters: B, E, H, K move 3 places, so the next is N.",
          "Trailing numbers: 4, 8, 12, 16 rise by 4, so the next is 20.",
        ],
        answer: "48N20",
      },
      selfCheckExample: {
        prompt: "Find the next group: BCD, FGH, JKL, ?",
        steps: [
          "Each group is three letters in a row.",
          "The first letters B, F, J move 4 places, so the next group starts at N.",
        ],
        answer: "NOP",
      },
      practiceSet: [
        { prompt: "Find the next letter: A, C, F, J, O, ?", answer: "U", method: "Steps of 2, 3, 4, 5, then 6." },
        { prompt: "Find the next letter: Z, X, V, T, ?", answer: "R" },
        { prompt: "Find the next term: 1A, 4C, 9E, 16G, ?", answer: "25I" },
        { prompt: "Find the next pair: AZ, BY, CX, ?", answer: "DW" },
      ],
      pyqExampleId: "04d72e40-275e-48f0-9d60-e45d7b8f0462",
      traps: [
        {
          title: "Reading a mixed term as one code",
          body:
            "In terms like 3B4, 6E8 the number in front, the letter and the number behind each move by their own rule. Solve the three series separately.",
        },
        {
          title: "Counting the starting letter",
          body:
            "Three places after A is D (B, C, D), not C. Count the steps, not the letters you touch.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnmrse-coding",
      name: "Letter coding: shifts, opposites and letter sums",
      intuition:
        "Write the word above its code and note how far each letter moved. The steps, read along the word, are the rule; apply the same steps to the new word.",
      definition:
        "- **Shifts:** every letter may move the same number of places, or the steps may alternate (+3, −3, +3, ...) or grow (+1, +2, +3, ...).\n" +
        "- **Opposite letters:** A and Z, B and Y, and so on; their positions add to 27. Some codes take the opposite letter and then shift it.\n" +
        "- **Letter sums:** a number code is often the sum of the letter positions. The rule must give every example the question shows.\n" +
        "- **Match-the-list codes:** work out one word in full and strike out the options that disagree; one or two words usually settle it.\n" +
        "- **Wrap round:** after Z comes A, and before A comes Z.",
      formula: {
        label: "Opposite letters and word values",
        latex: "\\text{opposite position} = 27 - \\text{position} \\qquad \\text{word value} = \\sum \\text{letter positions}",
      },
      authoredExample: {
        prompt: "If PAINT is coded as SXLKW, how is BRICK coded?",
        steps: [
          "P to S is +3, A to X is −3 (wrapping back past A), I to L is +3, N to K is −3, T to W is +3.",
          "The steps alternate +3 and −3. Apply them to BRICK: B + 3 = E, R − 3 = O, I + 3 = L.",
          "C − 3 wraps back past A: B, A, Z. Then K + 3 = N.",
        ],
        answer: "EOLZN",
      },
      selfCheckExample: {
        prompt: "If BAG is coded as 10 and DOG as 26, what is the code for MILK?",
        steps: [
          "BAG: \\(2 + 1 + 7 = 10\\). DOG: \\(4 + 15 + 7 = 26\\). Both are letter sums.",
          "MILK: \\(13 + 9 + 12 + 11 = 45\\).",
        ],
        answer: "45",
      },
      practiceSet: [
        { prompt: "Each letter is replaced by its opposite (A by Z, B by Y, and so on). What is the code for GOLD?", answer: "TLOW" },
        { prompt: "If CAT is coded as DBU, what is the code for DOG?", answer: "EPH" },
        { prompt: "If a word is coded by adding its letter positions, what is the code for FACE?", answer: "15" },
        { prompt: "If MOON is coded as NNPM, what is the code for STAR?", answer: "TSBQ", method: "+1, −1, +1, −1." },
      ],
      pyqExampleId: "77aa00e7-3ff3-46c1-bbdc-427e699262a7",
      traps: [
        {
          title: "Assuming one fixed shift",
          body:
            "Check every letter, not just the first. The step may alternate or grow along the word, and a code built on a fixed shift then fails at the second letter.",
        },
        {
          title: "Not wrapping round the alphabet",
          body:
            "Y + 3 is B, and B − 3 is Y. A letter that seems to fall off the end of the alphabet comes back in at the other end.",
        },
        {
          title: "Testing a number rule on one example",
          body:
            "When two coded words are given, the rule must produce both numbers. A rule that fits only one is a coincidence.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnmrse-sentences",
      name: "Sentence codes: shared words, shared codes",
      intuition:
        "A word that appears in two sentences takes the code that appears in both codes. Fix one word at a time and cross its code off everywhere.",
      definition:
        "- **Two sentences sharing one word:** their single common code is that word's code.\n" +
        "- **Two sentences sharing two words:** they share two codes; a third sentence decides which is which.\n" +
        "- **Cross off as you go:** once a word is fixed, remove its code from every sentence. The last code left in a sentence belongs to its last word.\n" +
        "- The codes are shuffled: their order does not follow the order of the words.",
      authoredExample: {
        prompt:
          "\"red apple sweet\" is \"ka pi lo\", \"green apple sour\" is \"mu pi ta\", \"red rose sweet\" is \"lo ka ne\" and \"sour lemon\" is \"ta zi\". Find the codes for apple, rose and lemon.",
        steps: [
          "Sentences 1 and 2 share only \"apple\" and only the code pi, so apple = pi.",
          "Sentences 1 and 3 share \"red\" and \"sweet\" and the codes ka and lo, so the code left in sentence 3, ne, is rose.",
          "Sentences 2 and 4 share \"sour\" and the code ta, so lemon is the other code in sentence 4, zi.",
        ],
        answer: "apple = pi, rose = ne, lemon = zi",
      },
      selfCheckExample: {
        prompt:
          "\"tall boys run\" is \"xo pa ri\", \"boys play cricket\" is \"ri lu ma\" and \"tall trees\" is \"pa te\". What is the code for \"run\"?",
        steps: [
          "Sentences 1 and 2 share \"boys\" and ri: boys = ri.",
          "Sentences 1 and 3 share \"tall\" and pa: tall = pa.",
          "The code left in sentence 1 is xo.",
        ],
        answer: "xo",
      },
      practiceSet: [
        { prompt: "\"big dog\" is \"na ko\" and \"big cat\" is \"na su\". What is the code for dog?", answer: "ko" },
        { prompt: "\"sun is hot\" is \"al be ce\" and \"is it hot\" is \"be ce du\". What is the code for sun?", answer: "al" },
        { prompt: "\"sun is hot\" is \"al be ce\" and \"is it hot\" is \"be ce du\". What is the code for it?", answer: "du" },
        { prompt: "\"pen is red\" is \"ka lo mi\", \"red ink\" is \"mi zo\" and \"pen ink\" is \"ka zo\". What is the code for is?", answer: "lo", method: "red = mi, ink = zo, pen = ka." },
      ],
      pyqExampleId: "efa0e6f7-14a2-4efb-a1cf-7c67aff8ae0d",
      traps: [
        {
          title: "Matching by position",
          body:
            "The first word does not take the first code. The codes are shuffled, so only shared words and shared codes tell you anything.",
        },
        {
          title: "Fixing a word from two sentences that share two words",
          body:
            "Two shared words give two shared codes, and either could be either. Bring in a sentence that has one of the words without the other.",
        },
      ],
    },
  ],
};
