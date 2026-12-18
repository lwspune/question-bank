import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_PB_SO2_NOTE: SubtopicNote = {
  subtopicName: "Sulphur Dioxide",
  title: "Sulphur Dioxide: Manufacture and Reducing Action",
  oneLineDefinition:
    "How sulphur dioxide is made from sulphur and sulphide ores, and its action as a reducing agent, as with acidified potassium permanganate.",
  whyItMatters:
    "2 questions, both from the 2023 UP Board paper: the industrial manufacture of SO₂ in a long answer that also asked reactions of sulphuric acid, and SO₂ with acidified potassium permanganate with a balanced equation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcpb-so2",
      name: "Manufacture and reactions of sulphur dioxide",
      intuition:
        "Sulphur in SO₂ is at +4, halfway between sulphide and sulphate. It is most comfortable at +6, so in moist conditions it readily gives up electrons and acts as a reducing agent, turning purple permanganate colourless and orange dichromate green.",
      definition:
        "- **Manufacture:** by burning sulphur, \\(\\text{S} + \\text{O}_2 \\rightarrow \\text{SO}_2\\), or as a by-product of roasting sulphide ores: \\(4\\text{FeS}_2 + 11\\text{O}_2 \\rightarrow 2\\text{Fe}_2\\text{O}_3 + 8\\text{SO}_2\\). The gas is dried and liquefied under pressure.\n" +
        "- **Laboratory:** a sulphite is treated with dilute sulphuric acid: \\(\\text{SO}_3^{2-} + 2\\text{H}^{+} \\rightarrow \\text{H}_2\\text{O} + \\text{SO}_2\\).\n" +
        "- **Reducing agent** in the presence of moisture: it decolourises acidified KMnO₄, \\(5\\text{SO}_2 + 2\\text{MnO}_4^{-} + 2\\text{H}_2\\text{O} \\rightarrow 5\\text{SO}_4^{2-} + 4\\text{H}^{+} + 2\\text{Mn}^{2+}\\), and turns Fe³⁺ into Fe²⁺.\n" +
        "- With chlorine (charcoal catalyst) it forms sulphuryl chloride: \\(\\text{SO}_2 + \\text{Cl}_2 \\rightarrow \\text{SO}_2\\text{Cl}_2\\).\n" +
        "- It bleaches by reduction, so its bleaching is temporary (see Chlorine).",
      formula: {
        label: "SO₂ with acidified permanganate",
        latex: "5\\text{SO}_2 + 2\\text{MnO}_4^{-} + 2\\text{H}_2\\text{O} \\rightarrow 5\\text{SO}_4^{2-} + 4\\text{H}^{+} + 2\\text{Mn}^{2+}",
      },
      authoredExample: {
        prompt: "How does sulphur dioxide reduce iron(III) ions? Give the ionic equation.",
        steps: [
          "SO₂ is oxidised to sulphate, and each Fe³⁺ takes one electron.",
          "\\(2\\text{Fe}^{3+} + \\text{SO}_2 + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{Fe}^{2+} + \\text{SO}_4^{2-} + 4\\text{H}^{+}\\).",
        ],
        answer: "Fe³⁺ is reduced to Fe²⁺ and SO₂ is oxidised to SO₄²⁻",
      },
      selfCheckExample: {
        prompt: "Write the equation for the roasting of zinc blende in air.",
        steps: ["Sulphide ores give the metal oxide and SO₂ on roasting.", "\\(2\\text{ZnS} + 3\\text{O}_2 \\rightarrow 2\\text{ZnO} + 2\\text{SO}_2\\)."],
        answer: "2ZnS + 3O₂ → 2ZnO + 2SO₂",
      },
      practiceSet: [
        { prompt: "What colour change is seen when SO₂ is passed into acidified KMnO₄?", answer: "Purple to colourless" },
        { prompt: "What is the oxidation state of sulphur in SO₂?", answer: "+4" },
        { prompt: "What is formed when SO₂ and Cl₂ combine over charcoal?", answer: "Sulphuryl chloride, SO₂Cl₂" },
      ],
      pyqExampleId: "06362b0a-ce11-4757-9767-1f3c3d41d18a",
      traps: [
        {
          title: "Unbalanced permanganate equation",
          body: "Count electrons: each SO₂ gives 2, each MnO₄⁻ takes 5, so the ratio is 5 SO₂ to 2 MnO₄⁻. Then balance O with water and H with H⁺.",
        },
        {
          title: "SO₂ as an oxidising agent",
          body: "In these board questions SO₂ is the reducing agent: it is the one oxidised, to sulphate.",
        },
      ],
    },
  ],
};
