import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SC_ADSORPTION_NOTE: SubtopicNote = {
  subtopicName: "Adsorption",
  title: "Adsorption: Physical, Chemical and the Isotherms",
  oneLineDefinition:
    "Adsorption is the gathering of molecules on a surface; physical adsorption (van der Waals forces, multilayer, reversible) favours gases that liquefy easily, chemical adsorption forms bonds and a single layer; Freundlich and Langmuir isotherms relate the amount adsorbed to pressure.",
  whyItMatters:
    "7 questions, the biggest page of the chapter: two each from 2023, 2024 and 2026 and one from 2025. Short answers ask what sorption is (2023) and how physical and chemical adsorption differ (2024). The MCQs ask which gas charcoal adsorbs most (2023 and 2026), which adsorption forms many layers, and the Freundlich and Langmuir equations.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcsc-physi-chemi",
      name: "Physical against chemical adsorption",
      intuition:
        "Physical adsorption is gas molecules sticking to a surface by the same weak forces that hold a liquid together, so a gas that liquefies easily sticks best and layers can pile up. Chemical adsorption is a real bond with the surface, so only one layer can form.",
      definition:
        "- **Adsorption:** molecules held on the SURFACE; **absorption:** taken into the bulk; **sorption:** both at once (ink in chalk: dye on the surface, solvent soaks in).\n" +
        "- **Physisorption:** van der Waals forces; low enthalpy (20 to 40 kJ/mol); not specific; reversible; falls as temperature rises; **multimolecular** layers.\n" +
        "- **Chemisorption:** chemical bonds; high enthalpy (80 to 240 kJ/mol); specific; irreversible; first rises with temperature; **unimolecular** layer.\n" +
        "- Gases with higher critical temperature liquefy more easily and are adsorbed more: NH₃ > CO₂ > CH₄ > H₂ on charcoal.",
      table: {
        columns: ["Feature", "Physical adsorption", "Chemical adsorption"],
        rows: [
          { cells: ["Force", "van der Waals", "Chemical bond"] },
          { cells: ["Enthalpy", "20 to 40 kJ/mol", "80 to 240 kJ/mol"] },
          { cells: ["Layers", "Many", "One"] },
          { cells: ["Reversible?", "Yes", "No"] },
          { cells: ["Effect of heating", "Decreases", "First increases"] },
        ],
      },
      practiceSet: [
        { prompt: "Which is adsorbed more on charcoal, SO₂ or N₂?", answer: "SO₂: it liquefies more easily" },
        { prompt: "Why does physical adsorption fall as temperature rises?", answer: "It is exothermic and the weak forces are overcome" },
        { prompt: "Which kind of adsorption is specific?", answer: "Chemical adsorption" },
      ],
      pyqExampleId: "0710198d-4394-4ad3-88dd-3fe6aa9a3f13",
      traps: [
        {
          title: "Lightest gas adsorbed most",
          body: "Adsorption follows the CRITICAL TEMPERATURE: NH₃ (easiest to liquefy) is adsorbed most, H₂ least.",
        },
        {
          title: "Chemisorption forming many layers",
          body: "A chemical bond can form only with the surface itself, so chemisorption gives ONE layer. Many layers mean physisorption.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcsc-isotherms",
      name: "Freundlich and Langmuir isotherms",
      intuition:
        "Raise the gas pressure and more gas sticks, but the surface has only so many spots. Freundlich describes the rise with a fractional power; Langmuir builds in the limit, so adsorption levels off once the surface is full.",
      definition:
        "- **Freundlich:** \\(\\dfrac{x}{m} = kp^{1/n}\\) with \\(n > 1\\); x is the mass adsorbed on mass m of adsorbent.\n" +
        "- Taking logs: \\(\\log\\dfrac{x}{m} = \\log k + \\dfrac{1}{n}\\log p\\), a straight line of slope \\(1/n\\) and intercept \\(\\log k\\).\n" +
        "- **Langmuir:** \\(\\dfrac{x}{m} = \\dfrac{aP}{1 + bP}\\).\n" +
        "- Low pressure: \\(\\dfrac{x}{m} = aP\\) (proportional to P). High pressure: \\(\\dfrac{x}{m} = \\dfrac{a}{b}\\) (surface full, independent of P).",
      table: {
        columns: ["Isotherm", "Equation", "Straight-line plot"],
        rows: [
          { cells: ["Freundlich", "x/m = k p^(1/n)", "log(x/m) against log p, slope 1/n"] },
          { cells: ["Langmuir", "x/m = aP/(1 + bP)", "m/x against 1/P"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the slope of the Freundlich plot of log(x/m) against log p?", answer: "1/n" },
        { prompt: "What does Langmuir's isotherm become at very high pressure?", answer: "x/m = a/b, independent of pressure" },
        { prompt: "In x/m, what is m?", answer: "The mass of the adsorbent" },
      ],
      pyqExampleId: "f859ddd8-2c06-4a8f-8d3f-fa5995ffa180",
      traps: [
        {
          title: "Turning x/m upside down",
          body: "The left side is x/m (adsorbate per gram of adsorbent), not m/x. The p term is kp^(1/n), not k divided by it.",
        },
        {
          title: "Adsorption rising without limit",
          body: "Langmuir's isotherm levels off at a/b once the surface is covered; it does not rise forever with pressure.",
        },
      ],
    },
  ],
};
