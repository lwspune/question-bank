import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_MN_CHEMICAL_NOTE: SubtopicNote = {
  subtopicName: "Chemical Properties of Metals",
  title: "Chemical Properties of Metals: Oxides",
  oneLineDefinition:
    "Metals burn in oxygen to give oxides that are basic, and a few of these oxides, those of aluminium and zinc, react with acids and bases alike.",
  whyItMatters:
    "2 questions, both on amphoteric oxides: an MCQ asking which oxide is amphoteric (2025) and \"What are amphoteric oxides?\" (2026). Learn the meaning, the two examples and one equation with an acid and one with a base.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsmn-metal-oxides",
      name: "Metals with oxygen: basic oxides",
      intuition:
        "Burn a strip of magnesium and a white ash is left. Stir the ash into water and the water turns red litmus blue. That is the usual story for a metal: its oxide is a base.",
      definition:
        "- **Metal + oxygen → metal oxide.** Copper heated in air gets a black coat of copper(II) oxide; aluminium forms aluminium oxide.\n" +
        "- Metal oxides are **basic**. A few dissolve in water to give alkalis, for example sodium oxide and potassium oxide.\n" +
        "- Oxides of non-metals are **acidic** or neutral.",
      formula: {
        label: "Copper heated in air",
        latex: "2\\text{Cu} + \\text{O}_2 \\rightarrow 2\\text{CuO}",
      },
      authoredExample: {
        prompt: "A magnesium ribbon is burnt and its ash is dissolved in water. Write the two equations and say how litmus shows the oxide is basic.",
        steps: [
          "Burning: \\(2\\text{Mg} + \\text{O}_2 \\rightarrow 2\\text{MgO}\\). Check: Mg 2 = 2, O 2 = 2.",
          "In water: \\(\\text{MgO} + \\text{H}_2\\text{O} \\rightarrow \\text{Mg(OH)}_2\\). Check: H 2 = 2, O 2 = 2.",
          "Magnesium hydroxide is a base, so the solution turns red litmus blue.",
        ],
        answer: "2Mg + O₂ → 2MgO; MgO + H₂O → Mg(OH)₂; red litmus turns blue",
      },
      selfCheckExample: {
        prompt: "Write the balanced equation for potassium oxide dissolving in water, and name the product.",
        steps: [
          "Potassium oxide gives potassium hydroxide: \\(\\text{K}_2\\text{O} + \\text{H}_2\\text{O} \\rightarrow \\text{KOH}\\).",
          "There are 2 K on the left, so take 2 KOH: \\(\\text{K}_2\\text{O}(s) + \\text{H}_2\\text{O}(l) \\rightarrow 2\\text{KOH}(aq)\\). H is 2 on each side.",
        ],
        answer: "K₂O + H₂O → 2KOH, potassium hydroxide (an alkali)",
      },
      practiceSet: [
        { prompt: "What is the colour of the coat formed when copper is heated in air?", answer: "Black (copper(II) oxide)" },
        { prompt: "Are metal oxides generally acidic or basic?", answer: "Basic" },
        { prompt: "What kind of oxide does a non-metal such as sulphur give?", answer: "An acidic oxide" },
      ],
      traps: [
        {
          title: "Calling every metal oxide an alkali",
          body: "All these oxides are basic, but only the soluble ones, such as sodium oxide and potassium oxide, dissolve to give alkalis. Most metal oxides do not dissolve in water.",
        },
        {
          title: "MgO written as Mg₂O",
          body: "Magnesium forms Mg²⁺ and oxygen O²⁻, so the oxide is MgO. Two magnesium atoms need one oxygen molecule: 2Mg + O₂ → 2MgO.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtsmn-both-ways",
      name: "Amphoteric oxides",
      intuition:
        "A basic oxide reacts only with acids. Aluminium oxide and zinc oxide are unusual: they also react with bases. Because they act both ways, they are called amphoteric.",
      definition:
        "- **Amphoteric oxide:** a metal oxide that reacts with both acids and bases to give a salt and water.\n" +
        "- The book's two examples are **aluminium oxide, Al₂O₃**, and **zinc oxide, ZnO**.\n" +
        "- With sodium hydroxide, aluminium oxide gives sodium aluminate, NaAlO₂, and zinc oxide gives sodium zincate, Na₂ZnO₂.",
      formula: {
        label: "Zinc oxide with sulphuric acid and with sodium hydroxide",
        latex: "\\text{ZnO} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{ZnSO}_4 + \\text{H}_2\\text{O};\\quad \\text{ZnO} + 2\\text{NaOH} \\rightarrow \\text{Na}_2\\text{ZnO}_2 + \\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Copper(II) oxide dissolves in hydrochloric acid but does not react with sodium hydroxide. Is it amphoteric? Give the equation.",
        steps: [
          "With the acid: \\(\\text{CuO} + 2\\text{HCl} \\rightarrow \\text{CuCl}_2 + \\text{H}_2\\text{O}\\). A salt and water form.",
          "With the base there is no reaction.",
          "An amphoteric oxide must react with both, so copper(II) oxide is only basic.",
        ],
        answer: "No. CuO + 2HCl → CuCl₂ + H₂O, but it does not react with a base, so it is a basic oxide",
      },
      selfCheckExample: {
        prompt: "Sort these oxides into basic, acidic and amphoteric: Na₂O, ZnO, SO₂, CaO, Al₂O₃.",
        steps: [
          "Na₂O and CaO are oxides of reactive metals: basic.",
          "SO₂ is the oxide of a non-metal: acidic.",
          "ZnO and Al₂O₃ react with acids and bases: amphoteric.",
        ],
        answer: "Basic: Na₂O, CaO; acidic: SO₂; amphoteric: ZnO, Al₂O₃",
      },
      practiceSet: [
        { prompt: "Name the salt formed when zinc oxide reacts with hydrochloric acid.", answer: "Zinc chloride, ZnCl₂ (water forms too)" },
        { prompt: "Is calcium oxide amphoteric?", answer: "No. It is a basic oxide" },
        { prompt: "What is the formula of sodium aluminate?", answer: "NaAlO₂" },
      ],
      pyqExampleId: "ea532900-5d42-4456-bd2f-6df6146204b7",
      traps: [
        {
          title: "Only one equation",
          body: "To show an oxide is amphoteric you need TWO equations: one with an acid and one with a base. One equation shows only that it is basic.",
        },
        {
          title: "Picking MgO or CaO",
          body: "Magnesium oxide and calcium oxide are basic. When an MCQ lists Al₂O₃ or ZnO, pick it: those are the book's amphoteric oxides.",
        },
        {
          title: "Leaving out water",
          body: "The definition ends \"to give a salt AND water\". A definition that says only \"reacts with acids and bases\" can lose half a mark.",
        },
      ],
    },
  ],
};
