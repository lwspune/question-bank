import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_DF_COMPOUNDS_NOTE: SubtopicNote = {
  subtopicName: "Some Important Compounds of Transition Elements",
  title: "Making Potassium Dichromate and the Oxidising Power of Permanganate",
  oneLineDefinition:
    "Potassium dichromate is made from chromite ore in three steps (fusion with sodium carbonate in air, acidification, exchange with KCl); potassium permanganate and dichromate are strong oxidising agents whose products depend on the medium.",
  whyItMatters:
    "5 questions: the three equations for making potassium dichromate from chromite ore were asked at every sitting in the bank, as a 3-mark question in 2024, 2025 and 2026 (Exam 2) and as a fill in the equations question in 2026 (Exam 1). A 2026 (Exam 2) MCQ names the metal whose acidic, covalent oxide gives an oxoanion that oxidises iodide to iodate.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacdf-chromite-route",
      name: "Potassium dichromate from chromite ore",
      intuition:
        "Chromium in the ore is first pushed up to the +6 state by air, giving a yellow chromate. Acid then joins two chromate ions into one orange dichromate ion. Finally the sodium salt is swapped for the potassium salt, which dissolves less and so comes out as crystals.",
      definition:
        "- **Step 1, fusion:** chromite ore, FeCr₂O₄, is fused with sodium carbonate in free access of air: \\(4\\text{FeCr}_2\\text{O}_4 + 8\\text{Na}_2\\text{CO}_3 + 7\\text{O}_2 \\rightarrow 8\\text{Na}_2\\text{CrO}_4 + 2\\text{Fe}_2\\text{O}_3 + 8\\text{CO}_2\\)\n" +
        "- **Step 2, acidification:** the yellow sodium chromate solution is filtered and acidified with sulphuric acid, giving orange sodium dichromate: \\(2\\text{Na}_2\\text{CrO}_4 + 2\\text{H}^+ \\rightarrow \\text{Na}_2\\text{Cr}_2\\text{O}_7 + 2\\text{Na}^+ + \\text{H}_2\\text{O}\\)\n" +
        "- **Step 3, conversion:** sodium dichromate is more soluble than potassium dichromate, so its solution is treated with potassium chloride and orange crystals of K₂Cr₂O₇ separate: \\(\\text{Na}_2\\text{Cr}_2\\text{O}_7 + 2\\text{KCl} \\rightarrow \\text{K}_2\\text{Cr}_2\\text{O}_7 + 2\\text{NaCl}\\)\n" +
        "- **pH decides the ion:** chromate and dichromate change into each other with pH, and chromium stays +6 in both: \\(2\\text{CrO}_4^{2-} + 2\\text{H}^+ \\rightarrow \\text{Cr}_2\\text{O}_7^{2-} + \\text{H}_2\\text{O}\\) and \\(\\text{Cr}_2\\text{O}_7^{2-} + 2\\text{OH}^- \\rightarrow 2\\text{CrO}_4^{2-} + \\text{H}_2\\text{O}\\).\n" +
        "- **Structures:** the chromate ion is tetrahedral; the dichromate ion is two tetrahedra sharing one corner, with a Cr-O-Cr angle of 126°.\n" +
        "- **As an oxidant in acid:** \\(\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\rightarrow 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}\\). It is used in the leather industry and for making azo compounds.",
      table: {
        columns: ["Step", "What is done", "Product and its colour"],
        rows: [
          {
            cells: ["1", "Chromite ore fused with Na₂CO₃ in air", "Sodium chromate, Na₂CrO₄ (yellow)"],
            noteAmber: "Asked at every sitting in the bank: 2024, 2025 and both 2026 exams.",
          },
          { cells: ["2", "Filtered solution acidified with H₂SO₄", "Sodium dichromate, Na₂Cr₂O₇ (orange)"] },
          { cells: ["3", "Solution treated with KCl", "Potassium dichromate, K₂Cr₂O₇ (orange crystals)"] },
        ],
      },
      practiceSet: [
        { prompt: "What colour change is seen when an alkali is added to a dichromate solution? Write the ionic equation.", answer: "Orange to yellow: \\(\\text{Cr}_2\\text{O}_7^{2-} + 2\\text{OH}^- \\rightarrow 2\\text{CrO}_4^{2-} + \\text{H}_2\\text{O}\\)" },
        { prompt: "Why is sodium dichromate converted into potassium dichromate using KCl?", answer: "Potassium dichromate is less soluble, so it crystallises out of the solution" },
        { prompt: "What is the oxidation state of chromium in sodium chromate and in potassium dichromate?", answer: "+6 in both" },
      ],
      pyqExampleId: "c03d51d4-44bc-4216-a21c-95bb3fd167f0",
      traps: [
        {
          title: "Leaving out the air",
          body: "The fusion needs oxygen from the air to raise chromium to +6. An equation without O₂ on the left cannot be balanced and loses the step's mark.",
        },
        {
          title: "Writing KOH or K₂SO₄ in the last step",
          body: "The last step is an exchange with potassium CHLORIDE, giving K₂Cr₂O₇ and NaCl.",
        },
        {
          title: "Thinking acid changes the oxidation state",
          body: "Chromate to dichromate is a change of pH only. Chromium is +6 on both sides, so it is not a redox step.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacdf-mno4-medium",
      name: "Permanganate and dichromate as oxidising agents",
      intuition:
        "Manganese at +7 is greedy for electrons, but how many it takes depends on the solution. In acid it falls all the way to Mn²⁺; in neutral or faintly alkaline solution it stops at MnO₂. The product of the other reactant changes with it.",
      definition:
        "- **Acidic covalent oxides:** in high oxidation states the oxides are acidic and covalent: Mn₂O₇ gives HMnO₄, and CrO₃ gives H₂CrO₄ and H₂Cr₂O₇.\n" +
        "- **Making KMnO₄:** MnO₂ is fused with KOH and an oxidising agent: \\(2\\text{MnO}_2 + 4\\text{KOH} + \\text{O}_2 \\rightarrow 2\\text{K}_2\\text{MnO}_4 + 2\\text{H}_2\\text{O}\\). The dark green manganate disproportionates in neutral or acid solution: \\(3\\text{MnO}_4^{2-} + 4\\text{H}^+ \\rightarrow 2\\text{MnO}_4^- + \\text{MnO}_2 + 2\\text{H}_2\\text{O}\\).\n" +
        "- **Ions:** manganate (MnO₄²⁻, green, paramagnetic with one unpaired electron) and permanganate (MnO₄⁻, purple, diamagnetic) are both tetrahedral.\n" +
        "- **In acid:** \\(\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\rightarrow \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}\\). Iodide gives iodine, Fe²⁺ gives Fe³⁺, oxalate gives CO₂ (at 333 K).\n" +
        "- **In neutral or faintly alkaline solution:** \\(\\text{MnO}_4^- + 2\\text{H}_2\\text{O} + 3e^- \\rightarrow \\text{MnO}_2 + 4\\text{OH}^-\\). Iodide gives IODATE: \\(2\\text{MnO}_4^- + \\text{H}_2\\text{O} + \\text{I}^- \\rightarrow 2\\text{MnO}_2 + 2\\text{OH}^- + \\text{IO}_3^-\\); thiosulphate gives sulphate.\n" +
        "- **Acidified dichromate** oxidises iodide to iodine, Sn²⁺ to Sn⁴⁺, H₂S to sulphur and Fe²⁺ to Fe³⁺.",
      table: {
        columns: ["Oxidising agent and medium", "Reducing agent", "Product"],
        rows: [
          { cells: ["KMnO₄, acid", "Iodide, I⁻", "Iodine, I₂"] },
          {
            cells: ["KMnO₄, neutral or faintly alkaline", "Iodide, I⁻", "Iodate, IO₃⁻ (and MnO₂)"],
            noteAmber: "Board 2026 (Exam 2) asked the metal whose oxoanion oxidises iodide to iodate.",
          },
          { cells: ["KMnO₄, acid", "Iron(II), Fe²⁺", "Iron(III), Fe³⁺"] },
          { cells: ["KMnO₄, acid", "Oxalate, C₂O₄²⁻", "Carbon dioxide"] },
          { cells: ["KMnO₄, neutral", "Thiosulphate, S₂O₃²⁻", "Sulphate, SO₄²⁻"] },
          { cells: ["K₂Cr₂O₇, acid", "Iodide, I⁻", "Iodine, I₂"] },
        ],
      },
      practiceSet: [
        { prompt: "State the colour and the magnetic nature of the manganate ion.", answer: "Green, and paramagnetic (one unpaired electron)" },
        { prompt: "Why are permanganate titrations not done in the presence of hydrochloric acid?", answer: "Permanganate oxidises hydrochloric acid to chlorine" },
        { prompt: "What does acidified potassium dichromate change tin(II) ions into?", answer: "Tin(IV) ions, Sn⁴⁺" },
      ],
      pyqExampleId: "1cde0437-0792-4622-b0b0-5224d058b864",
      traps: [
        {
          title: "Iodine in every medium",
          body: "Only in acid does permanganate give I₂. In neutral or faintly alkaline solution iodide goes up to iodate, IO₃⁻, and permanganate goes down to MnO₂.",
        },
        {
          title: "Choosing chromium for the iodate clue",
          body: "CrO₃ is also an acidic oxide, but acidified dichromate oxidises iodide only to iodine. The iodate clue points to manganese.",
        },
        {
          title: "Mixing up the two MnO₄ ions",
          body: "Manganate is MnO₄²⁻ (Mn +6, green); permanganate is MnO₄⁻ (Mn +7, purple). The 2− charge belongs to manganate.",
        },
      ],
    },
  ],
};
