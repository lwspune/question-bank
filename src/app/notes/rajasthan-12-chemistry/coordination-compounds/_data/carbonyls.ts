import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_CC_CARBONYLS_NOTE: SubtopicNote = {
  subtopicName: "Bonding in Metal Carbonyls",
  title: "Metal Carbonyls: Zero Oxidation State and Synergic Bonding",
  oneLineDefinition:
    "In a neutral homoleptic carbonyl such as Ni(CO)₄ or Fe(CO)₅ every ligand is neutral CO, so the metal is in the zero oxidation state; CO gives the metal a σ pair, and the metal returns π electron density to CO.",
  whyItMatters:
    "3 questions, one each in 2020, 2025 and 2026, and all three ask the same thing: the oxidation state of the metal in a carbonyl (nickel in 2020 and 2026, iron as a fill in the blank in 2025). The answer is a single word, zero, but a line of working shows why.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjccc-carbonyl-state",
      name: "Oxidation state of the metal in a carbonyl, and the synergic bond",
      intuition:
        "Carbon monoxide carries no charge, and a carbonyl such as tetracarbonylnickel carries none either. So there is nothing for the metal's charge to balance, and it must be zero. The bond is strong because electron density flows both ways between the metal and CO.",
      definition:
        "- **Oxidation number of the central atom:** the charge it would carry if every ligand were removed with the electron pair it shares with the metal.\n" +
        "- Neutral ligands (CO, NH₃, H₂O, en) count 0; anionic ligands count their charge (Cl⁻ and CN⁻ are −1).\n" +
        "- **Homoleptic carbonyls** contain only CO ligands. Tetracarbonylnickel(0) is tetrahedral, pentacarbonyliron(0) is trigonal bipyramidal and hexacarbonylchromium(0) is octahedral.\n" +
        "- CO binds the metal through its **carbon** atom.\n" +
        "- **σ bond:** the carbon lone pair is donated into a vacant metal orbital.\n" +
        "- **π bond:** a filled metal d orbital donates a pair of electrons back into the vacant antibonding π* orbital of CO.\n" +
        "- **Synergic bonding:** each bond strengthens the other, so the metal-carbon bond has σ and π character and the carbonyl is stable.",
      formula: {
        label: "Charge balance on a coordination entity",
        latex: "x + \\sum (\\text{charges of the ligands}) = \\text{charge on the entity}",
        symbols: [
          { symbol: "\\(x\\)", meaning: "oxidation state of the central metal" },
        ],
      },
      authoredExample: {
        prompt: "Find the oxidation state of chromium in [Cr(CO)₆] and give its shape.",
        steps: [
          "CO is neutral and the entity has no charge.",
          "\\(x + 6(0) = 0\\), so \\(x = 0\\).",
          "Six CO ligands round chromium: octahedral.",
        ],
        answer: "Zero; octahedral",
      },
      selfCheckExample: {
        prompt: "Find the oxidation state of iron in [Fe(CO)₄Br₂].",
        steps: ["CO is neutral and each bromido is \\(-1\\): \\(x + 0 + 2(-1) = 0\\)."],
        answer: "+2 (a carbonyl is zero only when every ligand is neutral)",
      },
      practiceSet: [
        { prompt: "What is the oxidation state of manganese in [Mn₂(CO)₁₀]?", answer: "Zero" },
        { prompt: "Through which atom does CO bind a metal in a carbonyl?", answer: "Through the carbon atom" },
        { prompt: "What is the shape of pentacarbonyliron(0)?", answer: "Trigonal bipyramidal" },
      ],
      pyqExampleId: "c9d8247a-adce-4700-b0c2-86b78c60c0d5",
      traps: [
        {
          title: "Number of CO ligands written as the oxidation state",
          body: "Six CO ligands give chromium a coordination number of 6, not an oxidation state of +6. CO is neutral, so the metal stays at zero.",
        },
        {
          title: "Bond drawn through oxygen",
          body: "The carbon atom donates its lone pair, so the link is M-C-O. Writing M-O-C for a carbonyl is wrong.",
        },
      ],
    },
  ],
};
