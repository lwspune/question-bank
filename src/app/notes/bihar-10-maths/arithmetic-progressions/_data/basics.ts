import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_AP_BASICS_NOTE: SubtopicNote = {
  subtopicName: "Arithmetic Progressions and Common Difference",
  title: "What Makes a List an AP, and Its Common Difference",
  oneLineDefinition:
    "An arithmetic progression is a list in which every term is the one before it plus the same fixed number d, the common difference.",
  whyItMatters:
    "8 questions, all Section A MCQs, from every paper of 2024 to 2026. Three asked which list is (or is not) an AP (2024 and 2025), two asked for the common difference (2025 and 2026), and three gave terms with an unknown in them and asked for its value (2024, 2025 and 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmap-spot-ap",
      name: "Telling an AP from other lists",
      intuition:
        "An AP climbs or drops by one fixed amount at every step. Take each term away from the next one. If the answers all match, it is an AP. Lists that double, square or grow by a digit each time move by changing amounts, so they are not.",
      definition:
        "- A list is an **AP** when each term minus the term before it gives the same number \\(d\\) every time.\n" +
        "- Find at least **three** differences before you decide.\n" +
        "- Lists that are usually **not** APs: doubling or tripling lists, lists of squares or cubes, and lists that add a digit each time.\n" +
        "- A list such as \\(k, 2k, 3k, \\ldots\\) **is** an AP with \\(d = k\\), whatever \\(k\\) stands for.\n" +
        "- A list of equal numbers is an AP with \\(d = 0\\).",
      formula: {
        label: "AP test",
        latex: "a_2 - a_1 = a_3 - a_2 = a_4 - a_3",
      },
      authoredExample: {
        prompt:
          "Which of these lists is an AP? (A) \\(4, 12, 36, \\ldots\\) (B) \\(1, 8, 27, \\ldots\\) (C) \\(-7, -2, 3, 8, \\ldots\\) (D) \\(0.5, 0.55, 0.555, \\ldots\\)",
        steps: [
          "(A): differences \\(8\\) and \\(24\\). Not equal.",
          "(B): differences \\(7\\) and \\(19\\). Not equal.",
          "(C): differences \\(5, 5, 5\\). Equal.",
          "(D): differences \\(0.05\\) and \\(0.005\\). Not equal.",
        ],
        answer: "(C) is an AP, with \\(d = 5\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(\\sqrt{3}, \\sqrt{12}, \\sqrt{27}, \\ldots\\) an AP?",
        steps: [
          "Write each term as a multiple of \\(\\sqrt{3}\\): \\(\\sqrt{12} = 2\\sqrt{3}\\) and \\(\\sqrt{27} = 3\\sqrt{3}\\).",
          "The list is \\(\\sqrt{3}, 2\\sqrt{3}, 3\\sqrt{3}\\): each difference is \\(\\sqrt{3}\\).",
        ],
        answer: "Yes, it is an AP with \\(d = \\sqrt{3}\\)",
      },
      practiceSet: [
        { prompt: "True or False: \\(5, 55, 555, \\ldots\\) is an AP.", answer: "False: the differences are 50 and 500" },
        { prompt: "Is \\(3m, 5m, 7m, 9m, \\ldots\\) an AP?", answer: "Yes, each difference is \\(2m\\)" },
        { prompt: "Is \\(1^2, 3^2, 5^2, \\ldots\\) an AP?", answer: "No: the terms 1, 9, 25 have differences 8 and 16" },
      ],
      pyqExampleId: "8cca7cc2-899c-454b-889c-165bf1aed8b6",
      traps: [
        {
          title: "Thinking letters cannot make an AP",
          body: "\\(2y, 4y, 6y, \\ldots\\) rises by \\(2y\\) each time, so it is an AP. Powers such as \\(y, y^2, y^3\\) are not, because the steps keep growing.",
        },
        {
          title: "Mistaking doubling for equal steps",
          body: "\\(5, 10, 20, 40\\) has differences 5, 10 and 20. Each term is twice the last, so it is not an AP.",
        },
        {
          title: "Squaring an AP and expecting an AP",
          body: "\\(1, 2, 3\\) is an AP, but its squares \\(1, 4, 9\\) have differences 3 and 5. Squares of an AP are not an AP (unless d is 0).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmap-common-diff",
      name: "Finding the common difference",
      intuition:
        "Pick any term and take away the term just before it. In an AP every such pair gives the same answer. The order matters: always the later term minus the earlier one.",
      definition:
        "- \\(d = a_2 - a_1\\): the **later** term minus the **earlier** term.\n" +
        "- Any pair of neighbours gives the same \\(d\\) in an AP.\n" +
        "- \\(d\\) is **negative** when the terms fall.\n" +
        "- MCQ options often give \\(d\\) with the wrong sign: look whether the terms rise or fall before you choose.",
      formula: {
        label: "Common difference",
        latex: "d = a_{k+1} - a_k",
      },
      authoredExample: {
        prompt: "Find the common difference of \\(\\dfrac{3}{4}, \\dfrac{1}{4}, -\\dfrac{1}{4}, \\ldots\\)",
        steps: [
          "\\(d = \\dfrac{1}{4} - \\dfrac{3}{4} = -\\dfrac{2}{4} = -\\dfrac{1}{2}\\)",
          "Check with the next pair: \\(-\\dfrac{1}{4} - \\dfrac{1}{4} = -\\dfrac{1}{2}\\).",
        ],
        answer: "\\(d = -\\dfrac{1}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Find the common difference of \\(2.7, 3.5, 4.3, \\ldots\\)",
        steps: [
          "\\(3.5 - 2.7 = 0.8\\)",
          "\\(4.3 - 3.5 = 0.8\\)",
        ],
        answer: "\\(d = 0.8\\)",
      },
      practiceSet: [
        { prompt: "Find the common difference of \\(-12, -9, -6, \\ldots\\)", answer: "\\(-9 - (-12) = 3\\)" },
        { prompt: "Find the common difference of \\(40, 33, 26, \\ldots\\)", answer: "\\(33 - 40 = -7\\)" },
        { prompt: "The first term of an AP is 8 and its second term is 2. Write its next two terms.", answer: "\\(d = -6\\), so the next two terms are \\(-4\\) and \\(-10\\)" },
      ],
      pyqExampleId: "7953e9ca-1bfd-4a1c-a934-6d8931a3af34",
      traps: [
        {
          title: "Earlier minus later",
          body: "For \\(15, 9, 3, \\ldots\\) the common difference is \\(9 - 15 = -6\\). Working out \\(15 - 9 = 6\\) gives the wrong sign, and that wrong value is usually an option.",
        },
        {
          title: "Subtracting terms that are not neighbours",
          body: "In \\(7, 10, 13, 16\\), the gap \\(13 - 7 = 6\\) covers two steps. The common difference is one step: \\(d = 3\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmap-middle-term",
      name: "Terms with an unknown in them",
      intuition:
        "In an AP the middle one of three terms sits exactly halfway between the other two. So twice the middle term equals the sum of the two outer terms. That one fact turns the question into a simple equation.",
      definition:
        "- If \\(a, b, c\\) are in AP, then \\(b - a = c - b\\), so \\(2b = a + c\\).\n" +
        "- For four terms \\(p, q, r, s\\) in AP, \\(q + r = p + s\\): the two middle terms add up to the same as the two end terms.\n" +
        "- Write the equation, solve it, then put the value back and check that the differences are equal.",
      formula: {
        label: "Middle of three terms",
        latex: "2b = a + c",
      },
      authoredExample: {
        prompt: "Find \\(k\\) if \\(k + 2\\), \\(3k\\) and \\(4k + 1\\) are in AP.",
        steps: [
          "Twice the middle term equals the sum of the outer terms: \\(2(3k) = (k + 2) + (4k + 1)\\).",
          "\\(6k = 5k + 3\\), so \\(k = 3\\).",
          "Check: the terms are 5, 9, 13, with differences 4 and 4.",
        ],
        answer: "\\(k = 3\\)",
      },
      selfCheckExample: {
        prompt: "If 7, \\(m\\), \\(n\\) and 22 are in AP, find \\(m + n\\), and then \\(m\\) and \\(n\\).",
        steps: [
          "The middle terms add up to the end terms: \\(m + n = 7 + 22 = 29\\).",
          "From 7 to 22 is three steps, so \\(d = \\dfrac{22 - 7}{3} = 5\\).",
          "\\(m = 12\\) and \\(n = 17\\); check \\(12 + 17 = 29\\).",
        ],
        answer: "\\(m + n = 29\\), with \\(m = 12\\), \\(n = 17\\)",
      },
      practiceSet: [
        { prompt: "If \\(2x\\), 10 and \\(3x + 5\\) are in AP, find \\(x\\).", answer: "\\(20 = 5x + 5\\), so \\(x = 3\\) (terms 6, 10, 14)" },
        { prompt: "Find the number that makes \\(-8\\), that number and 14 an AP.", answer: "\\(\\dfrac{-8 + 14}{2} = 3\\)" },
      ],
      pyqExampleId: "0d5479ad-11e9-43f8-88de-99c475839556",
      traps: [
        {
          title: "Doubling the wrong term",
          body: "Only the middle term is doubled. For \\(4, y, 18\\) in AP, \\(2y = 4 + 18\\), so \\(y = 11\\). Writing \\(2 \\times 4 = y + 18\\) gives nonsense.",
        },
        {
          title: "Skipping the check",
          body: "Put your value back and find the terms. If the differences do not match, a sign was lost while solving.",
        },
      ],
    },
  ],
};
