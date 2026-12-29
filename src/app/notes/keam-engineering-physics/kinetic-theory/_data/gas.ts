import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_KT_GAS_NOTE: SubtopicNote = {
  subtopicName: "Gas Equation and Real Gases",
  title: "Gas Equation and Real Gases",
  oneLineDefinition:
    "Pressure, volume, temperature and number of molecules, and when a real gas behaves ideally.",
  whyItMatters:
    "12 questions: 1 from KEAM Pharmacy and 11 from KEAM Engineering (all EASY). Decide first which of the quantities are constant.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepkt-equation",
      name: "Using the gas equation",
      intuition:
        "One equation joins \\(P\\), \\(V\\), \\(T\\) and the amount of gas. For a closed or a leaking vessel, compare the state before with the state after.",
      definition:
        "- \\(PV=\\mu RT=Nk_BT\\), with \\(k_B=\\dfrac{R}{N_A}\\).\n" +
        "- Number density: \\(n=\\dfrac{P}{k_BT}\\).\n" +
        "- Moles \\(=\\dfrac{\\text{mass}}{\\text{molar mass}}\\), molecules \\(=\\text{moles}\\times N_A\\).\n" +
        "- Mass of one molecule \\(=\\dfrac{M_0}{N_A}\\), with \\(N_A=6.02\\times10^{23}\\).\n" +
        "- Dalton's law: total pressure \\(=P_1+P_2+\\dots\\)",
      formula: {
        label: "Fixed volume",
        latex: "\\dfrac{P_1}{\\mu_1T_1}=\\dfrac{P_2}{\\mu_2T_2}",
      },
      authoredExample: {
        prompt: "A cylinder has 10 moles of gas at 20 atm and 400 K. After 2 moles leave, the pressure is 12 atm. Find the temperature.",
        steps: [
          "\\(\\dfrac{20}{10\\times400}=\\dfrac{12}{8T}\\).",
          "\\(T=\\dfrac{12\\times4000}{8\\times20}\\).",
        ],
        answer: "300 K",
      },
      selfCheckExample: {
        prompt: "Find the number density of a gas at \\(4.14\\times10^5\\) Pa and 300 K (\\(k_B=1.38\\times10^{-23}\\)).",
        steps: [
          "\\(\\dfrac{4.14\\times10^5}{1.38\\times10^{-23}\\times300}\\).",
        ],
        answer: "\\(10^{26}\\text{ m}^{-3}\\)",
      },
      practiceSet: [
        { prompt: "8 kg at 2 atm; the pressure falls to 1.5 atm, same T: mass left?", answer: "6 kg" },
        { prompt: "Molecules in 64 g of oxygen?", answer: "\\(2N_A\\)" },
        { prompt: "Mass of one molecule of hydrogen?", answer: "about \\(3.3\\times10^{-27}\\) kg" },
        { prompt: "Partial pressures 1 and 3 atm: total?", answer: "4 atm" },
      ],
      pyqExampleId: "aeaf330d-3ed8-4e8d-bb80-858722a20e63",
      traps: [
        {
          title: "Taken out or left",
          body: "The equation gives what is left. Subtract to find what was taken out. With 16 kg the values are 12 and 4.",
        },
        {
          title: "Moles after the leak",
          body: "Use the number that remains, not the number removed.",
        },
        {
          title: "Two constants",
          body: "\\(R\\) goes with moles and \\(k_B\\) goes with molecules. \\(NRT\\) is not a pressure times a volume.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepkt-real",
      name: "When real gases are ideal",
      intuition:
        "The ideal gas has point molecules without forces between them. Real molecules come close to this if they are far apart and fast.",
      definition:
        "- Ideal behaviour: low pressure and high temperature.\n" +
        "- Low pressure: molecules are far apart, so their own volume can be neglected.\n" +
        "- High temperature: they move fast, so the attraction hardly matters.\n" +
        "- In a cold and compressed gas neither of the two can be neglected.\n" +
        "- Kinetic theory assumes that collisions are elastic, so the total kinetic energy is conserved.",
      formula: {
        label: "Ideal gas, one mole",
        latex: "PV=RT",
      },
      authoredExample: {
        prompt: "Which is closer to an ideal gas: nitrogen at 1 atm and 300 K, or at 200 atm and 150 K?",
        steps: [
          "The first gas has low pressure and a higher temperature.",
        ],
        answer: "The first",
      },
      selfCheckExample: {
        prompt: "Why does the product \\(PV\\) of a gas at high pressure differ from \\(RT\\)?",
        steps: [
          "The molecules fill a part of the vessel and attract each other.",
        ],
        answer: "Their volume and their forces are no longer negligible.",
      },
      practiceSet: [
        { prompt: "Forces between ideal gas molecules?", answer: "none, except in collisions" },
        { prompt: "Best condition for ideal behaviour?", answer: "low pressure, high temperature" },
        { prompt: "Which gas is nearer to ideal: helium or carbon dioxide?", answer: "helium" },
        { prompt: "Potential energy of an ideal gas?", answer: "zero" },
      ],
      pyqExampleId: "54f5e58b-5bf6-470d-8efb-b3fe2c1fa893",
      traps: [
        {
          title: "Both conditions together",
          body: "Low pressure alone or high temperature alone is only half. The options pair each right word with a wrong one.",
        },
        {
          title: "Two separate assumptions",
          body: "Volume and force are different ideas. In a strongly compressed cold gas both assumptions fail, not only one.",
        },
      ],
    },
  ],
};
