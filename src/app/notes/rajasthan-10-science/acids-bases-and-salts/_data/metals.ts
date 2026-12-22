import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_AB_METALS_NOTE: SubtopicNote = {
  subtopicName: "Reactions with Metals and Carbonates",
  title: "Hydrogen from Metals, Carbon Dioxide from Carbonates",
  oneLineDefinition:
    "A reactive metal gives a salt and hydrogen gas with an acid (zinc does so with sodium hydroxide too), and a carbonate or hydrogencarbonate gives a salt, water and carbon dioxide, which turns lime water milky.",
  whyItMatters:
    "4 questions. The gas from zinc and dilute sulphuric acid was a 2025 MCQ, and the same paper asked for the gas when zinc reacts with sodium hydroxide. The 2024 paper asked for the product [X] when sodium carbonate reacts with HCl. The 2023 written question asked for an olfactory indicator and for the two compounds formed as carbon dioxide is passed through lime water, first a little and then in excess, with both equations.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsab-metal-gas",
      name: "Metals with acids, and zinc with sodium hydroxide",
      intuition:
        "A reactive metal dropped in a dilute acid takes the place of the acid's hydrogen. The hydrogen has nowhere to go but out, so it rises as bubbles. Zinc is special: it can also push hydrogen out of sodium hydroxide when warmed.",
      definition:
        "- **Acid + metal → salt + hydrogen gas.** Zinc with dilute H₂SO₄ gives zinc sulphate and hydrogen.\n" +
        "- **Base + zinc → sodium zincate + hydrogen gas.** Granulated zinc warmed with sodium hydroxide solution gives sodium zincate, Na₂ZnO₂, and hydrogen. Such reactions are not possible with all metals.\n" +
        "- **Test for hydrogen:** pass the gas into soap solution and bring a burning candle near a gas-filled bubble. The gas burns with a **pop** sound.\n" +
        "- In a \"name and formula\" blank, write both: hydrogen gas, H₂.",
      formula: {
        label: "Acid with a metal",
        latex: "\\text{Metal} + \\text{Acid} \\rightarrow \\text{Salt} + \\text{H}_2(g)",
      },
      authoredExample: {
        prompt: "A magnesium ribbon is placed in dilute hydrochloric acid. Write the balanced equation, name the salt, and give the test for the gas.",
        steps: [
          "Magnesium is a reactive metal, so it gives a salt and hydrogen with the acid.",
          "\\(\\text{Mg}(s) + \\text{HCl}(aq) \\rightarrow \\text{MgCl}_2(aq) + \\text{H}_2(g)\\) is skeletal. MgCl₂ needs two Cl, so take 2HCl.",
          "\\(\\text{Mg}(s) + 2\\text{HCl}(aq) \\rightarrow \\text{MgCl}_2(aq) + \\text{H}_2(g)\\). Two H and two Cl on each side: balanced.",
          "The salt is magnesium chloride. A burning candle near the gas gives a pop sound.",
        ],
        answer: "Mg + 2HCl → MgCl₂ + H₂; magnesium chloride; pop sound with a burning candle",
      },
      selfCheckExample: {
        prompt: "Zinc granules are dropped into dilute hydrochloric acid. Write the balanced equation and name the salt.",
        steps: [
          "ZnCl₂ needs two Cl, so take 2HCl.",
          "\\(\\text{Zn} + 2\\text{HCl} \\rightarrow \\text{ZnCl}_2 + \\text{H}_2\\).",
        ],
        answer: "Zn + 2HCl → ZnCl₂ + H₂; zinc chloride",
      },
      practiceSet: [
        { prompt: "How is hydrogen gas tested in the laboratory?", answer: "A burning candle brought near it makes a pop sound" },
        { prompt: "Name the salt formed when magnesium reacts with dilute sulphuric acid.", answer: "Magnesium sulphate, MgSO₄" },
        { prompt: "Does every metal give hydrogen when warmed with sodium hydroxide solution?", answer: "No. Such reactions are not possible with all metals; zinc is one that does react" },
      ],
      pyqExampleId: "30291328-bd66-4134-9eb9-529074f5dccb",
      traps: [
        {
          title: "Thinking only acids give hydrogen with metals",
          body: "Zinc gives hydrogen with sodium hydroxide too. The other product is sodium zincate, Na₂ZnO₂, not a chloride or sulphate.",
        },
        {
          title: "Picking oxygen or sulphur dioxide",
          body: "Zinc with dilute sulphuric acid gives hydrogen. SO₂ does not come off with the dilute acid, and oxygen is not a product at all.",
        },
        {
          title: "Using lime water to test hydrogen",
          body: "Lime water is the test for carbon dioxide. Hydrogen is tested with a burning candle: it gives a pop.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsab-lime-water",
      name: "Carbonates with acids, and the lime water test",
      intuition:
        "Drop an acid on any carbonate and it fizzes. The fizz is carbon dioxide. Bubble that gas through lime water and a white solid appears; keep bubbling, and the white solid dissolves again.",
      definition:
        "- **Metal carbonate or metal hydrogencarbonate + acid → salt + carbon dioxide + water.** Limestone, chalk and marble are all calcium carbonate.\n" +
        "- **Lime water test:** CO₂ passed through lime water, Ca(OH)₂, gives a **white precipitate of calcium carbonate**, so the lime water turns milky.\n" +
        "- **Excess CO₂:** the calcium carbonate reacts further with water and CO₂ to form **calcium hydrogencarbonate, Ca(HCO₃)₂**, which is soluble in water, so the milkiness goes.\n" +
        "- **Olfactory indicators** change smell, not colour, in an acid or a base: onion, vanilla essence and clove oil.",
      formula: {
        label: "Lime water, then excess carbon dioxide",
        latex: "\\text{Ca(OH)}_2 + \\text{CO}_2 \\rightarrow \\text{CaCO}_3\\downarrow + \\text{H}_2\\text{O}; \\quad \\text{CaCO}_3 + \\text{H}_2\\text{O} + \\text{CO}_2 \\rightarrow \\text{Ca(HCO}_3)_2",
      },
      authoredExample: {
        prompt: "Sodium hydrogencarbonate is added to dilute sulphuric acid. Write the balanced equation and say how you would show the gas is carbon dioxide.",
        steps: [
          "Skeletal: \\(\\text{NaHCO}_3 + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{Na}_2\\text{SO}_4 + \\text{H}_2\\text{O} + \\text{CO}_2\\).",
          "Na₂SO₄ needs two Na, so take 2NaHCO₃. That gives two C, so take 2CO₂, and four H on the left, so take 2H₂O.",
          "\\(2\\text{NaHCO}_3 + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O} + 2\\text{CO}_2\\). Ten O on each side: balanced.",
          "Pass the gas through lime water. It turns milky, so the gas is carbon dioxide.",
        ],
        answer: "2NaHCO₃ + H₂SO₄ → Na₂SO₄ + 2H₂O + 2CO₂; lime water turns milky",
      },
      selfCheckExample: {
        prompt: "Potassium carbonate reacts with dilute sulphuric acid. Name the three products.",
        steps: [
          "A carbonate with an acid gives a salt, carbon dioxide and water.",
          "\\(\\text{K}_2\\text{CO}_3 + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{K}_2\\text{SO}_4 + \\text{H}_2\\text{O} + \\text{CO}_2\\).",
        ],
        answer: "Potassium sulphate, water and carbon dioxide",
      },
      practiceSet: [
        { prompt: "Name the white precipitate formed when carbon dioxide is passed through lime water.", answer: "Calcium carbonate, CaCO₃" },
        { prompt: "Why does the milkiness of lime water disappear when carbon dioxide is passed for a long time?", answer: "Calcium carbonate changes into calcium hydrogencarbonate, Ca(HCO₃)₂, which dissolves in water" },
        { prompt: "Give one olfactory indicator.", answer: "Onion (or vanilla essence, or clove oil)" },
      ],
      pyqExampleId: "4c278e8a-234d-41b3-8a7d-1861d7db193f",
      traps: [
        {
          title: "Giving one formula for both compounds",
          body: "The milky solid is CaCO₃. The soluble compound from excess gas is Ca(HCO₃)₂. A question on lime water usually wants both, with both equations.",
        },
        {
          title: "A carbonate giving hydrogen",
          body: "A carbonate with an acid gives carbon dioxide, never hydrogen. Hydrogen comes only from a metal.",
        },
        {
          title: "Dropping water from the products",
          body: "A carbonate with an acid gives three products: a salt, carbon dioxide and water. Leave out the water and the hydrogen atoms never balance.",
        },
      ],
    },
  ],
};
