import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_MN_CHEMICAL_NOTE: SubtopicNote = {
  subtopicName: "Chemical Properties of Metals",
  title: "Chemical Properties of Metals",
  oneLineDefinition:
    "Metals react with water to give a hydroxide or an oxide and hydrogen, with oxygen to give basic oxides, and with dilute acids to give a salt and hydrogen, more or less strongly by their reactivity.",
  whyItMatters:
    "1 question: a 2026 MCQ asked which of Na, Ag, Fe and Mn reacts with cold water to give hydrogen. Learn the water ladder (cold water, hot water, steam, no reaction) and the metals on each step.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsmn-water-ladder",
      name: "How metals react with water",
      intuition:
        "Drop different metals into water and they behave like people of different tempers. Sodium and potassium react at once and the hydrogen even catches fire. Magnesium waits for hot water. Iron needs steam. Copper and silver do nothing. That ladder is the reactivity of the metals.",
      definition:
        "- Metal + water gives a metal oxide and hydrogen; a soluble oxide then dissolves to give the metal hydroxide.\n" +
        "- **Cold water:** potassium and sodium react violently; the reaction is so exothermic that the hydrogen catches fire. Calcium reacts less violently and floats, as hydrogen bubbles stick to it.\n" +
        "- **Hot water:** magnesium gives magnesium hydroxide and hydrogen, and floats.\n" +
        "- **Steam only:** aluminium, iron and zinc give the metal oxide and hydrogen.\n" +
        "- **No reaction at all:** lead, copper, silver and gold.",
      formula: {
        label: "A very reactive metal with cold water",
        latex: "2\\text{K}(s) + 2\\text{H}_2\\text{O}(l) \\rightarrow 2\\text{KOH}(aq) + \\text{H}_2(g) + \\text{heat energy}",
      },
      authoredExample: {
        prompt: "Calcium is dropped into cold water. Write the balanced equation and say why the calcium floats.",
        steps: [
          "Calcium gives calcium hydroxide and hydrogen: \\(\\text{Ca} + \\text{H}_2\\text{O} \\rightarrow \\text{Ca(OH)}_2 + \\text{H}_2\\).",
          "Ca(OH)₂ has 2 O and 2 H, plus 2 H in H₂, so take 2 H₂O: \\(\\text{Ca}(s) + 2\\text{H}_2\\text{O}(l) \\rightarrow \\text{Ca(OH)}_2(aq) + \\text{H}_2(g)\\).",
          "Check: Ca 1 = 1; O 2 = 2; H 4 = 2 + 2.",
          "Bubbles of hydrogen stick to the surface of the calcium and lift it.",
        ],
        answer: "Ca + 2H₂O → Ca(OH)₂ + H₂; it floats because hydrogen bubbles stick to its surface",
      },
      selfCheckExample: {
        prompt: "Zinc does not react with cold or hot water. What does it need, and what are the products?",
        steps: [
          "Zinc reacts only with steam.",
          "\\(\\text{Zn}(s) + \\text{H}_2\\text{O}(g) \\rightarrow \\text{ZnO}(s) + \\text{H}_2(g)\\).",
        ],
        answer: "Steam; zinc oxide and hydrogen",
      },
      practiceSet: [
        { prompt: "Name a metal that reacts with hot water but not with cold water.", answer: "Magnesium" },
        { prompt: "Name two metals that do not react with water at all.", answer: "Any two: lead, copper, silver, gold" },
        { prompt: "Why does the hydrogen catch fire when potassium is put in water?", answer: "The reaction is so violent and exothermic that the hydrogen evolved catches fire" },
      ],
      pyqExampleId: "3fdce4de-16e6-46dd-a803-18d26d7ec16e",
      traps: [
        {
          title: "Saying iron reacts with cold water",
          body: "Iron reacts only with steam and gives an oxide, not a hydroxide. Rusting is a slow reaction with air and moisture, which is a different thing.",
        },
        {
          title: "Writing an oxide for sodium with water",
          body: "Sodium, potassium and calcium give hydroxides with water. The oxide product belongs to the metals that react with steam.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsmn-air-and-acid",
      name: "Metals with oxygen and with dilute acids",
      intuition:
        "The same order shows up again with air and with acids. Very reactive metals catch fire in air and race with an acid; copper only darkens when heated, and silver and gold stay bright in a flame. The products follow one simple pattern each time.",
      definition:
        "- **Metal + oxygen → metal oxide.** Metal oxides are basic. Some, such as aluminium oxide and zinc oxide, react with both acids and bases: they are **amphoteric**.\n" +
        "- Sodium and potassium catch fire in open air, so they are kept under kerosene oil. Copper does not burn, but hot copper gets a black coat of copper(II) oxide. Silver and gold do not react with oxygen even at high temperatures.\n" +
        "- **Metal + dilute acid → salt + hydrogen.** Copper, below hydrogen in the series, gives no hydrogen with dilute acids.\n" +
        "- Hydrogen is usually not given off with nitric acid, which is a strong oxidising agent; magnesium and manganese do give hydrogen with very dilute nitric acid.",
      formula: {
        label: "A metal with a dilute acid",
        latex: "\\text{metal} + \\text{dilute acid} \\rightarrow \\text{salt} + \\text{hydrogen}",
      },
      authoredExample: {
        prompt: "Iron filings are added to dilute hydrochloric acid. Write the balanced equation and name the gas.",
        steps: [
          "Iron gives iron(II) chloride and hydrogen: \\(\\text{Fe} + \\text{HCl} \\rightarrow \\text{FeCl}_2 + \\text{H}_2\\).",
          "FeCl₂ needs 2 Cl, so take 2 HCl: \\(\\text{Fe}(s) + 2\\text{HCl}(aq) \\rightarrow \\text{FeCl}_2(aq) + \\text{H}_2(g)\\).",
          "Check: Fe 1 = 1; H 2 = 2; Cl 2 = 2.",
        ],
        answer: "Fe + 2HCl → FeCl₂ + H₂; the gas is hydrogen",
      },
      selfCheckExample: {
        prompt: "Why is sodium stored under kerosene oil?",
        steps: [
          "Sodium reacts so strongly with oxygen that it catches fire in open air.",
          "Kerosene keeps air and moisture away from it.",
        ],
        answer: "To keep air away, because sodium catches fire in the open",
      },
      practiceSet: [
        { prompt: "Name the colour of the coat on copper heated in air, and the substance.", answer: "Black; copper(II) oxide" },
        { prompt: "What is an amphoteric oxide? Name one.", answer: "A metal oxide that reacts with both acids and bases; aluminium oxide (or zinc oxide)" },
        { prompt: "Does copper give hydrogen with dilute hydrochloric acid?", answer: "No. Copper is less reactive than hydrogen" },
      ],
      traps: [
        {
          title: "Expecting hydrogen from every acid",
          body: "With nitric acid hydrogen is usually not given off, because the acid oxidises it to water. Only magnesium and manganese give hydrogen with very dilute nitric acid.",
        },
      ],
    },
  ],
};
