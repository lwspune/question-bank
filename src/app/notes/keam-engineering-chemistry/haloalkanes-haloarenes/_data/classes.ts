import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_HA_CLASSES_NOTE: SubtopicNote = {
  subtopicName: "Classes, Names and Chirality",
  title: "Classes, Names and Chirality",
  oneLineDefinition:
    "Which kind of halide it is, how to name it, and whether it has a chiral carbon.",
  whyItMatters:
    "11 questions: 5 from KEAM Pharmacy and 6 from KEAM Engineering (4 of them EASY). Look at the carbon that holds the halogen.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecha-class",
      name: "Classification and names",
      intuition:
        "The behaviour of a halide depends on the carbon next to the halogen, so the classes are named after that carbon.",
      definition:
        "- **Primary, secondary, tertiary**: 1, 2 or 3 carbons on the C-X carbon.\n" +
        "- **Allylic**: X on an \\(sp^3\\) carbon next to C=C. **Vinylic**: X on the C=C carbon itself.\n" +
        "- **Benzylic**: on an \\(sp^3\\) carbon next to a ring. **Aryl**: on the ring.\n" +
        "- **Geminal**: both X on one carbon. **Vicinal**: on neighbouring carbons.\n" +
        "- \\(\\alpha\\)-carbon: the one with X. \\(\\beta\\)-carbon: its neighbour.",
      visualizationSlug: "cet-allylic-benzylic-vinylic",
      formula: {
        label: "The two dihalides",
        latex: "\\text{gem: }RCHX_2\\qquad\\text{vic: }RCHX{-}CH_2X",
      },
      authoredExample: {
        prompt: "Classify \\(\\mathrm{CH_2=CH-CH_2Cl}\\) and \\(\\mathrm{CH_2=CHCl}\\).",
        steps: [
          "In the first Cl is on the carbon next to the double bond, in the second on the double bond.",
        ],
        answer: "Allylic and vinylic",
      },
      selfCheckExample: {
        prompt: "Name \\(\\mathrm{CH_3CH(Cl)CH(CH_3)_2}\\).",
        steps: [
          "Four carbons in the chain, Cl gets the lowest number.",
        ],
        answer: "2-chloro-3-methylbutane",
      },
      practiceSet: [
        { prompt: "Class of \\(\\mathrm{C_6H_5CH_2Br}\\)?", answer: "benzylic" },
        { prompt: "Class of \\(\\mathrm{(CH_3)_2CHBr}\\)?", answer: "secondary" },
        { prompt: "Class of bromobenzene?", answer: "aryl" },
        { prompt: "Is \\(\\mathrm{CH_3CHCl_2}\\) geminal or vicinal?", answer: "geminal" },
      ],
      pyqExampleId: "d07bc0ba-2957-4ad5-878e-1bc81ddc8eef",
      traps: [
        {
          title: "Alpha and beta hydrogens",
          body: "Tert-butyl chloride has no \\(\\alpha\\)-hydrogen but nine \\(\\beta\\)-hydrogens. The two lists of numbers are both printed.",
        },
        {
          title: "Ring with a double bond",
          body: "A ring is not always aromatic. In a cyclohexene the halogen on the double bond is vinylic, not aryl.",
        },
        {
          title: "Common names",
          body: "Neopentyl bromide is a common name. The IUPAC name counts three carbons in the chain and two methyl groups.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecha-chiral",
      name: "Chirality in halides",
      intuition:
        "A carbon with four different groups cannot be placed on its mirror image. Such a molecule turns polarised light.",
      definition:
        "- **Chiral carbon**: four different groups.\n" +
        "- Two equal groups: **achiral**.\n" +
        "- Geometrical isomers need two different groups on each carbon of the double bond.\n" +
        "- A compound can have both: a double bond of this kind and a chiral carbon.\n" +
        "- **Racemic mixture**: equal amounts of the two forms, no rotation.",
      formula: {
        label: "Enantiomers",
        latex: "[\\alpha]_{(+)}=-[\\alpha]_{(-)}",
      },
      authoredExample: {
        prompt: "Is 3-bromohexane chiral?",
        steps: [
          "C3 carries H, Br, ethyl and propyl.",
        ],
        answer: "Yes",
      },
      selfCheckExample: {
        prompt: "Does 3-chlorobut-1-ene show geometrical isomerism?",
        steps: [
          "C1 of the double bond has two hydrogens.",
        ],
        answer: "No, but it is optically active",
      },
      practiceSet: [
        { prompt: "Is 2-chloropropane chiral?", answer: "no" },
        { prompt: "Is 2-chlorobutane chiral?", answer: "yes" },
        { prompt: "Rotation of a racemic mixture?", answer: "zero" },
        { prompt: "Does but-2-ene have cis and trans forms?", answer: "yes" },
      ],
      pyqExampleId: "2a946f3d-d687-405e-84f0-8a886485e5c2",
      traps: [
        {
          title: "Two ethyl groups",
          body: "A substituent on the middle carbon of a five-carbon chain gives an achiral molecule, because both sides are the same.",
        },
        {
          title: "Halogen on the double bond",
          body: "A halogen on an \\(sp^2\\) carbon cannot make it chiral. It must sit on the carbon next door.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecha-boil",
      name: "Boiling points of halides",
      intuition:
        "A halide is polar and heavier than its hydrocarbon. Both make the molecules hold each other more strongly.",
      definition:
        "- Higher than the parent hydrocarbon: dipole forces and van der Waals forces.\n" +
        "- Same alkyl group: \\(\\mathrm{RI>RBr>RCl>RF}\\).\n" +
        "- Same halogen: longer chain higher, more branching lower.\n" +
        "- Gases at room temperature: \\(\\mathrm{CH_3Cl}\\), \\(\\mathrm{CH_3Br}\\), \\(\\mathrm{C_2H_5Cl}\\) (285 K). \\(\\mathrm{CH_3I}\\) (316 K) and \\(\\mathrm{C_2H_5Br}\\) (311 K) are liquids.\n" +
        "- Dihalobenzenes: the para isomer has the highest melting point, because it is symmetrical.",
      formula: {
        label: "Order",
        latex: "\\mathrm{RI>RBr>RCl>RF}",
      },
      authoredExample: {
        prompt: "Which boils higher: 1-bromobutane or 2-bromo-2-methylpropane?",
        steps: [
          "Same formula. Branching makes the molecule compact.",
        ],
        answer: "1-Bromobutane",
      },
      selfCheckExample: {
        prompt: "Which boils higher: chloroethane or ethane?",
        steps: [
          "Chloroethane is heavier and polar.",
        ],
        answer: "Chloroethane",
      },
      practiceSet: [
        { prompt: "Highest boiling among ethyl halides?", answer: "iodoethane" },
        { prompt: "Is iodomethane a gas or a liquid at 300 K?", answer: "a liquid" },
        { prompt: "Highest melting dichlorobenzene?", answer: "the para isomer" },
        { prompt: "Effect of branching on the boiling point?", answer: "it falls" },
      ],
      pyqExampleId: "9912e091-374b-4a03-8521-12ad404c328e",
      traps: [
        {
          title: "Polarity is not the main factor",
          body: "The C-F bond is the most polar, but the fluoride boils lowest. Size and mass of the halogen matter more.",
        },
        {
          title: "Look at the temperature",
          body: "Chloroethane is a gas at 300 K but a liquid at 280 K. Read the temperature in the question.",
        },
      ],
    },
  ],
};
