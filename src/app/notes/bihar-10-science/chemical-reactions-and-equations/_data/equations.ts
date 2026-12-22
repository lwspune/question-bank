import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_CR_EQUATIONS_NOTE: SubtopicNote = {
  subtopicName: "Writing and Balancing Chemical Equations",
  title: "Writing and Balancing Chemical Equations",
  oneLineDefinition:
    "A chemical reaction shows itself by a change of colour, state or temperature or a gas given off; a chemical equation writes it in formulas, and balancing makes every element's atom count the same on both sides.",
  whyItMatters:
    "4 questions. One is an MCQ on the flame of burning magnesium (2024). Three are short written answers: why an equation must be balanced (2024), three things a chemical equation tells us (2025) and what a balanced equation is, with an example (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btscr-signs",
      name: "How to tell a chemical reaction has happened",
      intuition:
        "You cannot see atoms changing partners, but you can see what follows: a new colour, bubbles, heat, a new solid. Any one of these tells you a new substance has formed.",
      definition:
        "- A **chemical reaction** forms new substances with new properties.\n" +
        "- **Signs to look for:** a change in **state**, a change in **colour**, a **gas** given off, a change in **temperature**.\n" +
        "- **Burning magnesium:** clean the ribbon with sandpaper (to remove the dull oxide layer), hold it with tongs and light it. It burns with a **dazzling white flame** and leaves a **white powder**, magnesium oxide.\n" +
        "- Do not look straight at the flame for long: it is very bright.",
      table: {
        columns: ["Sign", "Example"],
        rows: [
          { cells: ["Light and heat, a new white solid", "Magnesium ribbon burning in air"] },
          { cells: ["Gas given off", "Zinc granules in dilute sulphuric acid give bubbles of hydrogen"] },
          { cells: ["Change in temperature", "Quicklime added to water: the beaker becomes hot"] },
          { cells: ["Change in colour", "Blue copper sulphate solution fades when an iron nail is dipped in it"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is a magnesium ribbon rubbed with sandpaper before burning it?", answer: "To remove the layer of magnesium oxide on its surface so that it burns readily" },
        { prompt: "Name the white powder left when magnesium burns in air.", answer: "Magnesium oxide" },
        { prompt: "Name the gas given off when zinc reacts with dilute sulphuric acid.", answer: "Hydrogen" },
      ],
      pyqExampleId: "5c91c143-7ea4-4a17-ac8e-e89a9165b2ec",
      traps: [
        {
          title: "Yellow or blue flame for magnesium",
          body: "Magnesium burns with a DAZZLING WHITE flame. Yellow and blue are the usual wrong picks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btscr-atom-count",
      name: "Balancing a chemical equation",
      intuition:
        "Atoms are never made or lost in a reaction; they only change partners. A balanced equation is just an honest count: the same atoms on the left as on the right.",
      definition:
        "- **Law of conservation of mass:** mass is neither created nor destroyed in a chemical reaction.\n" +
        "- So in a **balanced equation** the number of atoms of **each element** is the same on the reactant side and the product side.\n" +
        "- An unbalanced equation with correct formulas is a **skeletal equation**.\n" +
        "- **Method:** list how many atoms of each element sit on each side; begin with the biggest formula; put whole numbers in front of formulas, never change a formula; count again at the end.\n" +
        "- A written answer to \"what is a balanced equation\" gives the definition, an example and the atom count of that example.",
      formula: {
        label: "For every element in a balanced equation",
        latex: "\\text{atoms on the reactant side} = \\text{atoms on the product side}",
      },
      authoredExample: {
        prompt: "Balance: Al + O₂ → Al₂O₃.",
        steps: [
          "Oxygen comes as O₂ on the left and 3 O in Al₂O₃. The smallest number both 2 and 3 go into is 6.",
          "So take 3 O₂ (6 O) and 2 Al₂O₃ (6 O).",
          "2 Al₂O₃ has 4 Al, so take 4 Al on the left.",
          "\\(4\\text{Al} + 3\\text{O}_2 \\rightarrow 2\\text{Al}_2\\text{O}_3\\)",
          "Check: Al 4 = 4; O 6 = 6.",
        ],
        answer: "4Al + 3O₂ → 2Al₂O₃",
      },
      selfCheckExample: {
        prompt: "Balance: Mg + HCl → MgCl₂ + H₂.",
        steps: [
          "MgCl₂ has 2 Cl, so take 2 HCl.",
          "\\(\\text{Mg} + 2\\text{HCl} \\rightarrow \\text{MgCl}_2 + \\text{H}_2\\)",
          "Check: Mg 1 = 1; H 2 = 2; Cl 2 = 2.",
        ],
        answer: "Mg + 2HCl → MgCl₂ + H₂",
      },
      practiceSet: [
        { prompt: "Balance: N₂ + H₂ → NH₃.", answer: "N₂ + 3H₂ → 2NH₃ (N 2 = 2, H 6 = 6)" },
        { prompt: "Balance: Fe + H₂O → Fe₃O₄ + H₂.", answer: "3Fe + 4H₂O → Fe₃O₄ + 4H₂ (Fe 3 = 3, H 8 = 8, O 4 = 4)" },
        { prompt: "Balance: H₂S + O₂ → H₂O + SO₂.", answer: "2H₂S + 3O₂ → 2H₂O + 2SO₂ (H 4 = 4, S 2 = 2, O 6 = 6)" },
      ],
      pyqExampleId: "3765fc91-0deb-4f8c-bd99-fee415733f95",
      traps: [
        {
          title: "Changing a formula to balance",
          body: "Turning H₂O into H₂O₂ makes a different substance. Only the number in front of a formula may change.",
        },
        {
          title: "\"Why balance\" without the law",
          body: "The reason is the LAW OF CONSERVATION OF MASS: atoms are not made or destroyed. Name the law, then say the atom counts must match.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btscr-equation-info",
      name: "What a chemical equation tells us",
      intuition:
        "A balanced equation is a short sentence packed with facts. Read it left to right and it tells you who reacts, what forms, in what ratio, in what state and under what condition.",
      definition:
        "- **Reactants** are written on the left, **products** on the right, with an arrow between them pointing to the products.\n" +
        "- The numbers in front give the **ratio of molecules** that react and form.\n" +
        "- **State symbols:** (s) solid, (l) liquid, (g) gas, (aq) solution in water.\n" +
        "- **Conditions** such as heat, light, pressure or a catalyst are written above or below the arrow.\n" +
        "- A \"write three pieces of information\" answer picks three rows of the table and shows them on one example.",
      table: {
        columns: ["Information", "Shown by", "In CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)"],
        rows: [
          { cells: ["Reactants and products", "Formulas on each side", "Methane and oxygen give carbon dioxide and water"] },
          { cells: ["Ratio of molecules", "Numbers in front", "1 methane : 2 oxygen : 1 carbon dioxide : 2 water"] },
          { cells: ["Physical states", "State symbols", "Water is a liquid, the rest are gases"] },
          { cells: ["Atoms conserved", "Equal counts", "C 1 = 1, H 4 = 4, O 4 = 4"] },
        ],
      },
      practiceSet: [
        { prompt: "What does the symbol (aq) after a formula mean?", answer: "The substance is dissolved in water (an aqueous solution)" },
        { prompt: "Where in an equation is a condition such as sunlight written?", answer: "Above or below the arrow" },
        { prompt: "On which side of the arrow are the products written?", answer: "On the right-hand side" },
      ],
      pyqExampleId: "528f3ab2-4167-42f9-913f-fc09beb620df",
      traps: [
        {
          title: "Reading the arrow as an equals sign",
          body: "The arrow means \"changes into\". Reactants are on the left and products on the right; they are not equal substances.",
        },
      ],
    },
  ],
};
