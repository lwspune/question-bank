import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_AP_HARDER_NOTE: SubtopicNote = {
  subtopicName: "Harder AP Problems (Optional Exercise)",
  title: "Harder AP Problems: the Optional Exercise",
  oneLineDefinition:
    "The NCERT optional exercise puts the nth term and the sum to work on longer problems: the first negative term, a house whose neighbours' numbers balance, and the total wood or concrete in a ladder or a terrace.",
  whyItMatters:
    "5 questions, all from the NCERT optional exercise. None of them came in the board papers from 2022 to 2026, but the first negative term was asked in 2023, and the habit of building the AP from a picture is what every case study needs.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmap-first-negative",
      name: "The first negative term",
      intuition:
        "In a decreasing AP the terms fall by the same amount each time, so sooner or later one drops below zero. Write the condition aₙ < 0 and find the first whole n that meets it.",
      definition:
        "- Write \\(a + (n - 1)d < 0\\) and solve for \\(n\\).\n" +
        "- Dividing by a **negative** number flips the inequality sign.\n" +
        "- The answer is the **smallest natural number** greater than the value you get.\n" +
        "- Check by working out that term and the one before it.",
      formula: {
        label: "Condition",
        latex: "a + (n - 1)d < 0",
      },
      authoredExample: {
        prompt: "Which term of \\(140, 133, 126, \\ldots\\) is its first negative term?",
        steps: [
          "\\(140 - 7(n - 1) < 0\\), so \\(147 < 7n\\) and \\(n > 21\\).",
          "The smallest natural \\(n\\) is 22: \\(a_{21} = 0\\) and \\(a_{22} = -7\\).",
        ],
        answer: "The 22nd term",
      },
      selfCheckExample: {
        prompt: "Which term of \\(50, 47, 44, \\ldots\\) is the first negative term?",
        steps: [
          "\\(53 - 3n < 0\\) gives \\(n > 17\\tfrac{2}{3}\\).",
        ],
        answer: "The 18th term (−1)",
      },
      practiceSet: [
        { prompt: "Which term of \\(100, 94, 88, \\ldots\\) is the first negative term?", answer: "106 − 6n < 0: the 18th (−2)" },
        { prompt: "Which term of \\(-30, -26, -22, \\ldots\\) is the first positive term?", answer: "4n − 34 > 0: the 9th (2)" },
      ],
      pyqExampleId: "033064f8-b1f7-4b45-b931-936e7e4b99fa",
      traps: [
        {
          title: "A zero term is not negative",
          body: "If some term is exactly 0, the first negative term is the one after it, as in 140, 133, ... where a₂₁ = 0.",
        },
        {
          title: "Forgetting to flip the sign",
          body: "From −7n < −147 you get n > 21, not n < 21.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmap-harder-models",
      name: "Building the AP from a picture or a story",
      intuition:
        "Each object in the problem (a rung, a step, a house) gives one term. Work out the first and last values and how many there are; the nth term and the sum do the rest.",
      definition:
        "- Decide what one term is: the length of a rung, the volume of a step, a house number.\n" +
        "- Count the terms carefully: rungs from the spacing, steps from the question.\n" +
        "- A **total** (wood, concrete) is a sum; a **balance** (houses before equal houses after) is an equation between two sums.\n" +
        "- For a balance, use \\(S_{x-1} = S_{N} - S_{x}\\) and solve for \\(x\\).\n" +
        "- Check the answer is a natural number that fits the story.",
      formula: {
        label: "Balance",
        latex: "S_{x-1} = S_N - S_x",
      },
      authoredExample: {
        prompt: "Houses in a row are numbered 1 to 8. Is there a house \\(x\\) such that the numbers before it add to the numbers after it?",
        steps: [
          "\\(\\dfrac{(x - 1)x}{2} = \\dfrac{8 \\times 9}{2} - \\dfrac{x(x + 1)}{2}\\).",
          "\\(x^2 - x = 72 - x^2 - x\\), so \\(x^2 = 36\\) and \\(x = 6\\).",
          "Check: \\(1 + \\cdots + 5 = 15\\) and \\(7 + 8 = 15\\).",
        ],
        answer: "Yes, house 6",
      },
      selfCheckExample: {
        prompt: "A ladder has rungs 30 cm apart, decreasing uniformly from 50 cm at the bottom to 30 cm at the top. The top and bottom rungs are 2.4 m apart. Find the total length of wood in the rungs.",
        steps: [
          "\\(\\dfrac{240}{30} + 1 = 9\\) rungs.",
          "\\(S = \\dfrac{9}{2}(50 + 30) = 360\\) cm.",
        ],
        answer: "360 cm",
      },
      practiceSet: [
        { prompt: "Houses are numbered 1 to 288. Find the house whose earlier numbers add to the later ones.", answer: "x² = 288 × 289 / 2 = 41616: x = 204" },
        { prompt: "A stair has 10 concrete steps, each 2 m long, 0.5 m deep, with heights 0.2 m, 0.4 m, 0.6 m, ... Total concrete?", answer: "1 × (0.2 + 0.4 + ... + 2) = 11 m³" },
      ],
      pyqExampleId: "5b0df346-5152-4a3e-b487-84ceaba5d9e9",
      traps: [
        {
          title: "Counting gaps instead of rungs",
          body: "Rungs 25 cm apart over 2½ m give 250/25 = 10 gaps and 11 rungs (NCERT).",
        },
        {
          title: "Leaving house x in one of the sums",
          body: "The houses before x are 1 to x − 1, and the houses after are x + 1 to N: house x itself is in neither sum.",
        },
      ],
    },
  ],
};
