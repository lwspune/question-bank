import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_CC_COVALENT_NOTE: SubtopicNote = {
  subtopicName: "Covalent Bonding in Carbon",
  title: "Covalent Bonds, Counting Bonds and the Forms of Carbon",
  oneLineDefinition:
    "Carbon has four outer electrons and shares them in four covalent bonds; a hydrocarbon's bonds can be counted from its formula, and pure carbon comes as diamond, graphite and the football-shaped C₆₀.",
  whyItMatters:
    "7 questions, the biggest page of this chapter, set in every paper from 2024 to 2026. In 2024 a written answer asked what a covalent bond is with two examples, and two MCQs asked the bonds in ethane and which compound is covalent. The 2025 and 2026 MCQs asked the valency of carbon, the shape of methane, the bonds in methane and the shape of fullerene.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btscc-covalent-bond",
      name: "What a covalent bond is",
      intuition:
        "Two atoms that both want more electrons can settle the matter by sharing. Each puts one electron into a common pair, and both count that pair as their own. Nothing is given away, so no ions form.",
      definition:
        "- Carbon has atomic number 6, so its electrons are arranged **2, 4**. It needs four more for a full outer shell.\n" +
        "- It cannot **gain** four electrons: six protons cannot hold ten electrons. It cannot **lose** four: that takes too much energy.\n" +
        "- So carbon **shares**. A bond formed by **sharing a pair of electrons** between two atoms is a **covalent bond**. Both atoms reach a full outer shell.\n" +
        "- Compounds made only of covalent bonds are **covalent compounds**. They have no ions, so they do not conduct electricity and usually have low melting and boiling points.\n" +
        "- An **ionic compound** forms when a metal gives electrons to a non-metal (NaCl, KCl, MgCl₂). In an MCQ, a metal joined to a non-metal points to ionic; non-metals only point to covalent.\n" +
        "- A written answer gives the definition and then named examples, each with its formula.",
      table: {
        columns: ["Molecule", "Atoms that share", "Bond between them"],
        rows: [
          { cells: ["Hydrogen, H₂", "H and H share one pair", "Single bond, H-H"] },
          { cells: ["Oxygen, O₂", "O and O share two pairs", "Double bond, O=O"] },
          { cells: ["Nitrogen, N₂", "N and N share three pairs", "Triple bond"] },
          {
            cells: ["Methane, CH₄", "C shares one pair with each of four H", "Four single bonds"],
            noteAmber: "Board 2024 MCQ: of KCl, MgCl₂, CH₄ and NaCl, only methane is covalent.",
            pyqExampleId: "6b039ced-c3fc-4f29-840d-375b9ebd0cb3",
          },
          { cells: ["Ammonia, NH₃", "N shares one pair with each of three H", "Three single bonds"] },
        ],
      },
      practiceSet: [
        { prompt: "Which of these is covalent: CaO, CO₂ or NaBr?", answer: "CO₂: carbon and oxygen are both non-metals, so they share electrons" },
        { prompt: "How many electron pairs are shared in the bond between the two atoms of an oxygen molecule?", answer: "Two (a double bond)" },
        { prompt: "Why does a covalent compound not conduct electricity?", answer: "It has no ions to carry the charge" },
      ],
      pyqExampleId: "1ec0df70-0e72-4a3d-ab84-c25e4a31ddf6",
      traps: [
        {
          title: "Transfer written for sharing",
          body: "In a covalent bond electrons are SHARED. Writing that carbon gives or takes electrons describes an ionic bond and loses the definition mark.",
        },
        {
          title: "Examples without formulas",
          body: "When asked for two examples, write the name with the formula (methane, CH₄; ammonia, NH₃). A bare word like \"gas\" or \"water molecule\" without its formula looks unsure.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btscc-bond-count",
      name: "Valency of carbon and counting the bonds",
      intuition:
        "Every bond is one shared pair, and every pair uses one electron from each side. So if you add up the bonding electrons that all the atoms bring and halve the total, you get the number of bonds.",
      definition:
        "- Carbon makes **four bonds** in every one of its compounds, so its **valency is 4**. Carbon is called **tetravalent**. Hydrogen makes one bond (valency 1).\n" +
        "- In a hydrocarbon, each carbon brings 4 bonding electrons and each hydrogen brings 1. Two electrons make one bond.\n" +
        "- So the number of shared pairs is (4 × carbons + hydrogens) ÷ 2. In a compound with only single bonds this is the number of covalent bonds.\n" +
        "- A double bond counts as two shared pairs and a triple bond as three.\n" +
        "- Check by drawing: count the carbon-carbon bonds and the carbon-hydrogen bonds separately. Every H has exactly one bond.",
      formula: {
        label: "Shared pairs in a hydrocarbon",
        latex: "\\text{shared pairs} = \\dfrac{4 \\times n_{\\text{C}} + n_{\\text{H}}}{2}",
        symbols: [
          { symbol: "\\(n_{\\text{C}}\\)", meaning: "number of carbon atoms" },
          { symbol: "\\(n_{\\text{H}}\\)", meaning: "number of hydrogen atoms" },
        ],
      },
      authoredExample: {
        prompt: "How many covalent bonds are there in a molecule of butane, \\(\\text{C}_4\\text{H}_{10}\\)? Check by counting each kind of bond.",
        steps: [
          "Bonding electrons: \\(4 \\times 4 = 16\\) from carbon and \\(10 \\times 1 = 10\\) from hydrogen, total 26.",
          "Shared pairs \\(= 26 \\div 2 = 13\\).",
          "Check: four carbons in a chain are joined by 3 carbon-carbon bonds. Each of the 10 hydrogens has one bond to carbon: 10 carbon-hydrogen bonds.",
          "\\(3 + 10 = 13\\), which matches.",
        ],
        answer: "13 covalent bonds (3 C-C and 10 C-H)",
      },
      selfCheckExample: {
        prompt: "How many covalent bonds are there in pentane, \\(\\text{C}_5\\text{H}_{12}\\)?",
        steps: [
          "Bonding electrons: \\(5 \\times 4 + 12 = 32\\).",
          "Bonds \\(= 32 \\div 2 = 16\\): 4 carbon-carbon bonds and 12 carbon-hydrogen bonds.",
        ],
        answer: "16",
      },
      practiceSet: [
        { prompt: "How many covalent bonds are there in propane, \\(\\text{C}_3\\text{H}_8\\)?", answer: "10: 2 C-C and 8 C-H" },
        { prompt: "How many shared pairs are there in ethene, \\(\\text{C}_2\\text{H}_4\\)?", answer: "6: two in the C=C double bond and four C-H" },
        { prompt: "What is the valency of hydrogen in its compounds with carbon?", answer: "1" },
      ],
      pyqExampleId: "14df2410-c70f-4921-84fc-011e8b30e865",
      traps: [
        {
          title: "Only the C-H bonds counted",
          body: "In a chain of carbons, the carbon-carbon bonds count too. Butane has 10 C-H bonds AND 3 C-C bonds, so 13 in all, not 10.",
        },
        {
          title: "Valency taken as 6",
          body: "6 is carbon's atomic number. Its valency comes from its four outer electrons, so it is 4 in all its compounds.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btscc-shapes",
      name: "Shape of methane and the allotropes of carbon",
      intuition:
        "Four bonds around one carbon push each other as far apart as they can. They end up pointing to the four corners of a pyramid with a triangle base, a tetrahedron. Pure carbon atoms can also join each other in three very different ways.",
      definition:
        "- **Methane, CH₄:** the four C-H bonds point to the corners of a regular **tetrahedron**, with carbon at the centre. So the shape of methane is **tetrahedral**.\n" +
        "- **Allotropes** are different forms of the same element with different physical properties. Carbon has three you must know.\n" +
        "- **Diamond:** each carbon is bonded to **four** others in a rigid three-dimensional structure. It is the **hardest** substance known.\n" +
        "- **Graphite:** each carbon is bonded to **three** others in the same plane, giving hexagonal sheets laid in layers. It is smooth and slippery and a **good conductor** of electricity.\n" +
        "- **Fullerene, C₆₀:** sixty carbon atoms arranged in the **shape of a football**. It was named after the architect Buckminster Fuller, whose dome it looks like.",
      table: {
        columns: ["Form", "How each carbon is bonded", "Property to remember"],
        rows: [
          { cells: ["Diamond", "To four other carbons, in 3-D", "Hardest substance; poor conductor"] },
          { cells: ["Graphite", "To three other carbons, in flat hexagonal layers", "Slippery; good conductor"] },
          { cells: ["Fullerene C₆₀", "In hexagons and pentagons, a closed cage", "Shape of a football"] },
          {
            cells: ["Methane molecule", "Carbon at the centre, four H at the corners", "Tetrahedral shape"],
            noteAmber: "Board 2025 MCQ: the shape of methane is tetrahedral.",
            pyqExampleId: "e02cf007-5a41-4370-9284-75510f12748c",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which allotrope of carbon conducts electricity?", answer: "Graphite" },
        { prompt: "To how many other carbon atoms is each carbon bonded in diamond?", answer: "Four" },
        { prompt: "Which form of carbon is the hardest substance known?", answer: "Diamond" },
      ],
      pyqExampleId: "9e5f393f-4097-475d-8f77-6c73602183a2",
      traps: [
        {
          title: "Methane drawn as flat",
          body: "The usual drawing of methane, a cross with H at four ends, is only a picture on paper. The real molecule is tetrahedral, not square or linear.",
        },
        {
          title: "Diamond and graphite swapped",
          body: "Diamond: four bonds per carbon, hardest. Graphite: three bonds per carbon, slippery and conducting. The atoms are the same; only the bonding differs.",
        },
      ],
    },
  ],
};
