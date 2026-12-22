import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_AB_PH_NOTE: SubtopicNote = {
  subtopicName: "pH Scale and its Importance",
  title: "The pH Scale: How Strong Is an Acid or a Base?",
  oneLineDefinition:
    "The pH scale, from 0 to 14, turns the hydrogen ion concentration of a solution into one number: 7 is neutral, below 7 acidic, above 7 basic.",
  whyItMatters:
    "1 question: the 2025 paper asked, as an MCQ, the pH of a neutral solution. The 2023 written question on common salt also opened by asking the pH of pure water, so the number 7 has been asked in two years.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsab-ph-reading",
      name: "Reading the pH scale",
      intuition:
        "An indicator such as litmus only says acid or base. The pH scale says how much. Think of it as a ruler for hydrogen ions: the more hydronium ions a solution has, the lower its pH number.",
      definition:
        "- The **pH scale** measures the **hydrogen ion concentration** of a solution. It runs generally from **0 (very acidic) to 14 (very alkaline)**. The p stands for potenz, German for power.\n" +
        "- **pH = 7:** neutral. Pure water and a neutral solution have pH 7.\n" +
        "- **pH below 7:** acidic. More hydronium ions means a lower pH and a stronger acid.\n" +
        "- **pH above 7:** basic. From 7 up to 14 the OH⁻ ions increase, so the alkali gets stronger.\n" +
        "- pH is measured with **universal indicator**, a mixture of several indicators that shows a different colour at each hydrogen ion concentration. Paper soaked in it is commonly used.",
      formula: {
        label: "What the number says",
        latex: "0 \\leftarrow \\text{acidic} \\quad 7 = \\text{neutral} \\quad \\text{basic} \\rightarrow 14",
      },
      authoredExample: {
        prompt: "Three samples have pH 3, 8 and 12. Which is acidic, which is a weak base, and which is the strongest base?",
        steps: [
          "Only a pH below 7 is acidic, so pH 3 is acidic.",
          "pH 8 is just above 7, so it is a weak base.",
          "pH 12 is far above 7, so it is the strongest base of the three.",
        ],
        answer: "pH 3 acidic; pH 8 weak base; pH 12 strongest base",
      },
      selfCheckExample: {
        prompt: "Solution P has pH 2 and solution Q has pH 5. Which has more hydrogen ions, and which is the stronger acid?",
        steps: [
          "A lower pH means a higher hydrogen ion concentration.",
          "pH 2 is lower than pH 5, so P has more hydrogen ions and is the stronger acid.",
        ],
        answer: "Solution P, for both",
      },
      practiceSet: [
        { prompt: "What is the pH of pure water?", answer: "7, because pure water is neutral" },
        { prompt: "What does the p in pH stand for?", answer: "Potenz, a German word meaning power" },
        { prompt: "A solution turns universal indicator to the colour for pH 13. Is it acidic or basic?", answer: "Basic, and strongly so, because 13 is far above 7" },
      ],
      pyqExampleId: "e66cfa4b-4420-4f97-8df5-55da90abc178",
      traps: [
        {
          title: "Higher pH read as more acidic",
          body: "The scale runs the other way. A lower pH means more hydrogen ions, so pH 2 is more acidic than pH 6.",
        },
        {
          title: "Choosing a value close to 7",
          body: "Neutral is exactly 7. A value a little above 7 is weakly basic, not neutral, so do not pick a number near 7 when the question says neutral.",
        },
      ],
    },
  ],
};
