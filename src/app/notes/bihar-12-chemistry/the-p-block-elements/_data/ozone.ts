import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_OZONE_NOTE: SubtopicNote = {
  subtopicName: "Ozone",
  title: "Ozone: A Strong Oxidising Agent",
  oneLineDefinition:
    "Ozone is unstable relative to oxygen and readily gives nascent oxygen (O₃ → O₂ + O), so it is a powerful oxidising agent: it turns PbS to PbSO₄, I⁻ to I₂, and mercury to Hg₂O (tailing of mercury).",
  whyItMatters:
    "2 questions: a 2025 short answer asks why ozone is a strong oxidising agent, and a 2026 MCQ asks what mercury gives with ozone.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-ozone",
      name: "Ozone as an oxidant",
      intuition:
        "Ozone is oxygen holding one atom too many. It lets go of that extra atom easily, and a free oxygen atom grabs electrons from almost anything nearby.",
      definition:
        "- Decomposition: \\(\\text{O}_3 \\rightarrow \\text{O}_2 + \\text{O}\\) (exothermic); the nascent O oxidises.\n" +
        "- \\(\\text{PbS} + 4\\text{O}_3 \\rightarrow \\text{PbSO}_4 + 4\\text{O}_2\\) (black to white).\n" +
        "- \\(2\\text{I}^- + \\text{H}_2\\text{O} + \\text{O}_3 \\rightarrow 2\\text{OH}^- + \\text{I}_2 + \\text{O}_2\\) (used to estimate ozone).\n" +
        "- \\(2\\text{Hg} + \\text{O}_3 \\rightarrow \\text{Hg}_2\\text{O} + \\text{O}_2\\): mercury loses its meniscus and sticks to glass (**tailing of mercury**).\n" +
        "- Made by silent electric discharge through dry oxygen; the ozone layer absorbs UV.",
      table: {
        columns: ["Ozone reacts with", "Product"],
        rows: [
          { cells: ["PbS", "PbSO₄"] },
          { cells: ["KI solution", "I₂"] },
          { cells: ["Hg", "Hg₂O (tailing of mercury)"] },
        ],
      },
      practiceSet: [
        { prompt: "How is ozone made from oxygen?", answer: "By a silent electric discharge through dry oxygen" },
        { prompt: "What colour change is seen when ozone acts on lead sulphide?", answer: "Black PbS turns to white PbSO₄" },
        { prompt: "What is 'tailing of mercury'?", answer: "Mercury sticks to glass after ozone turns it to Hg₂O" },
      ],
      pyqExampleId: "8682753b-d4e1-41c0-9f2c-57aeb929ea14",
      traps: [
        {
          title: "HgO from mercury and ozone",
          body: "Ozone gives MERCUROUS oxide, Hg₂O, not HgO.",
        },
      ],
    },
  ],
};
