import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_CR_EQUATIONS_NOTE: SubtopicNote = {
  subtopicName: "Writing and Balancing Chemical Equations",
  title: "Chemical Equations: Writing and Balancing",
  oneLineDefinition:
    "The signs that a chemical reaction has happened, how a word equation becomes a balanced chemical equation by the hit-and-trial method, and how state symbols and reaction conditions are written.",
  whyItMatters:
    "35 questions. Twenty-three were set in board papers from 2023 to 2026: an MCQ that asks for the coefficients of an equation (2023, 2024 and 2025), a sentence to turn into a balanced equation (2024, 2025 and 2026), why an equation must be balanced (2024 and 2025) and an example of a reaction that shows a change in colour, a change in temperature or a gas (2023, 2024 and 2025). The textbook adds the NCERT equations to balance and to write with state symbols.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctscr-signs-of-reaction",
      name: "Signs that a chemical reaction has taken place",
      intuition:
        "In a chemical reaction new substances form. You cannot see the atoms rearrange, but you can see the effects: something changes colour, a gas bubbles off, the flask gets hot or cold, a solid appears or disappears. Any one of these tells you a reaction has happened.",
      definition:
        "- Any of these observations shows that a chemical reaction has taken place: a **change in state**, a **change in colour**, the **evolution of a gas**, a **change in temperature**.\n" +
        "- A board answer names the observation AND the reaction that shows it, with its equation.\n" +
        "- A change in which no new substance forms, such as ice melting into water, is a physical change, not a chemical reaction.",
      table: {
        columns: ["Observation", "Reaction that shows it", "What you see"],
        rows: [
          { cells: ["Change in state", "Magnesium ribbon burnt in air: 2Mg + O₂ → 2MgO", "The shiny ribbon burns with a dazzling white flame and leaves a white powder"] },
          { cells: ["Change in colour", "Lead nitrate solution + potassium iodide solution: Pb(NO₃)₂ + 2KI → PbI₂ + 2KNO₃", "A yellow precipitate of lead iodide forms"] },
          { cells: ["Evolution of a gas", "Zinc granules + dilute sulphuric acid: Zn + H₂SO₄ → ZnSO₄ + H₂", "Bubbles of hydrogen form around the zinc"] },
          { cells: ["Change in temperature", "Quick lime + water: CaO + H₂O → Ca(OH)₂ + heat", "The beaker becomes hot"] },
          {
            cells: ["No new substance", "Melting of ice (or of glaciers)", "Only the state changes; it is a physical change, not a chemical reaction"],
            pyqExampleId: "5febdcbc-8cab-4828-a704-e9de66b9d931",
            noteAmber: "Board 2025 asked in which situation no chemical reaction occurs: the melting of glaciers, against souring milk, fermenting grapes and a rusting nail.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Name two observations that tell you a reaction has taken place when zinc granules are added to dilute sulphuric acid.", answer: "Bubbles of gas (hydrogen) are given off, and the flask becomes warm" },
        { prompt: "Is the souring of milk a chemical change? Give a reason.", answer: "Yes. New substances with a different taste and smell are formed" },
        { prompt: "Why should a magnesium ribbon be cleaned with sandpaper before it is burnt?", answer: "To remove the layer of magnesium oxide on its surface, so that the clean metal burns readily" },
      ],
      pyqExampleId: "bd705bd8-86fd-4968-8b9a-266321b99202",
      traps: [
        {
          title: "Giving the observation without the reaction",
          body: "\"A change in colour\" alone earns nothing. Name the reaction, write its balanced equation and say what colour changes into what.",
        },
        {
          title: "Calling a change of state a reaction by itself",
          body: "Melting, boiling and dissolving sugar form no new substance. A change in state counts as a sign only when a new substance is formed, as when magnesium turns into white magnesium oxide.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctscr-balancing",
      name: "Balancing a chemical equation",
      intuition:
        "Atoms are not made or destroyed in a reaction; they only change partners. So every atom on the left of the arrow must turn up on the right. Balancing means putting numbers in front of the formulas until each element has the same count on both sides. You never change a formula itself, because that would change the substance.",
      definition:
        "- **Law of conservation of mass:** mass can neither be created nor destroyed in a chemical reaction. So the number of atoms of each element must be the same before and after the reaction.\n" +
        "- A **skeletal equation** has the right formulas but unequal numbers of atoms on the two sides. A **balanced equation** has equal numbers of atoms of each element on both sides.\n" +
        "- **Hit-and-trial method:** list the atoms on each side; start with the compound that has the most atoms; balance one element at a time by putting a number in front of a formula; use the smallest whole numbers; check every element at the end.\n" +
        "- Never change a subscript: writing H₂O₂ for H₂O makes a different substance.\n" +
        "- Count every atom inside a bracket: Pb(NO₃)₂ has 1 Pb, 2 N and 6 O.",
      formula: {
        label: "Balanced when, for every element",
        latex: "\\text{atoms on the reactant side} = \\text{atoms on the product side}",
      },
      authoredExample: {
        prompt: "Balance the equation for the reaction of iron with steam: Fe + H₂O → Fe₃O₄ + H₂.",
        steps: [
          "Count: Fe 1 on the left, 3 on the right; H 2 and 2; O 1 and 4.",
          "Start with Fe₃O₄, the formula with the most atoms. It has 4 O, so put 4 before H₂O: \\(\\text{Fe} + 4\\text{H}_2\\text{O} \\rightarrow \\text{Fe}_3\\text{O}_4 + \\text{H}_2\\).",
          "Now there are 8 H on the left and 2 on the right, so put 4 before H₂: \\(\\text{Fe} + 4\\text{H}_2\\text{O} \\rightarrow \\text{Fe}_3\\text{O}_4 + 4\\text{H}_2\\).",
          "Fe: 1 on the left, 3 on the right, so put 3 before Fe: \\(3\\text{Fe} + 4\\text{H}_2\\text{O} \\rightarrow \\text{Fe}_3\\text{O}_4 + 4\\text{H}_2\\).",
          "Check: Fe 3 = 3; H 8 = 8; O 4 = 4. With states: \\(3\\text{Fe}(s) + 4\\text{H}_2\\text{O}(g) \\rightarrow \\text{Fe}_3\\text{O}_4(s) + 4\\text{H}_2(g)\\).",
        ],
        answer: "3Fe + 4H₂O → Fe₃O₄ + 4H₂",
      },
      selfCheckExample: {
        prompt: "Balance: KClO₃ → KCl + O₂.",
        steps: [
          "O: 3 on the left, 2 on the right. The smallest number both divide into is 6, so take 2 KClO₃ and 3 O₂.",
          "Then K and Cl are 2 on the left, so take 2 KCl: \\(2\\text{KClO}_3 \\rightarrow 2\\text{KCl} + 3\\text{O}_2\\).",
          "Check: K 2 = 2; Cl 2 = 2; O 6 = 6.",
        ],
        answer: "2KClO₃ → 2KCl + 3O₂",
      },
      practiceSet: [
        { prompt: "Balance: Zn + HCl → ZnCl₂ + H₂.", answer: "Zn + 2HCl → ZnCl₂ + H₂" },
        { prompt: "Balance: Na + Cl₂ → NaCl.", answer: "2Na + Cl₂ → 2NaCl" },
        { prompt: "Balance: Fe₂O₃ + C → Fe + CO₂.", answer: "2Fe₂O₃ + 3C → 4Fe + 3CO₂ (Fe 4 = 4, O 6 = 6, C 3 = 3)" },
      ],
      pyqExampleId: "82d6631d-08a1-4fd3-9df7-de2cb4d0114b",
      traps: [
        {
          title: "Changing a subscript to make the numbers fit",
          body: "Only the numbers in front of formulas may change. Turning H₂O into H₂O₂, or NaCl into NaCl₂, makes a different substance and the answer gets no marks.",
        },
        {
          title: "Missing the atoms inside a bracket",
          body: "Pb(NO₃)₂ carries 2 N and 6 O, so two molecules of it carry 4 N and 12 O. In a coefficient MCQ, check oxygen last: it is the element most often miscounted.",
        },
        {
          title: "\"Why balance?\" answered without the law",
          body: "The marks are for the law of conservation of mass: mass can neither be created nor destroyed, so the number of atoms of each element must be the same on both sides. Name the law and state it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctscr-translate",
      name: "From a sentence to a balanced equation with state symbols",
      intuition:
        "A board question often describes a reaction in words. Turn it into an equation in three steps: write the word equation, replace each name by its formula, then balance. Add what the question tells you about the states and the conditions, because that makes the equation complete.",
      definition:
        "- **Word equation:** reactants on the left, products on the right, joined by an arrow, with + between substances on the same side.\n" +
        "- **Skeletal equation:** each name replaced by its correct formula. Then balance it.\n" +
        "- **State symbols:** (s) solid, (l) liquid, (g) gas, (aq) aqueous, that is, present as a solution in water. Write them when the question asks or when they matter.\n" +
        "- **Conditions** such as heat, sunlight, electricity, temperature, pressure or a catalyst are written above or below the arrow.\n" +
        "- \"Burns in air\" means the substance reacts with the oxygen of the air: O₂ is a reactant.",
      formula: {
        label: "An equation with state symbols and a condition",
        latex: "\\text{CaCO}_3(s) \\xrightarrow{\\text{Heat}} \\text{CaO}(s) + \\text{CO}_2(g)",
      },
      authoredExample: {
        prompt: "Write a balanced equation with state symbols: solid sodium carbonate reacts with dilute hydrochloric acid to give sodium chloride solution, water and carbon dioxide gas.",
        steps: [
          "Word equation: sodium carbonate + hydrochloric acid → sodium chloride + water + carbon dioxide.",
          "Skeletal: \\(\\text{Na}_2\\text{CO}_3 + \\text{HCl} \\rightarrow \\text{NaCl} + \\text{H}_2\\text{O} + \\text{CO}_2\\).",
          "Na: 2 on the left, so take 2 NaCl; then Cl is 2 on the right, so take 2 HCl.",
          "Check: Na 2 = 2; Cl 2 = 2; H 2 = 2; C 1 = 1; O 3 = 1 + 2.",
          "With states: \\(\\text{Na}_2\\text{CO}_3(s) + 2\\text{HCl}(aq) \\rightarrow 2\\text{NaCl}(aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\).",
        ],
        answer: "Na₂CO₃(s) + 2HCl(aq) → 2NaCl(aq) + H₂O(l) + CO₂(g)",
      },
      selfCheckExample: {
        prompt: "Write a balanced equation with state symbols: magnesium reacts with dilute hydrochloric acid to give magnesium chloride solution and hydrogen gas.",
        steps: [
          "Skeletal: \\(\\text{Mg} + \\text{HCl} \\rightarrow \\text{MgCl}_2 + \\text{H}_2\\).",
          "MgCl₂ has 2 Cl, so take 2 HCl; then H is 2 on both sides.",
          "\\(\\text{Mg}(s) + 2\\text{HCl}(aq) \\rightarrow \\text{MgCl}_2(aq) + \\text{H}_2(g)\\).",
        ],
        answer: "Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)",
      },
      practiceSet: [
        { prompt: "What does the symbol (aq) after a formula tell you?", answer: "That the substance is present as a solution in water" },
        { prompt: "Translate and balance: hydrogen gas combines with oxygen gas to form liquid water.", answer: "2H₂(g) + O₂(g) → 2H₂O(l)" },
        { prompt: "Where in an equation is a condition such as sunlight or heat written?", answer: "Above or below the arrow" },
      ],
      pyqExampleId: "7bc7baac-eba7-46ff-b2cd-3fb2da6e2223",
      traps: [
        {
          title: "Writing (aq) for the water formed",
          body: "Water formed in a reaction is a liquid, (l). (aq) means \"dissolved in water\", so it belongs to solutions such as NaCl(aq), never to the water itself.",
        },
        {
          title: "Leaving the equation unbalanced",
          body: "A \"translate the statement\" question asks for a balanced equation. A correct skeletal equation still loses the balancing mark.",
        },
      ],
    },
  ],
};
