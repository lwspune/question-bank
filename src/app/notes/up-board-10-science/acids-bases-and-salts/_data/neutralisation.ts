import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_AB_NEUTRALISATION_NOTE: SubtopicNote = {
  subtopicName: "Neutralisation and Salt Formation",
  title: "Neutralisation: Acid and Base Make Salt and Water",
  oneLineDefinition:
    "What makes a substance an acid or a base in water, and how an acid and a base cancel each other to give a salt and water.",
  whyItMatters:
    "3 questions: define an acid and a base and explain neutralisation with an equation (2025), name the type of HCl with NaOH in an MCQ (2025), and a short note on neutralisation (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsab-neutralisation",
      name: "Acids, bases and neutralisation",
      intuition:
        "An acid brings hydrogen ions into water; a base brings hydroxide ions. Mix them and the two ions join into plain water, so each cancels the other's effect. What is left in solution is a salt.",
      definition:
        "- **Acid:** a substance that gives hydrogen ions, H⁺(aq), in water. H⁺ cannot exist alone; it joins a water molecule as the hydronium ion, H₃O⁺. Acids are sour and turn blue litmus red.\n" +
        "- **Base:** a substance that gives hydroxide ions, OH⁻(aq), in water.\n" +
        "- **Neutralisation:** the reaction of an acid with a base to give a salt and water. In every neutralisation, H⁺ + OH⁻ → H₂O, and heat is given out.\n" +
        "- A metal oxide is basic: it also reacts with an acid to give a salt and water.\n" +
        "- **Uses:** an antacid such as milk of magnesia, Mg(OH)₂, neutralises excess stomach acid; baking soda soothes an ant or bee sting; quick lime or slaked lime treats acidic soil.",
      formula: {
        label: "Acid + base gives salt + water",
        latex: "\\text{NaOH}(aq) + \\text{HCl}(aq) \\rightarrow \\text{NaCl}(aq) + \\text{H}_2\\text{O}(l)",
      },
      authoredExample: {
        prompt: "Write the balanced equation for the neutralisation of sulphuric acid by potassium hydroxide, and name the salt.",
        steps: [
          "Acid + base → salt + water: \\(\\text{KOH} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{K}_2\\text{SO}_4 + \\text{H}_2\\text{O}\\).",
          "K₂SO₄ has 2 K, so take 2 KOH; then there are 4 H on the left, so take 2 H₂O.",
          "\\(2\\text{KOH}(aq) + \\text{H}_2\\text{SO}_4(aq) \\rightarrow \\text{K}_2\\text{SO}_4(aq) + 2\\text{H}_2\\text{O}(l)\\).",
          "The salt is potassium sulphate.",
        ],
        answer: "2KOH + H₂SO₄ → K₂SO₄ + 2H₂O; potassium sulphate",
      },
      selfCheckExample: {
        prompt: "Copper oxide is black. What do you see when it is warmed with dilute hydrochloric acid? Write the equation.",
        steps: [
          "A metal oxide reacts with an acid like a base: salt + water.",
          "\\(\\text{CuO} + 2\\text{HCl} \\rightarrow \\text{CuCl}_2 + \\text{H}_2\\text{O}\\).",
          "The black solid dissolves and the solution turns blue-green, the colour of copper(II) chloride.",
        ],
        answer: "The solution turns blue-green; CuO + 2HCl → CuCl₂ + H₂O",
      },
      practiceSet: [
        { prompt: "Which ions combine in every neutralisation reaction, and what do they form?", answer: "H⁺ from the acid and OH⁻ from the base; they form water" },
        { prompt: "Why is milk of magnesia taken for acidity?", answer: "It is a mild base and neutralises the excess hydrochloric acid in the stomach" },
        { prompt: "Is neutralisation exothermic or endothermic?", answer: "Exothermic: heat is given out" },
      ],
      pyqExampleId: "6dfbe331-a3ea-400e-b375-76cc94da1973",
      traps: [
        {
          title: "Defining an acid by taste alone",
          body: "\"Sour substances\" is not a definition. Write that an acid gives H⁺ ions (as H₃O⁺) in water, and a base gives OH⁻ ions.",
        },
        {
          title: "A short note with no equation",
          body: "A note on neutralisation needs the word equation, one balanced example and one everyday use. The example alone, or the definition alone, earns half.",
        },
      ],
    },
  ],
};
