import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_CT_FIRSTLAW_NOTE: SubtopicNote = {
  subtopicName: "First Law, Work and State Functions",
  title: "First Law, Work and State Functions",
  oneLineDefinition:
    "Heat and work change the internal energy, and only the end points matter for a state function.",
  whyItMatters:
    "4 questions, 2 of them from 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccct-law",
      name: "First law of thermodynamics",
      intuition:
        "Internal energy is like money in an account. Heat and work are two ways to put it in or take it out.",
      definition:
        "- \\(\\Delta U=q+w\\). Heat **into** the system is positive. Work **on** the system is positive.\n" +
        "- If the question gives the work done **by** the gas as \\(W\\): \\(\\Delta U=q-W\\).\n" +
        "- **Adiabatic**: \\(q=0\\), so \\(\\Delta U=w\\).\n" +
        "- **Constant volume**: \\(w=0\\), so \\(\\Delta U=q_V\\).\n" +
        "- **Isothermal**, ideal gas: \\(\\Delta U=0\\), so \\(q=-w\\).\n" +
        "- \\(\\Delta U\\) is the same for every path between the same two states.",
      visualizationSlug: "neet-chem-pv-work",
      formula: {
        label: "First law",
        latex: "\\Delta U=q+w",
      },
      authoredExample: {
        prompt: "A gas takes in 200 J of heat on path 1 and does 80 J of work. On path 2, between the same states, it takes in 150 J. Find the work done on path 2.",
        steps: [
          "\\(\\Delta U=200-80=120\\) J.",
          "\\(150-W=120\\).",
        ],
        answer: "30 J done by the gas",
      },
      selfCheckExample: {
        prompt: "70 J of work is done on a gas and it gives out 20 J of heat. Find the change of internal energy.",
        steps: [
          "\\(q=-20\\), \\(w=+70\\).",
        ],
        answer: "+50 J",
      },
      practiceSet: [
        { prompt: "Adiabatic compression: does U rise or fall?", answer: "rises" },
        { prompt: "q = 40 J, constant volume: change in U?", answer: "40 J" },
        { prompt: "Isothermal expansion of an ideal gas: change in U?", answer: "0" },
        { prompt: "Gas does 25 J of work, q = 0: change in U?", answer: "−25 J" },
      ],
      pyqExampleId: "a46dc791-d976-4ba1-aee2-c73fb8d764a7",
      traps: [
        {
          title: "Heat is not the same on both paths",
          body: "60 J belongs to path ACB only. Find \\(\\Delta U\\) from it, then use \\(\\Delta U\\) on the other path.",
        },
        {
          title: "Adding the work done by the gas",
          body: "\\(60+30=90\\) would be right only if the work were done on the gas. Work done by the gas is taken away.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccct-state",
      name: "State functions and path functions",
      intuition:
        "Your height on a hill depends only on where you stand. The distance you walked depends on the route.",
      definition:
        "- **State functions**: \\(U\\), \\(H\\), \\(S\\), \\(G\\), \\(T\\), \\(p\\), \\(V\\).\n" +
        "- **Path functions**: heat \\(q\\) and work \\(w\\).\n" +
        "- In a full cycle every state function returns to its start, so its change is 0.\n" +
        "- **Extensive** (grow with amount): mass, \\(V\\), \\(U\\), \\(H\\), \\(S\\), \\(G\\). **Intensive**: \\(T\\), \\(p\\), density, molar values.",
      formula: {
        label: "Cyclic process",
        latex: "\\Delta U=\\Delta H=\\Delta S=0\\ \\text{for a full cycle}",
      },
      authoredExample: {
        prompt: "Which of these are state functions: enthalpy, work, entropy, heat?",
        steps: [
          "Enthalpy and entropy depend on the state only.",
          "Work and heat depend on the path.",
        ],
        answer: "Enthalpy and entropy",
      },
      selfCheckExample: {
        prompt: "A gas goes through a cycle and gives out 30 J of work in total. How much heat did it take in?",
        steps: [
          "\\(\\Delta U=0\\), so the heat equals the work done.",
        ],
        answer: "30 J",
      },
      practiceSet: [
        { prompt: "Is temperature extensive or intensive?", answer: "intensive" },
        { prompt: "Is volume extensive or intensive?", answer: "extensive" },
        { prompt: "Change in enthalpy in a full cycle?", answer: "0" },
        { prompt: "Is q at constant pressure equal to a change of a state function?", answer: "yes, of H" },
      ],
      pyqExampleId: "ad0ec77b-969c-482c-9529-60b0ecfc1d1c",
      traps: [
        {
          title: "Zero heat is not zero work",
          body: "In an adiabatic process \\(q=0\\). The work is then \\(\\Delta U\\), which is usually not zero.",
        },
        {
          title: "'In all processes'",
          body: "Internal energy does not change in an isothermal process of an ideal gas. One exception is enough to make a statement with \"all\" false.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccct-work",
      name: "Work in isothermal and free expansion",
      intuition:
        "In a reversible expansion the outside pressure is always just below the gas pressure, so the gas does the most work it can. Against a vacuum it does none.",
      definition:
        "- Constant external pressure: \\(w=-p_{ext}\\,\\Delta V\\).\n" +
        "- **Free expansion**: \\(p_{ext}=0\\), so \\(w=0\\).\n" +
        "- Reversible, isothermal: \\(w=-2.303\\,nRT\\log\\dfrac{V_2}{V_1}\\).\n" +
        "- With pressures: \\(\\dfrac{V_2}{V_1}=\\dfrac{p_1}{p_2}\\).\n" +
        "- \\(R=8.314\\) J/(K mol) \\(=0.0083\\) kJ/(K mol). 1 L bar = 100 J.",
      formula: {
        label: "Reversible isothermal work",
        latex: "w=-2.303\\,nRT\\log\\dfrac{V_2}{V_1}",
      },
      authoredExample: {
        prompt: "1 mol of an ideal gas expands reversibly at 300 K until its volume is 100 times larger. Find the size of the work. R = 8.3 J/(K mol).",
        steps: [
          "\\(\\log100=2\\).",
          "\\(2.303\\times8.3\\times300\\times2=11469\\) J.",
        ],
        answer: "about 11.5 kJ",
      },
      selfCheckExample: {
        prompt: "A gas expands from 2 L to 7 L against 2 bar. Find w in joules.",
        steps: [
          "\\(-2\\times5=-10\\) L bar.",
          "\\(-10\\times100\\).",
        ],
        answer: "−1000 J",
      },
      practiceSet: [
        { prompt: "Free expansion: w?", answer: "0" },
        { prompt: "\\(\\log\\dfrac{V_2}{V_1}\\) for 1 L to 10 L?", answer: "1" },
        { prompt: "More work: reversible or irreversible expansion?", answer: "reversible" },
        { prompt: "Sign of w in compression?", answer: "positive" },
      ],
      pyqExampleId: "889694d8-a85f-4b1f-b063-52492deaa704",
      traps: [
        {
          title: "Number of moles",
          body: "With \\(n=1\\) instead of 2 the answer is 5.7 kJ, and 5.8 kJ was printed. Read the amount.",
        },
        {
          title: "Natural or common log",
          body: "2.303 goes with \\(\\log_{10}\\). With \\(\\ln\\) there is no 2.303.",
        },
        {
          title: "Unit of R",
          body: "\\(R\\) was given in kJ, so the answer is in kJ at once. Do not divide by 1000 again.",
        },
      ],
    },
  ],
};
