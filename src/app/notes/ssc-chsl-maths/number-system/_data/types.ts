import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_NS_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Rational and Irrational Numbers",
  title: "Rational and Irrational Numbers",
  oneLineDefinition:
    "Every real number is either rational, a fraction p/q of two integers, or irrational, and the two kinds never overlap.",
  whyItMatters:
    "Eight questions in the bank, all from the 2025 shifts and seven of them EASY: which statement about number families is true or false, which number is not real, and which fraction gives a repeating decimal. Each needs one fact and no working, so these are the quickest marks in the chapter once the families and the decimal test are learnt.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslnsty-families",
      name: "The families of numbers and how they sit inside each other",
      intuition:
        "Each family adds something the one before it lacks. Counting numbers get 0, then the negatives, then fractions, and the real line finally fills the gaps with numbers like \\(\\sqrt{2}\\) that no fraction can reach. So every family sits inside the next one.",
      definition:
        "- **Natural numbers:** 1, 2, 3, and so on. 0 is not one of them.\n" +
        "- **Whole numbers:** 0, 1, 2, 3, and so on.\n" +
        "- **Integers:** \\(\\ldots, -2, -1, 0, 1, 2, \\ldots\\)\n" +
        "- **Rational numbers:** every number \\(\\frac{p}{q}\\) with integers \\(p, q\\) and \\(q \\ne 0\\). Every integer is rational, since \\(n = \\frac{n}{1}\\).\n" +
        "- **Irrational numbers:** real numbers that are NOT rational, such as \\(\\sqrt{2}\\), \\(\\sqrt{3}\\) and \\(\\pi\\). For a natural number \\(n\\), \\(\\sqrt{n}\\) is rational only when \\(n\\) is a perfect square.\n" +
        "- **Real numbers:** the rationals and the irrationals together. Their union is the real numbers and their intersection is empty: no number is both.\n" +
        "- The square of a real number is never negative, so \\(\\sqrt{-5}\\) or \\(\\sqrt{-9}\\) is not real.\n" +
        "- Between any two rational numbers lie infinitely many rationals: their average is one, and you can keep taking averages for ever.\n" +
        "- A rational plus an irrational is irrational (\\(3 + \\sqrt{2}\\)). A non-zero rational times an irrational is irrational (\\(5\\sqrt{2}\\)).\n" +
        "- **Fast route:** in a 'which is TRUE' or 'which is FALSE' question, test each statement with one example. 0 breaks 'every whole number is natural'; \\(-4\\) breaks 'every integer is whole'; 7 breaks 'every real number is irrational'.",
      formula: {
        label: "How the families nest",
        latex:
          "\\text{Natural} \\subset \\text{Whole} \\subset \\text{Integer} \\subset \\text{Rational} \\subset \\text{Real}, \\qquad \\text{Real} = \\text{Rational} \\cup \\text{Irrational}",
      },
      authoredExample: {
        prompt:
          "Which statement is TRUE? (a) Every whole number is a natural number. (b) Every integer is a whole number. (c) Every natural number is a rational number. (d) Some integers are irrational.",
        steps: [
          "(a) fails: 0 is a whole number but not a natural number.",
          "(b) fails: \\(-1\\) is an integer but not a whole number.",
          "(c) holds: a natural number \\(n\\) can be written \\(\\frac{n}{1}\\), so it is rational.",
          "(d) fails: every integer is rational, and no number is both rational and irrational.",
        ],
        answer: "(c) Every natural number is a rational number",
      },
      selfCheckExample: {
        prompt: "Is \\(\\sqrt{49} + \\sqrt{3}\\) rational or irrational?",
        steps: [
          "\\(\\sqrt{49} = 7\\), which is rational. 3 is not a perfect square, so \\(\\sqrt{3}\\) is irrational.",
          "A rational plus an irrational is irrational.",
        ],
        answer: "Irrational",
      },
      practiceSet: [
        { prompt: "Is 0 a natural number, a whole number, both or neither?", answer: "A whole number only" },
        { prompt: "Is \\(-\\frac{5}{3}\\) an integer, a rational number or an irrational number?", answer: "A rational number (not an integer)" },
        { prompt: "Which of \\(\\sqrt{16}\\), \\(\\sqrt{18}\\) and \\(\\sqrt{25}\\) is irrational?", answer: "\\(\\sqrt{18}\\), since 18 is not a perfect square" },
        { prompt: "Is \\(\\sqrt{-16}\\) a real number?", answer: "No: no real number has a negative square" },
        { prompt: "How many rational numbers lie between \\(\\frac{1}{3}\\) and \\(\\frac{1}{2}\\)?", answer: "Infinitely many" },
      ],
      pyqExampleId: "39131bc5-8adc-41e0-a748-02e9c9065a82",
      traps: [
        {
          title: "Counting 0 as a natural number",
          body:
            "The natural numbers start at 1. Zero is a whole number, an integer and a rational number, but not a natural number.",
        },
        {
          title: "Mixing up union and intersection",
          body:
            "The rationals and irrationals TOGETHER (their union) make the real numbers. What they have in COMMON (their intersection) is nothing: the empty set.",
        },
        {
          title: "Thinking every square root is irrational",
          body:
            "\\(\\sqrt{64} = 8\\) and \\(\\sqrt{1.44} = 1.2\\) are rational. The root of a natural number is irrational only when the number is not a perfect square.",
        },
        {
          title: "Checking only some of the conditions",
          body:
            "When a question lists several conditions, test every option on every one. \\(\\sqrt{6}\\) is irrational and lies between 2 and 3, but its square is 6, which is rational, so it fails a condition on the square.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslnsty-decimals",
      name: "Terminating and repeating decimals",
      intuition:
        "Dividing by 10, 100 or 1000 always ends, and 10 is made of 2 and 5 only. So a fraction can end as a decimal only when its bottom number can be built from 2s and 5s. Any other prime at the bottom makes the digits loop for ever.",
      definition:
        "- A rational number's decimal either **terminates** (\\(\\frac{3}{8} = 0.375\\)) or **repeats** (\\(\\frac{2}{3} = 0.666...\\)). Both kinds are rational.\n" +
        "- An irrational number's decimal never ends and never repeats (\\(\\sqrt{2} = 1.41421...\\)).\n" +
        "- **The test:** put the fraction in lowest terms first. It terminates only when the denominator has no prime factor except 2 and 5.\n" +
        "- The number of decimal places is the larger of the two powers: \\(\\frac{7}{40}\\) has \\(40 = 2^3 \\times 5\\), so it ends after 3 places (0.175).\n" +
        "- **Fast route:** after cancelling, any denominator with a 3, 7, 11, 13, 17 or other prime in it gives a repeating decimal. Spot that option and stop.",
      formula: {
        label: "When a fraction terminates",
        latex: "\\frac{p}{q} \\text{ in lowest terms terminates} \\Leftrightarrow q = 2^{m} \\times 5^{n}",
      },
      authoredExample: {
        prompt:
          "Which of \\(\\frac{9}{30}\\), \\(\\frac{7}{56}\\), \\(\\frac{5}{12}\\) and \\(\\frac{11}{80}\\) has a non-terminating repeating decimal?",
        steps: [
          "Cancel first: \\(\\frac{9}{30} = \\frac{3}{10}\\) and \\(\\frac{7}{56} = \\frac{1}{8}\\). Both denominators use only 2 and 5, so both terminate.",
          "\\(80 = 2^4 \\times 5\\), so \\(\\frac{11}{80}\\) terminates (0.1375).",
          "\\(12 = 2^2 \\times 3\\) has the prime 3, so \\(\\frac{5}{12} = 0.41666...\\) repeats.",
        ],
        answer: "\\(\\frac{5}{12}\\)",
      },
      selfCheckExample: {
        prompt: "After how many decimal places does \\(\\frac{3}{16}\\) terminate?",
        steps: [
          "\\(16 = 2^4\\), with no other prime, so it terminates.",
          "The larger power is 4, so it ends after 4 places: \\(\\frac{3}{16} = 0.1875\\).",
        ],
        answer: "4 places",
      },
      practiceSet: [
        { prompt: "Does \\(\\frac{13}{125}\\) have a terminating decimal?", answer: "Yes: \\(125 = 5^3\\), and it equals 0.104" },
        { prompt: "Does \\(\\frac{2}{15}\\) have a terminating decimal?", answer: "No: 15 has the prime 3, so it is 0.1333..." },
        { prompt: "Does \\(\\frac{14}{35}\\) have a terminating decimal?", answer: "Yes: it cancels to \\(\\frac{2}{5} = 0.4\\)" },
        { prompt: "What kind of number has a decimal that never ends and never repeats?", answer: "An irrational number" },
      ],
      pyqExampleId: "22bc09dd-dda7-40d2-b478-1f8243b08c64",
      traps: [
        {
          title: "Testing the denominator before cancelling",
          body:
            "\\(\\frac{21}{70}\\) has a 7 at the bottom, but it cancels to \\(\\frac{3}{10}\\), which terminates. Always reduce to lowest terms before looking at the primes.",
        },
        {
          title: "Calling a repeating decimal irrational",
          body:
            "0.444... never ends, but it repeats, so it is the rational number \\(\\frac{4}{9}\\). Only a decimal that neither ends nor repeats is irrational.",
        },
        {
          title: "Choosing 'terminating only' for a rational number",
          body:
            "A rational number's decimal is terminating OR repeating. 'Terminating only' leaves out \\(\\frac{1}{3}\\), and 'repeating only' leaves out \\(\\frac{1}{2}\\).",
        },
      ],
    },
  ],
};
