import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_AB_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Chemical Properties of Acids and Bases",
  title: "Acids and Bases: Indicators, Ions and Safe Dilution",
  oneLineDefinition:
    "How indicators tell an acid from a base, the natural sources of acids, why acids give hydrogen ions and bases hydroxide ions in water, how to dilute an acid safely, and what acids do to metal oxides.",
  whyItMatters:
    "44 questions, thirty-six of them from the board papers of 2023 to 2026. Every year the board asks in which solutions a bulb glows, why dry HCl gas does not change dry litmus, and why acid is added to water and never water to acid. It also asks for natural and olfactory indicators, the acid in tamarind or tomato, and what copper oxide does with dilute hydrochloric acid.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctsab-indicators",
      name: "Acid-base indicators",
      intuition:
        "An indicator is a dye or a smell that changes when it meets an acid or a base. Litmus and turmeric come from nature, phenolphthalein and methyl orange are made in the lab, and onion, vanilla and clove change their smell instead of their colour.",
      definition:
        "- An **indicator** tells us whether a substance is acidic or basic by a change in colour or smell.\n" +
        "- **Natural indicators:** litmus (a purple dye from lichen), turmeric, red cabbage leaves, and the coloured petals of flowers such as hydrangea and petunia.\n" +
        "- **Synthetic indicators:** phenolphthalein and methyl orange.\n" +
        "- **Olfactory indicators** change their **odour** in acidic or basic media: onion, vanilla essence and clove oil. A visually impaired student can use them.\n" +
        "- Phenolphthalein is colourless in an acidic **and** in a neutral solution; it is pink only in a basic one.",
      table: {
        columns: ["Indicator", "Kind", "In an acid", "In a base"],
        rows: [
          {
            cells: ["Litmus", "Natural", "Blue litmus turns red", "Red litmus turns blue"],
            pyqExampleId: "839156a6-40a5-4b83-96d4-92cc6203e331",
          },
          { cells: ["Turmeric", "Natural", "Stays yellow", "Turns reddish brown"] },
          {
            cells: ["Phenolphthalein", "Synthetic", "Colourless", "Pink"],
            noteAmber: "Board 2023 and 2024: a pink solution that loses its colour has been neutralised, and turns pink again when more base is added.",
            pyqExampleId: "e0d1708d-de15-432e-9409-f3a2e19c7b74",
          },
          { cells: ["Methyl orange", "Synthetic", "Red", "Yellow"] },
          { cells: ["Onion", "Olfactory", "Smell stays", "Smell goes"] },
          {
            cells: ["Vanilla essence, clove oil", "Olfactory", "Smell stays", "Smell goes"],
            pyqExampleId: "6a3dd23c-bcdb-417b-9a6b-537dc186a66e",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which indicator could a visually impaired student use to test a solution?", answer: "An olfactory indicator such as vanilla essence, onion or clove oil" },
        { prompt: "A knife used to cut a fruit turns blue litmus solution red. What is the nature of the fruit?", answer: "Acidic: its juice turned blue litmus red" },
        { prompt: "You have only red litmus paper and three test tubes: an acid, a base and distilled water. How do you find each?", answer: "The one that turns red litmus blue is the base. Dip that blue paper in the other two: the one that turns it red is the acid; the other is water" },
      ],
      pyqExampleId: "204d4741-6353-4c24-bddc-8bdfabc5d416",
      traps: [
        {
          title: "Calling methyl orange or phenolphthalein natural",
          body: "Both are synthetic. The natural pair the board offers is litmus and turmeric; an option that pairs a natural indicator with methyl orange or phenolphthalein is wrong.",
        },
        {
          title: "Reading colourless phenolphthalein as acidic",
          body: "Phenolphthalein stays colourless in a neutral solution too. Colourless only tells you the solution is not basic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsab-natural-acids",
      name: "Acids found in nature",
      intuition:
        "Sour foods are sour because they contain acids, and stings hurt because they inject one. The board asks you to match the source with its acid, so learn the eight pairs as a table.",
      definition:
        "- Acids taste sour and turn blue litmus red.\n" +
        "- Acids from plants and animals are **organic acids**; they are weak acids.\n" +
        "- An ant sting and a nettle sting both inject **methanoic acid** (formic acid), which causes the burning pain.",
      table: {
        columns: ["Natural source", "Acid"],
        rows: [
          { cells: ["Vinegar", "Acetic acid (ethanoic acid)"] },
          { cells: ["Orange, lemon", "Citric acid"] },
          {
            cells: ["Tamarind", "Tartaric acid"],
            noteAmber: "Asked in every year from 2023 to 2026.",
            pyqExampleId: "a5a99c3a-3a27-4431-8edd-4c4b2d6ccfe8",
          },
          { cells: ["Tomato", "Oxalic acid"], noteAmber: "Asked in 2023 and 2026." },
          { cells: ["Sour milk (curd)", "Lactic acid"] },
          {
            cells: ["Ant sting, nettle sting", "Methanoic acid"],
            pyqExampleId: "768ff64c-8a36-485f-8f20-eef9e8798689",
          },
        ],
      },
      practiceSet: [
        { prompt: "Name the acid present in an ant's sting.", answer: "Methanoic acid (formic acid), HCOOH" },
        { prompt: "Which acid makes tamarind sour?", answer: "Tartaric acid" },
        { prompt: "Give the natural sources of oxalic acid and lactic acid.", answer: "Tomato (oxalic acid); curd or sour milk (lactic acid)" },
      ],
      pyqExampleId: "c5a605e6-c676-4760-807b-85d64ad6a244",
      traps: [
        {
          title: "Giving tomato acetic acid",
          body: "Tomato has oxalic acid; acetic acid is in vinegar. Orange has citric acid, so any option that gives orange oxalic or lactic acid is wrong.",
        },
        {
          title: "Thinking ant and nettle stings differ",
          body: "Both inject methanoic acid. An option that gives an ant sting oxalic acid is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsab-ions",
      name: "What acids and bases have in common: ions in water",
      intuition:
        "Glucose and alcohol contain hydrogen, yet they are not acids. What makes an acid is the hydrogen it gives off as H⁺ ions in water. Those ions let the solution carry a current, and they cause every acidic property. Bases do the same with OH⁻ ions.",
      definition:
        "- Acids give **H⁺(aq) ions** in water. A hydrogen ion cannot exist alone; it joins a water molecule as the **hydronium ion**, H₃O⁺.\n" +
        "- Bases give **OH⁻ ions** in water: \\(\\text{NaOH}(s) \\xrightarrow{\\text{H}_2\\text{O}} \\text{Na}^+(aq) + \\text{OH}^-(aq)\\).\n" +
        "- An **alkali** is a base that dissolves in water. NaOH and KOH are alkalis; ferric hydroxide and copper hydroxide are bases but not alkalis.\n" +
        "- The ions carry an electric current, so solutions of acids (and of bases) conduct. Glucose and alcohol give no ions, so the bulb in the test does not glow.\n" +
        "- **No water, no ions:** dry HCl gas does not change the colour of dry litmus paper. Wet the paper and it turns red at once.\n" +
        "- Distilled water does not conduct; rain water does, because dissolved gases make it slightly acidic and give it ions.",
      formula: {
        label: "An acid in water",
        latex: "\\text{HCl} + \\text{H}_2\\text{O} \\rightarrow \\text{H}_3\\text{O}^+ + \\text{Cl}^-",
      },
      authoredExample: {
        prompt: "Solutions of glucose, alcohol, dilute hydrochloric acid and dilute sulphuric acid are tested one by one in a circuit with a bulb. In which does the bulb glow, and why?",
        steps: [
          "The bulb glows only if the solution conducts, and a solution conducts only if it contains ions.",
          "Hydrochloric acid and sulphuric acid give H⁺ ions in water, so the bulb glows with both.",
          "Glucose and alcohol contain hydrogen but do not give H⁺ ions in solution, so the bulb does not glow.",
          "So containing hydrogen does not make a compound an acid; giving H⁺ ions in water does.",
        ],
        answer: "Only with the two acids, because they form ions in water",
      },
      selfCheckExample: {
        prompt: "Dry HCl gas is passed over dry blue litmus paper and then over wet blue litmus paper. What do you see?",
        steps: [
          "Dry gas and dry paper: there is no water, so HCl does not ionise and no H⁺ ions form. No change.",
          "Wet paper: HCl dissolves in the water and gives H⁺ ions, so the blue litmus turns red.",
        ],
        answer: "No change on dry paper; red on wet paper. HCl shows acidic behaviour only in water",
      },
      practiceSet: [
        { prompt: "Why is sodium hydroxide called an alkali but ferric hydroxide is not?", answer: "Sodium hydroxide is a base that dissolves in water; ferric hydroxide is a base that does not" },
        { prompt: "Write the ions formed when potassium hydroxide dissolves in water.", answer: "KOH(s) → K⁺(aq) + OH⁻(aq)" },
        { prompt: "Why does rain water conduct electricity but distilled water does not?", answer: "Rain water dissolves gases like carbon dioxide that form acids and give ions; distilled water has no ions" },
      ],
      pyqExampleId: "cfb493c6-ce60-419b-b750-5c9768791357",
      traps: [
        {
          title: "Thinking only acids make the bulb glow",
          body: "A base such as sodium hydroxide gives Na⁺ and OH⁻ ions, so the bulb glows with it too (board 2026). Glucose, fructose and alcohol are the ones that give no ions.",
        },
        {
          title: "Writing H⁺ as if it stood alone",
          body: "In water the hydrogen ion is always H⁺(aq) or H₃O⁺. Hydronium ions form from an acid and water, not from a base or a salt.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsab-safety",
      name: "Diluting acids and bases safely",
      intuition:
        "Mixing a concentrated acid or alkali with water gives out a lot of heat. Pour the acid slowly into a lot of water and the water soaks up the heat. Pour a little water into the acid and that little water boils, spitting acid out of the beaker.",
      definition:
        "- Dissolving an acid or a base in water is **highly exothermic**.\n" +
        "- **Always add the acid slowly to water, with constant stirring.** Never add water to a concentrated acid: the heat can make the mixture splash out and cause burns, and the glass container may break from excessive local heating.\n" +
        "- Mixing an acid or a base with water lowers the concentration of ions (H₃O⁺ or OH⁻) per unit volume. This is called **dilution**.\n" +
        "- Cans of concentrated sulphuric acid and bottles of sodium hydroxide pellets carry a **corrosive** warning sign.",
      table: {
        columns: ["Statement", "True or false", "Why"],
        rows: [
          {
            cells: ["Add water to acid while diluting", "False", "The heat released can make the mixture splash out"],
            noteAmber: "Board 2023 and 2025 put this as an assertion with the reason \"dissolving an acid is exothermic\" or \"nitric acid is soluble\": assertion false, reason true, so option (D).",
            pyqExampleId: "fc371867-3007-44c9-871b-6584c602b5b7",
          },
          { cells: ["Add acid slowly to water, stirring", "True", "The large volume of water absorbs the heat"] },
          { cells: ["Dissolving NaOH pellets warms the water", "True", "Dissolving a base is exothermic too"] },
          { cells: ["Diluting an acid lowers its H₃O⁺ concentration", "True", "The same ions spread through more water"] },
          {
            cells: ["Sodium hydroxide bottles carry a corrosive sign", "True", "It is a strong alkali that burns skin"],
            pyqExampleId: "80009ede-f435-4b58-89dd-fd5b7bb65857",
          },
        ],
      },
      practiceSet: [
        { prompt: "Why must water never be added to concentrated sulphuric acid?", answer: "The mixing is highly exothermic; the heat can make the acid splash out and cause burns, and the glass may break" },
        { prompt: "What happens to the concentration of hydronium ions when an acid is diluted?", answer: "It decreases: the same ions spread through more water" },
        { prompt: "Is dissolving sodium hydroxide in water exothermic or endothermic?", answer: "Exothermic" },
      ],
      pyqExampleId: "c85e0c3b-4412-4bd8-b26d-68375130e86c",
      traps: [
        {
          title: "Choosing (A) on the dilution assertion",
          body: "The assertion \"add water to acid\" is false, so the answer cannot be (A), (B) or (C). With a true reason it is (D).",
        },
        {
          title: "A reason that only says \"it is dangerous\"",
          body: "The mark is for the mechanism: highly exothermic, the mixture splashes out, the glass may crack from local heating.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsab-acid-reactions",
      name: "How acids react: metal oxides and the general reactions",
      intuition:
        "All acids behave alike because they all give H⁺ ions. So their reactions follow four patterns, and each pattern ends in a salt. A metal oxide reacts with an acid just as a base does, which is why metal oxides are called basic oxides.",
      definition:
        "- **Acid + Metal → Salt + Hydrogen gas**\n" +
        "- **Acid + Metal carbonate (or hydrogencarbonate) → Salt + Carbon dioxide + Water**\n" +
        "- **Acid + Base → Salt + Water** (neutralisation)\n" +
        "- **Acid + Metal oxide → Salt + Water.** Metal oxides are **basic oxides**.\n" +
        "- **Non-metal oxide + Base → Salt + Water**, as carbon dioxide does with lime water. Non-metal oxides are **acidic oxides**.\n" +
        "- Copper oxide (black) dissolves in dilute hydrochloric acid and the solution turns **blue-green**, the colour of copper(II) chloride.\n" +
        "- A tarnished copper vessel has a basic coating; the acid in lemon or tamarind dissolves it, so sour substances clean copper.",
      formula: {
        label: "Copper oxide with hydrochloric acid",
        latex: "\\text{CuO} + 2\\text{HCl} \\rightarrow \\text{CuCl}_2 + \\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "A little copper oxide is stirred with dilute hydrochloric acid. Name the compound formed and the colour of the solution, write the equation, and state the nature of copper oxide.",
        steps: [
          "The black copper oxide dissolves and the solution turns blue-green.",
          "The compound is copper(II) chloride: \\(\\text{CuO} + 2\\text{HCl} \\rightarrow \\text{CuCl}_2 + \\text{H}_2\\text{O}\\).",
          "Copper oxide reacts with an acid to give a salt and water, as a base does, so it is basic in nature.",
        ],
        answer: "Copper(II) chloride, blue-green; copper oxide is a basic oxide",
      },
      practiceSet: [
        { prompt: "Write the general reaction of an acid with a metal oxide.", answer: "Metal oxide + Acid → Salt + Water" },
        { prompt: "Why are non-metal oxides called acidic oxides?", answer: "They react with bases to give a salt and water, as acids do (CO₂ with lime water)" },
        { prompt: "Why does lemon juice clean a tarnished copper vessel?", answer: "The acid in it reacts with the basic coating and forms a salt that washes away" },
      ],
      pyqExampleId: "6f829fc5-6657-43b1-9e44-a727c4eac6cb",
      traps: [
        {
          title: "Copper(I) chloride, or a blue solution",
          body: "The product is copper(II) chloride, CuCl₂, and the solution is blue-green. An option that says copper(I) or names copper oxide as the coloured product is wrong.",
        },
        {
          title: "Giving hydrogen as a product with a metal oxide",
          body: "Hydrogen comes from an acid with a metal. A metal oxide with an acid gives only a salt and water.",
        },
      ],
    },
  ],
};
