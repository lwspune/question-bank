import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_AB_METALS_NOTE: SubtopicNote = {
  subtopicName: "Reactions with Metals and Carbonates",
  title: "Acids and Bases with Metals, and Acids with Carbonates",
  oneLineDefinition:
    "Acids with metals give a salt and hydrogen, zinc and sodium hydroxide give sodium zincate and hydrogen, and carbonates with acids give a salt, water and carbon dioxide that turns lime water milky.",
  whyItMatters:
    "23 questions, fifteen of them from the board papers. Zinc with sodium hydroxide (sodium zincate and hydrogen) was asked in every year from 2023 to 2026. The board also asks for the pop test for hydrogen and why lime water turns milky and then clear again. The textbook adds the word equations of Exercise 2 and why curd is not kept in copper or brass vessels.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsab-acid-metal",
      name: "Acid with a metal: salt and hydrogen",
      intuition:
        "A reactive metal pushes the hydrogen out of an acid and takes its place, so the acid becomes a salt and the hydrogen bubbles off. Catch the gas in soap bubbles and bring a flame near: it burns with a pop.",
      definition:
        "- **Acid + Metal → Salt + Hydrogen gas.** The metal displaces hydrogen from the acid.\n" +
        "- Zinc granules with dilute sulphuric acid: \\(\\text{Zn}(s) + \\text{H}_2\\text{SO}_4(aq) \\rightarrow \\text{ZnSO}_4(aq) + \\text{H}_2(g)\\).\n" +
        "- **Test for hydrogen:** bring a burning candle or matchstick near the gas (or a gas-filled soap bubble). It burns with a **pop sound**.\n" +
        "- A weak acid such as acetic acid gives fewer H⁺ ions at the same concentration, so hydrogen comes off more slowly.\n" +
        "- Curd and sour foods contain acids. In brass or copper vessels the acid reacts with the metal and forms poisonous salts, so they are not kept in them.",
      formula: {
        label: "Acid with a metal",
        latex: "\\text{Acid} + \\text{Metal} \\rightarrow \\text{Salt} + \\text{H}_2",
      },
      authoredExample: {
        prompt: "Write the word equation and the balanced equation for the reaction of dilute sulphuric acid with aluminium powder.",
        steps: [
          "Word equation: Aluminium + Sulphuric acid → Aluminium sulphate + Hydrogen.",
          "Aluminium has a valency of 3 and sulphate 2, so aluminium sulphate is \\(\\text{Al}_2(\\text{SO}_4)_3\\).",
          "Balance: \\(2\\text{Al}(s) + 3\\text{H}_2\\text{SO}_4(aq) \\rightarrow \\text{Al}_2(\\text{SO}_4)_3(aq) + 3\\text{H}_2(g)\\).",
          "Check: Al 2 = 2; H 6 = 6; S 3 = 3; O 12 = 12.",
        ],
        answer: "2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂",
      },
      selfCheckExample: {
        prompt: "Write the balanced equation for iron filings with dilute hydrochloric acid.",
        steps: [
          "Iron gives iron(II) chloride with dilute hydrochloric acid.",
          "\\(\\text{Fe}(s) + 2\\text{HCl}(aq) \\rightarrow \\text{FeCl}_2(aq) + \\text{H}_2(g)\\)",
        ],
        answer: "Fe + 2HCl → FeCl₂ + H₂",
      },
      practiceSet: [
        { prompt: "Which gas is given off when magnesium ribbon is put in dilute hydrochloric acid? Write the equation.", answer: "Hydrogen: Mg + 2HCl → MgCl₂ + H₂" },
        { prompt: "How will you test for hydrogen gas?", answer: "Bring a burning candle or matchstick near it: it burns with a pop sound" },
        { prompt: "Why should curd not be kept in copper vessels?", answer: "Curd contains lactic acid, which reacts with copper to form poisonous salts" },
      ],
      pyqExampleId: "368255f1-6d14-40eb-bfdd-7c3e08645fb0",
      traps: [
        {
          title: "Writing FeCl₃ for iron with dilute HCl",
          body: "Iron with dilute hydrochloric acid gives iron(II) chloride, FeCl₂.",
        },
        {
          title: "Saying a weak acid gives no hydrogen",
          body: "Acetic acid does give hydrogen with zinc, only more slowly and in a smaller amount than a strong acid of the same concentration (board 2026). Oxygen is never the gas.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsab-base-metal",
      name: "A base with a metal: zinc and sodium hydroxide",
      intuition:
        "A few metals, zinc and aluminium among them, react with a strong base as well as with an acid. Warm zinc with sodium hydroxide and the same hydrogen bubbles off, while the zinc goes into a salt called sodium zincate.",
      definition:
        "- Granulated zinc warmed with sodium hydroxide solution: \\(2\\text{NaOH}(aq) + \\text{Zn}(s) \\rightarrow \\text{Na}_2\\text{ZnO}_2(s) + \\text{H}_2(g)\\). The salt is **sodium zincate**.\n" +
        "- Aluminium with sodium hydroxide solution gives sodium aluminate and hydrogen: \\(2\\text{Al} + 2\\text{NaOH} + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{NaAlO}_2 + 3\\text{H}_2\\).\n" +
        "- Such reactions are not possible with all metals. Copper reacts with neither dilute acids nor sodium hydroxide.\n" +
        "- A metal that gives the same gas with an acid and with a base is zinc (or aluminium), and the gas is hydrogen.",
      formula: {
        label: "Zinc with sodium hydroxide",
        latex: "2\\text{NaOH} + \\text{Zn} \\rightarrow \\text{Na}_2\\text{ZnO}_2 + \\text{H}_2",
      },
      authoredExample: {
        prompt: "A metal M gives a gas G with dilute hydrochloric acid and the same gas with sodium hydroxide solution. Name G, give a test for it and write both equations if M is zinc.",
        steps: [
          "G is hydrogen. Test: it burns with a pop sound near a burning candle.",
          "With the acid: \\(\\text{Zn} + 2\\text{HCl} \\rightarrow \\text{ZnCl}_2 + \\text{H}_2\\); the zinc compound is zinc chloride.",
          "With the base (on warming): \\(\\text{Zn} + 2\\text{NaOH} \\rightarrow \\text{Na}_2\\text{ZnO}_2 + \\text{H}_2\\); the zinc compound is sodium zincate.",
        ],
        answer: "Hydrogen; ZnCl₂ with the acid and Na₂ZnO₂ with the base",
      },
      practiceSet: [
        { prompt: "Name the product formed when zinc reacts with sodium hydroxide.", answer: "Sodium zincate, Na₂ZnO₂, with hydrogen gas" },
        { prompt: "Solutions of pH 2, 7, 8 and 12 are given. Which would give hydrogen with zinc?", answer: "pH 2 (a strong acid) and pH 12 (a strong base)" },
        { prompt: "Does copper give hydrogen with sodium hydroxide?", answer: "No. Copper reacts with neither dilute acids nor sodium hydroxide" },
      ],
      pyqExampleId: "efd519c8-c72b-424f-9a0c-8f4be7b72d81",
      traps: [
        {
          title: "NaZnO₂ or water as a product",
          body: "Sodium zincate is Na₂ZnO₂ (two sodium), and the other product is hydrogen gas, not water. The board offers both slips as wrong options.",
        },
        {
          title: "Expecting every metal to react with a base",
          body: "Only a few metals, such as zinc and aluminium, do. Copper does not, which rules out options that pair copper with hydrogen.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsab-carbonates",
      name: "Acids with carbonates and hydrogencarbonates",
      intuition:
        "Every carbonate fizzes in an acid because it gives off carbon dioxide. The test for that gas is lime water: carbon dioxide turns it milky, and with too much gas the milkiness clears again.",
      definition:
        "- **Metal carbonate or metal hydrogencarbonate + Acid → Salt + Carbon dioxide + Water.**\n" +
        "- \\(\\text{Na}_2\\text{CO}_3(s) + 2\\text{HCl}(aq) \\rightarrow 2\\text{NaCl}(aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\) and \\(\\text{NaHCO}_3(s) + \\text{HCl}(aq) \\rightarrow \\text{NaCl}(aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\).\n" +
        "- **Lime water turns milky:** \\(\\text{Ca(OH)}_2(aq) + \\text{CO}_2(g) \\rightarrow \\text{CaCO}_3(s) + \\text{H}_2\\text{O}(l)\\). The white precipitate is calcium carbonate.\n" +
        "- **Excess CO₂ clears it:** \\(\\text{CaCO}_3(s) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g) \\rightarrow \\text{Ca(HCO}_3)_2(aq)\\), which is soluble in water.\n" +
        "- Limestone, chalk, marble and egg-shells are all calcium carbonate. Carbon dioxide puts out a burning candle.",
      formula: {
        label: "Acid with a carbonate",
        latex: "\\text{CaCO}_3 + 2\\text{HCl} \\rightarrow \\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{CO}_2",
      },
      authoredExample: {
        prompt: "Crushed egg-shells are added to a solution, and the gas given off turns lime water milky. Which of NaCl, HCl, LiCl and KCl is in the solution? Write the equations.",
        steps: [
          "Egg-shells are calcium carbonate, and a gas that turns lime water milky is carbon dioxide.",
          "A carbonate gives carbon dioxide only with an acid. HCl is the only acid; the other three are neutral salts.",
          "\\(\\text{CaCO}_3 + 2\\text{HCl} \\rightarrow \\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{CO}_2\\)",
          "\\(\\text{Ca(OH)}_2 + \\text{CO}_2 \\rightarrow \\text{CaCO}_3 + \\text{H}_2\\text{O}\\)",
        ],
        answer: "HCl",
      },
      practiceSet: [
        { prompt: "Why does lime water turn milky when carbon dioxide is passed through it?", answer: "Insoluble calcium carbonate forms as a white precipitate" },
        { prompt: "Why does the milkiness disappear when excess carbon dioxide is passed?", answer: "Calcium carbonate changes to calcium hydrogencarbonate, which is soluble in water" },
        { prompt: "Compound A fizzes with dilute HCl, the gas puts out a candle, and one product is calcium chloride. Name A.", answer: "Calcium carbonate, CaCO₃" },
      ],
      pyqExampleId: "71da1236-63df-4a08-a8f5-d6fe4896d6cc",
      traps: [
        {
          title: "Swapping the two calcium compounds",
          body: "Milky is calcium carbonate (insoluble); clear again is calcium hydrogencarbonate (soluble). The 2023 board option that reverses them is wrong.",
        },
        {
          title: "Mixing up the tests for the two gases",
          body: "Carbon dioxide turns lime water milky and puts out a flame. The pop sound is the test for hydrogen.",
        },
      ],
    },
  ],
};
