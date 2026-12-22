import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_MN_REACTIVITY_NOTE: SubtopicNote = {
  subtopicName: "The Reactivity Series",
  title: "The Reactivity Series",
  oneLineDefinition:
    "The reactivity series lists metals in decreasing order of activity, from potassium at the top to gold at the bottom; a metal higher up displaces one lower down from its salt.",
  whyItMatters:
    "2 questions, both one-mark MCQs on putting three metals in order: the ascending order of Al, Fe and Zn (2023) and the descending order of Mg, Zn and Fe (2026). Learn the series by heart and read whether the question asks ascending or descending.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsmn-series-order",
      name: "Reading the reactivity series",
      intuition:
        "Picture the metals on a ladder, the most eager to react at the top. Potassium and sodium are at the top, gold at the very bottom, and hydrogen sits between lead and copper as a marker. To compare any metals, just ask who stands higher.",
      definition:
        "- **Reactivity series:** a list of metals arranged in the order of their decreasing activities, found from displacement experiments.\n" +
        "- The series, most reactive first: K, Na, Ca, Mg, Al, Zn, Fe, Pb, [H], Cu, Hg, Ag, Au.\n" +
        "- **Descending order** runs from most to least reactive (>); **ascending order** runs from least to most reactive (<).\n" +
        "- A metal higher in the series displaces a lower one from its salt solution. Metals above hydrogen give hydrogen with dilute acids; those below it do not.",
      formula: {
        label: "The reactivity series (decreasing reactivity)",
        latex: "\\text{K} > \\text{Na} > \\text{Ca} > \\text{Mg} > \\text{Al} > \\text{Zn} > \\text{Fe} > \\text{Pb} > [\\text{H}] > \\text{Cu} > \\text{Hg} > \\text{Ag} > \\text{Au}",
      },
      authoredExample: {
        prompt: "Write copper, sodium and lead in ascending order of reactivity.",
        steps: [
          "Find each in the series: Na is near the top, Pb is just above hydrogen, Cu is just below it.",
          "Ascending means least reactive first: Cu, then Pb, then Na.",
        ],
        answer: "Cu < Pb < Na",
      },
      selfCheckExample: {
        prompt: "Of iron, copper and magnesium, which will not give hydrogen with dilute hydrochloric acid? Give a reason.",
        steps: [
          "Mg and Fe are above hydrogen in the series; Cu is below it.",
          "A metal below hydrogen cannot displace hydrogen from an acid.",
        ],
        answer: "Copper, because it is below hydrogen in the reactivity series",
      },
      practiceSet: [
        { prompt: "Which is more reactive, lead or mercury?", answer: "Lead" },
        { prompt: "Name the most reactive and the least reactive metal in the series.", answer: "Potassium is the most reactive; gold is the least" },
        { prompt: "Will zinc displace silver from silver nitrate solution? Give a reason.", answer: "Yes. Zinc is higher than silver in the reactivity series" },
      ],
      pyqExampleId: "99814ebd-9380-4176-9023-5eafd2d818da",
      traps: [
        {
          title: "Ascending read as descending",
          body: "Ascending order puts the LEAST reactive first, with < signs. The 2023 MCQ asked ascending and the 2026 one descending, so read that word before you pick.",
        },
        {
          title: "Putting aluminium below zinc",
          body: "Aluminium is above zinc, and zinc is above iron: Al > Zn > Fe. Many students swap aluminium and zinc.",
        },
        {
          title: "Treating hydrogen as a metal",
          body: "Hydrogen is in the series only as a marker between lead and copper. It is not a metal.",
        },
      ],
    },
  ],
};
