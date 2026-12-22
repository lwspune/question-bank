import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_AB_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Chemical Properties of Acids and Bases",
  title: "Indicators, Ions in Water and Safe Dilution",
  oneLineDefinition:
    "Acids give H⁺(aq) ions in water and bases give OH⁻ ions, which is why their solutions change indicator colours and conduct electricity; a concentrated acid is always diluted by adding it slowly to water.",
  whyItMatters:
    "3 questions. In 2023 the paper asked a labelled diagram of the set-up that shows an acid solution conducting electricity. In 2025 it asked how a concentrated acid is diluted, and in 2026 why water should not be added to an acid.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsab-ions",
      name: "Indicators and what acids and bases have in common",
      intuition:
        "An acid only behaves like an acid once water lets it release hydrogen ions. Those free ions are what turn litmus red and what carry current through the solution.",
      definition:
        "- **Indicators** tell acids from bases by a colour change: litmus, phenolphthalein, methyl orange. **Olfactory indicators** (onion, vanilla, clove) change their smell instead.\n" +
        "- In water an acid gives **hydrogen ions**, which exist as **H⁺(aq)** or **hydronium ions, H₃O⁺**: \\(\\text{HCl} + \\text{H}_2\\text{O} \\rightarrow \\text{H}_3\\text{O}^+ + \\text{Cl}^-\\).\n" +
        "- Dry HCl gas does not change dry blue litmus: without water, no H⁺ ions form.\n" +
        "- A base gives **OH⁻ ions** in water. A base that dissolves in water is an **alkali**.\n" +
        "- **Conduction test:** two nails fixed in a rubber cork in a beaker, joined through a switch to a bulb and a 6 V battery. With dilute HCl in the beaker the bulb glows: the ions carry the current.\n" +
        "- Glucose and alcohol solutions contain hydrogen but give **no H⁺ ions**, so the bulb does not glow and they are not acids.",
      table: {
        columns: ["Indicator", "In acid", "In base"],
        rows: [
          { cells: ["Blue litmus", "Turns red", "Stays blue"] },
          { cells: ["Red litmus", "Stays red", "Turns blue"] },
          { cells: ["Phenolphthalein", "Colourless", "Pink"] },
          { cells: ["Methyl orange", "Red", "Yellow"] },
        ],
      },
      practiceSet: [
        { prompt: "Why does a glucose solution not light the bulb in the conduction test?", answer: "Glucose gives no ions in water, so no current flows" },
        { prompt: "In what form do hydrogen ions exist in water?", answer: "As H⁺(aq) or hydronium ions, H₃O⁺" },
        { prompt: "What colour is phenolphthalein in a solution of sodium hydroxide?", answer: "Pink" },
      ],
      pyqExampleId: "4aebfe63-7e87-4fe8-9225-f619e6715a34",
      traps: [
        {
          title: "Every compound with hydrogen called an acid",
          body: "Glucose and alcohol contain hydrogen but release no H⁺ ions in water. An acid is a substance that gives H⁺(aq) ions in water.",
        },
        {
          title: "The diagram without its labels",
          body: "Label the beaker of dilute HCl, the nails, the rubber cork, the bulb, the switch and the battery. The question names the label it wants: make sure that one is there.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsab-dilution",
      name: "Diluting an acid safely",
      intuition:
        "Mixing a strong acid with water releases a lot of heat in one spot. Pour a little acid into a lot of water and the water soaks up the heat. Pour water onto acid and the small amount of water boils at once and spits.",
      definition:
        "- Dissolving a concentrated acid or a base in water is **highly exothermic**: it gives out much heat.\n" +
        "- **Always add the acid slowly to water, stirring all the time.** Never add water to the concentrated acid.\n" +
        "- Water added to concentrated acid can make the mixture **splash out** and cause burns; the heat can also **break the glass** container.\n" +
        "- Mixing an acid or base with water lowers the concentration of ions (H₃O⁺ or OH⁻) per unit volume: this is **dilution**.",
      table: {
        columns: ["What is done", "Result"],
        rows: [
          { cells: ["Acid added slowly to water, with stirring", "Heat spreads through much water; safe"] },
          { cells: ["Water added to concentrated acid", "Heat in a small amount of liquid; splashing, burns, cracked glass"] },
          { cells: ["Acid solution diluted", "H₃O⁺ per unit volume decreases"] },
        ],
      },
      practiceSet: [
        { prompt: "Is dissolving sodium hydroxide in water exothermic or endothermic?", answer: "Exothermic" },
        { prompt: "What happens to the concentration of H₃O⁺ ions per unit volume when an acid is diluted?", answer: "It decreases" },
        { prompt: "Why must the mixture be stirred while acid is added to water?", answer: "To spread the heat so that no part becomes too hot" },
      ],
      pyqExampleId: "87cfe910-da52-4940-99a2-a0d38b4a7e61",
      traps: [
        {
          title: "Order of mixing reversed",
          body: "It is acid INTO water, never water into acid. A one-line answer with the order reversed scores nothing.",
        },
        {
          title: "Only one danger named",
          body: "Give the reason in full: the process is highly exothermic, so the mixture may splash and burn, and the glass may break.",
        },
      ],
    },
  ],
};
