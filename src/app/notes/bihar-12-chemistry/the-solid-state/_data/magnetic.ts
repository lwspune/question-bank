import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SS_MAGNETIC_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Properties",
  title: "Magnetic Properties of Solids",
  oneLineDefinition:
    "Diamagnetic substances are weakly repelled by a magnet, paramagnetic ones weakly attracted, ferromagnetic ones (Fe, Co, Ni, CrO₂) strongly attracted and can be made permanent magnets; in antiferromagnetic MnO the moments cancel.",
  whyItMatters:
    "1 question, a 2026 MCQ: which of Fe, Cu, NaCl and MnO is ferromagnetic.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcss-magnetic",
      name: "Five kinds of magnetic behaviour",
      intuition:
        "Unpaired electrons act as tiny magnets. If they point every which way the substance is only weakly attracted; if they line up together in domains it is strongly attracted; if neighbours point opposite ways they cancel.",
      definition:
        "- **Diamagnetic:** all electrons paired; weakly repelled. H₂O, NaCl, Cu, C₆H₆.\n" +
        "- **Paramagnetic:** unpaired electrons; weakly attracted; lose it when the field is removed. O₂, Cu²⁺, Fe³⁺.\n" +
        "- **Ferromagnetic:** moments aligned in domains; strongly attracted; can be magnetised permanently. **Fe, Co, Ni**, Gd, CrO₂.\n" +
        "- **Antiferromagnetic:** neighbouring moments opposite and equal; net zero. MnO.\n" +
        "- **Ferrimagnetic:** opposite but unequal; small net moment. Fe₃O₄.",
      table: {
        columns: ["Type", "Moments", "Example"],
        rows: [
          { cells: ["Diamagnetic", "All paired", "NaCl, Cu"] },
          { cells: ["Paramagnetic", "Random", "O₂"] },
          { cells: ["Ferromagnetic", "All aligned", "Fe, Co, Ni"] },
          { cells: ["Antiferromagnetic", "Opposite, equal", "MnO"] },
          { cells: ["Ferrimagnetic", "Opposite, unequal", "Fe₃O₄"] },
        ],
      },
      practiceSet: [
        { prompt: "Is Fe₃O₄ ferromagnetic or ferrimagnetic?", answer: "Ferrimagnetic" },
        { prompt: "Which metal oxide is used in audio tapes as a ferromagnetic material?", answer: "CrO₂" },
        { prompt: "What kind of substance is weakly repelled by a magnet?", answer: "Diamagnetic" },
      ],
      pyqExampleId: "49b0fccc-c05c-42f2-b593-c200260b5f5a",
      traps: [
        {
          title: "MnO as ferromagnetic",
          body: "MnO has unpaired electrons but they point in opposite directions and cancel: it is ANTIferromagnetic.",
        },
      ],
    },
  ],
};
