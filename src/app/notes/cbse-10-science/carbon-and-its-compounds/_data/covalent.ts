import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_CC_COVALENT_NOTE: SubtopicNote = {
  subtopicName: "Covalent Bonding in Carbon",
  title: "Covalent Bonding in Carbon",
  oneLineDefinition:
    "Carbon has four valence electrons and can neither lose nor gain four, so it shares them; bonds made by sharing electron pairs are covalent, and covalent compounds have low melting points and do not conduct electricity.",
  whyItMatters:
    "32 questions, twenty-four of them from the board papers. Why carbon can form neither C⁴⁺ nor C⁴⁻ was asked in every year from 2022 to 2026, usually with why covalent compounds melt low and do not conduct. The board also asks for electron dot structures (chlorine, oxygen, ammonia, ethyne) and how many electrons are shared in a molecule.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctscc-tetravalency",
      name: "Why carbon shares its electrons",
      intuition:
        "Carbon has four electrons in its outer shell. Losing all four would leave a small nucleus holding on to too few electrons; gaining four would ask six protons to hold ten electrons. Both cost too much energy, so carbon takes the middle way and shares.",
      definition:
        "- Carbon (atomic number 6, configuration **2, 4**) has **four valence electrons** and needs four more, or four fewer, for a noble gas configuration.\n" +
        "- It cannot **gain four** electrons to form **C⁴⁻**: it would be hard for the nucleus with six protons to hold on to ten electrons.\n" +
        "- It cannot **lose four** electrons to form **C⁴⁺**: removing four electrons needs a large amount of energy.\n" +
        "- So carbon **shares** its valence electrons with other carbon atoms or atoms of other elements. A bond formed by sharing a pair of electrons is a **covalent bond**; the shared electrons belong to the outer shells of both atoms.\n" +
        "- Covalent compounds have **low melting and boiling points**, because the forces between molecules are weak, and are **poor conductors of electricity**, because no ions are formed.\n" +
        "- Carbon forms strong bonds with most other elements because of its **small size**: the nucleus holds the shared pairs strongly.\n" +
        "- **Diamond** and **graphite** are both pure carbon (allotropes): in diamond each carbon is bonded to four others in a rigid 3-D structure, in graphite to three others in hexagonal layers, so their physical properties differ while their chemical properties are the same.",
      table: {
        columns: ["Property", "Covalent compounds", "Ionic compounds"],
        rows: [
          {
            cells: ["Forces between particles", "Weak forces between molecules", "Strong forces between ions"],
            pyqExampleId: "fddc9a5d-319c-445a-b73b-5e3685303149",
          },
          { cells: ["Melting and boiling points", "Low", "High"] },
          { cells: ["Electrical conductivity", "Poor: no ions formed", "Conduct when molten or dissolved"] },
          { cells: ["Solubility", "Usually insoluble in water", "Usually soluble in water"] },
        ],
      },
      practiceSet: [
        { prompt: "Why can carbon not form a C⁴⁺ cation?", answer: "Removing four electrons would need a very large amount of energy" },
        { prompt: "Why can carbon not form a C⁴⁻ anion?", answer: "Six protons could not hold on to ten electrons" },
        { prompt: "Why do carbon compounds not conduct electricity?", answer: "They are covalent and do not form ions" },
      ],
      pyqExampleId: "2f79800d-e07e-435a-ba45-dcbfb77aca7a",
      traps: [
        {
          title: "Swapping the two reasons",
          body: "C⁴⁺ fails because of the energy needed to remove four electrons; C⁴⁻ fails because six protons cannot hold ten electrons. Give each reason to its own ion.",
        },
        {
          title: "Saying carbon compounds have strong intermolecular forces",
          body: "The forces between their molecules are weak, which is why they melt and boil at low temperatures (board 2024).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctscc-dot-structures",
      name: "Electron dot structures",
      intuition:
        "Draw only the outer electrons as dots and crosses around each symbol. Wherever two atoms share a pair, put the pair between them; two shared pairs make a double bond, three a triple bond. Every atom should end with eight outer electrons (hydrogen with two).",
      definition:
        "- A **single bond** shares one pair (2 electrons), a **double bond** two pairs (4), a **triple bond** three pairs (6).\n" +
        "- Hydrogen H₂ and chlorine Cl₂: one shared pair each. Oxygen O₂: a double bond. Nitrogen N₂: a triple bond.\n" +
        "- Methane CH₄: carbon shares one pair with each of four hydrogen atoms.\n" +
        "- Carbon dioxide CO₂: two double bonds, O=C=O. Ethene C₂H₄ has a C=C double bond; ethyne C₂H₂ a C≡C triple bond.\n" +
        "- Ammonia NH₃: nitrogen (2, 5) shares three pairs with three hydrogen atoms and keeps one lone pair.\n" +
        "- To count bonds, write the structural formula and count each line.",
      formula: {
        label: "Electrons shared",
        latex: "\\text{shared electrons} = 2 \\times (\\text{number of shared pairs})",
      },
      authoredExample: {
        prompt: "How many electrons are shared in a molecule of ethyne, C₂H₂?",
        steps: [
          "Structure: \\(\\text{H}-\\text{C}\\equiv\\text{C}-\\text{H}\\).",
          "Two C–H single bonds: 2 pairs. One C≡C triple bond: 3 pairs.",
          "Total 5 pairs, so \\(5 \\times 2 = 10\\) electrons are shared.",
        ],
        answer: "10 electrons",
      },
      selfCheckExample: {
        prompt: "How many covalent bonds are there in ethane, C₂H₆?",
        steps: [
          "Structure: each carbon carries three hydrogen atoms, and the two carbons are joined.",
          "Six C–H bonds and one C–C bond.",
        ],
        answer: "7 covalent bonds",
      },
      practiceSet: [
        { prompt: "Draw the electron dot structure of carbon dioxide.", answer: "O=C=O: carbon shares two pairs with each oxygen atom" },
        { prompt: "How many single and double bonds are there in butene, C₄H₈?", answer: "10 single (8 C–H and 2 C–C) and 1 double" },
        { prompt: "Explain the bonding in ammonia using an electron dot structure.", answer: "N (2, 5) shares one pair with each of three H atoms and keeps one lone pair" },
      ],
      pyqExampleId: "0c8e0ae3-95b5-441b-8505-beb75333fbac",
      traps: [
        {
          title: "Counting bonds as electrons",
          body: "Each shared pair is two electrons. Ethyne has five shared pairs, so ten electrons, not five or six (board 2023).",
        },
        {
          title: "A single bond in oxygen",
          body: "O₂ needs a double bond so each oxygen atom completes its octet. One shared pair leaves each with only seven.",
        },
      ],
    },
  ],
};
