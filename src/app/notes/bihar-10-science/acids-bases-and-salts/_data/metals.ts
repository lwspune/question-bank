import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_AB_METALS_NOTE: SubtopicNote = {
  subtopicName: "Reactions with Metals and Carbonates",
  title: "Acids with Metals, Carbonates and Marble",
  oneLineDefinition:
    "A dilute acid and a reactive metal give a salt and hydrogen gas; an acid and a carbonate or hydrogencarbonate give a salt, water and carbon dioxide.",
  whyItMatters:
    "1 question: the 2026 paper asked the formula of marble as an MCQ. Chalk, limestone and marble are all calcium carbonate, and the acid-carbonate reaction is how that is shown, so learn the two reactions on this page together.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btsab-metal-gives-hydrogen",
      name: "Acid with a metal gives hydrogen",
      intuition:
        "Drop zinc granules into dilute acid and bubbles rise from the metal. The metal takes the place of hydrogen in the acid, so a salt stays in the liquid and hydrogen gas escapes.",
      definition:
        "- **Metal + dilute acid → salt + hydrogen gas.**\n" +
        "- **Test for hydrogen:** bring a burning candle or matchstick near the gas. It burns with a **pop** sound.\n" +
        "- Some metals, such as zinc, also give hydrogen with sodium hydroxide, forming sodium zincate. This does not happen with every metal.",
      formula: {
        label: "Zinc with dilute sulphuric acid",
        latex: "\\text{Zn}(s) + \\text{H}_2\\text{SO}_4(aq) \\rightarrow \\text{ZnSO}_4(aq) + \\text{H}_2(g)",
      },
      authoredExample: {
        prompt: "Magnesium ribbon is dropped into dilute hydrochloric acid. Write the balanced equation and name the products.",
        steps: [
          "Skeleton: \\(\\text{Mg} + \\text{HCl} \\rightarrow \\text{MgCl}_2 + \\text{H}_2\\).",
          "MgCl₂ has two Cl, so take 2HCl. Now there are 2 H on each side.",
          "\\(\\text{Mg}(s) + 2\\text{HCl}(aq) \\rightarrow \\text{MgCl}_2(aq) + \\text{H}_2(g)\\).",
          "The products are magnesium chloride (the salt) and hydrogen gas.",
        ],
        answer: "Mg + 2HCl → MgCl₂ + H₂; magnesium chloride and hydrogen",
      },
      selfCheckExample: {
        prompt: "A gas from a test tube of iron nails and dilute sulphuric acid is brought near a lit matchstick. What do you observe, and which gas is it?",
        steps: [
          "Iron reacts with the acid: \\(\\text{Fe} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{FeSO}_4 + \\text{H}_2\\).",
          "Hydrogen burns with a pop sound near a flame.",
        ],
        answer: "The gas burns with a pop sound; it is hydrogen",
      },
      practiceSet: [
        { prompt: "Name the gas set free when zinc reacts with dilute hydrochloric acid.", answer: "Hydrogen" },
        { prompt: "What is the test for hydrogen gas?", answer: "It burns with a pop sound when a burning candle is brought near it" },
      ],
      traps: [
        {
          title: "Using concentrated acid in the equation",
          body: "The reaction taught here is with a DILUTE acid. Write \"dilute\" in the answer when you name the acid.",
        },
        {
          title: "Pop sound for carbon dioxide",
          body: "The pop test is for hydrogen. Carbon dioxide puts out a flame and is tested with lime water.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btsab-carbonate-co2",
      name: "Acid with a carbonate, and the forms of calcium carbonate",
      intuition:
        "Pour dilute acid on a piece of marble and it fizzes. The fizz is carbon dioxide. Chalk and limestone fizz in exactly the same way, because all three are the same compound.",
      definition:
        "- **Metal carbonate + acid → salt + carbon dioxide + water.**\n" +
        "- **Metal hydrogencarbonate + acid → salt + carbon dioxide + water.**\n" +
        "- **Limestone, chalk and marble** are different forms of calcium carbonate, **CaCO₃**.\n" +
        "- **Test for carbon dioxide:** pass it through lime water (calcium hydroxide solution). The lime water turns **milky** as white calcium carbonate forms.\n" +
        "- Passing too much carbon dioxide makes the milkiness go away, because soluble calcium hydrogencarbonate forms.",
      formula: {
        label: "Lime water turns milky",
        latex: "\\text{Ca(OH)}_2(aq) + \\text{CO}_2(g) \\rightarrow \\text{CaCO}_3(s) + \\text{H}_2\\text{O}(l)",
      },
      authoredExample: {
        prompt: "Potassium carbonate is added to dilute hydrochloric acid. Write the balanced equation and name the gas.",
        steps: [
          "Skeleton: \\(\\text{K}_2\\text{CO}_3 + \\text{HCl} \\rightarrow \\text{KCl} + \\text{H}_2\\text{O} + \\text{CO}_2\\).",
          "There are 2 K on the left, so write 2KCl. That needs 2 Cl, so take 2HCl.",
          "\\(\\text{K}_2\\text{CO}_3 + 2\\text{HCl} \\rightarrow 2\\text{KCl} + \\text{H}_2\\text{O} + \\text{CO}_2\\). Check: 2 K, 1 C, 3 O, 2 H, 2 Cl on each side.",
          "The gas is carbon dioxide; it turns lime water milky.",
        ],
        answer: "K₂CO₃ + 2HCl → 2KCl + H₂O + CO₂; carbon dioxide",
      },
      selfCheckExample: {
        prompt: "Baking soda (sodium hydrogencarbonate) is added to dilute nitric acid. Write the balanced equation.",
        steps: [
          "Hydrogencarbonate + acid gives a salt, carbon dioxide and water.",
          "\\(\\text{NaHCO}_3 + \\text{HNO}_3 \\rightarrow \\text{NaNO}_3 + \\text{H}_2\\text{O} + \\text{CO}_2\\). Check: 1 Na, 1 N, 2 H, 1 C, 6 O on each side.",
        ],
        answer: "NaHCO₃ + HNO₃ → NaNO₃ + H₂O + CO₂",
      },
      practiceSet: [
        { prompt: "Give the chemical formula of limestone.", answer: "CaCO₃" },
        { prompt: "Which gas is formed when chalk reacts with dilute acid?", answer: "Carbon dioxide" },
        { prompt: "What is seen when carbon dioxide is passed through lime water?", answer: "The lime water turns milky" },
      ],
      pyqExampleId: "84b77a96-3da1-41bf-931d-d37fcd58ce4d",
      traps: [
        {
          title: "Marble as calcium oxide",
          body: "Marble is calcium carbonate, CaCO₃. Calcium oxide, CaO, is quick lime, made by heating limestone.",
        },
        {
          title: "Leaving water out",
          body: "A carbonate with an acid gives three products: a salt, carbon dioxide and water. Without H₂O the hydrogen atoms never balance.",
        },
      ],
    },
  ],
};
