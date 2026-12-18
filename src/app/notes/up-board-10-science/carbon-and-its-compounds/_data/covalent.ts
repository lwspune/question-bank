import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_CC_COVALENT_NOTE: SubtopicNote = {
  subtopicName: "Covalent Bonding in Carbon",
  title: "Covalent Bonding and the Versatile Nature of Carbon",
  oneLineDefinition:
    "Carbon has four outer electrons, so it shares them in four covalent bonds; its catenation and tetravalency let it form millions of compounds and several allotropes.",
  whyItMatters:
    "9 questions. Five are MCQs: the valency of carbon (2025, twice), the bond in a nitrogen molecule (2025), the name for carbon's chain-forming power (2026) and the football-shaped allotrope (2026). The long answers ask the versatile nature of carbon (2025, twice), the covalent bond in carbon (2026) and allotropy with two allotropes of carbon (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utscc-covalent",
      name: "Why carbon forms covalent bonds",
      intuition:
        "Carbon is stuck halfway to a full shell. Taking four extra electrons or throwing four away both cost too much, so it does the cheaper thing: it shares. Each shared pair is one bond, and carbon needs four of them.",
      definition:
        "- Carbon (atomic number 6) is 2, 4: it has **four valence electrons**.\n" +
        "- Gaining four (C⁴⁻) is hard because six protons cannot hold ten electrons; losing four (C⁴⁺) needs too much energy.\n" +
        "- So carbon **shares** its electrons. A bond formed by sharing a pair of electrons between two atoms is a **covalent bond**. Carbon forms four of them: it is **tetravalent** (valency 4) in all its compounds, even in benzene, C₆H₆.\n" +
        "- Sharing one pair makes a single bond, two pairs a double bond, three pairs a triple bond. Nitrogen (2, 5) needs three more electrons, so N₂ has a **triple bond**: \\(\\text{N}\\equiv\\text{N}\\).\n" +
        "- Covalent compounds have low melting and boiling points and do not conduct electricity, because they form no ions.",
      formula: {
        label: "Methane: four shared pairs",
        latex: "\\text{C}\\,(2,4) + 4\\,\\text{H}\\,(1) \\rightarrow \\text{CH}_4:\\ 4 \\text{ single covalent bonds}",
      },
      authoredExample: {
        prompt: "Show the bonding in an oxygen molecule, O₂. Oxygen is 2, 6.",
        steps: [
          "Each oxygen atom has six outer electrons and needs two more for an octet.",
          "The two atoms each share two electrons, so two pairs are shared between them.",
          "Two shared pairs make a double bond: \\(\\text{O}=\\text{O}\\). Each atom now counts eight outer electrons.",
        ],
        answer: "Two shared pairs: a double covalent bond, O=O",
      },
      practiceSet: [
        { prompt: "What is the valency of carbon in ethane, C₂H₆?", answer: "4" },
        { prompt: "Why does carbon not form a C⁴⁺ ion?", answer: "Removing four electrons needs a very large amount of energy" },
        { prompt: "How many electron pairs are shared in a triple bond?", answer: "Three" },
      ],
      pyqExampleId: "c02bcae7-93db-4352-959b-0181658e7462",
      traps: [
        {
          title: "Counting atoms instead of bonds",
          body: "In benzene each carbon is joined to only three atoms, but one of those links is a double bond, so carbon still makes four bonds. Valency is 4, not 3 or 6.",
        },
        {
          title: "No example in the long answer",
          body: "\"Explain the covalent bond in carbon\" wants an example: methane with four shared pairs, and if possible a double or triple bond as well.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utscc-versatile",
      name: "Versatile nature of carbon",
      intuition:
        "Lego bricks that clip to each other in long rows and also to bricks of other colours can build almost anything. Carbon atoms are like that: they join to each other without limit and to many other elements.",
      definition:
        "- Carbon forms several million compounds, more than all other elements put together. Two properties explain this.\n" +
        "- **Catenation:** carbon atoms link with other carbon atoms by strong covalent bonds to form long chains, branched chains and rings. The carbon-carbon bond is strong, so these big molecules are stable.\n" +
        "- **Tetravalency:** each carbon can bond with four other atoms, of carbon or of hydrogen, oxygen, nitrogen, sulphur or chlorine. Carbon is small, so these bonds are strong.\n" +
        "- Carbon atoms can also join by double and triple bonds, and one molecular formula can have more than one structure (isomers), which adds still more compounds.",
      table: {
        columns: ["What carbon forms", "Example"],
        rows: [
          { cells: ["Straight chain", "Butane, CH₃CH₂CH₂CH₃"] },
          { cells: ["Branched chain", "Isobutane, with a CH₃ branch on the middle carbon"] },
          { cells: ["Ring", "Cyclohexane, C₆H₁₂"] },
          { cells: ["Bonds to other elements", "CH₃OH, CH₃Cl, CH₃NH₂"] },
        ],
      },
      practiceSet: [
        { prompt: "What is catenation?", answer: "The power of carbon atoms to link with each other to form long chains, branches and rings" },
        { prompt: "Give the two main reasons for the large number of carbon compounds.", answer: "Catenation and tetravalency" },
        { prompt: "Why are carbon compounds stable?", answer: "Carbon is small, so its bonds with itself and other elements are strong" },
      ],
      pyqExampleId: "53043936-96ff-40b1-a9b6-8a84a794e8a9",
      traps: [
        {
          title: "Catenation and tetravalency confused",
          body: "CATENATION is carbon joining to carbon in chains; TETRAVALENCY is carbon having four bonds. The 2026 MCQ lists both.",
        },
        {
          title: "Properties without examples",
          body: "\"Explain by citing example\" wants a chain, a branch and a ring named or drawn. A definition alone earns part of the marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utscc-allotropes",
      name: "Allotropes of carbon",
      intuition:
        "The same carbon atoms, packed three different ways, give the hardest natural substance, a soft slippery pencil lead, and a hollow football of 60 atoms.",
      definition:
        "- **Allotropy:** an element existing in two or more forms with different physical properties but the same chemical properties. The forms are **allotropes**; they differ in how their atoms are arranged.\n" +
        "- All allotropes of carbon burn in oxygen to give only carbon dioxide, which shows they are the same element.",
      table: {
        columns: ["Allotrope", "Structure", "Properties"],
        rows: [
          { cells: ["Diamond", "Each carbon bonded to four others in a rigid three-dimensional network", "Hardest natural substance; does not conduct electricity"] },
          { cells: ["Graphite", "Each carbon bonded to three others in flat hexagonal layers stacked on each other", "Soft and slippery (layers slide); good conductor of electricity"] },
          { cells: ["Fullerene (C₆₀)", "60 carbon atoms in hexagons and pentagons, shaped like a football", "Named buckminsterfullerene"] },
        ],
      },
      practiceSet: [
        { prompt: "Which allotrope of carbon conducts electricity?", answer: "Graphite" },
        { prompt: "How many carbon atoms are bonded to each carbon in diamond?", answer: "Four" },
        { prompt: "Which allotrope is shaped like a football?", answer: "Buckminsterfullerene, C₆₀" },
      ],
      pyqExampleId: "80bc2b08-cf5f-4467-bdcd-ef2661c20df7",
      traps: [
        {
          title: "Coal as an allotrope",
          body: "Coal is an impure form of carbon, not an allotrope. The MCQ on the football shape lists it as a trap.",
        },
        {
          title: "Swapping the bond counts",
          body: "DIAMOND: four bonds per carbon, so it is hard. GRAPHITE: three bonds per carbon in layers, so it is soft and conducts.",
        },
      ],
    },
  ],
};
