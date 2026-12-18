import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_AB_METALS_NOTE: SubtopicNote = {
  subtopicName: "Reactions with Metals and Carbonates",
  title: "Acids with Metals and Carbonates",
  oneLineDefinition:
    "An acid with a metal gives a salt and hydrogen; an acid with a carbonate or hydrogencarbonate gives a salt, water and carbon dioxide.",
  whyItMatters:
    "7 questions, five of them from 2026. Zinc with a dilute acid is asked three times: which gas comes off (two 2025 MCQs) and the equation for a zinc rod in dilute sulphuric acid (2026). The 2026 papers also asked what happens when a metal carbonate meets dilute hydrochloric acid, carbon dioxide passed through lime water, and the equation for calcium carbonate with water and carbon dioxide.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsab-acid-metal",
      name: "Acid with a metal",
      intuition:
        "Drop zinc granules into dilute acid and bubbles rise at once. The metal pushes hydrogen out of the acid and takes its place, so a salt forms and hydrogen gas escapes.",
      definition:
        "- **Acid + metal → salt + hydrogen gas.** The metal must be more reactive than hydrogen.\n" +
        "- **Test for hydrogen:** a burning candle brought near the gas goes out with a **pop** sound.\n" +
        "- Some metals react with a base too: zinc with sodium hydroxide gives sodium zincate and hydrogen, \\(2\\text{NaOH} + \\text{Zn} \\rightarrow \\text{Na}_2\\text{ZnO}_2 + \\text{H}_2\\).",
      formula: {
        label: "Zinc with dilute sulphuric acid",
        latex: "\\text{Zn}(s) + \\text{H}_2\\text{SO}_4(aq) \\rightarrow \\text{ZnSO}_4(aq) + \\text{H}_2(g)",
      },
      authoredExample: {
        prompt: "Magnesium ribbon is added to dilute hydrochloric acid. Name the gas, give its test and write the balanced equation.",
        steps: [
          "Magnesium is more reactive than hydrogen, so it displaces hydrogen from the acid.",
          "Skeletal: \\(\\text{Mg} + \\text{HCl} \\rightarrow \\text{MgCl}_2 + \\text{H}_2\\). MgCl₂ has 2 Cl, so take 2 HCl.",
          "\\(\\text{Mg}(s) + 2\\text{HCl}(aq) \\rightarrow \\text{MgCl}_2(aq) + \\text{H}_2(g)\\).",
          "Test: the gas burns with a pop sound when a burning candle is brought near it.",
        ],
        answer: "Hydrogen; pop test; Mg + 2HCl → MgCl₂ + H₂",
      },
      practiceSet: [
        { prompt: "Name the salt formed when iron reacts with dilute sulphuric acid.", answer: "Iron(II) sulphate, FeSO₄ (with hydrogen gas)" },
        { prompt: "How do you test for hydrogen gas?", answer: "Bring a burning candle near it: it burns with a pop sound" },
        { prompt: "Write the equation for zinc with sodium hydroxide solution.", answer: "2NaOH + Zn → Na₂ZnO₂ + H₂ (sodium zincate and hydrogen)" },
      ],
      pyqExampleId: "8ee51a72-2c19-413f-a02e-921dbb833658",
      traps: [
        {
          title: "Naming oxygen or carbon dioxide as the gas",
          body: "A metal with a dilute acid gives hydrogen. Carbon dioxide comes only when the acid meets a carbonate or hydrogencarbonate.",
        },
        {
          title: "Leaving out the 2 in front of HCl",
          body: "Zinc and magnesium chlorides are ZnCl₂ and MgCl₂, so the equation needs 2HCl. One HCl leaves chlorine unbalanced.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsab-carbonates",
      name: "Acid with a carbonate or hydrogencarbonate",
      intuition:
        "Pour vinegar on baking soda and it fizzes hard. Every carbonate and hydrogencarbonate does this with an acid: a salt and water form, and carbon dioxide escapes with brisk effervescence.",
      definition:
        "- **Metal carbonate + acid → salt + carbon dioxide + water.**\n" +
        "- **Metal hydrogencarbonate + acid → salt + carbon dioxide + water.**\n" +
        "- The gas is shown to be CO₂ by passing it through lime water, which turns milky.\n" +
        "- Limestone, chalk and marble are all forms of calcium carbonate.",
      formula: {
        label: "Sodium carbonate with hydrochloric acid",
        latex: "\\text{Na}_2\\text{CO}_3(s) + 2\\text{HCl}(aq) \\rightarrow 2\\text{NaCl}(aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)",
      },
      authoredExample: {
        prompt: "Write the balanced equation for calcium carbonate (marble chips) reacting with dilute hydrochloric acid, and say how you would show which gas is formed.",
        steps: [
          "Skeletal: \\(\\text{CaCO}_3 + \\text{HCl} \\rightarrow \\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{CO}_2\\).",
          "CaCl₂ has 2 Cl, so take 2 HCl; H is then 2 on both sides.",
          "\\(\\text{CaCO}_3(s) + 2\\text{HCl}(aq) \\rightarrow \\text{CaCl}_2(aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\).",
          "Pass the gas through lime water: it turns milky, so the gas is carbon dioxide.",
        ],
        answer: "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂; lime water turns milky",
      },
      practiceSet: [
        { prompt: "Write the equation for sodium hydrogencarbonate with dilute hydrochloric acid.", answer: "NaHCO₃ + HCl → NaCl + H₂O + CO₂" },
        { prompt: "Name three forms of calcium carbonate found in nature.", answer: "Limestone, chalk and marble" },
        { prompt: "What is effervescence?", answer: "The brisk bubbling of a gas out of a liquid, as when CO₂ comes off a carbonate with an acid" },
      ],
      pyqExampleId: "fa56e334-ac47-4904-a44e-f666e7a3bf66",
      traps: [
        {
          title: "Forgetting the water",
          body: "A carbonate with an acid gives THREE products: salt, water and carbon dioxide. Without H₂O the hydrogen does not balance.",
        },
        {
          title: "Testing CO₂ with a burning candle",
          body: "The pop test is for hydrogen. Carbon dioxide is tested with lime water, which turns milky.",
        },
      ],
    },
  ],
};
