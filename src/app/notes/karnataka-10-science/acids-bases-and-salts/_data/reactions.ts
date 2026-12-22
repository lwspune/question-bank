import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_AB_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Reactions with Metals and Carbonates",
  title: "Acids with Metals, Carbonates, Bases and Oxides",
  oneLineDefinition:
    "Acids react with metals to give a salt and hydrogen gas, with carbonates and hydrogencarbonates to give a salt, water and carbon dioxide, and with bases or metal oxides to give a salt and water.",
  whyItMatters:
    "2 questions. In 2024 the paper asked a diagram of zinc granules reacting with dilute sulphuric acid, with the burning test for the gas. A 2026 MCQ asked which gas zinc gives with dilute sulphuric acid.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktsab-metals",
      name: "Acids and bases with metals",
      intuition:
        "A metal pushes the hydrogen out of an acid and takes its place. The metal ends up in a salt and the hydrogen escapes as bubbles that pop when you hold a flame to them.",
      definition:
        "- **Acid + metal → salt + hydrogen gas.**\n" +
        "- **Set-up:** metal granules in a test tube with the dilute acid; a cork with a delivery tube leads the gas into soap solution, where it forms bubbles.\n" +
        "- **Test:** bring a burning candle near a gas-filled bubble. The gas burns with a **pop sound**: it is **hydrogen**.\n" +
        "- Some bases also give hydrogen with a metal: zinc with sodium hydroxide gives sodium zincate and hydrogen. Not every metal reacts this way.",
      formula: {
        label: "Acid with a metal",
        latex: "\\text{acid} + \\text{metal} \\rightarrow \\text{salt} + \\text{H}_2\\uparrow",
      },
      authoredExample: {
        prompt: "A clean magnesium ribbon fizzes in a beaker of dilute hydrochloric acid. Write the balanced equation for the change, give the name of the salt left in the beaker, and describe the test for the gas.",
        steps: [
          "Magnesium takes the place of hydrogen in HCl.",
          "\\(\\text{Mg} + 2\\text{HCl} \\rightarrow \\text{MgCl}_2 + \\text{H}_2\\uparrow\\)",
          "Check: Mg 1 = 1, H 2 = 2, Cl 2 = 2. The salt is magnesium chloride.",
          "Collect the gas in soap bubbles and bring a burning candle near them: a pop sound shows hydrogen.",
        ],
        answer: "Mg + 2HCl → MgCl₂ + H₂; magnesium chloride; the gas burns with a pop",
      },
      practiceSet: [
        { prompt: "A gas from a reaction burns with a pop when a lit splinter is held near it. Name the gas.", answer: "Hydrogen" },
        { prompt: "What salt forms when zinc reacts with sodium hydroxide?", answer: "Sodium zincate, Na₂ZnO₂ (with hydrogen gas)" },
        { prompt: "Write the general word equation for an acid reacting with a metal.", answer: "Acid + metal → salt + hydrogen gas" },
      ],
      pyqExampleId: "b5230ce7-7592-460b-9b16-140f2dbb3a2f",
      traps: [
        {
          title: "Hydrogen tested with lime water",
          body: "Lime water tests for carbon dioxide. Hydrogen is tested by bringing a burning candle or splinter near it: it burns with a pop.",
        },
        {
          title: "The delivery tube and soap solution left out",
          body: "A diagram of this set-up needs the test tube with granules and acid, the cork and delivery tube, the soap solution with bubbles, and the candle. Label each.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktsab-carbonates",
      name: "Carbonates, neutralisation and oxides",
      intuition:
        "Every acid reaction ends in a salt. What comes with the salt tells you what the acid met: hydrogen from a metal, carbon dioxide and water from a carbonate, only water from a base or a metal oxide.",
      definition:
        "- **Metal carbonate or hydrogencarbonate + acid → salt + carbon dioxide + water.** The gas turns **lime water milky**; with excess carbon dioxide the milkiness goes.\n" +
        "- **Neutralisation:** acid + base → salt + water. Phenolphthalein turns pink in NaOH and goes colourless as acid is added.\n" +
        "- **Metal oxides are basic:** metal oxide + acid → salt + water.\n" +
        "- **Non-metal oxides are acidic:** a non-metal oxide + base → salt + water. Carbon dioxide with lime water is an example.",
      formula: {
        label: "Acid with a carbonate",
        latex: "\\text{Na}_2\\text{CO}_3 + 2\\text{HCl} \\rightarrow 2\\text{NaCl} + \\text{H}_2\\text{O} + \\text{CO}_2",
      },
      authoredExample: {
        prompt: "Crushed marble (calcium carbonate) is added to dilute hydrochloric acid and the gas is passed into lime water. Write both equations and say what is seen.",
        steps: [
          "Marble with acid: \\(\\text{CaCO}_3 + 2\\text{HCl} \\rightarrow \\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{CO}_2\\)",
          "Check: Ca 1 = 1, C 1 = 1, O 3 = 1 + 2, H 2 = 2, Cl 2 = 2.",
          "Gas into lime water: \\(\\text{Ca(OH)}_2 + \\text{CO}_2 \\rightarrow \\text{CaCO}_3 + \\text{H}_2\\text{O}\\)",
          "The white calcium carbonate formed turns the lime water milky.",
        ],
        answer: "Fizzing, and the lime water turns milky: the gas is carbon dioxide",
      },
      practiceSet: [
        { prompt: "What forms when a metal oxide reacts with an acid?", answer: "A salt and water" },
        { prompt: "Name the gas given off when sodium hydrogencarbonate reacts with dilute acid.", answer: "Carbon dioxide" },
        { prompt: "Are non-metal oxides acidic or basic?", answer: "Acidic" },
      ],
      traps: [
        {
          title: "Carbonate reaction given hydrogen",
          body: "A carbonate with an acid gives carbon dioxide and water, never hydrogen. Hydrogen comes only from a metal.",
        },
        {
          title: "Water left out of the carbonate equation",
          body: "Salt, carbon dioxide AND water form. An equation without the water does not balance.",
        },
      ],
    },
  ],
};
