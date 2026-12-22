import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_CC_COVALENT_NOTE: SubtopicNote = {
  subtopicName: "Covalent Bonding in Carbon",
  title: "Covalent Bonds and Electron Dot Structures",
  oneLineDefinition:
    "Carbon has four outer electrons and cannot easily gain or lose four, so it shares them: it makes four covalent bonds, shown as shared pairs of dots in an electron dot structure.",
  whyItMatters:
    "3 questions. In 2024 a two-mark question asked the electron dot structure of ethane, and its OR asked the same for methane. A 2026 true or false asked the valency of carbon.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtscc-valency",
      name: "Valency of carbon and the covalent bond",
      intuition:
        "Carbon sits exactly halfway to a full outer shell. Grabbing four more electrons or giving four away are both too hard, so carbon takes the easy road and shares. Every shared pair is one bond, and carbon needs four of them to feel complete.",
      definition:
        "- Carbon's electrons are arranged **2, 4**. It has **four valence electrons** and needs four more for an octet.\n" +
        "- It cannot gain four electrons: its nucleus could not hold on to ten electrons. It cannot lose four either: that needs too much energy.\n" +
        "- So carbon **shares** electrons. A bond made by sharing a pair of electrons between two atoms is a **covalent bond**.\n" +
        "- Carbon makes four such bonds, so its **valency is 4**. A carbon with valency 4 is called **tetravalent**.\n" +
        "- One shared pair is a single bond, two pairs a double bond, three pairs a triple bond.\n" +
        "- Covalent compounds have low melting and boiling points and are poor conductors of electricity, because they have no ions.",
      formula: {
        label: "Valency from the outer shell",
        latex: "\\text{valency} = 8 - \\text{valence electrons}: \\quad \\text{C}: 8 - 4 = 4",
      },
      authoredExample: {
        prompt: "In carbon dioxide, CO₂, show how many electron pairs carbon shares with each oxygen, and check that carbon is still tetravalent. Oxygen is 2, 6.",
        steps: [
          "Each oxygen has six outer electrons and needs two more. Carbon needs four more.",
          "Carbon shares two pairs with the first oxygen and two pairs with the second oxygen.",
          "Two shared pairs make a double bond, so the molecule is \\(\\text{O}=\\text{C}=\\text{O}\\).",
          "Carbon now has 2 + 2 = 4 shared pairs, that is 8 electrons, and four bonds. Each oxygen also counts 8.",
        ],
        answer: "Two pairs with each oxygen (two double bonds); carbon still makes four bonds",
      },
      practiceSet: [
        { prompt: "How many electrons must a carbon atom share to complete its octet?", answer: "Four" },
        { prompt: "What is the bond called that forms when two atoms share a pair of electrons?", answer: "A covalent bond" },
        { prompt: "How many bonds does each carbon make in ethyne, HC≡CH?", answer: "Four: three to the other carbon and one to hydrogen" },
      ],
      pyqExampleId: "83ac153f-726d-43da-9b88-f94eca50c355",
      traps: [
        {
          title: "Atomic number taken as valency",
          body: "The atomic number counts all of carbon's electrons. Valency comes from the outer shell only, which holds four, so carbon is tetravalent.",
        },
        {
          title: "Carbon given an ion",
          body: "Carbon does not form C⁴⁺ or C⁴⁻ in its compounds. It shares, so its compounds are covalent and do not conduct electricity.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtscc-dot-structures",
      name: "Electron dot structures",
      intuition:
        "An electron dot structure is a head count of outer electrons. You draw every outer electron as a dot, park the shared ones between the atoms that share them, and check that nobody is left short.",
      definition:
        "- **Step 1:** write the symbol of each atom and count its outer electrons: C has 4, H has 1.\n" +
        "- **Step 2:** put one shared pair of dots between every two atoms that are bonded.\n" +
        "- **Step 3:** check the count. Each carbon must have **8 electrons** around it (four pairs) and each hydrogen **2** (one pair).\n" +
        "- In methane the carbon is in the middle with a shared pair towards each of its four hydrogens. In ethane the two carbons share one pair, and each carbon shares a pair with three hydrogens.\n" +
        "- Each shared pair can also be drawn as a line. Two pairs between the same two carbons make a double bond (as in ethene); three pairs make a triple bond (as in ethyne).",
      formula: {
        label: "Total shared pairs in a hydrocarbon",
        latex: "\\text{shared pairs} = \\dfrac{4 \\times (\\text{number of C}) + 1 \\times (\\text{number of H})}{2}",
      },
      authoredExample: {
        prompt: "Work out the electron dot structure of propane, C₃H₈ (CH₃-CH₂-CH₃).",
        steps: [
          "Outer electrons: 3 carbons × 4 = 12, and 8 hydrogens × 1 = 8. Total 20, which makes 10 shared pairs.",
          "Carbon to carbon: one pair between the first and middle carbon, one between the middle and last carbon. That is 2 pairs.",
          "Carbon to hydrogen: each end carbon shares a pair with three H and the middle carbon with two H: 3 + 2 + 3 = 8 pairs.",
          "Check: 2 + 8 = 10 pairs. Each end carbon has 1 + 3 = 4 pairs, the middle one 2 + 2 = 4 pairs, so every carbon has 8 electrons and every H has 2.",
        ],
        answer: "Ten shared pairs: two between carbons and eight between carbon and hydrogen",
      },
      practiceSet: [
        { prompt: "How many shared pairs are there in an ethene molecule, C₂H₄?", answer: "Six: two in the double bond and four between carbon and hydrogen" },
        { prompt: "How many electrons surround each hydrogen atom in an electron dot structure?", answer: "Two" },
        { prompt: "How many electron pairs do the two carbons share in ethyne, C₂H₂?", answer: "Three (a triple bond)" },
      ],
      pyqExampleId: "89b73553-4b73-4be9-8c95-9dc778050229",
      traps: [
        {
          title: "Spare dots left on a carbon",
          body: "In a hydrocarbon every one of carbon's outer electrons is in a shared pair. A carbon drawn with a lone dot or a lone pair has been counted wrong.",
        },
        {
          title: "Lines drawn instead of dots",
          body: "When the question says electron dot structure, show the pairs of dots between the atoms. A line diagram alone is a structural formula and loses marks.",
        },
      ],
    },
  ],
};
