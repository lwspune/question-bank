import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_PB_HCL_NOTE: SubtopicNote = {
  subtopicName: "Hydrogen Chloride",
  title: "Hydrogen Chloride and Aqua Regia",
  oneLineDefinition:
    "Hydrogen chloride and its solution, hydrochloric acid, and aqua regia: what it is and how it dissolves gold and platinum.",
  whyItMatters:
    "1 question, a long answer in the 2023 UP Board paper: what aqua regia is and how it reacts with gold and with platinum. Learn the 3 : 1 ratio and the two ionic equations.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcpb-aqua-regia",
      name: "Aqua regia",
      intuition:
        "Gold and platinum resist each acid alone. Nitric acid can oxidise a few atoms of gold, but the ions go straight back; hydrochloric acid cannot oxidise gold at all. Mixed, the nitric acid oxidises the metal and the chloride ions at once lock the metal ions into stable chloro complexes, so the reaction keeps going.",
      definition:
        "- **Hydrogen chloride** is made in the laboratory by heating sodium chloride with concentrated sulphuric acid: \\(\\text{NaCl} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{NaHSO}_4 + \\text{HCl}\\). Its water solution is hydrochloric acid.\n" +
        "- **Aqua regia:** three parts of concentrated HCl and one part of concentrated HNO₃ by volume. It dissolves noble metals such as gold and platinum.\n" +
        "- **Gold:** \\(\\text{Au} + 4\\text{H}^{+} + \\text{NO}_3^{-} + 4\\text{Cl}^{-} \\rightarrow [\\text{AuCl}_4]^{-} + \\text{NO} + 2\\text{H}_2\\text{O}\\).\n" +
        "- **Platinum:** \\(3\\text{Pt} + 16\\text{H}^{+} + 4\\text{NO}_3^{-} + 18\\text{Cl}^{-} \\rightarrow 3[\\text{PtCl}_6]^{2-} + 4\\text{NO} + 8\\text{H}_2\\text{O}\\).",
      formula: {
        label: "Gold in aqua regia",
        latex: "\\text{Au} + 4\\text{H}^{+} + \\text{NO}_3^{-} + 4\\text{Cl}^{-} \\rightarrow [\\text{AuCl}_4]^{-} + \\text{NO} + 2\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Show that the equation for gold in aqua regia is balanced for charge.",
        steps: [
          "Left: 4(+1) + (−1) + 4(−1) = −1.",
          "Right: [AuCl₄]⁻ is −1; NO and H₂O are neutral, so −1.",
        ],
        answer: "Both sides carry a charge of −1",
      },
      selfCheckExample: {
        prompt: "What is the oxidation state of gold in [AuCl₄]⁻?",
        steps: ["Four Cl⁻ give −4 and the ion is −1.", "So gold is +3."],
        answer: "+3",
      },
      practiceSet: [
        { prompt: "In what ratio are HCl and HNO₃ mixed to make aqua regia?", answer: "3 : 1 by volume" },
        { prompt: "What complex ion does platinum form in aqua regia?", answer: "[PtCl₆]²⁻" },
        { prompt: "How is hydrogen chloride made in the laboratory?", answer: "By heating sodium chloride with concentrated sulphuric acid" },
      ],
      pyqExampleId: "cdc6addf-6bd3-4ebc-a203-94d99c1bbaab",
      traps: [
        {
          title: "The ratio reversed",
          body: "Aqua regia is 3 HCl : 1 HNO₃, not the other way round.",
        },
        {
          title: "Leaving out the chloride",
          body: "The chloride ions matter as much as the nitric acid: they form [AuCl₄]⁻ and [PtCl₆]²⁻, which is why the metal dissolves.",
        },
      ],
    },
  ],
};
