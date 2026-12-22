import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_DF_CONFIGURATIONS_NOTE: SubtopicNote = {
  subtopicName: "Electronic Configurations of the d-Block Elements",
  title: "Configurations of 3d Atoms and Ions",
  oneLineDefinition:
    "A 3d-series atom has argon's core, two 4s electrons and the rest in 3d, except Cr and Cu, which move one 4s electron into 3d; to form an ion, remove the 4s electrons first and then the 3d electrons.",
  whyItMatters:
    "2 questions: a 2023 one-word part asks the electronic configuration of scandium, and a 2026 written question (an OR choice) asks the number of 3d electrons in Cr³⁺ and Fe³⁺.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcdf-d-count",
      name: "Atom and ion configurations, and the 3d electron count",
      intuition:
        "Electrons go into 4s before 3d while the atom is built. Once the 3d level holds electrons it settles just below 4s, so an atom that turns into an ion gives up its 4s electrons first.",
      definition:
        "- **Atom:** \\([\\text{Ar}]\\,3d^{x}\\,4s^2\\), with x = Z − 20, for the 3d series Sc (21) to Zn (30).\n" +
        "- **Two exceptions:** Cr is \\([\\text{Ar}]\\,3d^5 4s^1\\) and Cu is \\([\\text{Ar}]\\,3d^{10} 4s^1\\), because a half-filled or completely filled d subshell is extra stable.\n" +
        "- **Ion:** take the 4s electrons first, then the rest from 3d. For the common ions, 3d electrons = Z − 18 − charge.\n" +
        "- **Full form,** when the question asks for it: \\(1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,3d^{x}\\,4s^2\\).",
      formula: {
        label: "3d electrons in an ion of the 3d series",
        latex: "\\text{3d electrons} = Z - 18 - q",
        symbols: [
          { symbol: "\\(Z\\)", meaning: "atomic number of the metal" },
          { symbol: "\\(q\\)", meaning: "charge on the ion" },
        ],
      },
      authoredExample: {
        prompt: "How many 3d electrons are there in Co²⁺ (Z = 27) and in V³⁺ (Z = 23)?",
        steps: [
          "Co (Z = 27) is \\([\\text{Ar}]\\,3d^7 4s^2\\). Co²⁺ loses the two 4s electrons: \\([\\text{Ar}]\\,3d^7\\).",
          "V (Z = 23) is \\([\\text{Ar}]\\,3d^3 4s^2\\). V³⁺ loses the two 4s electrons and one 3d electron: \\([\\text{Ar}]\\,3d^2\\).",
          "Check with the rule: Co²⁺ gives 27 − 18 − 2 = 7; V³⁺ gives 23 − 18 − 3 = 2.",
        ],
        answer: "Co²⁺ has seven 3d electrons; V³⁺ has two",
      },
      selfCheckExample: {
        prompt: "Write the full electronic configuration of nickel (Z = 28).",
        steps: ["Beyond argon there are 28 − 18 = 10 electrons: 4s takes 2 and 3d takes 8."],
        answer: "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁸ 4s², that is [Ar]3d⁸4s²",
      },
      practiceSet: [
        { prompt: "Write the electronic configuration of copper (Z = 29).", answer: "[Ar]3d¹⁰4s¹" },
        { prompt: "How many 3d electrons does Mn²⁺ (Z = 25) have?", answer: "5 (3d⁵)" },
        { prompt: "How many 3d electrons does Ti⁴⁺ (Z = 22) have?", answer: "None (3d⁰)" },
      ],
      pyqExampleId: "af1b0379-ed14-4d15-a378-e626bbe7db4d",
      traps: [
        {
          title: "Taking 3d electrons out first",
          body: "Fe²⁺ is \\([\\text{Ar}]\\,3d^6\\), not \\([\\text{Ar}]\\,3d^4 4s^2\\). The 4s pair always leaves before any 3d electron.",
        },
        {
          title: "Writing chromium as 3d⁴4s²",
          body: "Chromium is \\([\\text{Ar}]\\,3d^5 4s^1\\). Start from this real configuration when you remove electrons for a chromium ion.",
        },
        {
          title: "Putting every electron past argon into 3d",
          body: "In the atom two of them sit in 4s. Titanium (Z = 22) has four electrons beyond argon but only two in 3d: \\([\\text{Ar}]\\,3d^2 4s^2\\).",
        },
      ],
    },
  ],
};
