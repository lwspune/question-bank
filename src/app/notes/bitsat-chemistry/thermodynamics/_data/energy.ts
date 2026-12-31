import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_CT_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Enthalpy, Entropy and Spontaneity",
  title: "Enthalpy, Entropy and Spontaneity",
  oneLineDefinition:
    "Use bond energies and Gibbs energy to find enthalpy changes and equilibrium temperatures.",
  whyItMatters:
    "5 questions. Each is a short equation where signs and units decide the answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitcct-bond",
      name: "Enthalpy from bond energies",
      intuition:
        "Breaking bonds costs energy and making bonds gives it back. The difference is the enthalpy change.",
      definition:
        "- \\(\\Delta H\\) = bond energies **broken** minus bond energies **formed**.\n" +
        "- **Enthalpy of formation** is for **one mole** of product, so fractions of moles of reactants are used.\n" +
        "- Energies given as a ratio: call them \\(ka\\) with one unknown \\(a\\).\n" +
        "- A bond dissociation energy is always **positive**.",
      formula: {
        label: "Bond energy rule",
        latex: "\\Delta H=\\sum E_{broken}-\\sum E_{formed}",
      },
      authoredExample: {
        prompt: "Bond energies of \\(H_2\\), \\(Cl_2\\) and \\(HCl\\) are 436, 242 and 431 kJ/mol. Find \\(\\Delta H_f\\) of \\(HCl\\).",
        steps: [
          "Equation: \\(\\dfrac12H_2+\\dfrac12Cl_2\\to HCl\\).",
          "Broken \\(=218+121=339\\). Formed \\(=431\\).",
        ],
        answer: "\\(-92\\) kJ/mol",
      },
      selfCheckExample: {
        prompt: "Bond energies of \\(P_2\\), \\(Q_2\\) and \\(PQ\\) are in the ratio \\(1:1:2\\) and \\(\\Delta H_f(PQ)=-150\\) kJ/mol. Find the bond energy of \\(P_2\\).",
        steps: [
          "\\(\\Delta H=\\dfrac a2+\\dfrac a2-2a=-a\\).",
        ],
        answer: "150 kJ/mol",
      },
      practiceSet: [
        { prompt: "Sign of \\(\\Delta H\\) for breaking a bond?", answer: "positive" },
        { prompt: "Moles of \\(H_2\\) in the formation equation of \\(NH_3\\)?", answer: "\\(\\dfrac32\\)" },
        { prompt: "\\(\\Delta H\\) if 600 kJ is broken and 750 kJ formed?", answer: "\\(-150\\) kJ" },
        { prompt: "Enthalpy of atomisation of \\(H_2\\) if its bond energy is 436 kJ/mol?", answer: "218 kJ per mol of H atoms" },
      ],
      pyqExampleId: "6368e956-3da0-42b9-ae95-cf7bb795e288",
      traps: [
        {
          title: "Two moles instead of one",
          body: "Using \\(X_2+Y_2\\to 2XY\\) and calling it the enthalpy of formation doubles the value. Divide by two.",
        },
        {
          title: "Order of subtraction",
          body: "It is broken minus formed. This is the opposite order to the rule with enthalpies of formation.",
        },
        {
          title: "Ratio is not the value",
          body: "The ratio only links the three energies. Put the multiples of \\(a\\) into the equation before solving.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcct-gibbs",
      name: "Gibbs energy and equilibrium temperature",
      intuition:
        "Gibbs energy weighs heat against disorder. At equilibrium the two balance exactly.",
      definition:
        "- \\(\\Delta G=\\Delta H-T\\Delta S\\). At equilibrium \\(\\Delta G=0\\), so \\(T=\\Delta H/\\Delta S\\).\n" +
        "- \\(\\Delta S=\\sum S_{products}-\\sum S_{reactants}\\), each times its coefficient.\n" +
        "- \\(\\Delta G^\\circ=-RT\\ln K\\).\n" +
        "- So \\(\\ln K=\\dfrac{\\Delta S^\\circ}{R}-\\dfrac{\\Delta H^\\circ}{RT}\\): the constant term gives entropy, the \\(1/T\\) term gives enthalpy.\n" +
        "- Put \\(\\Delta H\\) in **J** when \\(\\Delta S\\) is in J/K.",
      visualizationSlug: "cet-gibbs-sign",
      formula: {
        label: "Van't Hoff form",
        latex: "\\ln K=\\dfrac{\\Delta S^\\circ}{R}-\\dfrac{\\Delta H^\\circ}{RT}",
      },
      authoredExample: {
        prompt: "A reaction has \\(\\ln K=6-\\dfrac{3000}{T}\\). Find \\(\\Delta H^\\circ\\).",
        steps: [
          "Compare the \\(1/T\\) terms: \\(\\Delta H^\\circ/R=3000\\).",
        ],
        answer: "\\(3000R\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\Delta H=40\\) kJ and \\(\\Delta S=100\\) J/K. Above what temperature is the reaction spontaneous?",
        steps: [
          "\\(T=40000/100\\).",
        ],
        answer: "Above 400 K",
      },
      practiceSet: [
        { prompt: "Sign of \\(\\Delta G\\) for a spontaneous change?", answer: "negative" },
        { prompt: "\\(\\Delta G^\\circ\\) when \\(K=1\\)?", answer: "zero" },
        { prompt: "\\(\\Delta H<0\\) and \\(\\Delta S>0\\): spontaneous when?", answer: "at all temperatures" },
        { prompt: "\\(T\\) for \\(\\Delta H=12\\) kJ and \\(\\Delta S=40\\) J/K at equilibrium?", answer: "300 K" },
      ],
      pyqExampleId: "a98c9c77-d761-4ff6-8e92-0707762ef669",
      traps: [
        {
          title: "Units",
          body: "Dividing kJ by J gives a number a thousand times too small. Convert first.",
        },
        {
          title: "Coefficients in entropy",
          body: "Each entropy is multiplied by its coefficient, including fractions. Leaving them out changes \\(\\Delta S\\).",
        },
        {
          title: "Temperature is positive",
          body: "A temperature in kelvin cannot be negative. A negative value means a sign slipped.",
        },
      ],
    },
  ],
};
