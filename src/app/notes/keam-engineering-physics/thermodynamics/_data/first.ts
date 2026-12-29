import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_TD_FIRST_NOTE: SubtopicNote = {
  subtopicName: "Thermal Equilibrium and Internal Energy",
  title: "Thermal Equilibrium and Internal Energy",
  oneLineDefinition:
    "What temperature means, which quantities depend on size, and energy as a function of temperature.",
  whyItMatters:
    "8 questions: 1 from KEAM Pharmacy and 7 from KEAM Engineering (all EASY). Internal energy of an ideal gas follows the temperature alone.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keptd-zeroth",
      name: "Zeroth law and state variables",
      intuition:
        "Bodies in contact exchange heat until they agree in one property. The zeroth law says that this property, the temperature, is well defined.",
      definition:
        "- Zeroth law: if A and B are each in equilibrium with C, they are in equilibrium with each other. It gives the idea of temperature.\n" +
        "- A diathermic wall lets heat pass. An adiabatic wall does not.\n" +
        "- Extensive variables grow with the size of the system: mass, volume, internal energy.\n" +
        "- Intensive variables do not: temperature, pressure. A ratio of two extensive variables is intensive.",
      formula: {
        label: "Ratio of two extensive variables",
        latex: "\\dfrac{X_{extensive}}{Y_{extensive}}=\\text{intensive}",
      },
      authoredExample: {
        prompt: "A box of gas is divided into two equal halves by a wall. Which stay the same in each half: volume, pressure, temperature, internal energy?",
        steps: [
          "Volume and internal energy are shared, so they are halved.",
          "Pressure and temperature do not depend on the amount.",
        ],
        answer: "Pressure and temperature",
      },
      selfCheckExample: {
        prompt: "Is the molar heat capacity extensive or intensive?",
        steps: [
          "It is heat capacity divided by the number of moles, both extensive.",
        ],
        answer: "Intensive",
      },
      practiceSet: [
        { prompt: "Law that leads to temperature?", answer: "zeroth law" },
        { prompt: "Law that leads to internal energy?", answer: "first law" },
        { prompt: "Is a copper wall diathermic?", answer: "yes" },
        { prompt: "Is the number of moles extensive?", answer: "yes" },
      ],
      pyqExampleId: "12479f54-57b5-4d39-975d-a7b49f4697b3",
      traps: [
        {
          title: "Names of the walls",
          body: "Diathermic means that heat goes through. Adiabatic and insulating mean that it does not.",
        },
        {
          title: "Which law gives what",
          body: "Zeroth: temperature. First: internal energy. Internal energy is offered as an option for the zeroth law.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keptd-internal",
      name: "Internal energy and heat supplied",
      intuition:
        "Internal energy depends on the state and not on the way. Heat depends on the way, because part of it can become work.",
      definition:
        "- First law: \\(\\Delta Q=\\Delta U+\\Delta W\\), with \\(\\Delta W\\) the work done by the gas.\n" +
        "- \\(\\Delta U=nC_V\\Delta T\\) in every process of an ideal gas.\n" +
        "- \\(Q_V=nC_V\\Delta T\\) and \\(Q_P=nC_P\\Delta T\\), so \\(Q_P-Q_V=nR\\Delta T\\).\n" +
        "- Monoatomic gas: \\(C_V=\\dfrac32R\\), \\(C_P=\\dfrac52R\\).\n" +
        "- Cyclic process: \\(\\Delta U=0\\).",
      formula: {
        label: "Constant pressure and constant volume",
        latex: "Q_P-Q_V=nR\\,\\Delta T",
      },
      authoredExample: {
        prompt: "Two moles of a gas need 1000 J to be heated by 20 K at constant pressure. How much is needed at constant volume? (\\(R=8.3\\))",
        steps: [
          "\\(nR\\Delta T=2\\times8.3\\times20=332\\).",
          "\\(1000-332\\).",
        ],
        answer: "668 J",
      },
      selfCheckExample: {
        prompt: "Two moles of helium are heated at constant volume from \\(T\\) to \\(2T\\). Find the heat.",
        steps: [
          "\\(2\\times\\dfrac32R\\times T\\).",
        ],
        answer: "\\(3RT\\)",
      },
      practiceSet: [
        { prompt: "100 J given, 40 J of work done by the gas: change of internal energy?", answer: "60 J" },
        { prompt: "Change of internal energy in a full cycle?", answer: "zero" },
        { prompt: "Same rise of temperature at constant P or V: change of internal energy?", answer: "the same" },
        { prompt: "1 mole of monoatomic gas heated by 10 K at constant pressure?", answer: "\\(25R\\)" },
      ],
      pyqExampleId: "8ac5afb5-e445-43ed-9d33-a4f562a4b9df",
      traps: [
        {
          title: "More heat, same internal energy",
          body: "At constant pressure more heat is needed, but \\(\\Delta U\\) is the same. The extra heat becomes work.",
        },
        {
          title: "Add or subtract",
          body: "\\(Q_V\\) is the smaller one, so subtract \\(nR\\Delta T\\). An answer above \\(Q_P\\) is a wrong sign.",
        },
        {
          title: "Change of T, not final T",
          body: "From \\(T\\) to \\(3T\\) the rise is \\(2T\\). Putting \\(3T\\) in the formula is a common slip.",
        },
      ],
    },
  ],
};
