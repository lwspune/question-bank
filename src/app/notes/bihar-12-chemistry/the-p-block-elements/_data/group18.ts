import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_GROUP18_NOTE: SubtopicNote = {
  subtopicName: "Group 18 Elements",
  title: "Group 18: Noble Gases and Xenon Compounds",
  oneLineDefinition:
    "The noble gases (He, Ne, Ar, Kr, Xe, Rn) have filled ns²np⁶ shells; argon is the most abundant in air, radon is radioactive, xenon liquefies most easily and forms the most compounds, such as square planar XeF₄.",
  whyItMatters:
    "8 questions, the biggest page of the chapter: three from 2023, two each from 2024 and 2026 and one from 2025. Short answers ask why noble gases have large atomic radii (2023) and the configurations of Kr and Xe (2024). The MCQs ask which noble gas forms the most compounds, which is radioactive, the shape of XeF₄, the most abundant in air, the easiest to liquefy, and the outer configuration.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-g18-props",
      name: "Configuration and physical properties",
      intuition:
        "Noble gas atoms are held together only by weak van der Waals forces, which grow with atom size. So the bigger the atom, the higher the boiling point and the easier it is to liquefy.",
      definition:
        "- Outer configuration **ns²np⁶** (helium 1s²). Kr: [Ar]3d¹⁰4s²4p⁶; Xe: [Kr]4d¹⁰5s²5p⁶.\n" +
        "- **Large atomic radius:** the radius quoted is the **van der Waals radius** (they form no bonds), which is larger than a covalent radius.\n" +
        "- **Argon** is the most abundant in air (about 0.93%); helium comes mainly from natural gas.\n" +
        "- **Radon** is radioactive (from radium decay).\n" +
        "- Boiling point and ease of liquefaction rise down the group: **xenon** (among Ne, Ar, Kr, Xe) liquefies most easily.",
      table: {
        columns: ["Noble gas", "Fact to remember"],
        rows: [
          { cells: ["He", "Lowest boiling point; from natural gas"] },
          { cells: ["Ar", "Most abundant in air"] },
          { cells: ["Xe", "Easiest to liquefy; most compounds"] },
          { cells: ["Rn", "Radioactive"] },
        ],
      },
      practiceSet: [
        { prompt: "Which noble gas has the lowest boiling point?", answer: "Helium" },
        { prompt: "Which noble gas does not have an ns²np⁶ configuration?", answer: "Helium (1s²)" },
        { prompt: "Which noble gas comes from the decay of radium?", answer: "Radon" },
      ],
      pyqExampleId: "0bd98423-fa85-4284-9c72-54c46d1f0475",
      traps: [
        {
          title: "Helium as the most abundant in air",
          body: "ARGON is the most abundant noble gas in air. Helium is found mainly in natural gas.",
        },
        {
          title: "Comparing a noble gas's radius with covalent radii",
          body: "The noble gas value is a van der Waals radius, which is always larger. That, not a sudden jump in size, is why it looks large.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcpb-xenon",
      name: "Compounds of xenon",
      intuition:
        "Xenon's outer electrons are far from its nucleus, so its ionisation enthalpy is low enough for fluorine and oxygen to pull them into bonds. Draw the lone pairs with the bonds and VSEPR gives each shape.",
      definition:
        "- Xenon forms the most compounds: lowest ionisation enthalpy among the stable noble gases. Bartlett's O₂⁺[PtF₆]⁻ led to Xe⁺[PtF₆]⁻, the first one.\n" +
        "- **XeF₂:** 2 bond pairs, 3 lone pairs, sp³d: **linear**.\n" +
        "- **XeF₄:** 4 bond pairs, 2 lone pairs, sp³d²: **square planar**.\n" +
        "- **XeF₆:** 6 bond pairs, 1 lone pair, sp³d³: **distorted octahedral**.\n" +
        "- **XeO₃:** pyramidal; **XeOF₄:** square pyramidal.",
      table: {
        columns: ["Compound", "Bond pairs", "Lone pairs", "Shape"],
        rows: [
          { cells: ["XeF₂", "2", "3", "Linear"] },
          { cells: ["XeF₄", "4", "2", "Square planar"] },
          { cells: ["XeF₆", "6", "1", "Distorted octahedral"] },
          { cells: ["XeO₃", "3", "1", "Pyramidal"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the shape of XeF₂?", answer: "Linear" },
        { prompt: "What is the hybridisation of Xe in XeF₆?", answer: "sp³d³" },
        { prompt: "Whose work led to the first xenon compound?", answer: "Neil Bartlett's (with PtF₆)" },
      ],
      pyqExampleId: "e77ffe56-6278-4b82-ae76-93802e980705",
      traps: [
        {
          title: "XeF₄ as tetrahedral",
          body: "Xe in XeF₄ has two lone pairs as well as four bonds: six pairs in all, so the shape is SQUARE PLANAR, not tetrahedral.",
        },
      ],
    },
  ],
};
