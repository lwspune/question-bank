import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_CK_TEMPERATURE_NOTE: SubtopicNote = {
  subtopicName: "Temperature Dependence of the Rate of a Reaction",
  title: "Arrhenius Equation, Activation Energy and Catalysts",
  oneLineDefinition:
    "The Arrhenius equation k = Ae^(−Ea/RT) links the rate constant to temperature; Ea comes from k at two temperatures or from the slope of log k against 1/T, and a catalyst speeds a reaction by giving a path of lower activation energy.",
  whyItMatters:
    "6 questions: one from 2024, three from 2025 and two from 2026. Four are 3-mark problems on the activation energy: from a rate that quadruples between two temperatures (2024), from k at two temperatures (2025 and 2026 Exam 2), and from an equation for log k (2026 Exam 1). The 2025 paper also set a fill in the blank on the other name of the Arrhenius factor and an MCQ on how a catalyst raises the rate.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kacck-arrhenius-log",
      name: "The Arrhenius equation and reading Ea from log k",
      intuition:
        "Only molecules with at least a certain energy, the activation energy, can react. Heating does not change that bar, but it pushes many more molecules over it, so k rises steeply. Taking logs turns the Arrhenius equation into a straight line, and the steepness of that line tells you how high the bar is.",
      definition:
        "- For most reactions, a 10° rise in temperature nearly doubles the rate constant.\n" +
        "- **Arrhenius equation:** \\(k = A\\,e^{-E_a/RT}\\). A is the **Arrhenius factor**, also called the **frequency factor** or the **pre-exponential factor**, a constant for a given reaction.\n" +
        "- \\(E_a\\) is the activation energy (J mol⁻¹): the energy needed to form the activated complex, the short-lived state between reactants and products.\n" +
        "- \\(e^{-E_a/RT}\\) is the fraction of molecules with kinetic energy equal to or greater than \\(E_a\\). Raising T raises this fraction.\n" +
        "- Log forms: \\(\\ln k = \\ln A - \\dfrac{E_a}{RT}\\), or \\(\\log k = \\log A - \\dfrac{E_a}{2.303R}\\cdot\\dfrac{1}{T}\\).\n" +
        "- A plot of log k against 1/T is a straight line of slope \\(-\\dfrac{E_a}{2.303R}\\) and intercept log A. So if \\(\\log k = a - \\dfrac{b}{T}\\), then \\(E_a = 2.303\\,R\\,b\\) and \\(A = 10^a\\).",
      formula: {
        label: "Arrhenius equation and its log form",
        latex: "k = A\\,e^{-E_a/RT}, \\qquad \\log k = \\log A - \\frac{E_a}{2.303R}\\cdot\\frac{1}{T}",
        symbols: [
          { symbol: "\\(A\\)", meaning: "Arrhenius, frequency or pre-exponential factor" },
          { symbol: "\\(E_a\\)", meaning: "activation energy, J mol⁻¹" },
          { symbol: "\\(R\\)", meaning: "gas constant, 8.314 J K⁻¹ mol⁻¹" },
          { symbol: "\\(T\\)", meaning: "temperature in kelvin" },
        ],
      },
      authoredExample: {
        prompt:
          "The rate constant of a first order decomposition follows \\(\\log k = 12.60 - \\dfrac{8.0 \\times 10^3\\ \\text{K}}{T}\\). Find \\(E_a\\) and A. (R = 8.314 J K⁻¹ mol⁻¹)",
        steps: [
          "Compare with \\(\\log k = \\log A - \\dfrac{E_a}{2.303R}\\cdot\\dfrac{1}{T}\\).",
          "\\(\\dfrac{E_a}{2.303R} = 8.0 \\times 10^3\\) K, so \\(E_a = 8.0 \\times 10^3 \\times 2.303 \\times 8.314 = 1.532 \\times 10^5\\) J mol⁻¹.",
          "\\(E_a \\approx 153.2\\) kJ mol⁻¹.",
          "\\(\\log A = 12.60\\), so \\(A = 10^{12.60} = 3.98 \\times 10^{12}\\) s⁻¹.",
        ],
        answer: "Ea ≈ 153.2 kJ mol⁻¹; A ≈ 3.98 × 10¹² s⁻¹",
      },
      selfCheckExample: {
        prompt: "A plot of log k against 1/T for a reaction is a straight line of slope \\(-2.0 \\times 10^3\\) K. Find \\(E_a\\). (R = 8.314 J K⁻¹ mol⁻¹)",
        steps: ["Slope \\(= -\\dfrac{E_a}{2.303R}\\), so \\(E_a = 2.0 \\times 10^3 \\times 2.303 \\times 8.314\\)."],
        answer: "Ea ≈ 3.83 × 10⁴ J mol⁻¹, about 38.3 kJ mol⁻¹",
      },
      practiceSet: [
        { prompt: "Give two other names for the Arrhenius factor A.", answer: "Frequency factor and pre-exponential factor" },
        { prompt: "What does the factor \\(e^{-E_a/RT}\\) stand for?", answer: "The fraction of molecules with kinetic energy equal to or greater than the activation energy" },
        { prompt: "What is the slope of the plot of ln k against 1/T?", answer: "\\(-\\dfrac{E_a}{R}\\)" },
      ],
      pyqExampleId: "bf3d8050-7473-4328-81b1-d48a591b5777",
      traps: [
        {
          title: "'Exponential' in the blank",
          body: "The Arrhenius factor is the PRE-exponential factor, because it stands in front of the exponential term. When the word list offers both, 'exponential' is the decoy.",
        },
        {
          title: "Forgetting 2.303 with log k",
          body: "In the base 10 form the slope is \\(-E_a/2.303R\\), not \\(-E_a/R\\). Leave out 2.303 and Ea comes out 2.3 times too small.",
        },
        {
          title: "Answer in J or kJ without saying which",
          body: "R in J K⁻¹ mol⁻¹ gives Ea in J mol⁻¹. Write the unit, and divide by 1000 only if you also write kJ mol⁻¹.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kacck-two-temps",
      name: "Activation energy from k at two temperatures",
      intuition:
        "Measure how much faster a reaction goes when you warm it a little. A reaction with a high energy bar is very sensitive to heat, so k jumps a lot; one with a low bar hardly cares. The two-temperature equation turns that jump into a number for Ea.",
      definition:
        "- Write the log form at two temperatures and subtract: \\(\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303R}\\left[\\dfrac{T_2 - T_1}{T_1T_2}\\right]\\).\n" +
        "- \\(k_2\\) belongs to the higher temperature \\(T_2\\).\n" +
        "- 'The rate becomes n times' at the same concentrations means \\(\\dfrac{k_2}{k_1} = n\\).\n" +
        "- Rearranged for Ea: \\(E_a = \\dfrac{2.303\\,R\\,T_1T_2}{T_2 - T_1}\\log\\dfrac{k_2}{k_1}\\).\n" +
        "- The same equation gives \\(k_2\\) when Ea and \\(k_1\\) are known.",
      formula: {
        label: "Two-temperature form of the Arrhenius equation",
        latex: "\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left[\\frac{T_2 - T_1}{T_1T_2}\\right]",
      },
      authoredExample: {
        prompt: "The rate constant of a reaction triples when the temperature is raised from 305 K to 325 K. Calculate \\(E_a\\). (log 3 = 0.4771, R = 8.314 J K⁻¹ mol⁻¹)",
        steps: [
          "Given: \\(\\dfrac{k_2}{k_1} = 3\\), \\(T_1 = 305\\) K, \\(T_2 = 325\\) K.",
          "Formula: \\(E_a = \\dfrac{2.303\\,R\\,T_1T_2}{T_2 - T_1}\\log\\dfrac{k_2}{k_1}\\).",
          "Substitution: \\(E_a = \\dfrac{2.303 \\times 8.314 \\times 305 \\times 325}{20} \\times 0.4771\\).",
          "\\(E_a = 4.528 \\times 10^4\\) J mol⁻¹, about 45.3 kJ mol⁻¹.",
        ],
        answer: "Ea ≈ 45.3 kJ mol⁻¹",
      },
      selfCheckExample: {
        prompt: "A rate constant doubles between 310 K and 320 K. Find \\(E_a\\). (log 2 = 0.3010, R = 8.314 J K⁻¹ mol⁻¹)",
        steps: ["\\(E_a = \\dfrac{2.303 \\times 8.314 \\times 310 \\times 320}{10} \\times 0.3010\\)."],
        answer: "Ea ≈ 5.72 × 10⁴ J mol⁻¹, about 57.2 kJ mol⁻¹",
      },
      practiceSet: [
        { prompt: "A reaction has \\(E_a = 60\\) kJ mol⁻¹ and \\(k = 1.0 \\times 10^{-3}\\) s⁻¹ at 300 K. Find k at 310 K.", answer: "\\(\\log\\dfrac{k_2}{k_1} = \\dfrac{60000}{2.303 \\times 8.314} \\times \\dfrac{10}{300 \\times 310} = 0.337\\), so \\(k_2 \\approx 2.17 \\times 10^{-3}\\) s⁻¹" },
        { prompt: "In the two-temperature equation, which rate constant goes with the higher temperature?", answer: "\\(k_2\\), the larger one, goes with \\(T_2\\)" },
      ],
      pyqExampleId: "bf7a20f9-f0c8-4914-9a79-fd1095826360",
      traps: [
        {
          title: "Temperatures in degrees Celsius",
          body: "Both T values must be in kelvin. Convert 35 °C to 308 K before you put it in \\(T_1T_2\\); the difference \\(T_2 - T_1\\) is the same in both scales, but the product is not.",
        },
        {
          title: "Adding the temperatures in the denominator",
          body: "The bracket is \\((T_2 - T_1)/(T_1 \\times T_2)\\), a product below the line, not a sum.",
        },
        {
          title: "Rate and rate constant in the question",
          body: "When a question says the RATE becomes four times at the same concentrations, put \\(k_2/k_1 = 4\\). There is no separate step needed for the rate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacck-catalyst-path",
      name: "How a catalyst speeds up a reaction",
      intuition:
        "A catalyst is like a guide who shows you a lower pass over a mountain. You start and finish in the same valleys, and you are given no extra energy, but the climb is easier, so many more travellers get across in the same time.",
      definition:
        "- **Catalyst:** a substance that increases the rate of a reaction without itself undergoing any permanent chemical change.\n" +
        "- **Intermediate complex theory:** the catalyst forms temporary bonds with the reactants, giving an intermediate complex that breaks up into the products and the catalyst.\n" +
        "- It provides an **alternate pathway** with a **lower activation energy**, lowering the energy barrier, so by the Arrhenius equation k increases.\n" +
        "- A small amount of catalyst can catalyse a large amount of reactants.\n" +
        "- It does not change ΔG, so it catalyses only spontaneous reactions, and it does not change the equilibrium constant: it speeds the forward and backward reactions alike, so equilibrium is reached sooner.\n" +
        "- A substance that lowers the rate is an **inhibitor**, not a catalyst.",
      table: {
        columns: ["Property", "What a catalyst does"],
        rows: [
          { cells: ["Activation energy", "Lowers it, by an alternate pathway through an intermediate"], noteAmber: "Board 2025 asked what explains the rise in rate caused by a catalyst." },
          { cells: ["Energy given to the molecules", "None: it supplies no extra energy"] },
          { cells: ["Forward and backward reactions", "Speeds up both to the same extent"] },
          { cells: ["Equilibrium constant", "Unchanged; equilibrium is only reached sooner"] },
          { cells: ["Gibbs energy change ΔG", "Unchanged; it cannot make a non-spontaneous reaction go"] },
          { cells: ["Amount needed", "Small, and it is recovered unchanged at the end"] },
        ],
      },
      practiceSet: [
        { prompt: "What is a substance that decreases the rate of a reaction called?", answer: "An inhibitor" },
        { prompt: "Does a catalyst change the equilibrium constant of a reversible reaction?", answer: "No. It speeds both directions equally, so equilibrium is reached sooner but K is the same" },
      ],
      pyqExampleId: "22d70d8d-99c0-484c-a5a6-993a13c5fa4d",
      traps: [
        {
          title: "'Provides extra energy'",
          body: "A catalyst gives the molecules no energy. It lowers the barrier instead. The 'extra energy' option is the one a hurried student picks.",
        },
        {
          title: "'Increases the number of collisions'",
          body: "Raising the temperature or the concentration changes collisions. A catalyst works by lowering the activation energy, so more of the collisions that happen can succeed.",
        },
        {
          title: "'Slows the backward reaction'",
          body: "A catalyst speeds the forward AND the backward reaction. If it slowed one direction, it would shift the equilibrium, and it does not.",
        },
      ],
    },
  ],
};
