import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_CK_ACTIVATION_NOTE: SubtopicNote = {
  subtopicName: "Activation Energy",
  title: "Activation Energy",
  oneLineDefinition:
    "The energy barrier, how temperature acts on it, and what a catalyst does.",
  whyItMatters:
    "8 questions, at least one in every year from 2023 to 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccck-arrhenius",
      name: "Arrhenius equation",
      intuition:
        "Only molecules with enough energy can cross the barrier. Heating increases their share very fast.",
      definition:
        "- \\(k=Ae^{-E_a/RT}\\). The sign is **minus**.\n" +
        "- \\(\\ln k=\\ln A-\\dfrac{E_a}{RT}\\) and \\(\\log k=\\log A-\\dfrac{E_a}{2.303RT}\\).\n" +
        "- Graph of \\(\\ln k\\) against \\(\\dfrac1T\\): slope \\(-\\dfrac{E_a}R\\), intercept \\(\\ln A\\).\n" +
        "- As \\(T\\to\\infty\\), \\(k\\to A\\).\n" +
        "- \\(k=\\dfrac{k_1k_2}{k_3}\\): \\(E_a=E_1+E_2-E_3\\). Multiply adds, divide subtracts.\n" +
        "- \\(\\log\\dfrac{k_2}{k_1}=\\dfrac{E_a}{2.303R}\\left(\\dfrac{T_2-T_1}{T_1T_2}\\right)\\).",
      visualizationSlug: "jee-arrhenius-plot",
      formula: {
        label: "Arrhenius",
        latex: "k=A\\,e^{-E_a/RT}",
      },
      authoredExample: {
        prompt: "\\(k_1=10^{12}e^{-5000/T}\\) and \\(k_2=10^{10}e^{-1000/T}\\). At what temperature are they equal?",
        steps: [
          "\\(e^{4000/T}=10^2\\).",
          "\\(\\dfrac{4000}T=2\\times2.303\\).",
        ],
        answer: "868 K",
      },
      selfCheckExample: {
        prompt: "\\(k=k_1\\sqrt{k_2}\\) with \\(E_1=30\\) and \\(E_2=50\\) kJ/mol. Find the overall \\(E_a\\).",
        steps: [
          "A root halves the energy: \\(30+\\dfrac{50}2\\).",
        ],
        answer: "55 kJ/mol",
      },
      practiceSet: [
        { prompt: "Slope of ln k against 1/T is −6000 K, R = 8.3: activation energy?", answer: "49.8 kJ/mol" },
        { prompt: "Exponential factor at infinite temperature?", answer: "1" },
        { prompt: "Unit of A for a first order reaction?", answer: "s⁻¹" },
        { prompt: "Larger activation energy: more or less sensitive to temperature?", answer: "more" },
      ],
      pyqExampleId: "9b81afc8-340d-45f3-ab76-abd51c7d65af",
      traps: [
        {
          title: "Taking 2.303 to the wrong place",
          body: "\\(e^{1000/T}=10\\) gives \\(\\dfrac0T=2.303\\), so \\(T=\\dfrac0{2.303}\\). The option with 2000 forgets to subtract the two exponents.",
        },
        {
          title: "Average of the energies",
          body: "The energies 40, 50 and 60 invite you to take the mean, 50. Follow the powers in the formula: \\(40+50-60=30\\).",
        },
        {
          title: "Plus sign in the exponent",
          body: "With a plus sign the rate constant would fall on heating. That is how to spot the false form.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccck-profile",
      name: "Energy profile and catalyst",
      intuition:
        "Forward and backward reactions climb the same hill from two sides. The difference in climb is the enthalpy change.",
      definition:
        "- \\(\\Delta H=E_a(f)-E_a(b)\\), so \\(E_a(b)=E_a(f)-\\Delta H\\).\n" +
        "- **Exothermic**: backward barrier is higher. **Endothermic**: backward barrier is lower.\n" +
        "- A **catalyst** lowers both barriers by the **same amount**.\n" +
        "- It does not change \\(\\Delta H\\), \\(\\Delta G\\) or \\(K\\).\n" +
        "- For an endothermic reaction \\(E_a(f)\\) is at least \\(\\Delta H\\).",
      visualizationSlug: "imat-energy-profile",
      formula: {
        label: "Backward barrier",
        latex: "E_a(b)=E_a(f)-\\Delta H",
      },
      authoredExample: {
        prompt: "Forward barrier 80 kJ, ΔH = +30 kJ. A catalyst lowers the barrier by 25 kJ. Find both barriers now.",
        steps: [
          "Forward: 80 − 25 = 55.",
          "Backward: \\(55-30=25\\).",
        ],
        answer: "55 kJ and 25 kJ",
      },
      selfCheckExample: {
        prompt: "Forward barrier 60 kJ and backward barrier 100 kJ. Find ΔH.",
        steps: [
          "\\(60-100\\).",
        ],
        answer: "−40 kJ",
      },
      practiceSet: [
        { prompt: "Exothermic: which barrier is higher?", answer: "backward" },
        { prompt: "Effect of a catalyst on ΔH?", answer: "none" },
        { prompt: "Forward 215, ΔH = +90: backward?", answer: "125" },
        { prompt: "Peak of the profile is called?", answer: "activated complex" },
      ],
      pyqExampleId: "442b6598-6f96-4014-a582-e7f9c11e0e95",
      traps: [
        {
          title: "Minus of a minus",
          body: "\\(150-(-135)=285\\). Taking 135 away gives 15 kJ, which was an option.",
        },
        {
          title: "Forward given instead",
          body: "In the catalyst question 40 kJ is the new forward barrier. The backward one is 60 kJ.",
        },
        {
          title: "Reading the graph",
          body: "In the 2025 figure 215 kJ is the forward barrier and 90 kJ the rise from reactants to products. The backward climb is what is left, 125 kJ.",
        },
      ],
    },
  ],
};
