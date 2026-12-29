import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_WA_SPEED_NOTE: SubtopicNote = {
  subtopicName: "Speed of Waves on Strings and in Matter",
  title: "Speed of Waves on Strings and in Matter",
  oneLineDefinition:
    "How tension, density, elasticity and temperature set the speed.",
  whyItMatters:
    "8 questions, none from KEAM Pharmacy, 4 from 2025. Speed is always the root of stiffness over density.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepwa-string",
      name: "Transverse wave on a string",
      intuition:
        "A tight string springs back quickly, and a heavy string moves slowly. So tension is above and mass per length is below in the root.",
      definition:
        "- \\(v=\\sqrt{\\dfrac T\\mu}\\), with \\(\\mu=\\dfrac{\\text{mass}}{\\text{length}}\\) in \\(kg\\,m^{-1}\\).\n" +
        "- \\(T=\\mu v^2\\) and \\(v\\propto\\sqrt T\\).\n" +
        "- The speed does not depend on the frequency.",
      formula: {
        label: "Speed on a string",
        latex: "v=\\sqrt{\\dfrac T\\mu}",
      },
      authoredExample: {
        prompt: "A 2 m wire of mass 40 g is under a tension of 50 N. Find the wave speed.",
        steps: [
          "\\(\\mu=\\dfrac{0.04}{2}=0.02\\).",
          "\\(\\sqrt{\\dfrac{50}{0.02}}=\\sqrt{2500}\\).",
        ],
        answer: "50 m/s",
      },
      selfCheckExample: {
        prompt: "The tension is made 4 times as large. What happens to the speed?",
        steps: [
          "\\(\\sqrt4\\).",
        ],
        answer: "It doubles.",
      },
      practiceSet: [
        { prompt: "\\(\\mu=0.01\\), \\(v=30\\) m/s: tension?", answer: "9 N" },
        { prompt: "Tension 9 times: speed?", answer: "3 times" },
        { prompt: "Unit of μ?", answer: "\\(kg\\,m^{-1}\\)" },
        { prompt: "Frequency doubled, same string: speed?", answer: "unchanged" },
      ],
      pyqExampleId: "3367e7fa-a6e8-4722-b7a7-ae301b330f02",
      traps: [
        {
          title: "Gram and centimetre",
          body: "Change both before you divide. Otherwise the result is wrong by a power of ten, and such values are printed.",
        },
        {
          title: "Mass or mass per length",
          body: "The formula needs \\(\\mu\\), not the mass of the whole wire.",
        },
        {
          title: "Fraction upside down",
          body: "\\(\\sqrt{\\dfrac\\mu T}\\) says that a tighter string is slower, which is false.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepwa-sound",
      name: "Speed of sound",
      intuition:
        "Sound squeezes and stretches the medium. In a gas this happens too fast for heat to flow, so Laplace used the adiabatic elasticity.",
      definition:
        "- Gas: \\(v=\\sqrt{\\dfrac{\\gamma P}{\\rho}}=\\sqrt{\\dfrac{\\gamma RT}{M}}\\). Newton's formula had no \\(\\gamma\\).\n" +
        "- At a fixed temperature the pressure has no effect, because \\(\\dfrac P\\rho\\) is constant.\n" +
        "- \\(v\\propto\\sqrt T\\), with \\(T\\) in kelvin.\n" +
        "- Solid rod: \\(v=\\sqrt{\\dfrac Y\\rho}\\).\n" +
        "- \\(\\gamma\\): monoatomic \\(\\dfrac53\\), diatomic \\(\\dfrac75\\).",
      formula: {
        label: "Laplace's formula",
        latex: "v=\\sqrt{\\dfrac{\\gamma P}{\\rho}}",
      },
      authoredExample: {
        prompt: "Two rods have Young's moduli in the ratio \\(4:1\\) and densities in the ratio \\(1:4\\). Find the ratio of the speeds of sound.",
        steps: [
          "\\(\\sqrt{\\dfrac41\\times\\dfrac41}\\).",
        ],
        answer: "\\(4:1\\)",
      },
      selfCheckExample: {
        prompt: "At what temperature is the speed of sound in air twice its value at 0 °C?",
        steps: [
          "\\(T=4\\times273=1092\\) K.",
        ],
        answer: "819 °C",
      },
      practiceSet: [
        { prompt: "Pressure doubled, same T: speed of sound?", answer: "unchanged" },
        { prompt: "Correction made by Laplace: which process?", answer: "adiabatic" },
        { prompt: "Same P and ρ: speed larger for γ = 5/3 or 7/5?", answer: "5/3" },
        { prompt: "Sound on a hot day compared with a cold day?", answer: "faster" },
      ],
      pyqExampleId: "0996d41b-ff2c-456c-80ab-55d8ceedf370",
      traps: [
        {
          title: "Pressure alone",
          body: "\\(P\\) stands in the formula, but \\(\\rho\\) rises with it. The graph of speed against pressure is a level line.",
        },
        {
          title: "Diatomic value",
          body: "\\(\\dfrac75\\) is for air. For a monoatomic gas use \\(\\dfrac53\\). Both roots are options.",
        },
        {
          title: "Densities divide",
          body: "In a ratio for rods, turn the density ratio over before you multiply.",
        },
      ],
    },
  ],
};
