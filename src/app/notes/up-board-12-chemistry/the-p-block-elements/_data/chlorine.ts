import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_PB_CHLORINE_NOTE: SubtopicNote = {
  subtopicName: "Chlorine",
  title: "Chlorine: Deacon's Process, Reactions and Bleaching",
  oneLineDefinition:
    "Chlorine by Deacon's process, its reactions with sodium hydroxide (cold and hot), sulphur dioxide, sulphur and turpentine, and why its bleaching is permanent while that of SO₂ is temporary.",
  whyItMatters:
    "6 questions, all from the 2023 UP Board paper and nearly all equations: chlorine with cold caustic soda and with hot concentrated NaOH, with sulphur dioxide (twice), with turpentine oil and with sulphur, and Deacon's process. One reason question asked why chlorine bleaches permanently and SO₂ only for a while.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcpb-chlorine",
      name: "Preparation and reactions of chlorine",
      intuition:
        "Chlorine wants an electron, so it takes hydrogen from compounds, adds to other molecules, and in alkali it splits itself: one atom goes down to chloride while another goes up to hypochlorite, or, when hot, to chlorate. Its bleaching comes from the oxygen it frees from water, which destroys the colour for good.",
      definition:
        "- **Deacon's process:** \\(4\\text{HCl} + \\text{O}_2 \\xrightarrow{\\text{CuCl}_2,\\ 723\\,\\text{K}} 2\\text{Cl}_2 + 2\\text{H}_2\\text{O}\\). Laboratory: MnO₂ with concentrated HCl.\n" +
        "- **Cold, dilute NaOH:** \\(2\\text{NaOH} + \\text{Cl}_2 \\rightarrow \\text{NaCl} + \\text{NaOCl} + \\text{H}_2\\text{O}\\) (hypochlorite).\n" +
        "- **Hot, concentrated NaOH:** \\(6\\text{NaOH} + 3\\text{Cl}_2 \\rightarrow 5\\text{NaCl} + \\text{NaClO}_3 + 3\\text{H}_2\\text{O}\\) (chlorate).\n" +
        "- **With SO₂** (charcoal): \\(\\text{SO}_2 + \\text{Cl}_2 \\rightarrow \\text{SO}_2\\text{Cl}_2\\). **With sulphur:** \\(\\text{S}_8 + 4\\text{Cl}_2 \\rightarrow 4\\text{S}_2\\text{Cl}_2\\).\n" +
        "- **With turpentine** (it takes the hydrogen, leaving soot): \\(\\text{C}_{10}\\text{H}_{16} + 8\\text{Cl}_2 \\rightarrow 16\\text{HCl} + 10\\text{C}\\).\n" +
        "- **Bleaching:** moist chlorine gives nascent oxygen, \\(\\text{Cl}_2 + \\text{H}_2\\text{O} \\rightarrow 2\\text{HCl} + [\\text{O}]\\), which **oxidises** the dye; the oxidised product stays colourless, so the bleaching is **permanent**. SO₂ bleaches by **reduction** (nascent hydrogen), and air slowly re-oxidises the product, so its bleaching is **temporary**.",
      formula: {
        label: "Chlorine with hot, concentrated NaOH",
        latex: "6\\text{NaOH} + 3\\text{Cl}_2 \\rightarrow 5\\text{NaCl} + \\text{NaClO}_3 + 3\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "What happens when chlorine is passed through dry slaked lime?",
        steps: [
          "Chlorine reacts with calcium hydroxide as it does with cold alkali, giving a hypochlorite.",
          "\\(2\\text{Ca(OH)}_2 + 2\\text{Cl}_2 \\rightarrow \\text{Ca(OCl)}_2 + \\text{CaCl}_2 + 2\\text{H}_2\\text{O}\\).",
        ],
        answer: "Bleaching powder is formed",
      },
      selfCheckExample: {
        prompt: "In the reaction of chlorine with cold NaOH, what happens to the oxidation state of chlorine?",
        steps: ["One chlorine atom goes from 0 to −1 (NaCl).", "The other goes from 0 to +1 (NaOCl)."],
        answer: "It is both reduced and oxidised (disproportionation)",
      },
      practiceSet: [
        { prompt: "Name the catalyst in Deacon's process.", answer: "Copper(II) chloride, CuCl₂" },
        { prompt: "What is formed when chlorine reacts with sulphur dioxide?", answer: "Sulphuryl chloride, SO₂Cl₂" },
        { prompt: "Why does a turpentine-soaked paper catch fire in chlorine?", answer: "Chlorine takes the hydrogen to form HCl in a strongly exothermic reaction, leaving carbon" },
      ],
      pyqExampleId: "837b759e-f7f8-43e5-b0a6-eba3ddce3872",
      traps: [
        {
          title: "Hot and cold alkali swapped",
          body: "Cold dilute NaOH gives hypochlorite (NaOCl); hot concentrated NaOH gives chlorate (NaClO₃). Read the condition before writing the product.",
        },
        {
          title: "Bleaching without the mechanism",
          body: "Say HOW each bleaches: chlorine by oxidation (permanent), SO₂ by reduction (temporary, as air re-oxidises the product).",
        },
      ],
    },
  ],
};
