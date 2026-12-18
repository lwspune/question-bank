import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_CK_TEMPERATURE_NOTE: SubtopicNote = {
  subtopicName: "Temperature Dependence of the Rate of a Reaction",
  title: "Temperature, Activation Energy and Catalysts",
  oneLineDefinition:
    "Why reactions speed up when heated, the Arrhenius equation and activation energy, finding the activation energy or a new rate constant from two temperatures, and what a catalyst does and does not change.",
  whyItMatters:
    "7 questions, all from UP Board papers of 2024 to 2026. The Arrhenius numerical came three times: the book's ethyl iodide sum, k at 700 K from Ea = 209 kJ mol⁻¹ (2024), and the activation energy from rate constants at 500 K and 700 K (2024, and in 2026 with the frequency factor A as well). A 2024 MCQ asked which term of k = Ae^(−Ea/RT) is named correctly. Short answers asked the effect of temperature on the rate (2025) and the effect of a catalyst (2025 and 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcck-arrhenius",
      name: "Effect of temperature and the Arrhenius equation",
      intuition:
        "Reacting molecules need a minimum energy to get over an energy hill before they can turn into products. At any temperature only a small fraction of them has that much energy. Heating does not change the hill; it pushes more molecules over the top, and the fraction rises so fast that a 10° rise nearly doubles the rate constant.",
      definition:
        "- Most reactions go faster when heated. For a rise of 10° in temperature, the rate constant is nearly doubled.\n" +
        "- **Arrhenius equation:** \\(k = Ae^{-E_a/RT}\\). \\(A\\) is the Arrhenius factor, also called the frequency factor or pre-exponential factor, a constant for a given reaction; \\(R\\) is the gas constant (8.314 J K⁻¹ mol⁻¹); \\(E_a\\) is the activation energy in J mol⁻¹; \\(T\\) is in kelvin.\n" +
        "- **Activated complex and activation energy:** the reactants first form an unstable intermediate of higher energy, the activated complex, which then breaks into products. The energy needed to form it is the activation energy \\(E_a\\).\n" +
        "- **Why heating works:** the factor \\(e^{-E_a/RT}\\) is the fraction of molecules with kinetic energy greater than \\(E_a\\). On the energy distribution curve, raising the temperature by 10° roughly doubles the area beyond \\(E_a\\), so the rate roughly doubles.\n" +
        "- **Log form:** \\(\\ln k = -\\dfrac{E_a}{RT} + \\ln A\\). A plot of \\(\\ln k\\) against \\(1/T\\) is a straight line with slope \\(-E_a/R\\) and intercept \\(\\ln A\\). With common logs, the slope of \\(\\log k\\) against \\(1/T\\) is \\(-E_a/2.303R\\).\n" +
        "- Raising the temperature or lowering \\(E_a\\) raises \\(k\\), and \\(k\\) rises exponentially.",
      formula: {
        label: "Arrhenius equation and its log form",
        latex: "k = A\\,e^{-E_a/RT}, \\qquad \\ln k = -\\frac{E_a}{RT} + \\ln A",
        symbols: [
          { symbol: "\\(A\\)", meaning: "Arrhenius (frequency, pre-exponential) factor" },
          { symbol: "\\(E_a\\)", meaning: "activation energy, J mol⁻¹" },
          { symbol: "\\(R\\)", meaning: "gas constant, 8.314 J K⁻¹ mol⁻¹" },
          { symbol: "\\(T\\)", meaning: "absolute temperature, K" },
        ],
      },
      authoredExample: {
        prompt: "For a reaction, the plot of \\(\\ln k\\) against \\(1/T\\) is a straight line with slope \\(-6000\\) K. Calculate the activation energy. (R = 8.314 J K⁻¹ mol⁻¹)",
        steps: [
          "Given: slope \\(= -6000\\) K, \\(R = 8.314\\) J K⁻¹ mol⁻¹.",
          "Formula: slope \\(= -\\dfrac{E_a}{R}\\), so \\(E_a = -\\text{slope} \\times R\\).",
          "Substitution: \\(E_a = 6000\\ \\text{K} \\times 8.314\\ \\text{J K}^{-1}\\text{mol}^{-1} = 49884\\) J mol⁻¹.",
          "\\(E_a = 49.9\\) kJ mol⁻¹.",
        ],
        answer: "Ea ≈ 49.9 kJ mol⁻¹",
      },
      selfCheckExample: {
        prompt: "The plot of \\(\\log k\\) against \\(1/T\\) for a reaction has slope \\(-2000\\) K. Find \\(E_a\\).",
        steps: ["Slope \\(= -\\dfrac{E_a}{2.303R}\\), so \\(E_a = 2000 \\times 2.303 \\times 8.314\\).", "\\(E_a = 38294\\) J mol⁻¹ \\(\\approx 38.3\\) kJ mol⁻¹."],
        answer: "38.3 kJ mol⁻¹",
      },
      practiceSet: [
        { prompt: "Give two other names for A in the Arrhenius equation.", answer: "Frequency factor and pre-exponential factor" },
        { prompt: "What happens to the rate constant when the activation energy of a reaction is lowered at the same temperature?", answer: "It increases" },
        { prompt: "In the Arrhenius equation, what does the factor e^(−Ea/RT) stand for?", answer: "The fraction of molecules with kinetic energy greater than Ea" },
      ],
      pyqExampleId: "6a43294c-1437-415d-b329-dc576926d3c6",
      traps: [
        {
          title: "Misreading the letters",
          body: "In \\(k = Ae^{-E_a/RT}\\), k is the rate constant (not an equilibrium constant) and R is the gas constant (not the Rydberg constant). MCQ options are built on exactly these mix-ups.",
        },
        {
          title: "\"Heat gives more collisions\" is only half the reason",
          body: "The main reason is that more molecules now have energy equal to or above the activation energy. Write that sentence, with the Arrhenius equation, in an \"effect of temperature\" answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcck-two-temps",
      name: "Activation energy from rate constants at two temperatures",
      intuition:
        "Write the log form of the Arrhenius equation at two temperatures and subtract. The unknown frequency factor cancels, leaving one equation that links the two rate constants, the two temperatures and the activation energy. Given any three, find the fourth.",
      definition:
        "- Writing \\(\\ln k = -\\dfrac{E_a}{RT} + \\ln A\\) at \\(T_1\\) and \\(T_2\\) and subtracting (A is the same for both): \\(\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303R}\\left[\\dfrac{T_2 - T_1}{T_1T_2}\\right]\\).\n" +
        "- \\(2.303R = 2.303 \\times 8.314 = 19.147\\) J K⁻¹ mol⁻¹. Keep \\(E_a\\) in joules and \\(T\\) in kelvin.\n" +
        "- **Finding \\(E_a\\):** \\(E_a = 2.303R \\log\\dfrac{k_2}{k_1} \\times \\dfrac{T_1T_2}{T_2 - T_1}\\).\n" +
        "- **Finding \\(k_2\\):** work out the right side, take the antilog to get \\(k_2/k_1\\), and multiply by \\(k_1\\).\n" +
        "- **Finding A:** once \\(E_a\\) is known, \\(\\log A = \\log k + \\dfrac{E_a}{2.303RT}\\) at either temperature.\n" +
        "- If a question says the rate \"doubles\" between two temperatures, \\(k_2/k_1 = 2\\).",
      formula: {
        label: "Arrhenius equation for two temperatures",
        latex: "\\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303R}\\left[\\frac{T_2 - T_1}{T_1T_2}\\right]",
      },
      authoredExample: {
        prompt: "The rate constant of a reaction doubles when the temperature is raised from 300 K to 310 K. Calculate the activation energy. (log 2 = 0.3010, R = 8.314 J K⁻¹ mol⁻¹)",
        steps: [
          "Given: \\(k_2/k_1 = 2\\), \\(T_1 = 300\\) K, \\(T_2 = 310\\) K.",
          "Formula: \\(\\log\\dfrac{k_2}{k_1} = \\dfrac{E_a}{2.303R}\\left[\\dfrac{T_2 - T_1}{T_1T_2}\\right]\\).",
          "Substitution: \\(0.3010 = \\dfrac{E_a}{19.147} \\times \\dfrac{310 - 300}{300 \\times 310} = \\dfrac{E_a}{19.147} \\times \\dfrac{10}{93000}\\).",
          "\\(E_a = \\dfrac{0.3010 \\times 19.147 \\times 93000}{10} = 53599\\) J mol⁻¹ \\(\\approx 53.6\\) kJ mol⁻¹.",
        ],
        answer: "Ea ≈ 53.6 kJ mol⁻¹",
      },
      selfCheckExample: {
        prompt: "A reaction has \\(E_a = 40.2\\) kJ mol⁻¹ and \\(k = 1.5 \\times 10^{-3}\\) s⁻¹ at 300 K. Find k at 350 K.",
        steps: [
          "\\(\\log\\dfrac{k_2}{k_1} = \\dfrac{40200}{19.147} \\times \\dfrac{350 - 300}{300 \\times 350} = 2099.5 \\times 4.762 \\times 10^{-4} = 1.00\\).",
          "\\(\\dfrac{k_2}{k_1} = 10\\), so \\(k_2 = 1.5 \\times 10^{-2}\\) s⁻¹.",
        ],
        answer: "1.5 × 10⁻² s⁻¹",
      },
      practiceSet: [
        { prompt: "The rate constant of a reaction becomes ten times when the temperature rises from 300 K to 400 K. Find Ea.", answer: "\\(E_a = 19.147 \\times 1 \\times \\dfrac{120000}{100} = 22976\\) J mol⁻¹ \\(\\approx 23.0\\) kJ mol⁻¹" },
        { prompt: "If the activation energy of a reaction were zero, how would its rate constant change with temperature?", answer: "It would not change: k = A at every temperature" },
        { prompt: "In which unit must T be put into the Arrhenius equation?", answer: "Kelvin" },
      ],
      pyqExampleId: "dd786937-f172-4a10-a6a2-33f8534f80de",
      traps: [
        {
          title: "kJ and J mixed",
          body: "R is in J K⁻¹ mol⁻¹, so Ea must go in as joules. Using kJ with R in joules puts the answer off by a factor of a thousand. Convert Ea to kJ only at the very end.",
        },
        {
          title: "Temperatures in degrees Celsius",
          body: "A question may give temperatures in °C. Add 273 to each before using the formula; the difference T₂ − T₁ is the same, but the product T₁T₂ is not.",
        },
        {
          title: "Antilog forgotten",
          body: "The right side gives log(k₂/k₁), not k₂/k₁. Take the antilog before multiplying by k₁.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcck-catalyst",
      name: "Effect of a catalyst",
      intuition:
        "A catalyst is like a tunnel through the energy hill. The start and the end of the road stay where they were, but the climb is lower, so far more molecules make it across in the same time. The catalyst comes out unchanged at the end.",
      definition:
        "- **Catalyst:** a substance which increases the rate of a reaction without itself undergoing any permanent chemical change. Example: MnO₂ in \\(2\\text{KClO}_3 \\xrightarrow{\\text{MnO}_2} 2\\text{KCl} + 3\\text{O}_2\\).\n" +
        "- A substance that lowers the rate is not called a catalyst; it is an **inhibitor**.\n" +
        "- **Intermediate complex theory:** the catalyst forms temporary bonds with the reactants, giving an intermediate complex that soon breaks into the products and the catalyst.\n" +
        "- It provides an alternate pathway with a **lower activation energy**, so by the Arrhenius equation the rate rises.\n" +
        "- A small amount of catalyst can catalyse a large amount of reactants.\n" +
        "- It does not change \\(\\Delta G\\): it speeds up spontaneous reactions but cannot make a non-spontaneous reaction happen.\n" +
        "- It does not change the equilibrium constant. It speeds up the forward and backward reactions to the same extent, so equilibrium is reached sooner but is the same equilibrium.",
      table: {
        columns: ["Point", "What a catalyst does"],
        rows: [
          { cells: ["Rate of reaction", "Increases it"] },
          {
            cells: ["Activation energy", "Lowers it by giving an alternate path (intermediate complex)"],
            noteAmber: "Board 2025 asked how a catalyst affects the velocity of a reaction, as one part of a 4-mark question.",
            pyqExampleId: "c17bb270-085b-4555-9d20-9f40fa51608a",
          },
          { cells: ["Itself", "No permanent chemical change; recovered at the end"] },
          { cells: ["Amount needed", "Small amount for a large amount of reactants"] },
          { cells: ["Gibbs energy ΔG", "Not changed; only spontaneous reactions are catalysed"] },
          { cells: ["Equilibrium constant", "Not changed; equilibrium is reached sooner"] },
        ],
      },
      selfCheckExample: {
        prompt: "Can a catalyst make a non-spontaneous reaction take place? Give a reason.",
        steps: ["A catalyst does not change the Gibbs energy ΔG of a reaction.", "A reaction with positive ΔG stays non-spontaneous, so the catalyst cannot make it happen."],
        answer: "No, because a catalyst does not alter ΔG",
      },
      practiceSet: [
        { prompt: "What is a substance that decreases the rate of a reaction called?", answer: "An inhibitor" },
        { prompt: "Name the catalyst used in the decomposition of potassium chlorate.", answer: "MnO₂ (manganese dioxide)" },
        { prompt: "How does a catalyst affect the equilibrium constant of a reversible reaction?", answer: "It does not change it; equilibrium is only reached faster" },
      ],
      pyqExampleId: "fe182aa4-71cd-46a8-8c6e-194335c72f98",
      traps: [
        {
          title: "\"A catalyst shifts the equilibrium\"",
          body: "It does not. It speeds up both the forward and the backward reaction equally, so the equilibrium constant is the same; only the time to reach equilibrium is shorter.",
        },
        {
          title: "Leaving out activation energy",
          body: "An answer that says only \"a catalyst increases the rate\" restates the question. The mark is for the reason: a new path with lower activation energy.",
        },
      ],
    },
  ],
};
