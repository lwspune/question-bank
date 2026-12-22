import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_CK_TEMPERATURE_NOTE: SubtopicNote = {
  subtopicName: "Temperature Dependence of the Rate of a Reaction",
  title: "Temperature, the Arrhenius Equation and Catalysts",
  oneLineDefinition:
    "For most reactions the rate constant nearly doubles for every 10° rise in temperature; the Arrhenius equation k = Ae^(−Ea/RT) explains why, and a catalyst speeds a reaction by lowering the activation energy Ea.",
  whyItMatters:
    "1 question, a 2026 MCQ on what happens to the rate constant for a 10° rise in temperature (it nearly doubles). The effects of a catalyst, taught here, were also asked in 2026, as the second part of a first order half-life question on the Integrated Rate Equations page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpcck-arrhenius",
      name: "The 10 degree rule and the Arrhenius equation",
      intuition:
        "Molecules must collide with at least a certain energy, the activation energy, to react. Warm the mixture a little and many more molecules cross that energy line, so the rate constant climbs fast. Potassium permanganate decolourises faster with oxalic acid when the mixture is hot.",
      definition:
        "- For a rise of 10° in temperature, the rate constant of most reactions is **nearly doubled**.\n" +
        "- **Arrhenius equation:** \\(k = A\\,e^{-E_a/RT}\\). A is the Arrhenius (frequency, pre-exponential) factor, \\(E_a\\) the activation energy in J mol⁻¹, R the gas constant, T the temperature in kelvin.\n" +
        "- \\(e^{-E_a/RT}\\) is the fraction of molecules with energy equal to or greater than \\(E_a\\). A higher T makes this fraction larger.\n" +
        "- **Activation energy:** the energy needed to form the activated complex, the short-lived state between reactants and products.\n" +
        "- Natural log form: \\(\\ln k = \\ln A - \\dfrac{E_a}{RT}\\). The plot of ln k against 1/T is a straight line of slope \\(-\\dfrac{E_a}{R}\\) and intercept ln A.\n" +
        "- Two temperatures: \\(\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303R}\\left[\\dfrac{T_2 - T_1}{T_1T_2}\\right]\\).",
      formula: {
        label: "Arrhenius equation",
        latex: "k = A\\,e^{-E_a/RT}, \\qquad \\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left[\\frac{T_2 - T_1}{T_1T_2}\\right]",
        symbols: [
          { symbol: "\\(A\\)", meaning: "Arrhenius or frequency factor" },
          { symbol: "\\(E_a\\)", meaning: "activation energy, J mol⁻¹" },
          { symbol: "\\(R\\)", meaning: "gas constant, 8.314 J K⁻¹ mol⁻¹" },
          { symbol: "\\(T\\)", meaning: "temperature in kelvin" },
        ],
      },
      authoredExample: {
        prompt: "A reaction has \\(E_a = 50\\) kJ mol⁻¹. By what factor does its rate constant rise when the temperature goes from 300 K to 320 K? (R = 8.314 J K⁻¹ mol⁻¹)",
        steps: [
          "Given: \\(E_a = 50000\\) J mol⁻¹, \\(T_1 = 300\\) K, \\(T_2 = 320\\) K.",
          "\\(\\log\\dfrac{k_2}{k_1} = \\dfrac{50000}{2.303 \\times 8.314} \\times \\dfrac{320 - 300}{300 \\times 320}\\).",
          "\\(= 2611.4 \\times \\dfrac{20}{96000} = 0.544\\).",
          "\\(\\dfrac{k_2}{k_1} = \\text{antilog}\\ 0.544 \\approx 3.5\\).",
        ],
        answer: "The rate constant becomes about 3.5 times larger",
      },
      selfCheckExample: {
        prompt: "The rate constant of a reaction doubles for every 10 K rise. By what factor does it rise from 310 K to 340 K?",
        steps: ["A 30 K rise is three steps of 10 K: \\(2^3\\)."],
        answer: "8 times",
      },
      practiceSet: [
        { prompt: "What is the slope of the plot of ln k against 1/T?", answer: "\\(-\\dfrac{E_a}{R}\\)" },
        { prompt: "What does the factor \\(e^{-E_a/RT}\\) in the Arrhenius equation stand for?", answer: "The fraction of molecules with energy equal to or greater than the activation energy" },
      ],
      pyqExampleId: "8d7b3912-64a8-4cbb-a9d8-17be99070925",
      traps: [
        {
          title: "Tripled or ten times for a 10° rise",
          body: "The usual figure is NEARLY DOUBLED. 'Increased ten times' is the decoy a hurried student picks because the rise is 10°.",
        },
        {
          title: "Celsius in the Arrhenius equation",
          body: "T is in kelvin. Add 273 to a Celsius temperature before you put it in the equation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpcck-catalyst",
      name: "Effect of a catalyst",
      intuition:
        "A catalyst is like a tunnel through a hill: the start and the end of the road stay where they were, but the climb is lower. More molecules can make it over, so the reaction goes faster, yet where it ends up does not change.",
      definition:
        "- **Catalyst:** a substance that increases the rate of a reaction without itself undergoing any permanent chemical change. Example: MnO₂ in \\(2\\text{KClO}_3 \\xrightarrow{\\text{MnO}_2} 2\\text{KCl} + 3\\text{O}_2\\).\n" +
        "- A substance that lowers the rate is an **inhibitor**, not a catalyst.\n" +
        "- **Intermediate complex theory:** the catalyst forms temporary bonds with the reactants, giving an intermediate complex that breaks up into products and the catalyst.\n" +
        "- It gives an alternate path with **lower activation energy**, so by the Arrhenius equation k rises.\n" +
        "- A small amount of catalyst can catalyse a large amount of reactants.\n" +
        "- It does **not** change ΔG of the reaction; it catalyses spontaneous reactions, not non-spontaneous ones.\n" +
        "- It does **not** change the equilibrium constant: it speeds the forward and backward reactions equally, so equilibrium is reached sooner.",
      formula: {
        label: "Lowering Ea at the same temperature",
        latex: "\\log\\frac{k_{\\text{cat}}}{k} = \\frac{E_a - E_{a,\\text{cat}}}{2.303\\,RT}",
      },
      authoredExample: {
        prompt: "A catalyst lowers the activation energy of a reaction from 75 kJ mol⁻¹ to 50 kJ mol⁻¹ at 300 K. If A is unchanged, by what factor does the rate constant rise? (R = 8.314 J K⁻¹ mol⁻¹)",
        steps: [
          "Fall in \\(E_a = 75000 - 50000 = 25000\\) J mol⁻¹.",
          "\\(\\log\\dfrac{k_{\\text{cat}}}{k} = \\dfrac{25000}{2.303 \\times 8.314 \\times 300} = \\dfrac{25000}{5744} = 4.35\\).",
          "\\(\\dfrac{k_{\\text{cat}}}{k} = \\text{antilog}\\ 4.35 \\approx 2.2 \\times 10^4\\).",
        ],
        answer: "About 2.2 × 10⁴ times faster",
      },
      selfCheckExample: {
        prompt: "Does a catalyst change the equilibrium constant of a reversible reaction? Give the reason.",
        steps: ["It speeds the forward and backward reactions to the same extent."],
        answer: "No: equilibrium is only reached sooner",
      },
      practiceSet: [
        { prompt: "What is a substance called that decreases the rate of a reaction?", answer: "An inhibitor" },
        { prompt: "Can a catalyst make a non-spontaneous reaction take place?", answer: "No: it does not change ΔG, so it catalyses only spontaneous reactions" },
      ],
      traps: [
        {
          title: "A catalyst shifts the equilibrium",
          body: "A catalyst does NOT change K or ΔG. It lowers the activation energy for both directions, so the same equilibrium is reached earlier.",
        },
        {
          title: "A catalyst is used up",
          body: "A catalyst undergoes no permanent chemical change: it is recovered at the end, which is why a small amount can catalyse a large amount of reactants.",
        },
      ],
    },
  ],
};
