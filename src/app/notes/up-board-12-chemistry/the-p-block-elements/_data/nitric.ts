import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_PB_NITRIC_NOTE: SubtopicNote = {
  subtopicName: "Nitric Acid",
  title: "Nitric Acid: Ostwald Process and Oxidising Action",
  oneLineDefinition:
    "Nitric acid in the laboratory and by the Ostwald process, the brown ring test for nitrate, and how nitric acid oxidises metals and non-metals, with products that change with its concentration.",
  whyItMatters:
    "7 questions, all from the 2023 UP Board paper. The Ostwald process came twice as a long answer, once with the test for nitrate; the rest were equations: zinc with dilute or concentrated acid and iodine with nitric acid (three times each, counting one long answer that asked both), and the laboratory preparation from sodium nitrate.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcpb-ostwald",
      name: "Preparation of nitric acid: the Ostwald process",
      intuition:
        "Nitric acid is built from ammonia in three oxidation steps, each pushing nitrogen to a higher state: ammonia to nitric oxide over hot platinum, nitric oxide to nitrogen dioxide in air, and nitrogen dioxide into water as the acid. The NO given off in the last step is sent back to the start.",
      definition:
        "- **Laboratory:** sodium or potassium nitrate is heated with concentrated sulphuric acid, and nitric acid distils over: \\(\\text{NaNO}_3 + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{NaHSO}_4 + \\text{HNO}_3\\).\n" +
        "- **Ostwald process, step 1:** catalytic oxidation of ammonia over Pt/Rh gauze at about 500 K and 9 bar: \\(4\\text{NH}_3 + 5\\text{O}_2 \\rightarrow 4\\text{NO} + 6\\text{H}_2\\text{O}\\).\n" +
        "- **Step 2:** \\(2\\text{NO} + \\text{O}_2 \\rightleftharpoons 2\\text{NO}_2\\).\n" +
        "- **Step 3:** \\(3\\text{NO}_2 + \\text{H}_2\\text{O} \\rightarrow 2\\text{HNO}_3 + \\text{NO}\\); the NO is recycled. The acid is concentrated to about 68% by distillation and to 98% with concentrated H₂SO₄.\n" +
        "- **Brown ring test for NO₃⁻:** add FeSO₄ solution to the nitrate solution, then pour concentrated H₂SO₄ down the side. A brown ring of \\([\\text{Fe(H}_2\\text{O)}_5(\\text{NO})]^{2+}\\) forms where the layers meet.",
      formula: {
        label: "Ostwald process, first step",
        latex: "4\\text{NH}_3 + 5\\text{O}_2 \\xrightarrow{\\text{Pt/Rh},\\ 500\\,\\text{K},\\ 9\\,\\text{bar}} 4\\text{NO} + 6\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Write the three equations of the Ostwald process in order.",
        steps: [
          "\\(4\\text{NH}_3 + 5\\text{O}_2 \\xrightarrow{\\text{Pt/Rh}} 4\\text{NO} + 6\\text{H}_2\\text{O}\\).",
          "\\(2\\text{NO} + \\text{O}_2 \\rightleftharpoons 2\\text{NO}_2\\).",
          "\\(3\\text{NO}_2 + \\text{H}_2\\text{O} \\rightarrow 2\\text{HNO}_3 + \\text{NO}\\).",
        ],
        answer: "Ammonia → NO → NO₂ → HNO₃, with the NO from step 3 recycled",
      },
      selfCheckExample: {
        prompt: "What compound causes the brown ring in the test for nitrate?",
        steps: ["NO formed from the nitrate binds to iron(II).", "It gives the complex \\([\\text{Fe(H}_2\\text{O)}_5(\\text{NO})]^{2+}\\)."],
        answer: "The pentaaquanitrosyliron(II) ion",
      },
      practiceSet: [
        { prompt: "Name the catalyst in the Ostwald process.", answer: "Platinum-rhodium gauze" },
        { prompt: "How is nitric acid made in the laboratory?", answer: "By heating sodium (or potassium) nitrate with concentrated sulphuric acid" },
        { prompt: "Up to what strength can nitric acid be concentrated by distillation alone?", answer: "About 68%" },
      ],
      pyqExampleId: "ab891dec-1db8-4935-97b7-7cd416c0f8ce",
      traps: [
        {
          title: "Iron as the Ostwald catalyst",
          body: "Iron is the Haber catalyst. The Ostwald process uses platinum-rhodium gauze.",
        },
        {
          title: "Skipping the recycled NO",
          body: "Step 3 gives back one NO for every three NO₂; saying it is recycled earns the last mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcpb-nitric-oxidising",
      name: "Nitric acid as an oxidising agent",
      intuition:
        "Nitric acid oxidises because its nitrogen, at +5, readily takes electrons. How far it goes down depends on how much acid there is: concentrated acid stops at NO₂, dilute acid goes further, and a reactive metal such as zinc in dilute acid drives it to N₂O or even ammonium ions.",
      definition:
        "- **Concentrated acid** is usually reduced to **NO₂**; **dilute** acid to **NO**, or with an active metal like zinc to **N₂O**.\n" +
        "- Zinc, dilute: \\(4\\text{Zn} + 10\\text{HNO}_3 \\rightarrow 4\\text{Zn(NO}_3)_2 + 5\\text{H}_2\\text{O} + \\text{N}_2\\text{O}\\).\n" +
        "- Zinc, concentrated: \\(\\text{Zn} + 4\\text{HNO}_3 \\rightarrow \\text{Zn(NO}_3)_2 + 2\\text{H}_2\\text{O} + 2\\text{NO}_2\\).\n" +
        "- Copper, dilute: \\(3\\text{Cu} + 8\\text{HNO}_3 \\rightarrow 3\\text{Cu(NO}_3)_2 + 2\\text{NO} + 4\\text{H}_2\\text{O}\\); concentrated gives NO₂.\n" +
        "- **Non-metals** go to their highest oxyacid: iodine to iodic acid, \\(\\text{I}_2 + 10\\text{HNO}_3 \\rightarrow 2\\text{HIO}_3 + 10\\text{NO}_2 + 4\\text{H}_2\\text{O}\\); carbon to CO₂, sulphur to H₂SO₄, phosphorus to H₃PO₄.\n" +
        "- Some metals (Cr, Al) do not dissolve in concentrated nitric acid: a thin oxide film makes them **passive**.",
      formula: {
        label: "Zinc with dilute nitric acid",
        latex: "4\\text{Zn} + 10\\text{HNO}_3(\\text{dil.}) \\rightarrow 4\\text{Zn(NO}_3)_2 + 5\\text{H}_2\\text{O} + \\text{N}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Write the equations for copper with dilute and with concentrated nitric acid.",
        steps: [
          "Dilute acid is reduced to NO: \\(3\\text{Cu} + 8\\text{HNO}_3 \\rightarrow 3\\text{Cu(NO}_3)_2 + 2\\text{NO} + 4\\text{H}_2\\text{O}\\).",
          "Concentrated acid is reduced to NO₂: \\(\\text{Cu} + 4\\text{HNO}_3 \\rightarrow \\text{Cu(NO}_3)_2 + 2\\text{NO}_2 + 2\\text{H}_2\\text{O}\\).",
        ],
        answer: "Dilute gives NO; concentrated gives brown NO₂",
      },
      selfCheckExample: {
        prompt: "What does concentrated nitric acid turn sulphur into?",
        steps: ["Non-metals are oxidised to their highest oxyacid.", "\\(\\text{S}_8 + 48\\text{HNO}_3 \\rightarrow 8\\text{H}_2\\text{SO}_4 + 48\\text{NO}_2 + 16\\text{H}_2\\text{O}\\)."],
        answer: "Sulphuric acid, with NO₂ given off",
      },
      practiceSet: [
        { prompt: "Which gas is given off when zinc reacts with dilute nitric acid?", answer: "Nitrous oxide, N₂O" },
        { prompt: "Why does aluminium not dissolve in concentrated nitric acid?", answer: "A thin protective oxide film forms on it (passivity)" },
        { prompt: "What acid is formed when iodine is oxidised by concentrated nitric acid?", answer: "Iodic acid, HIO₃" },
      ],
      pyqExampleId: "3138ab76-2ddb-4322-bff6-8193c9d4e422",
      traps: [
        {
          title: "Hydrogen from nitric acid",
          body: "Metals do not give hydrogen with nitric acid, because the acid oxidises any hydrogen at once. The gas is an oxide of nitrogen.",
        },
        {
          title: "One equation for both strengths",
          body: "The product depends on concentration. Write the dilute and the concentrated equations separately when the question says \"zinc and nitric acid\".",
        },
      ],
    },
  ],
};
