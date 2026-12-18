import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_AP_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification",
  title: "Classification of Alcohols, Phenols and Ethers",
  oneLineDefinition:
    "Sorting alcohols and phenols by how many OH groups they carry and by the carbon that holds the OH (primary, secondary, tertiary, allylic, benzylic, vinylic), and sorting ethers into simple and mixed.",
  whyItMatters:
    "3 questions, all from UP Board papers. In 2024 the board asked for the structures of a primary, a secondary and a tertiary benzylic alcohol, and for the meaning of monohydric, dihydric and trihydric phenols with a structure of each. In 2026 it asked how primary, secondary and tertiary alcohols differ, with structures. The same three words come back on every later page: oxidation, heated copper, the Lucas test and dehydration all depend on the class of the alcohol.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcap-alcohol-classes",
      name: "Primary, secondary and tertiary alcohols, and how to tell them apart",
      intuition:
        "Find the carbon that carries the OH group and count how many carbon atoms are bonded to it. One carbon neighbour makes a primary alcohol, two a secondary, three a tertiary. That one count also predicts behaviour: a primary or secondary alcohol still has a hydrogen on that carbon, so it can be oxidised; a tertiary alcohol has none.",
      definition:
        "- **Mono-, di-, tri- and polyhydric:** one, two, three or many OH groups in the molecule. Ethane-1,2-diol is dihydric, propane-1,2,3-triol (glycerol) is trihydric.\n" +
        "- **Primary (1°):** the OH group is on an sp³ carbon bonded to one other carbon, \\(\\text{R}-\\text{CH}_2-\\text{OH}\\).\n" +
        "- **Secondary (2°):** that carbon is bonded to two other carbons, \\(\\text{R}_2\\text{CH}-\\text{OH}\\).\n" +
        "- **Tertiary (3°):** that carbon is bonded to three other carbons, \\(\\text{R}_3\\text{C}-\\text{OH}\\).\n" +
        "- **Allylic alcohol:** the OH group is on an sp³ carbon next to a C=C double bond. **Benzylic alcohol:** the OH group is on an sp³ carbon next to a benzene ring. Each of these can itself be primary, secondary or tertiary.\n" +
        "- **Vinylic alcohol:** the OH group is on an sp² carbon of a C=C double bond, \\(\\text{CH}_2{=}\\text{CH}-\\text{OH}\\).",
      table: {
        columns: ["Feature", "Primary alcohol", "Secondary alcohol", "Tertiary alcohol"],
        rows: [
          { cells: ["Carbons bonded to the carbinol carbon", "One", "Two", "Three"] },
          { cells: ["General formula", "RCH₂OH", "R₂CHOH", "R₃COH"] },
          { cells: ["Simple example", "Propan-1-ol, CH₃CH₂CH₂OH", "Butan-2-ol, CH₃CH(OH)CH₂CH₃", "2-Methylbutan-2-ol, (CH₃)₂C(OH)CH₂CH₃"] },
          {
            cells: ["Benzylic example", "C₆H₅CH₂OH (phenylmethanol)", "C₆H₅CH(OH)CH₃ (1-phenylethanol)", "C₆H₅C(CH₃)₂OH (2-phenylpropan-2-ol)"],
            pyqExampleId: "aaf46463-c547-411c-8f1e-0aaf7b3fa502",
            noteAmber: "Board 2024 asked for these three benzylic structures.",
          },
          { cells: ["Oxidation", "Aldehyde, then carboxylic acid", "Ketone", "Not oxidised by ordinary oxidants"] },
          { cells: ["Vapour over copper at 573 K", "Aldehyde (loses H₂)", "Ketone (loses H₂)", "Alkene (loses H₂O)"] },
          { cells: ["Lucas reagent at room temperature", "No turbidity", "Turbidity after some minutes", "Turbidity at once"] },
        ],
      },
      selfCheckExample: {
        prompt: "Classify \\(\\text{CH}_2{=}\\text{CH}-\\text{CH}(\\text{OH})-\\text{CH}_3\\) in two ways.",
        steps: [
          "The carbon carrying OH is bonded to two carbons (the CH₃ and the CH of the double bond), so the alcohol is secondary.",
          "That carbon is sp³ and sits next to a C=C double bond, so the alcohol is allylic.",
        ],
        answer: "A secondary allylic alcohol (but-3-en-2-ol)",
      },
      practiceSet: [
        { prompt: "Which class of alcohol gives a ketone when its vapour is passed over copper at 573 K?", answer: "A secondary alcohol" },
        { prompt: "Classify cyclopentanol as primary, secondary or tertiary.", answer: "Secondary: the carbon carrying OH is bonded to two ring carbons" },
        { prompt: "Is \\(\\text{CH}_2{=}\\text{CH}-\\text{OH}\\) an allylic alcohol?", answer: "No. Its OH is on an sp² carbon of the double bond, so it is a vinylic alcohol" },
      ],
      pyqExampleId: "61434b09-318f-4851-8466-abfb9b162e10",
      traps: [
        {
          title: "Judging the class by the branching of the chain",
          body: "Only the carbinol carbon matters. In 2-methylpropan-1-ol, (CH₃)₂CH-CH₂OH, the chain is branched, but the carbon that carries OH is bonded to one carbon only, so the alcohol is primary.",
        },
        {
          title: "A differentiate answer with one column only",
          body: "When the board says differentiate primary, secondary and tertiary alcohols, give a structure for each and at least one property that differs (oxidation, heated copper or the Lucas test). A definition alone wins only part of the marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcap-phenol-classes",
      name: "Monohydric, dihydric and trihydric phenols; simple and mixed ethers",
      intuition:
        "A phenol has its OH group straight on a benzene ring. Count the OH groups on the ring to place it: one, two or three. Ethers are sorted by a different question: are the two groups on the oxygen the same, or different?",
      definition:
        "- **Monohydric phenols:** one OH on the ring, as in phenol, C₆H₅OH, and the cresols (methylphenols).\n" +
        "- **Dihydric phenols:** two OH groups on the ring, the benzenediols C₆H₄(OH)₂: catechol (benzene-1,2-diol), resorcinol (benzene-1,3-diol), hydroquinone or quinol (benzene-1,4-diol).\n" +
        "- **Trihydric phenols:** three OH groups on the ring, the benzenetriols C₆H₃(OH)₃, such as benzene-1,2,3-triol and benzene-1,3,5-triol.\n" +
        "- **Simple (symmetrical) ether:** both groups on the oxygen are the same, as in C₂H₅OC₂H₅.\n" +
        "- **Mixed (unsymmetrical) ether:** the two groups differ, as in C₂H₅OCH₃ and C₂H₅OC₆H₅.",
      table: {
        columns: ["Class", "Formula", "Example and IUPAC name"],
        rows: [
          { cells: ["Monohydric phenol", "C₆H₅OH or CH₃C₆H₄OH", "Phenol; p-cresol is 4-methylphenol"] },
          { cells: ["Dihydric phenol", "C₆H₄(OH)₂", "Catechol, benzene-1,2-diol; resorcinol, benzene-1,3-diol; quinol, benzene-1,4-diol"] },
          { cells: ["Trihydric phenol", "C₆H₃(OH)₃", "Benzene-1,2,3-triol; benzene-1,3,5-triol"] },
          { cells: ["Simple ether", "R-O-R", "Ethoxyethane, C₂H₅OC₂H₅"] },
          { cells: ["Mixed ether", "R-O-R′ or R-O-Ar", "Methoxyethane, CH₃OC₂H₅; ethoxybenzene, C₂H₅OC₆H₅"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is hydroquinone a monohydric, dihydric or trihydric phenol? Give its IUPAC name.",
        steps: ["Hydroquinone (quinol) has two OH groups on the ring, opposite each other.", "Opposite positions on the ring are carbons 1 and 4."],
        answer: "Dihydric; benzene-1,4-diol",
      },
      practiceSet: [
        { prompt: "Classify CH₃OC₆H₅ as a simple or a mixed ether.", answer: "Mixed: one group is methyl, the other phenyl" },
        { prompt: "Give the IUPAC name of resorcinol.", answer: "Benzene-1,3-diol" },
        { prompt: "Is benzyl alcohol, C₆H₅CH₂OH, a monohydric phenol?", answer: "No. Its OH is on a CH₂ carbon, not on the ring, so it is an alcohol (a primary benzylic alcohol)" },
      ],
      pyqExampleId: "6183ed6f-b1c2-4736-a932-5187dd945338",
      traps: [
        {
          title: "Calling glycerol a trihydric phenol",
          body: "Glycerol, propane-1,2,3-triol, has three OH groups but no benzene ring. It is a trihydric alcohol. A phenol needs its OH on a ring carbon.",
        },
      ],
    },
  ],
};
