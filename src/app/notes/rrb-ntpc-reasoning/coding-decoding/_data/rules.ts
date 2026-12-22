import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RCD_RULES_NOTE: SubtopicNote = {
  subtopicName: "Letter Shifts and Position Sums",
  title: "Letter Shifts and Position Sums",
  oneLineDefinition:
    "Some codes follow a rule on the alphabet: each letter moves a set number of places, or the whole word becomes one number made by adding the letters' positions.",
  whyItMatters:
    "Only four questions in the bank: two letter-shift codes and two codes made by adding alphabet positions. Two of the four are MODERATE, the only MODERATE rows in this chapter. They take longer than a matching code, so know the alphabet positions well enough that you never count on your fingers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrcdru-positions",
      name: "Alphabet positions, forward and backward",
      intuition:
        "Every rule code is arithmetic on letter positions: A is 1, B is 2, up to Z at 26. Counting from the other end, Z is 1 and A is 26. A student who knows these by heart turns a letter code into a few quick sums.",
      definition:
        "- **Forward position:** A = 1, B = 2, ... Z = 26.\n" +
        "- **Anchor letters (EJOTY):** E = 5, J = 10, O = 15, T = 20, Y = 25. Count one or two steps from the nearest anchor: R is two before T, so 18.\n" +
        "- **Reverse position:** Z = 1, Y = 2, ... A = 26. A letter's reverse position is 27 minus its forward position.\n" +
        "- **Opposite letters** are pairs whose forward positions add to 27: A and Z, B and Y, G and T, M and N.\n" +
        "- **Wrapping round:** after Z comes A again. A position above 26 is brought back by taking away 26; a position of 0 or less is brought back by adding 26.",
      formula: {
        label: "Reverse position and wrapping",
        latex: "\\text{reverse} = 27 - n \\qquad \\text{past Z: } n + k - 26",
        symbols: [
          { symbol: "\\(n\\)", meaning: "the letter's forward position, A = 1 to Z = 26" },
          { symbol: "\\(k\\)", meaning: "the number of places the letter moves forward" },
        ],
      },
      authoredExample: {
        prompt: "Find the forward position of R, its reverse position, and the letter that is 4 places after X.",
        steps: [
          "T is 20, so R, two letters before it, is 18.",
          "Reverse position: \\(27 - 18 = 9\\), which is the forward position of I, the letter opposite R.",
          "X is 24, and \\(24 + 4 = 28\\). That is past Z, so \\(28 - 26 = 2\\), which is B.",
        ],
        answer: "18, 9, and B",
      },
      selfCheckExample: {
        prompt: "Find the forward position of M, its reverse position, and the letter that is 3 places before C.",
        steps: [
          "O is 15, so M, two before it, is 13. Reverse: \\(27 - 13 = 14\\).",
          "C is 3, and \\(3 - 3 = 0\\). Add 26 to get 26, which is Z.",
        ],
        answer: "13, 14, and Z",
      },
      practiceSet: [
        { prompt: "What is the forward position of the letter P?", answer: "16", method: "One after O, which is 15." },
        { prompt: "Which letter is opposite to G, so that their positions add to 27?", answer: "T", method: "\\(27 - 7 = 20\\), and 20 is T." },
        { prompt: "Which letter is 5 places after W?", answer: "B", method: "\\(23 + 5 = 28\\), and \\(28 - 26 = 2\\)." },
        { prompt: "What is the reverse position of the letter D?", answer: "23", method: "\\(27 - 4 = 23\\)." },
      ],
      tricks: [
        {
          title: "Count from the nearest EJOTY letter",
          body:
            "E, J, O, T, Y sit at 5, 10, 15, 20, 25, so no letter is more than two steps from one of them. W is two before Y, so 25 minus 2, which is 23.",
        },
      ],
      traps: [
        {
          title: "Off by one on reverse positions",
          body:
            "The reverse position is 27 minus the forward one, not 26 minus it. A check: A must come out as 26, and \\(27 - 1 = 26\\), while \\(26 - 1 = 25\\) is wrong.",
        },
        {
          title: "Wrapping round by the wrong amount",
          body:
            "The alphabet has 26 letters, so a position past Z loses exactly 26. Y moved 4 places forward is \\(25 + 4 - 26 = 3\\), which is C.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrcdru-shifts",
      name: "Shift codes: find the move for each letter",
      intuition:
        "In a shift code each letter moves along the alphabet. The move can be the same for every letter, grow along the word, or change sign. Write the gap under each letter of the example, then test that pattern on the second example before you use it.",
      definition:
        "- Put the word above its code and write the gap for each letter: forward is plus, backward is minus.\n" +
        "- Read the gaps as a pattern: all the same, growing by a fixed step (+1, +3, +5, +7), or a mix of signs (+2, \\(-1\\), +2, \\(-1\\)).\n" +
        "- Check the pattern on the second example pair. Both RRB rows of this kind print two pairs, so the check is always there.\n" +
        "- Apply the same gaps, letter by letter, to the asked word, wrapping round past Z or before A.",
      authoredExample: {
        prompt:
          "CARE is related to DDWL in a certain way based on the English alphabetical order. In the same way, BUSY is related to CXXF. To which of the following is MOTH related, following the same logic?",
        options: ["NRXO", "NRYO", "ORYN", "NSYO"],
        steps: [
          "C to D is +1, A to D is +3, R to W is +5, E to L is +7.",
          "Check on BUSY: B +1 = C, U +3 = X, S +5 = X, Y +7 = F (\\(25 + 7 - 26 = 6\\)). The rule holds.",
          "MOTH: M +1 = N, O +3 = R, T +5 = Y, H +7 = O.",
        ],
        answer: "(B) NRYO",
      },
      selfCheckExample: {
        prompt:
          "GOLD is related to FQIH in a certain way based on the English alphabetical order. To which word is PINE related, following the same logic?",
        steps: [
          "G to F is \\(-1\\), O to Q is +2, L to I is \\(-3\\), D to H is +4.",
          "PINE: P \\(-1\\) = O, I +2 = K, N \\(-3\\) = K, E +4 = I.",
        ],
        answer: "OKKI",
      },
      practiceSet: [
        { prompt: "In a code, each letter of a word moves 3 places forward. What is the code of BEAD?", answer: "EHDG" },
        { prompt: "In a code, each letter of a word moves 2 places back. What is the code of CAMP?", answer: "AYKN", method: "A moved back 2 wraps round to Y." },
        { prompt: "In a code, the letters of a word move +1, +2, +3 and +4 in turn. What is the code of WORD?", answer: "XQUH" },
        { prompt: "In a certain code, LAMP is written as KZLO. How is SEND written in that code?", answer: "RDMC", method: "Every letter moves one place back." },
      ],
      pyqExampleId: "ddb7a008-4aa7-4705-b78a-2848bb76862d",
      traps: [
        {
          title: "Stopping after the first pair",
          body:
            "Two different rules can turn one word into its code by chance, so the second printed pair is there to settle it. Check every gap on that pair before you work out the answer.",
        },
        {
          title: "Counting a backward move as forward",
          body:
            "From E to L is +7, but from L to I is 3 places back. Write the sign with each gap; a pattern of mixed signs is lost the moment one backward move is read as forward.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrcdru-sums",
      name: "Codes that add the letters' positions",
      intuition:
        "Here the whole word becomes one number. Add the letters' positions first. Then compare that sum with the printed code: the code may be the sum itself, the sum with a fixed number added, the sum multiplied by a fixed number, or a sum of reverse positions.",
      definition:
        "- **Step 1:** add the forward positions of each example word.\n" +
        "- **Step 2:** compare each sum with its code. Look for the same difference (code = sum + k) or the same multiple (code = sum × k) in both examples.\n" +
        "- **Step 3:** if neither fits, try reverse positions. For a word of k letters, the reverse sum is 27k minus the forward sum, so a four-letter word's reverse sum is 108 minus its forward sum.\n" +
        "- **Step 4:** apply the rule that fits both examples to the asked word.",
      formula: {
        label: "Sum of reverse positions",
        latex: "\\text{reverse sum} = 27k - \\text{forward sum}",
        symbols: [{ symbol: "\\(k\\)", meaning: "the number of letters in the word" }],
      },
      authoredExample: {
        prompt:
          "In a certain code language, 'BIRD' is coded as '37' and 'FISH' is coded as '46'. What is the code for 'COAT'?",
        steps: [
          "BIRD: \\(2 + 9 + 18 + 4 = 33\\), and the code is \\(33 + 4 = 37\\).",
          "FISH: \\(6 + 9 + 19 + 8 = 42\\), and the code is \\(42 + 4 = 46\\). The rule is sum + 4.",
          "COAT: \\(3 + 15 + 1 + 20 = 39\\), so the code is \\(39 + 4 = 43\\).",
        ],
        answer: "43",
      },
      selfCheckExample: {
        prompt: "In a certain code language, 'ACE' is coded as '27' and 'BAD' is coded as '21'. What is the code for 'FIG'?",
        steps: [
          "ACE: \\(1 + 3 + 5 = 9\\) and \\(9 \\times 3 = 27\\). BAD: \\(2 + 1 + 4 = 7\\) and \\(7 \\times 3 = 21\\).",
          "FIG: \\(6 + 9 + 7 = 22\\), and \\(22 \\times 3 = 66\\).",
        ],
        answer: "66",
      },
      practiceSet: [
        { prompt: "In a code, a word's code is the sum of its letters' positions. What is the code for HELP?", answer: "41", method: "\\(8 + 5 + 12 + 16\\)." },
        {
          prompt: "In a code, a word's code is the sum of its letters' reverse positions (Z = 1, A = 26). What is the code for CAB?",
          answer: "75",
          method: "\\(27 \\times 3 - (3 + 1 + 2) = 81 - 6\\).",
        },
        { prompt: "In a certain code language, 'DOG' is coded as '26' and 'CAT' is coded as '24'. What is the code for 'PIG'?", answer: "32", method: "The code is the plain sum: \\(16 + 9 + 7\\)." },
        { prompt: "Use 108 minus the forward sum to find the sum of the reverse positions of the letters of WAVE.", answer: "57", method: "Forward sum \\(23 + 1 + 22 + 5 = 51\\), and \\(108 - 51 = 57\\)." },
      ],
      pyqExampleId: "44b2c24c-d2a3-4309-a759-09b07ee5c074",
      traps: [
        {
          title: "Settling on a rule that fits one example",
          body:
            "'ACE' coded '27' fits both 'sum × 3' and 'sum + 18'. Only a second word decides: with 'BAD' coded '21', the sum 7 times 3 fits and 7 plus 18 does not.",
        },
        {
          title: "Adding reverse positions one by one",
          body:
            "Turning every letter into 27 minus its position wastes time. Add the forward positions once and take the total from 27 times the number of letters.",
        },
      ],
    },
  ],
};
