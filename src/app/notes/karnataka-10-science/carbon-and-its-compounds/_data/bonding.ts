import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_CC_BONDING_NOTE: SubtopicNote = {
  subtopicName: "Covalent Bonding in Carbon",
  title: "Why Carbon Shares: Covalent Bonds and Catenation",
  oneLineDefinition:
    "Carbon has four outer electrons, so it neither gains nor loses four but shares them, making four covalent bonds; it also links to other carbon atoms in chains, which is called catenation.",
  whyItMatters:
    "3 questions. In 2024 the paper asked why carbon forms no C⁴⁺ or C⁴⁻ ion, with the electron dot structure of methane. In 2026 an MCQ asked the name of catenation, and another question asked how many single and double bonds C₃H₇COOH has.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktscc-tetravalency",
      name: "Tetravalency, the covalent bond and catenation",
      intuition:
        "Carbon is stuck in the middle: four electrons short of a full shell and four electrons over an empty one. Both moves cost too much, so it shares instead. Its bonds with other carbon atoms are strong, so it can build long chains.",
      definition:
        "- Carbon (atomic number 6) has electrons **2, 4**: four in the outer shell.\n" +
        "- **Why no C⁴⁻:** gaining four electrons would leave six protons holding ten electrons, which is hard.\n" +
        "- **Why no C⁴⁺:** losing four electrons needs a large amount of energy.\n" +
        "- So carbon **shares** its electrons. A bond formed by sharing a pair of electrons is a **covalent bond**. Carbon forms four of them, so its valency is 4: it is **tetravalent**.\n" +
        "- **Catenation:** carbon's ability to bond with other carbon atoms, giving long chains, branched chains and rings. No other element shows it as much. Silicon makes chains of only seven or eight atoms, and those compounds are very reactive.\n" +
        "- Tetravalency and catenation together explain why carbon forms so many compounds.\n" +
        "- Covalent compounds have low melting and boiling points and are mostly poor conductors of electricity.",
      formula: {
        label: "Valency of carbon",
        latex: "\\text{C} = 2,\\ 4 \\quad \\Rightarrow \\quad \\text{valency} = 8 - 4 = 4",
      },
      authoredExample: {
        prompt: "Carbon tetrachloride is CCl₄. Chlorine has seven outer electrons. Show how carbon and the chlorine atoms reach eight electrons each, and say why CCl₄ does not conduct electricity.",
        steps: [
          "Carbon has 4 outer electrons and needs 4 more. Each chlorine has 7 and needs 1 more.",
          "Carbon shares one pair with each of the four chlorine atoms: four single covalent bonds.",
          "Carbon now counts 4 shared pairs, that is 8 electrons. Each chlorine counts its 6 own electrons plus the shared pair, that is 8.",
          "No electrons are given or taken, so no ions form. With no ions, CCl₄ does not conduct electricity.",
        ],
        answer: "Four shared pairs (four single bonds); no ions, so it does not conduct",
      },
      practiceSet: [
        { prompt: "What is the property of carbon to form bonds with other carbon atoms called?", answer: "Catenation" },
        { prompt: "Which element after carbon forms the longest chains with hydrogen, and how long?", answer: "Silicon, chains of up to seven or eight atoms" },
        { prompt: "Why do most carbon compounds have low boiling points?", answer: "They are covalent: the forces between their molecules are weak and they have no ions" },
      ],
      pyqExampleId: "b5ed4438-3513-41dc-bbbe-26e6810b464e",
      traps: [
        {
          title: "Catenation and tetravalency mixed up",
          body: "Tetravalency means carbon makes four bonds. Catenation means carbon bonds with other carbon atoms to form chains. An MCQ puts both in the options, so match the word to the idea.",
        },
        {
          title: "Only one reason given for no ions",
          body: "A full answer gives both halves: gaining four electrons is hard for six protons to hold, and losing four needs too much energy. One half alone loses marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktscc-bond-count",
      name: "Counting single and double bonds",
      intuition:
        "Write the molecule out in full, one bond at a time. Then sort the bonds into kinds: carbon to carbon, carbon to hydrogen, carbon to oxygen, oxygen to hydrogen. Count each kind and add.",
      definition:
        "- First **expand** the formula so every atom is shown.\n" +
        "- Each carbon must end with **four bonds**, each oxygen with **two**, each hydrogen with **one**.\n" +
        "- A **double bond** is one bond made of two shared pairs. Count it once, as a double bond, not as two single bonds.\n" +
        "- A **carboxyl group**, \\(-\\text{COOH}\\), has one C=O double bond, one C-O single bond and one O-H single bond.\n" +
        "- Check: the shared pairs (a double bond counts 2) must equal half the sum of every atom's bonds.\n" +
        "- In an **electron dot structure**, each shared pair is drawn as two dots between the atoms; carbon ends with 8 electrons around it, hydrogen with 2.",
      formula: {
        label: "Check on the shared pairs",
        latex: "\\text{shared pairs} = \\dfrac{4(\\text{C}) + 1(\\text{H}) + 2(\\text{O})}{2}",
        symbols: [
          { symbol: "\\(\\text{C}, \\text{H}, \\text{O}\\)", meaning: "the number of carbon, hydrogen and oxygen atoms" },
        ],
      },
      authoredExample: {
        prompt: "Propanone is CH₃COCH₃. How many single bonds and how many double bonds does it have?",
        steps: [
          "Expanded: \\(\\text{CH}_3{-}\\text{C}({=}\\text{O}){-}\\text{CH}_3\\). The middle carbon carries the oxygen.",
          "Carbon to carbon: 2 single bonds. Carbon to hydrogen: 3 + 3 = 6 single bonds.",
          "Carbon to oxygen: 1 double bond, C=O.",
          "Single bonds: 2 + 6 = 8. Double bonds: 1.",
          "Check: \\(\\dfrac{4 \\times 3 + 6 + 2 \\times 1}{2} = \\dfrac{20}{2} = 10\\) pairs, and 8 single + 1 double (2 pairs) = 10.",
        ],
        answer: "8 single bonds and 1 double bond",
      },
      practiceSet: [
        { prompt: "How many single bonds does ethanol, C₂H₅OH, have?", answer: "Eight: 1 C-C, 5 C-H, 1 C-O and 1 O-H" },
        { prompt: "How many shared pairs are there in a methane molecule?", answer: "Four" },
        { prompt: "How many double bonds does ethanal, CH₃CHO, have?", answer: "One, the C=O" },
      ],
      pyqExampleId: "b4e368cf-c6a2-4c4b-ac0b-125032f3afa2",
      traps: [
        {
          title: "The C=O counted as two single bonds",
          body: "A double bond is one bond of two shared pairs. List it under double bonds, not as two singles, or both your counts come out wrong.",
        },
        {
          title: "The O-H of the acid group forgotten",
          body: "The carboxyl group has three bonds besides its link to the chain: C=O, C-O and O-H. Students often stop at C=O and C-O.",
        },
        {
          title: "Lines drawn when dots are asked",
          body: "An electron dot structure shows each shared pair as two dots between the atoms. A diagram made only of lines is a structural formula.",
        },
      ],
    },
  ],
};
