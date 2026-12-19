import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_CC_CARBONYLS_NOTE: SubtopicNote = {
  subtopicName: "Bonding in Metal Carbonyls",
  title: "Metal Carbonyls: Zero Oxidation State and Synergic Bonding",
  oneLineDefinition:
    "Metal carbonyls such as Ni(CO)₄ and Fe(CO)₅ have carbon monoxide as the only ligand and the metal in the zero oxidation state; the M-C bond has σ donation from CO and π back donation from the metal (synergic bonding).",
  whyItMatters:
    "2 questions, both MCQs and both the same: the oxidation state of Ni in Ni(CO)₄, in 2024 and again in 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhccc-carbonyl",
      name: "Metal carbonyls",
      intuition:
        "Carbon monoxide is a neutral molecule, and the carbonyl complexes are neutral too, so the metal carries no charge at all. The bond is strong because electrons flow both ways: CO gives a pair to the metal, and the metal pushes some back into CO.",
      definition:
        "- **Homoleptic carbonyls:** only CO ligands. Ni(CO)₄ is tetrahedral, Fe(CO)₅ trigonal bipyramidal, Cr(CO)₆ octahedral.\n" +
        "- CO is a neutral ligand and the carbonyls are neutral, so **the metal's oxidation state is 0**.\n" +
        "- **Synergic bonding:** a σ bond from CO's lone pair on carbon into an empty metal orbital, plus a π bond from a filled metal d orbital back into CO's empty antibonding π* orbital. Each strengthens the other.\n" +
        "- Ni(CO)₄ is used in the Mond process to refine nickel.",
      table: {
        columns: ["Carbonyl", "Oxidation state of metal", "Shape"],
        rows: [
          { cells: ["Ni(CO)₄", "0", "Tetrahedral"] },
          { cells: ["Fe(CO)₅", "0", "Trigonal bipyramidal"] },
          { cells: ["Cr(CO)₆", "0", "Octahedral"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the oxidation state of Fe in Fe(CO)₅?", answer: "0" },
        { prompt: "What is the shape of Cr(CO)₆?", answer: "Octahedral" },
        { prompt: "What is meant by synergic bonding in metal carbonyls?", answer: "σ donation from CO to the metal together with π back donation from the metal's d orbitals into CO's π* orbital" },
      ],
      pyqExampleId: "5f0b9ca6-e4d0-4f51-a3b2-c377628c4135",
      traps: [
        {
          title: "Counting the 4 ligands as the oxidation state",
          body: "Four CO ligands give a coordination number of 4, but CO is neutral, so Ni is 0, not +4.",
        },
      ],
    },
  ],
};
