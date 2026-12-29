import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_KT_SPEED_NOTE: SubtopicNote = {
  subtopicName: "RMS Speed and Kinetic Energy",
  title: "RMS Speed and Kinetic Energy",
  oneLineDefinition:
    "How molecular speed and energy depend on temperature and mass, and the temperature of a mixture.",
  whyItMatters:
    "17 questions: 3 from KEAM Pharmacy and 14 from KEAM Engineering (6 from 2026). Speed needs a square root, energy does not.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepkt-rms",
      name: "Root mean square speed",
      intuition:
        "Temperature measures the average of the squared speed. So the speed itself goes with the square root of the temperature.",
      definition:
        "- \\(v_{rms}=\\sqrt{\\dfrac{3RT}{M}}=\\sqrt{\\dfrac{3k_BT}{m}}=\\sqrt{\\dfrac{3P}{\\rho}}\\).\n" +
        "- \\(v\\propto\\sqrt T\\) for one gas, \\(v\\propto\\dfrac{1}{\\sqrt M}\\) at one temperature.\n" +
        "- \\(P=\\dfrac13\\rho v_{rms}^2\\), so at constant volume \\(P\\propto v_{rms}^2\\).\n" +
        "- Graph of \\(v_{rms}\\) against \\(\\sqrt T\\): straight line with slope \\(\\sqrt{\\dfrac{3R}{M}}\\).",
      visualizationSlug: "jee-maxwell-speeds",
      formula: {
        label: "RMS speed",
        latex: "v_{rms}=\\sqrt{\\dfrac{3RT}{M}}",
      },
      authoredExample: {
        prompt: "The rms speed of a gas rises by \\(10\\%\\) at constant volume. By how much does the pressure rise?",
        steps: [
          "\\(1.1^2=1.21\\).",
        ],
        answer: "\\(21\\%\\)",
      },
      selfCheckExample: {
        prompt: "Find the ratio of the rms speeds of hydrogen and oxygen at one temperature.",
        steps: [
          "\\(\\sqrt{\\dfrac{32}{2}}\\).",
        ],
        answer: "\\(4:1\\)",
      },
      practiceSet: [
        { prompt: "Temperature made 4 times: rms speed?", answer: "2 times" },
        { prompt: "27 °C to 927 °C: rms speed?", answer: "2 times" },
        { prompt: "Molecule 9 times heavier, same T: rms speed?", answer: "\\(\\dfrac13\\)" },
        { prompt: "Molar mass of ozone?", answer: "48 g" },
      ],
      pyqExampleId: "63ae0732-d92f-483c-9d42-2b2d5fa633df",
      traps: [
        {
          title: "Heavier is slower",
          body: "Ozone has the larger mass, so oxygen comes first in the ratio with the larger number. The inverse is printed.",
        },
        {
          title: "Celsius",
          body: "\\(327\\) and \\(627\\) look like a ratio of about \\(1:2\\). In kelvin they are 600 and 900.",
        },
        {
          title: "Doubling a percentage",
          body: "For a rise of \\(20\\%\\) in speed the square is \\(1.44\\). Doubling the percentage gives \\(40\\%\\), a printed option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepkt-energy",
      name: "Kinetic energy of a gas",
      intuition:
        "Every molecule has the same average translational energy at one temperature, light or heavy. So the kind of gas does not matter.",
      definition:
        "- One molecule: \\(\\dfrac32k_BT\\). One mole: \\(\\dfrac32RT\\). \\(N\\) molecules: \\(\\dfrac32Nk_BT\\) (translation only).\n" +
        "- \\(PV=\\dfrac23E\\), with \\(E\\) the translational energy.\n" +
        "- \\(E\\propto T\\). It does not depend on \\(P\\), \\(V\\) or the mass of a molecule separately.",
      formula: {
        label: "Pressure and energy",
        latex: "PV=\\dfrac23E",
      },
      authoredExample: {
        prompt: "One mole of helium has a kinetic energy of 3741.3 J. Find its temperature (\\(R=8.314\\)).",
        steps: [
          "\\(T=\\dfrac{2\\times3741.3}{3\\times8.314}\\).",
        ],
        answer: "300 K",
      },
      selfCheckExample: {
        prompt: "The translational energy of a gas is 600 J in a vessel of \\(0.01\\text{ m}^3\\). Find the pressure.",
        steps: [
          "\\(P=\\dfrac{2E}{3V}=\\dfrac{1200}{0.03}\\).",
        ],
        answer: "\\(4\\times10^4\\) Pa",
      },
      practiceSet: [
        { prompt: "Energy at 300 K is E: energy at 450 K?", answer: "1.5 E" },
        { prompt: "Same T: energy per molecule of neon and of argon?", answer: "equal" },
        { prompt: "Temperature where molecular motion would stop?", answer: "0 K" },
        { prompt: "Energy doubled: rms speed?", answer: "\\(\\sqrt2\\) times" },
      ],
      pyqExampleId: "80928efc-1871-42ca-b7d9-aad207dc9360",
      traps: [
        {
          title: "Two thirds, not one third",
          body: "\\(PV=\\dfrac13Nm\\overline{v^2}\\) has the full \\(mv^2\\). With the kinetic energy it becomes \\(\\dfrac23E\\).",
        },
        {
          title: "Kilo in the energy",
          body: "\\(24.942\\) kJ is 24942 J. Losing the factor 1000 gives a temperature far too small.",
        },
        {
          title: "Another gas",
          body: "Changing helium to neon changes nothing in the molar energy. Only the temperature counts.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepkt-mixing",
      name: "Temperature of a mixture of gases",
      intuition:
        "No energy is lost, so the total before is the total after. For gases of one type the final temperature is an average weighted with the amounts.",
      definition:
        "- Same \\(C_V\\): \\(T=\\dfrac{\\mu_1T_1+\\mu_2T_2}{\\mu_1+\\mu_2}\\), and numbers of molecules work as well as moles.\n" +
        "- Equal amounts: the ordinary mean.\n" +
        "- Different \\(C_V\\): \\(T=\\dfrac{\\mu_1C_{V1}T_1+\\mu_2C_{V2}T_2}{\\mu_1C_{V1}+\\mu_2C_{V2}}\\).",
      formula: {
        label: "Mixture of similar gases",
        latex: "T=\\dfrac{N_1T_1+N_2T_2}{N_1+N_2}",
      },
      authoredExample: {
        prompt: "\\(3\\times10^{23}\\) molecules of neon at 400 K are mixed with \\(10^{23}\\) molecules of argon at 200 K. Find the final temperature.",
        steps: [
          "\\(\\dfrac{3\\times400+1\\times200}{4}\\).",
        ],
        answer: "350 K",
      },
      selfCheckExample: {
        prompt: "One mole of \\(N_2\\) at 20 °C mixes with 3 moles of \\(O_2\\) at 60 °C. Find the final temperature.",
        steps: [
          "\\(\\dfrac{20+180}{4}\\).",
        ],
        answer: "50 °C",
      },
      practiceSet: [
        { prompt: "Equal moles of two monoatomic gases at 300 K and 500 K?", answer: "400 K" },
        { prompt: "May Celsius be used in the weighted mean?", answer: "yes" },
        { prompt: "Is energy conserved in an insulated mixture?", answer: "yes" },
        { prompt: "Ten times more cold gas: final temperature near which one?", answer: "the cold one" },
      ],
      pyqExampleId: "f6396b0b-e3b1-42e9-a859-b65b563e0658",
      traps: [
        {
          title: "Powers of ten",
          body: "\\(10^{24}\\) is ten times \\(10^{23}\\), so the weights are 10 and 1. Equal weights would give the middle, far from the true value.",
        },
        {
          title: "Moles decide, not the names",
          body: "Nitrogen and oxygen are both diatomic, so their heat capacities per mole are equal and cancel.",
        },
      ],
    },
  ],
};
