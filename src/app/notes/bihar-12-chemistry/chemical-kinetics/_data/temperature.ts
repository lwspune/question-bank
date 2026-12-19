import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_CK_TEMPERATURE_NOTE: SubtopicNote = {
  subtopicName: "Temperature Dependence of the Rate of a Reaction",
  title: "Temperature and Rate: The Arrhenius Equation",
  oneLineDefinition:
    "The rate constant rises with temperature as k = Ae^(−Ea/RT) (the Arrhenius equation); for most reactions a 10 K rise doubles or triples k, so the temperature coefficient lies between 2 and 3.",
  whyItMatters:
    "6 questions: two from 2023, three from 2025 and one from 2026. Short answers ask the effect of temperature on rate with the Arrhenius equation (2023) and the Arrhenius equation alone (2025). The MCQs ask what the rate constant depends on (2023 and 2025, temperature both times), the range of the temperature coefficient (2025) and which equation shows the effect of temperature (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhcck-arrhenius",
      name: "The Arrhenius equation",
      intuition:
        "Molecules react only if they collide with at least a certain energy, the activation energy. Warming the gas gives many more molecules that much energy, so the fraction of successful collisions, and with it the rate constant, climbs steeply.",
      definition:
        "- **Arrhenius equation:** \\(k = A\\,e^{-E_a/RT}\\), where A is the frequency (pre-exponential) factor, \\(E_a\\) the activation energy, R the gas constant and T the absolute temperature.\n" +
        "- \\(e^{-E_a/RT}\\) is the fraction of molecules with energy at least \\(E_a\\).\n" +
        "- **Log form:** \\(\\log k = \\log A - \\dfrac{E_a}{2.303\\,RT}\\). A plot of log k against 1/T is a straight line of slope \\(-\\dfrac{E_a}{2.303R}\\).\n" +
        "- **Two temperatures:** \\(\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303R}\\left(\\dfrac{T_2 - T_1}{T_1T_2}\\right)\\).\n" +
        "- The rate constant depends on **temperature** (and the catalyst), not on concentration or time.\n" +
        "- **Activation energy:** the minimum extra energy colliding molecules need to form the activated complex. A catalyst lowers it.",
      formula: {
        label: "Arrhenius equation",
        latex: "k = A\\,e^{-E_a/RT}, \\qquad \\log k = \\log A - \\frac{E_a}{2.303\\,RT}",
        symbols: [
          { symbol: "\\(A\\)", meaning: "frequency (pre-exponential) factor" },
          { symbol: "\\(E_a\\)", meaning: "activation energy, J mol⁻¹" },
          { symbol: "\\(R\\)", meaning: "gas constant, 8.314 J K⁻¹ mol⁻¹" },
        ],
      },
      authoredExample: {
        prompt: "The rate constant of a reaction doubles when the temperature rises from 300 K to 310 K. Find the activation energy. (R = 8.314 J K⁻¹ mol⁻¹, log 2 = 0.3010)",
        steps: [
          "\\(\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303R}\\left(\\dfrac{T_2 - T_1}{T_1T_2}\\right)\\).",
          "\\(0.3010 = \\dfrac{E_a}{2.303 \\times 8.314} \\times \\dfrac{10}{300 \\times 310}\\).",
          "\\(E_a = \\dfrac{0.3010 \\times 2.303 \\times 8.314 \\times 93000}{10}\\).",
          "\\(E_a \\approx 53600\\) J mol⁻¹ = 53.6 kJ mol⁻¹.",
        ],
        answer: "About 53.6 kJ mol⁻¹",
      },
      selfCheckExample: {
        prompt: "In \\(k = Ae^{-E_a/RT}\\), what happens to k when \\(E_a\\) is lowered by a catalyst, at the same temperature?",
        steps: ["A smaller \\(E_a\\) makes \\(-E_a/RT\\) less negative, so \\(e^{-E_a/RT}\\) is larger."],
        answer: "k increases",
      },
      practiceSet: [
        { prompt: "What is the slope of the plot of log k against 1/T?", answer: "\\(-\\dfrac{E_a}{2.303R}\\)" },
        { prompt: "Name the factor A in the Arrhenius equation.", answer: "The frequency factor (pre-exponential factor)" },
        { prompt: "Does the rate constant change with the concentration of reactants?", answer: "No: it changes with temperature (and with a catalyst)" },
      ],
      pyqExampleId: "e69861f5-8e66-4f20-b27e-3708712bdb3a",
      traps: [
        {
          title: "Celsius in the Arrhenius equation",
          body: "T must be in KELVIN. Add 273 to a Celsius temperature before you substitute.",
        },
        {
          title: "Nernst or van't Hoff for temperature",
          body: "The equation for the effect of temperature on rate is ARRHENIUS's. Nernst's is for electrode potential.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhcck-coefficient",
      name: "Temperature coefficient",
      intuition:
        "A useful rule of thumb: warm most reactions by 10 degrees and they go two to three times faster. That ratio is the temperature coefficient.",
      definition:
        "- **Temperature coefficient** = \\(\\dfrac{k_{T+10}}{k_T}\\), the ratio of rate constants 10 K apart (usually 298 K and 308 K).\n" +
        "- For most reactions it lies **between 2 and 3**.\n" +
        "- A rise of n × 10 K multiplies the rate by about \\(\\mu^n\\), where μ is the temperature coefficient.",
      formula: {
        label: "Temperature coefficient",
        latex: "\\mu = \\frac{k_{T+10}}{k_T}, \\qquad \\frac{k_{T + 10n}}{k_T} = \\mu^{n}",
      },
      authoredExample: {
        prompt: "A reaction has temperature coefficient 2. By what factor does its rate increase when the temperature rises from 300 K to 340 K?",
        steps: ["The rise is 40 K = 4 steps of 10 K.", "Factor \\(= 2^4 = 16\\)."],
        answer: "16 times",
      },
      selfCheckExample: {
        prompt: "The temperature coefficient of a reaction is 3. How much faster is it at 320 K than at 300 K?",
        steps: ["Two steps of 10 K: \\(3^2\\)."],
        answer: "9 times",
      },
      practiceSet: [
        { prompt: "Define temperature coefficient.", answer: "The ratio of the rate constants of a reaction at two temperatures 10 K apart" },
        { prompt: "A rate constant rises from 0.02 to 0.05 s⁻¹ for a 10 K rise. What is the temperature coefficient?", answer: "2.5" },
      ],
      pyqExampleId: "05c32a88-56f8-420a-a5fe-e6966b7d8677",
      traps: [
        {
          title: "Multiplying in place of raising to a power",
          body: "For a 30 K rise with μ = 2, the factor is \\(2^3 = 8\\), not \\(2 \\times 3 = 6\\).",
        },
      ],
    },
  ],
};
