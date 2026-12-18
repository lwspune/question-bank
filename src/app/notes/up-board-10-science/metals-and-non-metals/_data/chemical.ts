import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_MN_CHEMICAL_NOTE: SubtopicNote = {
  subtopicName: "Chemical Properties of Metals",
  title: "Chemical Properties of Metals: Water and Amphoteric Oxides",
  oneLineDefinition:
    "How metals from sodium to iron react with water at different speeds, and the oxides of aluminium and zinc that react with both acids and bases.",
  whyItMatters:
    "12 questions, six in each year. Metals with water take nine of them: sodium, calcium, magnesium, aluminium and iron with water or steam, and iron with steam alone asked four times (an MCQ and three equations). Amphoteric oxides take three: two MCQs (2025 and 2026) and a definition with two equations (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsmn-water",
      name: "Metals with water",
      intuition:
        "Drop sodium in water and it races about and catches fire; drop iron and nothing happens until you blow steam over red-hot iron. All these metals give hydrogen with water, but the more reactive the metal, the milder the water it can attack.",
      definition:
        "- **Metal + water → metal oxide or hydroxide + hydrogen.**\n" +
        "- **Sodium, potassium:** react violently with cold water; so much heat is given out that the hydrogen catches fire. They are stored under kerosene.\n" +
        "- **Calcium:** reacts with cold water less violently; the hydrogen does not catch fire, and the calcium floats because bubbles of hydrogen stick to it.\n" +
        "- **Magnesium:** no reaction with cold water; reacts with hot water and also floats.\n" +
        "- **Aluminium, iron, zinc:** no reaction with cold or hot water; they react with steam to give the oxide and hydrogen.\n" +
        "- **Lead, copper, silver, gold:** do not react with water at all.",
      formula: {
        label: "Sodium with cold water",
        latex: "2\\text{Na}(s) + 2\\text{H}_2\\text{O}(l) \\rightarrow 2\\text{NaOH}(aq) + \\text{H}_2(g) + \\text{heat}",
      },
      authoredExample: {
        prompt: "Write the equations for potassium with cold water and zinc with steam, and say why the two need such different conditions.",
        steps: [
          "Potassium: \\(2\\text{K}(s) + 2\\text{H}_2\\text{O}(l) \\rightarrow 2\\text{KOH}(aq) + \\text{H}_2(g) + \\text{heat}\\).",
          "Zinc: \\(\\text{Zn}(s) + \\text{H}_2\\text{O}(g) \\rightarrow \\text{ZnO}(s) + \\text{H}_2(g)\\).",
          "Potassium is at the top of the reactivity series and attacks even cold water; zinc is much less reactive and needs steam.",
        ],
        answer: "2K + 2H₂O → 2KOH + H₂; Zn + H₂O(g) → ZnO + H₂; potassium is far more reactive",
      },
      selfCheckExample: {
        prompt: "Write the equation for magnesium with hot water.",
        steps: [
          "Magnesium forms magnesium hydroxide and hydrogen: \\(\\text{Mg} + \\text{H}_2\\text{O} \\rightarrow \\text{Mg(OH)}_2 + \\text{H}_2\\).",
          "Mg(OH)₂ has 2 O, so take 2 H₂O; H is then 4 on each side (2 in Mg(OH)₂ and 2 in H₂):\\(\\text{Mg}(s) + 2\\text{H}_2\\text{O}(l) \\rightarrow \\text{Mg(OH)}_2(aq) + \\text{H}_2(g)\\).",
        ],
        answer: "Mg + 2H₂O → Mg(OH)₂ + H₂",
      },
      practiceSet: [
        { prompt: "Why does calcium float when it reacts with water?", answer: "Bubbles of hydrogen gas stick to its surface" },
        { prompt: "Why is sodium kept under kerosene?", answer: "It reacts so vigorously with the oxygen and moisture of air that it catches fire; kerosene keeps air away" },
        { prompt: "Name a metal that does not react with water at all.", answer: "Copper (also lead, silver or gold)" },
      ],
      pyqExampleId: "4393813c-291e-416f-8b15-83d2bc86bc51",
      traps: [
        {
          title: "Writing Fe₂O₃ or Fe(OH)₃ for iron and steam",
          body: "Red-hot iron and steam give Fe₃O₄ and hydrogen: 3Fe + 4H₂O → Fe₃O₄ + 4H₂. Check the 3 and the 4s.",
        },
        {
          title: "One condition for every metal",
          body: "State the condition with each equation: cold water for sodium and calcium, hot water for magnesium, steam for aluminium and iron. A long answer loses marks without it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsmn-amphoteric",
      name: "Amphoteric oxides",
      intuition:
        "Most metal oxides are basic: they react with acids only. A few, those of aluminium and zinc, react with acids AND with bases. They play both roles, so they are called amphoteric.",
      definition:
        "- Metal oxides are generally **basic**; non-metal oxides are generally **acidic**.\n" +
        "- **Amphoteric oxide:** a metal oxide that reacts with both acids and bases to give a salt and water. Examples: aluminium oxide, Al₂O₃, and zinc oxide, ZnO.\n" +
        "- With a base, Al₂O₃ gives sodium aluminate, NaAlO₂, and ZnO gives sodium zincate, Na₂ZnO₂.",
      formula: {
        label: "Zinc oxide with an acid and with a base",
        latex: "\\text{ZnO} + 2\\text{HCl} \\rightarrow \\text{ZnCl}_2 + \\text{H}_2\\text{O};\\quad \\text{ZnO} + 2\\text{NaOH} \\rightarrow \\text{Na}_2\\text{ZnO}_2 + \\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Is magnesium oxide amphoteric? How would you decide?",
        steps: [
          "An amphoteric oxide must react with both an acid and a base.",
          "MgO reacts with an acid: \\(\\text{MgO} + 2\\text{HCl} \\rightarrow \\text{MgCl}_2 + \\text{H}_2\\text{O}\\).",
          "It does not react with sodium hydroxide, so it is basic, not amphoteric.",
        ],
        answer: "No. It reacts only with acids, so it is a basic oxide",
      },
      practiceSet: [
        { prompt: "Name two amphoteric oxides.", answer: "Aluminium oxide and zinc oxide" },
        { prompt: "What is the salt formed when zinc oxide reacts with sodium hydroxide?", answer: "Sodium zincate, Na₂ZnO₂" },
        { prompt: "Is sulphur dioxide a basic or an acidic oxide?", answer: "Acidic: it is the oxide of a non-metal" },
      ],
      pyqExampleId: "9f3f7512-c616-4f46-b8e3-2e3540a4065a",
      traps: [
        {
          title: "Calling CaO or Na₂O amphoteric",
          body: "The oxides of sodium, calcium and magnesium are basic. In this syllabus only Al₂O₃ and ZnO are amphoteric.",
        },
        {
          title: "Showing only one side",
          body: "\"Show its amphoteric nature\" needs TWO equations: one with an acid and one with a base.",
        },
      ],
    },
  ],
};
