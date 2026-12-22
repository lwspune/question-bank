import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_RN_IRRATIONAL_NOTE: SubtopicNote = {
  subtopicName: "Irrational Numbers and Proof by Contradiction",
  title: "Irrational Numbers: Proof by Contradiction and Spotting a Non-Repeating Decimal",
  oneLineDefinition:
    "An irrational number cannot be written as p/q with integers p and q (q not zero); the square root of a prime is proved irrational by assuming it is rational and reaching a contradiction.",
  whyItMatters:
    "2 questions. The written one, in 2024, asked for the proof that the square root of 5 is irrational. The 2026 MCQ asked which of four decimals is irrational.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmrn-contradiction",
      name: "Proving the square root of a prime is irrational",
      intuition:
        "Suppose the root were a fraction in lowest terms. Squaring it, the prime ends up dividing both the top and the bottom of that fraction. But a fraction in lowest terms has no common factor. The assumption breaks itself, so the root cannot be a fraction.",
      definition:
        "- **Theorem 1.2:** if a prime p divides \\(a^2\\) (a a positive integer), then p divides a.\n" +
        "- **Proof that \\(\\sqrt{p}\\) is irrational** (p prime), one step a line:\n" +
        "- Assume, to the contrary, that \\(\\sqrt{p}\\) is rational: \\(\\sqrt{p} = \\dfrac{a}{b}\\), with a and b co-prime integers and \\(b \\ne 0\\).\n" +
        "- Then \\(\\sqrt{p}\\,b = a\\). Squaring, \\(p b^2 = a^2\\), so p divides \\(a^2\\), and by Theorem 1.2 p divides a.\n" +
        "- Write \\(a = pc\\). Then \\(p b^2 = p^2 c^2\\), that is \\(b^2 = p c^2\\), so p divides \\(b^2\\) and hence p divides b.\n" +
        "- So p is a common factor of a and b. This contradicts a and b being co-prime.\n" +
        "- So the assumption is wrong, and \\(\\sqrt{p}\\) is irrational.\n" +
        "- **Using the result:** rational + irrational is irrational, and a non-zero rational × an irrational is irrational. To show \\(r + \\sqrt{p}\\) is irrational, assume it is rational and solve for \\(\\sqrt{p}\\).",
      formula: {
        label: "Starting assumption of the proof",
        latex: "\\sqrt{p} = \\dfrac{a}{b}, \\quad \\text{HCF}(a, b) = 1, \\ b \\ne 0",
      },
      authoredExample: {
        prompt: "Prove that \\(\\sqrt{7}\\) is irrational.",
        steps: [
          "Assume, to the contrary, that \\(\\sqrt{7}\\) is rational. Then \\(\\sqrt{7} = \\dfrac{a}{b}\\) with a, b co-prime integers, \\(b \\ne 0\\).",
          "So \\(\\sqrt{7}\\,b = a\\). Squaring: \\(7b^2 = a^2\\). Hence 7 divides \\(a^2\\), and so 7 divides a.",
          "Let \\(a = 7c\\). Then \\(7b^2 = 49c^2\\), so \\(b^2 = 7c^2\\). Hence 7 divides \\(b^2\\), and so 7 divides b.",
          "Now 7 divides both a and b, which contradicts the fact that a and b are co-prime.",
          "So our assumption is wrong.",
        ],
        answer: "\\(\\sqrt{7}\\) is irrational.",
      },
      selfCheckExample: {
        prompt: "Given that \\(\\sqrt{7}\\) is irrational, show that \\(6 + \\sqrt{7}\\) is irrational.",
        steps: [
          "Assume \\(6 + \\sqrt{7} = r\\), a rational number. Then \\(\\sqrt{7} = r - 6\\).",
          "\\(r - 6\\) is rational, but \\(\\sqrt{7}\\) is irrational: a contradiction.",
        ],
        answer: "\\(6 + \\sqrt{7}\\) is irrational.",
      },
      practiceSet: [
        {
          prompt: "Given that \\(\\sqrt{11}\\) is irrational, show that \\(4\\sqrt{11}\\) is irrational.",
          answer: "If \\(4\\sqrt{11} = r\\) were rational, then \\(\\sqrt{11} = \\dfrac{r}{4}\\) would be rational, which is false. So \\(4\\sqrt{11}\\) is irrational.",
        },
        {
          prompt: "Is \\(\\sqrt{49}\\) irrational? Give a reason.",
          answer: "No. \\(\\sqrt{49} = 7\\), an integer, so it is rational. Only the root of a non-square is irrational.",
        },
      ],
      pyqExampleId: "9c82513e-7c06-4d6e-8dcc-8d82cd261401",
      traps: [
        {
          title: "Leaving out \"co-prime\"",
          body: "The whole proof ends by contradicting that a and b have no common factor. If you never said they were co-prime at the start, there is nothing to contradict.",
        },
        {
          title: "Saying \"so p divides a\" with no reason",
          body: "Write the reason: p is prime and p divides \\(a^2\\), so p divides a. Do the same for b. Each of these steps carries a mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtmrn-rational-test",
      name: "Rational or irrational: reading the decimal",
      intuition:
        "Divide any fraction and the remainders must start repeating sooner or later, so its decimal either stops or repeats. A decimal that runs on forever with no repeating block cannot come from a fraction.",
      definition:
        "- A **rational** number can be written as \\(\\dfrac{p}{q}\\), p and q integers, \\(q \\ne 0\\). Its decimal **terminates** or is **non-terminating repeating**.\n" +
        "- An **irrational** number cannot be written so. Its decimal is **non-terminating and non-repeating**.\n" +
        "- Every integer is rational (5 = 5/1).\n" +
        "- \\(\\sqrt{2}, \\sqrt{3}, \\sqrt{5}\\) and \\(\\pi\\) are irrational. The square root of a perfect square, such as \\(\\sqrt{36}\\), is rational.",
      table: {
        columns: ["Number", "Decimal type", "Rational or irrational"],
        rows: [
          {
            cells: ["0.375", "Terminating", "Rational (3/8)"],
          },
          {
            cells: ["\\(0.\\overline{27}\\)", "Non-terminating repeating", "Rational (3/11)"],
          },
          {
            cells: ["0.1010010001...", "Non-terminating, non-repeating", "Irrational"],
            noteAmber: "Board 2026 asked you to pick the non-terminating, non-repeating decimal from four choices.",
            pyqExampleId: "4e9dee9b-3ce5-4491-b228-4cdd3ab11fbb",
          },
          {
            cells: ["\\(\\sqrt{36}\\)", "Exactly 6", "Rational"],
          },
          {
            cells: ["\\(\\sqrt{3}\\)", "1.7320508... with no repeat", "Irrational"],
          },
        ],
      },
      pyqExampleId: "4e9dee9b-3ce5-4491-b228-4cdd3ab11fbb",
      practiceSet: [
        {
          prompt: "Is \\(0.\\overline{8}\\) rational or irrational?",
          answer: "Rational. It repeats, and equals \\(\\dfrac{8}{9}\\).",
        },
        {
          prompt: "Is 2.7183 rational or irrational?",
          answer: "Rational. It terminates, so it equals \\(\\dfrac{27183}{10000}\\).",
        },
      ],
      traps: [
        {
          title: "Calling every long decimal irrational",
          body: "A repeating decimal like \\(0.\\overline{27}\\) goes on forever but is rational. Irrational needs non-terminating AND non-repeating.",
        },
        {
          title: "Thinking a written-out approximation is irrational",
          body: "3.14 is a terminating decimal, so it is rational. Only \\(\\pi\\) itself, which never stops or repeats, is irrational.",
        },
      ],
    },
  ],
};
