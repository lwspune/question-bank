import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_ST_MODE_NOTE: SubtopicNote = {
  subtopicName: "Mode of Grouped Data",
  title: "Mode of Grouped Data: Modal Class and the Mode Formula",
  oneLineDefinition:
    "In a grouped table the mode lies in the modal class, the class with the highest frequency, and a formula using its two neighbours fixes where inside that class it falls.",
  whyItMatters:
    "6 questions. A written question found the mode of a grouped table every year from 2023 to 2026, and 2026 asked two: one of them on leaf lengths whose classes had gaps, so they had to be made continuous first. A one-mark part in 2026 asked only for the modal class of the weights of 30 students.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmst-busiest-class",
      name: "Finding the modal class",
      intuition:
        "Grouped data hide the single values, so we cannot count which value comes most. We can see which class is the busiest. The mode lives in that class.",
      definition:
        "- **Mode:** the value of the observation with the maximum frequency.\n" +
        "- **Modal class:** the class with the maximum frequency in a grouped table.\n" +
        "- To write the modal class, find the largest frequency and write its class with the unit, not the frequency and not the class mark.\n" +
        "- The modal class can be the first or the last class. It need not sit in the middle.",
      authoredExample: {
        prompt: "Heights (cm) 140-145, 145-150, 150-155, 155-160, 160-165 have frequencies 3, 8, 15, 11, 4. Write the modal class.",
        steps: [
          "The largest frequency is 15.",
          "It belongs to the class 150-155.",
        ],
        answer: "150-155 cm",
      },
      selfCheckExample: {
        prompt: "Classes 0-15, 15-30, 30-45, 45-60 have frequencies 12, 7, 5, 9. Write the modal class.",
        steps: [
          "The largest frequency is 12, in the very first class.",
        ],
        answer: "0-15",
      },
      practiceSet: [
        { prompt: "Monthly bills (₹) 1000-1500, 1500-2000, 2000-2500 have frequencies 14, 22, 19. Write the modal class.", answer: "₹1500-2000" },
        { prompt: "True or false: the modal class is the class with the highest class mark.", answer: "False. It is the class with the highest frequency." },
      ],
      pyqExampleId: "7d0267d1-4442-4f32-9088-e96d74ee8b5e",
      traps: [
        {
          title: "Writing a frequency as the answer",
          body: "In the worked example the modal class is 150-155, not 15. The question asks for a class.",
        },
        {
          title: "Writing the class mark",
          body: "152.5 is the class mark of 150-155, not the modal class. Write the class with both its limits.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmst-mode-rule",
      name: "The mode formula",
      intuition:
        "The mode sits inside the modal class, leaning towards whichever neighbour is bigger. The formula weighs how far the modal class towers over the class before it against how far it towers over the class after it.",
      definition:
        "- First find the modal class.\n" +
        "- \\(l\\) = lower limit of the modal class, \\(h\\) = class size.\n" +
        "- \\(f_1\\) = frequency of the modal class, \\(f_0\\) = frequency of the class before it, \\(f_2\\) = frequency of the class after it.\n" +
        "- No class before it: \\(f_0 = 0\\). No class after it: \\(f_2 = 0\\).\n" +
        "- Write \\(l, h, f_1, f_0, f_2\\) on one line, then substitute. The answer must fall inside the modal class.",
      formula: {
        label: "Mode of grouped data",
        latex: "\\text{Mode} = l + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right) \\times h",
      },
      authoredExample: {
        prompt: "Find the mode: classes 20-30, 30-40, 40-50, 50-60, 60-70 with frequencies 8, 14, 22, 16, 5.",
        steps: [
          "The highest frequency is 22, so the modal class is 40-50.",
          "\\(l = 40\\), \\(h = 10\\), \\(f_1 = 22\\), \\(f_0 = 14\\), \\(f_2 = 16\\).",
          "Mode \\(= 40 + \\dfrac{22 - 14}{44 - 14 - 16} \\times 10 = 40 + \\dfrac{8}{14} \\times 10\\).",
          "\\(= 40 + 5.71 = 45.71\\) (about).",
        ],
        answer: "about 45.71",
      },
      selfCheckExample: {
        prompt: "Find the mode: classes 0-20, 20-40, 40-60 with frequencies 25, 18, 10.",
        steps: [
          "The modal class is 0-20, the first class, so \\(f_0 = 0\\).",
          "\\(l = 0\\), \\(h = 20\\), \\(f_1 = 25\\), \\(f_2 = 18\\).",
          "Mode \\(= 0 + \\dfrac{25 - 0}{50 - 0 - 18} \\times 20 = \\dfrac{500}{32}\\).",
        ],
        answer: "15.625",
      },
      practiceSet: [
        { prompt: "The modal class is 120-150 with \\(f_1 = 34\\); the class before it has 22 and the class after it 28. Find the mode.", answer: "\\(120 + \\dfrac{12}{18} \\times 30 = 140\\)" },
        { prompt: "Classes 5-10, 10-15, 15-20, 20-25 have frequencies 6, 11, 21, 23. Find the mode.", answer: "Modal class 20-25 is the last, so \\(f_2 = 0\\): \\(20 + \\dfrac{2}{25} \\times 5 = 20.4\\)" },
      ],
      pyqExampleId: "91fafd2d-0307-4729-be34-ab3ebb2d8723",
      traps: [
        {
          title: "Swapping f₀ and f₂",
          body: "f₀ comes from the left neighbour of the modal class and f₂ from the right neighbour. In the worked example swapping 14 and 16 gives 40 + (6 ÷ 14) × 10, about 44.29, which is wrong.",
        },
        {
          title: "Using the upper limit as l",
          body: "l is the lower limit. Starting from 50 in the worked example gives about 55.71, outside the modal class 40-50, a sure sign of the slip.",
        },
        {
          title: "A wrong bottom line",
          body: "The denominator is 2f₁ − f₀ − f₂. In the worked example that is 44 − 14 − 16 = 14. Writing f₁ − f₀ − f₂ = −8 gives a negative step.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmst-gap-classes",
      name: "Classes with gaps: make them continuous",
      intuition:
        "Classes like 10-19 and 20-29 leave a gap between 19 and 20. The mode and median formulas need classes that touch. Split each gap in half and give one half to each side.",
      definition:
        "- Find the gap between the upper limit of one class and the lower limit of the next (here 1).\n" +
        "- Take away half the gap from every lower limit and add half to every upper limit.\n" +
        "- The class size h is now the difference between two lower limits that sit next to each other.\n" +
        "- Then use the formula as usual, with the new lower limit as l.",
      authoredExample: {
        prompt: "Find the mode: classes 10-19, 20-29, 30-39, 40-49 with frequencies 5, 12, 18, 7.",
        steps: [
          "The gap is 1, so take away 0.5 and add 0.5: 9.5-19.5, 19.5-29.5, 29.5-39.5, 39.5-49.5. Now \\(h = 10\\).",
          "The modal class is 29.5-39.5: \\(l = 29.5\\), \\(f_1 = 18\\), \\(f_0 = 12\\), \\(f_2 = 7\\).",
          "Mode \\(= 29.5 + \\dfrac{18 - 12}{36 - 12 - 7} \\times 10 = 29.5 + \\dfrac{60}{17}\\).",
          "\\(= 29.5 + 3.53 = 33.03\\) (about).",
        ],
        answer: "about 33.03",
      },
      selfCheckExample: {
        prompt: "Make the classes 1-5, 6-10, 11-15 continuous and give the class size.",
        steps: [
          "The gap between 5 and 6 is 1, so take away and add 0.5.",
          "0.5-5.5, 5.5-10.5, 10.5-15.5.",
        ],
        answer: "0.5-5.5, 5.5-10.5, 10.5-15.5; class size 5",
      },
      practiceSet: [
        { prompt: "Classes are 200-249, 250-299, 300-349. Write the first class in continuous form.", answer: "199.5-249.5" },
        { prompt: "Classes are 150-159, 160-169, 170-179. What is the class size h?", answer: "10, the difference of 160 and 150" },
      ],
      pyqExampleId: "ccd7a68e-6077-4540-b90d-ff8087715076",
      traps: [
        {
          title: "Using the printed lower limit as l",
          body: "In the worked example l is 29.5, not 30. Using 30 moves the mode by half a unit and loses the step mark.",
        },
        {
          title: "Taking h from one printed class",
          body: "For 10-19, 19 − 10 = 9 is not the class size. Take two lower limits next to each other: 20 − 10 = 10.",
        },
      ],
    },
  ],
};
