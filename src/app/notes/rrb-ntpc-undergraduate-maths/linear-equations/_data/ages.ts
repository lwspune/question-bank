import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_LE_AGES_NOTE: SubtopicNote = {
  subtopicName: "Age Problems",
  title: "Age Problems",
  oneLineDefinition:
    "Age problems compare people at two moments: write each age now, shift every age by the same number of years, and turn the condition at the other moment into an equation.",
  whyItMatters:
    "Twenty-two questions in the bank, more than on any other page of this chapter: 19 EASY and 3 MODERATE. Nearly all of them compare ages now with ages some years ago or some years ahead, through \"times as old\" or a ratio. One fact speeds up every one of them: the gap between two people's ages never changes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruleag-gap",
      name: "The gap never changes",
      intuition:
        "Two people are always the same number of years apart. So at the moment one is k times as old as the other, the gap is k − 1 times the younger person's age, and the younger age at that moment is the gap divided by k − 1.",
      definition:
        "- Gap G = elder's age − younger's age, the same at every moment.\n" +
        "- At the moment the elder is k times the younger: younger \\(= \\frac{G}{k - 1}\\) and elder \\(= \\frac{kG}{k - 1}\\).\n" +
        "- Shift that age to the moment asked, adding or taking off the years.\n" +
        "- \"In how many years will A be twice B?\" At that time B's age equals the gap, so the wait is G minus B's present age.\n" +
        "- **When it breaks:** it needs the gap. If the stem gives a sum instead, share the sum; if it gives two \"times\" conditions and no gap, write two equations.",
      formula: {
        label: "The gap rule",
        latex: "\\text{younger at that moment} = \\frac{G}{k - 1} \\qquad \\text{elder} = \\frac{kG}{k - 1}",
        symbols: [
          { symbol: "G", meaning: "the gap between the two ages" },
          { symbol: "k", meaning: "how many times as old the elder is at that moment" },
        ],
      },
      authoredExample: {
        prompt: "A woman is 28 years older than her son. In 6 years she will be three times as old as him. How old is the son now?",
        steps: [
          "The gap is 28 and k = 3, so in 6 years the son is \\(\\frac{28}{3 - 1} = 14\\).",
          "Now he is \\(14 - 6 = 8\\).",
          "Check: the woman is 36 now; in 6 years she is 42, and \\(42 = 3 \\times 14\\).",
        ],
        answer: "8 years",
      },
      selfCheckExample: {
        prompt: "An uncle is 45 years old and his nephew is 15. In how many years will the uncle be twice as old as the nephew?",
        steps: [
          "The gap is 30, so at that time the nephew is 30.",
          "The wait is \\(30 - 15 = 15\\) years. Check: 60 and 30.",
        ],
        answer: "15 years",
      },
      practiceSet: [
        {
          prompt: "A father is 24 years older than his daughter. Four years ago he was five times as old as her. How old is the daughter now?",
          answer: "10 years",
          method: "Then she was \\(24 \\div 4 = 6\\).",
        },
        { prompt: "Ravi is 12 years older than Mohan. How old is Mohan when Ravi is four times as old as him?", answer: "4 years", method: "\\(12 \\div 3\\)." },
        {
          prompt: "A mother is 32 and her son is 8. In how many years will the mother be three times as old as her son?",
          answer: "4 years",
          method: "Gap 24, so the son is then \\(24 \\div 2 = 12\\).",
        },
      ],
      pyqExampleId: "fbadc0f0-f45b-4e1d-b1d8-e169b87362b0",
      traps: [
        {
          title: "Dividing the gap by k",
          body: "When A is k times as old as B, the gap is k − 1 times B's age, so B = G ÷ (k − 1). With a gap of 20 and \"five times\", B is 5, not 4.",
        },
        {
          title: "Answering with the age at the other moment",
          body: "The gap rule gives the age at the moment of the \"times\" condition. Shift it to the present before you mark if the stem asks for the present age.",
        },
        {
          title: "Adding years to only one person",
          body: "Ten years from now both people are ten years older, so the gap ten years later is the same as today.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruleag-times",
      name: "Times as old at two moments",
      intuition:
        "When a stem gives a \"times as old\" condition at two different moments, name the two present ages, write each condition with the years shifted, and solve the pair. Each condition is one straight-line equation.",
      definition:
        "- Use present ages as the unknowns. \"n years ago\" takes n off both ages; \"after n years\" adds n to both.\n" +
        "- \"A was 4 times B, 8 years ago\" is \\(A - 8 = 4(B - 8)\\). Expand the bracket before you rearrange.\n" +
        "- If one condition is about now (A is 3 times B), put \\(A = 3B\\) into the other: one unknown.\n" +
        "- **Fast route:** if A = kB now and A = mB after n years, then \\(B = \\frac{(m - 1)n}{k - m}\\) now.\n" +
        "- **Fast route:** test the options. Put an option's present age into both conditions; a wrong option usually fails the first.\n" +
        "- \"Seven times older\" is meant as \"seven times as old\": that is the reading the options are built on.\n" +
        "- **Three people:** when one person's age is tied to two others at one moment, write both others from that person, then use the remaining fact.",
      formula: {
        label: "A multiple now and another after n years",
        latex: "kB + n = m(B + n) \\;\\Rightarrow\\; B = \\frac{(m - 1)n}{k - m}",
        symbols: [
          { symbol: "B", meaning: "the younger person's present age" },
          { symbol: "k, m", meaning: "how many times as old the elder is now, and after n years" },
        ],
      },
      authoredExample: {
        prompt: "Six years ago a man was five times as old as his daughter. In 4 years he will be three times as old as her. How old is the man now?",
        steps: [
          "Let the present ages be M and D. Six years ago: \\(M - 6 = 5(D - 6)\\), so \\(M = 5D - 24\\).",
          "In 4 years: \\(M + 4 = 3(D + 4)\\), so \\(5D - 20 = 3D + 12\\) and \\(D = 16\\).",
          "The man is \\(5 \\times 16 - 24 = 56\\).",
          "Check: six years ago 50 and 10; in 4 years 60 and 20.",
        ],
        answer: "56 years",
      },
      selfCheckExample: {
        prompt: "A mother is four times as old as her son now. In 10 years she will be twice as old as him. How old is the son now?",
        steps: [
          "\\(4s + 10 = 2(s + 10)\\), so \\(2s = 10\\) and \\(s = 5\\).",
          "By the fast route: \\(\\frac{(2 - 1) \\times 10}{4 - 2} = 5\\).",
          "Check: the mother is 20; in 10 years 30 and 15.",
        ],
        answer: "5 years",
      },
      practiceSet: [
        {
          prompt: "A man is three times as old as his son now. Eight years ago he was five times as old. How old is the son now?",
          answer: "16 years",
          method: "\\(3s - 8 = 5(s - 8)\\), so \\(2s = 32\\).",
        },
        {
          prompt: "Five years ago Lata was three times as old as Meena, and in 5 years Lata will be twice as old as Meena. How old is Meena now?",
          answer: "15 years",
          method: "\\(L = 3M - 10\\) and \\(L + 5 = 2(M + 5)\\).",
        },
        {
          prompt: "A woman is three times as old as her daughter. In 9 years she will be twice as old. Find the sum of their present ages.",
          answer: "36 years",
          method: "\\(3d + 9 = 2(d + 9)\\), so \\(d = 9\\).",
        },
      ],
      pyqExampleId: "de2213cf-dfaf-4bb7-a27f-3e10de0d0841",
      traps: [
        {
          title: "Shifting only one age",
          body: "\"Eight years ago, A was 4 times B\" is \\(A - 8 = 4(B - 8)\\). Writing \\(A - 8 = 4B\\) forgets that B was eight years younger too.",
        },
        {
          title: "Not expanding the bracket",
          body: "\\(4(B - 8)\\) is \\(4B - 32\\), not \\(4B - 8\\). Multiply every term inside the bracket.",
        },
        {
          title: "Reading \"seven times older\" as eight times",
          body: "Take \"seven times older\" as \"seven times as old\". The strict reading, eight times, almost never lands on a printed option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruleag-sum",
      name: "A sum now, a multiple at another time",
      intuition:
        "A present sum lets you write both ages with one letter: one age is x and the other is the sum minus x. The condition at the other moment then gives one equation in x. Faster still, shift the sum itself to that moment and share it.",
      definition:
        "- With a present sum S, the ages are x and \\(S - x\\). For n years ago: \\((S - x) - n = k(x - n)\\).\n" +
        "- **Fast route:** shift the sum instead. n years ago the sum was \\(S - 2n\\); if the elder was then k times the younger, the younger was \\(\\frac{S - 2n}{k + 1}\\).\n" +
        "- For n years ahead use \\(S + 2n\\) in the same way.\n" +
        "- Add or take off the n years for the present age, then answer what is asked: an age, the other age or the gap.",
      formula: {
        label: "Sharing the sum at the other moment",
        latex: "\\text{younger then} = \\frac{S - 2n}{k + 1} \\;(n \\text{ years ago}) \\qquad \\frac{S + 2n}{k + 1} \\;(\\text{after } n \\text{ years})",
        symbols: [
          { symbol: "S", meaning: "the sum of the two present ages" },
          { symbol: "k", meaning: "how many times as old the elder is at that moment" },
        ],
      },
      authoredExample: {
        prompt: "A grandmother and her grandson have ages that add up to 80 years. Six years ago she was sixteen times as old as him. How old is the grandson now?",
        steps: [
          "Six years ago the sum was \\(80 - 12 = 68\\).",
          "The grandson was then \\(\\frac{68}{16 + 1} = 4\\), so now he is 10.",
          "Check: the grandmother is 70; six years ago 64 and 4, and \\(64 = 16 \\times 4\\).",
        ],
        answer: "10 years",
      },
      selfCheckExample: {
        prompt: "The ages of a father and son add up to 60 years. In 6 years the father will be three times as old as the son. How old is the father now?",
        steps: [
          "In 6 years the sum will be \\(60 + 12 = 72\\), so the son will be \\(72 \\div 4 = 18\\).",
          "The son is 12 now and the father \\(60 - 12 = 48\\).",
          "Check: in 6 years 54 and 18.",
        ],
        answer: "48 years",
      },
      practiceSet: [
        {
          prompt: "A mother and her daughter are 45 years old together. Five years ago the mother was six times as old as the daughter. How old is the daughter now?",
          answer: "10 years",
          method: "Then the sum was 35, so the daughter was \\(35 \\div 7 = 5\\).",
        },
        {
          prompt: "Two brothers' ages add up to 30 years. In 3 years the elder will be twice as old as the younger. How old is the elder now?",
          answer: "21 years",
          method: "Then the sum is 36, so the younger is 12 then and 9 now.",
        },
        {
          prompt: "A father and son together are 64 years old. Eight years ago the father was three times as old as the son. By how many years is the father older than the son?",
          answer: "24 years",
          method: "Then the sum was 48, so the son was 12; now 20 and 44.",
        },
      ],
      pyqExampleId: "5da8d383-de75-44e7-b0fa-19163a08212d",
      traps: [
        {
          title: "Sharing the present sum",
          body: "The k + 1 split holds only at the moment of the \"times\" condition. Shift the sum to that moment first (take off 2n for n years ago), and only then divide.",
        },
        {
          title: "Dividing by k instead of k + 1",
          body: "When the elder is k times the younger, the sum is k + 1 shares of the younger's age. A sum of 35 with \"six times\" gives 5, not \\(35 \\div 6\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruleag-ratio",
      name: "Ratios of ages at two moments",
      intuition:
        "A ratio a : b of present ages means the ages are ax and bx for some multiplier x. Shift both by the same years, set the new ratio, cross-multiply, and x comes out.",
      definition:
        "- Present ages ax and bx. After n years, \\(\\frac{ax + n}{bx + n} = \\frac{c}{d}\\), so \\(d(ax + n) = c(bx + n)\\). For n years ago, use \\(-n\\).\n" +
        "- x is a multiplier, not an age. The ages are ax and bx.\n" +
        "- **Fast route (screen the options):** an asked sum must be a multiple of \\(a + b\\), and an asked age a multiple of its ratio term. Often only one option survives.\n" +
        "- **When the screen breaks:** if two options pass, finish by cross-multiplying.\n" +
        "- Some stems then ask for a mean of the two ages. The harmonic mean of p and q is \\(\\frac{2pq}{p + q}\\).",
      formula: {
        label: "Ratio of ages after n years",
        latex: "d(ax + n) = c(bx + n) \\qquad \\text{harmonic mean} = \\frac{2pq}{p + q}",
        symbols: [
          { symbol: "a : b", meaning: "the ratio of the present ages" },
          { symbol: "c : d", meaning: "the ratio after n years" },
        ],
      },
      authoredExample: {
        prompt: "The ages of A and B are in the ratio 5 : 3. Six years ago the ratio was 2 : 1. Find the sum of their present ages.",
        steps: [
          "\\(\\frac{5x - 6}{3x - 6} = 2\\), so \\(5x - 6 = 6x - 12\\) and \\(x = 6\\).",
          "The ages are 30 and 18, and their sum is 48.",
          "Check: six years ago 24 and 12, ratio 2 : 1.",
        ],
        answer: "48 years",
      },
      selfCheckExample: {
        prompt: "The present ages of two sisters are in the ratio 3 : 5. In 8 years the ratio will be 5 : 7. How old is the younger sister now?",
        steps: [
          "\\(7(3x + 8) = 5(5x + 8)\\), so \\(21x + 56 = 25x + 40\\) and \\(x = 4\\).",
          "The younger is \\(3 \\times 4 = 12\\). Check: in 8 years 20 and 28, ratio 5 : 7.",
        ],
        answer: "12 years",
      },
      practiceSet: [
        {
          prompt: "Two ages are in the ratio 2 : 3. In 5 years the ratio will be 3 : 4. Find the elder's present age.",
          answer: "15 years",
          method: "\\(4(2x + 5) = 3(3x + 5)\\), so \\(x = 5\\).",
        },
        { prompt: "Find the harmonic mean of the ages 12 years and 24 years.", answer: "16 years", method: "\\(\\frac{2 \\times 12 \\times 24}{36}\\)." },
        {
          prompt: "The ages of P and Q are in the ratio 7 : 4. Which of 33, 40, 50 and 54 years can be the sum of their ages?",
          answer: "33 years",
          method: "The sum must be a multiple of \\(7 + 4 = 11\\).",
        },
      ],
      pyqExampleId: "119dc51d-c288-4466-9a59-e54abf9814b4",
      traps: [
        {
          title: "Shifting the ratio terms instead of the ages",
          body: "Four years on, ages 5x and 3x become \\(5x + 4\\) and \\(3x + 4\\). Adding 4 to the ratio terms, to make 9 : 7, means nothing.",
        },
        {
          title: "Taking the multiplier as an age",
          body: "x is the multiplier. With a ratio 5 : 3 and x = 6, the ages are 30 and 18, not 6.",
        },
        {
          title: "Using the average for the harmonic mean",
          body: "The harmonic mean of p and q is \\(\\frac{2pq}{p + q}\\), which is smaller than their average whenever p and q differ. For 10 and 40 it is 16, not 25.",
        },
      ],
    },
  ],
};
