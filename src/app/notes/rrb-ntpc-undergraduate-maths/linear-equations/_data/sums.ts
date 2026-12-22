import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_LE_SUMS_NOTE: SubtopicNote = {
  subtopicName: "Age Sums and Differences",
  title: "Age Sums and Differences",
  oneLineDefinition:
    "When two ages are given at one moment through a sum, a difference, or one age written from the other, a single halving or a single equation gives both ages.",
  whyItMatters:
    "Nine questions in the bank, all EASY, and they are the quickest marks in the chapter. Four give a sum and a difference, so each age is a half; the other five need one short equation or one ratio share. The one new fact is how a sum of two ages moves with time: both people get older, so the sum grows by two years every year.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruless-halves",
      name: "Sum and difference: add, then halve",
      intuition:
        "If two ages add to S and differ by D, the elder is the younger plus D. Take D off the sum and what is left is twice the younger age; add D to the sum and you have twice the elder age.",
      definition:
        "- Elder \\(= \\frac{S + D}{2}\\), younger \\(= \\frac{S - D}{2}\\).\n" +
        "- \"A is 3 years older than B\" is a difference, D = 3. \"Together they are 27\" is a sum, S = 27.\n" +
        "- **Check:** the two ages must add to S and differ by D. It takes two seconds.\n" +
        "- **When it breaks:** S and D must belong to the same moment. A difference stated for any time is fine (the gap never changes), but a sum stated for a later year must first be brought back to now.",
      formula: {
        label: "Two ages from a sum and a difference",
        latex: "\\text{elder} = \\frac{S + D}{2} \\qquad \\text{younger} = \\frac{S - D}{2}",
        symbols: [
          { symbol: "S", meaning: "the sum of the two ages" },
          { symbol: "D", meaning: "the difference between them" },
        ],
      },
      authoredExample: {
        prompt: "A brother and sister have ages that add up to 41 years, and the brother is 7 years older. How old is the sister?",
        steps: [
          "Younger \\(= \\frac{41 - 7}{2} = 17\\).",
          "Check: the brother is 24, and \\(24 + 17 = 41\\).",
        ],
        answer: "17 years",
      },
      selfCheckExample: {
        prompt: "An aunt and her niece have ages that add up to 62 years and differ by 30 years. How old is the aunt?",
        steps: ["Elder \\(= \\frac{62 + 30}{2} = 46\\).", "Check: the niece is 16, and \\(46 - 16 = 30\\)."],
        answer: "46 years",
      },
      practiceSet: [
        { prompt: "Two cousins have ages that add up to 35 years and differ by 5 years. How old is the younger?", answer: "15 years" },
        {
          prompt: "A grandfather is 48 years older than his grandson, and their ages add up to 76 years. How old is the grandfather?",
          answer: "62 years",
          method: "\\((76 + 48) \\div 2\\).",
        },
        {
          prompt: "A teacher is 19 years older than her pupil, and together they are 45 years old. How old is the pupil?",
          answer: "13 years",
          method: "\\((45 - 19) \\div 2\\).",
        },
      ],
      pyqExampleId: "0312d066-391b-40f2-b989-f81a30b3c794",
      traps: [
        {
          title: "Halving the sum alone",
          body: "Half the sum is the average age, not either person's age. Add the difference before halving for the elder, and take it away for the younger.",
        },
        {
          title: "Giving the younger age when the elder is asked",
          body: "Both halves usually sit among the options. Read which person the stem asks about before you mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruless-linked",
      name: "One age written from the other",
      intuition:
        "When one age is described through the other, such as 5 more than twice B's age, write it with the other person's letter. If the second age is given, it is plain arithmetic; if a sum is given, it is one equation.",
      definition:
        "- Translate word by word: \"5 more than twice B\" is \\(2B + 5\\); \"6 less than three times x\" is \\(3x - 6\\).\n" +
        "- With a sum S and one age \\(mx + c\\), solve \\(x + (mx + c) = S\\).\n" +
        "- Answer the asked quantity: one age, the other age, or the gap between them.",
      formula: {
        label: "A sum with one age written from the other",
        latex: "x + (mx + c) = S \\;\\Rightarrow\\; x = \\frac{S - c}{m + 1}",
        symbols: [
          { symbol: "x", meaning: "the age the other is written from" },
          { symbol: "m, c", meaning: "the multiple and the years added (c is negative for \"less than\")" },
        ],
      },
      authoredExample: {
        prompt: "A man's age is 6 years less than three times his daughter's age, and together they are 54 years old. How old is the man?",
        steps: [
          "Let the daughter be x, so the man is \\(3x - 6\\).",
          "\\(x + 3x - 6 = 54\\), so \\(4x = 60\\) and \\(x = 15\\).",
          "The man is \\(3 \\times 15 - 6 = 39\\). Check: \\(39 + 15 = 54\\).",
        ],
        answer: "39 years",
      },
      selfCheckExample: {
        prompt: "A girl is 12 years old, and her uncle's age is 4 years more than three times hers. By how many years is the uncle older than the girl?",
        steps: ["The uncle is \\(3 \\times 12 + 4 = 40\\).", "The gap is \\(40 - 12 = 28\\) years."],
        answer: "28 years",
      },
      practiceSet: [
        { prompt: "Asha's age is 3 years more than twice her brother's age. Her brother is 9. How old is Asha?", answer: "21 years" },
        {
          prompt: "One sister's age is 2 years less than twice the other's, and their ages add up to 37 years. How old is the elder sister?",
          answer: "24 years",
          method: "\\(x + 2x - 2 = 37\\), so \\(x = 13\\).",
        },
      ],
      pyqExampleId: "d83b450d-9328-43cb-a96b-ad30be0ecaa1",
      traps: [
        {
          title: "Putting a bracket where there is none",
          body: "\"3 years younger than twice the other\" is \\(2x - 3\\), not \\(2(x - 3) = 2x - 6\\). The doubling comes first, then the 3 years are taken off.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruless-shift",
      name: "A sum stated for another year",
      intuition:
        "In n years each of two people is n years older, so their sum is 2n years bigger. Move a stated sum back to the present first, and the question becomes a plain sum with one more fact.",
      definition:
        "- For two people: sum after n years = sum now + 2n, and sum n years ago = sum now − 2n. For three people the change is 3n.\n" +
        "- Then use the present sum with the other fact: halve with a difference, write one age from the other, or share it by a ratio.\n" +
        "- **Ratio share:** if the present ages are in the ratio a : b, the first age is \\(\\frac{a}{a + b}\\) of the present sum.\n" +
        "- **Fast route:** with a ratio a : b, the present sum is a multiple of \\(a + b\\). Use that to screen the options.\n" +
        "- **When it breaks:** the ratio must belong to the moment whose sum you share. A ratio of present ages splits the present sum, never the future one.",
      formula: {
        label: "A sum of ages over time",
        latex: "\\text{sum after } n \\text{ years} = \\text{sum now} + kn \\qquad \\text{share} = \\frac{a}{a + b} \\times \\text{sum}",
        symbols: [
          { symbol: "k", meaning: "the number of people in the sum" },
          { symbol: "a : b", meaning: "the ratio of the two ages at that moment" },
        ],
      },
      authoredExample: {
        prompt: "The present ages of X and Y are in the ratio 3 : 4. In 5 years the sum of their ages will be 59 years. Find Y's present age.",
        steps: [
          "The sum now is \\(59 - 2 \\times 5 = 49\\).",
          "Y's share is \\(\\frac{4}{7} \\times 49 = 28\\).",
          "Check: X is 21; in 5 years \\(26 + 33 = 59\\).",
        ],
        answer: "28 years",
      },
      selfCheckExample: {
        prompt: "A boy is 4 years older than his sister. In 3 years their ages will add up to 32 years. How old is the sister now?",
        steps: [
          "The sum now is \\(32 - 6 = 26\\).",
          "Sister \\(= \\frac{26 - 4}{2} = 11\\). Check: the boy is 15, and in 3 years \\(14 + 18 = 32\\).",
        ],
        answer: "11 years",
      },
      practiceSet: [
        { prompt: "The ages of a father and his two sons add up to 70 years now. What will they add up to in 6 years?", answer: "88 years", method: "\\(70 + 3 \\times 6\\)." },
        {
          prompt: "Two friends' ages are in the ratio 5 : 6 now, and four years ago they added up to 47 years. How old is the elder friend now?",
          answer: "30 years",
          method: "Sum now \\(= 47 + 8 = 55\\); \\(\\frac{6}{11} \\times 55\\).",
        },
        {
          prompt: "A woman's age is 3 years more than twice her son's age. In 5 years their ages will add up to 52 years. How old is the son now?",
          answer: "13 years",
          method: "Sum now \\(= 42\\), so \\(3s + 3 = 42\\).",
        },
      ],
      pyqExampleId: "e8ad0792-603e-4fda-8a35-7a60f79d647a",
      traps: [
        {
          title: "Adding n once instead of 2n",
          body: "In n years each of two people ages n years, so their sum grows by 2n. Adding only n leaves the present sum wrong by n years.",
        },
        {
          title: "Sharing a future sum by a present ratio",
          body: "A ratio of present ages splits the present sum. Bring a sum stated for a later year back to now before you share it.",
        },
      ],
    },
  ],
};
