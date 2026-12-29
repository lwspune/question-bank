import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_CK_ARRHENIUS_NOTE: SubtopicNote = {
  subtopicName: "Arrhenius Equation and Catalysis",
  title: "Arrhenius Equation and Catalysis",
  oneLineDefinition:
    "Effect of temperature on the rate constant, activation energy, and what a catalyst can do.",
  whyItMatters:
    "8 questions: 1 from KEAM Pharmacy and 7 from KEAM Engineering (3 from 2026). Two of them differ only in the numbers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecck-energy",
      name: "Activation energy",
      intuition:
        "Only molecules with enough energy can react. Heating raises the number of such molecules very quickly.",
      definition:
        "- \\(k=Ae^{-E_a/RT}\\). \\(A\\): **frequency factor**. \\(e^{-E_a/RT}\\): fraction of molecules with energy above \\(E_a\\).\n" +
        "- \\(\\log\\dfrac{k_2}{k_1}=\\dfrac{E_a}{2.303R}\\left(\\dfrac{T_2-T_1}{T_1T_2}\\right)\\).\n" +
        "- \\(\\ln k\\) against \\(\\dfrac1T\\): slope \\(-\\dfrac{E_a}{R}\\). \\(\\log k\\) against \\(\\dfrac1T\\): slope \\(-\\dfrac{E_a}{2.303R}\\).\n" +
        "- From \\(k=Ae^{-b/T}\\): \\(E_a=bR\\).",
      visualizationSlug: "jee-arrhenius-plot",
      formula: {
        label: "Two temperatures",
        latex: "\\log\\dfrac{k_2}{k_1}=\\dfrac{E_a}{2.303R}\\left(\\dfrac{T_2-T_1}{T_1T_2}\\right)",
      },
      authoredExample: {
        prompt: "\\(k\\) becomes 10 times when \\(T\\) goes from 200 K to 250 K. Find \\(E_a\\) with \\(2.303R=19\\).",
        steps: [
          "\\(1=\\dfrac{E_a}{19}\\times\\dfrac{50}{200\\times250}=\\dfrac{E_a}{19}\\times0.001\\).",
        ],
        answer: "19 kJ/mol",
      },
      selfCheckExample: {
        prompt: "\\(k=10^{12}e^{-6000/T}\\) per second. Find \\(E_a\\) with \\(R=8.3\\).",
        steps: [
          "\\(6000\\times8.3\\).",
        ],
        answer: "49.8 kJ/mol",
      },
      practiceSet: [
        { prompt: "Slope of \\(\\ln k\\) against \\(\\dfrac1T\\)?", answer: "\\(-\\dfrac{E_a}{R}\\)" },
        { prompt: "\\(E_a=0\\): effect of temperature on \\(k\\)?", answer: "none" },
        { prompt: "Name of A?", answer: "frequency factor" },
        { prompt: "Larger \\(E_a\\): effect of temperature on \\(k\\)?", answer: "stronger" },
      ],
      pyqExampleId: "169e31a1-d283-4bca-b084-292dc4b0f407",
      traps: [
        {
          title: "Frequency factor or collision frequency",
          body: "Both are options for the name of \\(A\\). KEAM's answer is frequency factor.",
        },
        {
          title: "Product of temperatures",
          body: "Divide the difference by the product of the two temperatures. Dividing by one of them only gives a very different size.",
        },
        {
          title: "Joule to kilojoule",
          body: "The result is in joules. \\(68.6\\) and \\(6.86\\) kJ stand side by side in the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecck-catalyst",
      name: "Catalysts",
      intuition:
        "A catalyst opens an easier path. It changes the speed but not the start or the end.",
      definition:
        "- Lowers \\(E_a\\) for both directions by the same amount.\n" +
        "- Does not change \\(\\Delta G\\), \\(\\Delta H\\) or \\(K\\).\n" +
        "- Works only for reactions that are already spontaneous.\n" +
        "- A small amount is enough, since it is not used up.\n" +
        "- **Enzymes** lower \\(E_a\\) strongly. Sucrase does this for the hydrolysis of sucrose, better than an acid.",
      visualizationSlug: "imat-energy-profile",
      formula: {
        label: "Enthalpy from the barriers",
        latex: "\\Delta H=E_a(\\text{forward})-E_a(\\text{backward})",
      },
      authoredExample: {
        prompt: "\\(E_a\\) forward is 80 kJ and backward 100 kJ. A catalyst lowers the forward value to 50 kJ. Find the new backward value.",
        steps: [
          "Both fall by 30 kJ.",
        ],
        answer: "70 kJ",
      },
      selfCheckExample: {
        prompt: "Find \\(\\Delta H\\) for that reaction.",
        steps: [
          "\\(80-100\\).",
        ],
        answer: "−20 kJ, with or without the catalyst",
      },
      practiceSet: [
        { prompt: "Effect of a catalyst on Gibbs energy?", answer: "none" },
        { prompt: "Can a catalyst start a non-spontaneous reaction?", answer: "no" },
        { prompt: "Is a catalyst used up?", answer: "no" },
        { prompt: "Biological catalysts are called?", answer: "enzymes" },
      ],
      pyqExampleId: "2aea25f0-e3df-4926-a728-47784f44f3d4",
      traps: [
        {
          title: "Spontaneous or not",
          body: "A catalyst speeds up what can already happen. \"Catalyses non-spontaneous reactions\" is the false statement.",
        },
        {
          title: "Printed unit for sucrase",
          body: "One question asks for this activation energy in kJ/mol, but its accepted value, 8.60, is in kcal/mol, about 36 kJ/mol.",
        },
      ],
    },
  ],
};
