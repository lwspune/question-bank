import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_UM_FORMULAE_NOTE: SubtopicNote = {
  subtopicName: "Dimensional Formulae and Units",
  title: "Dimensional Formulae and Units",
  oneLineDefinition:
    "Writing the dimensions of a quantity from its defining equation, and matching quantities with units.",
  whyItMatters:
    "16 questions: 4 from KEAM Pharmacy and 12 from KEAM Engineering (all of them EASY). Start from one equation that contains the quantity.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepum-formula",
      name: "Dimensions from a defining equation",
      intuition:
        "Every formula must have the same dimensions on both sides. So one known formula gives the dimensions of the unknown quantity in it.",
      definition:
        "- Force \\(MLT^{-2}\\), energy and torque \\(ML^2T^{-2}\\), power \\(ML^2T^{-3}\\).\n" +
        "- Momentum \\(MLT^{-1}\\), angular momentum \\(ML^2T^{-1}\\), pressure \\(ML^{-1}T^{-2}\\).\n" +
        "- \\(G\\) from \\(F=\\dfrac{Gm_1m_2}{r^2}\\): \\(M^{-1}L^3T^{-2}\\).\n" +
        "- Planck's constant from \\(E=h\\nu\\): \\(ML^2T^{-1}\\).\n" +
        "- Boltzmann constant from \\(E=kT\\): \\(ML^2T^{-2}K^{-1}\\).\n" +
        "- Viscosity \\(ML^{-1}T^{-1}\\), surface tension \\(MT^{-2}\\).",
      formula: {
        label: "Dimensions of force and energy",
        latex: "[F]=MLT^{-2},\\qquad [E]=[F][L]=ML^2T^{-2}",
      },
      authoredExample: {
        prompt: "Find the dimensions of \\(Y\\) in \\(E=\\dfrac12YA^2\\), where \\(E\\) is energy and \\(A\\) is a length.",
        steps: [
          "\\([Y]=\\dfrac{[E]}{[A^2]}=\\dfrac{ML^2T^{-2}}{L^2}\\).",
        ],
        answer: "\\(MT^{-2}\\)",
      },
      selfCheckExample: {
        prompt: "Find the dimensions of \\(\\dfrac{L^2}{I}\\), where \\(L\\) is angular momentum and \\(I\\) is moment of inertia.",
        steps: [
          "\\(\\dfrac{(ML^2T^{-1})^2}{ML^2}=ML^2T^{-2}\\), an energy.",
        ],
        answer: "\\(ML^2T^{-2}\\)",
      },
      practiceSet: [
        { prompt: "Dimensions of impulse?", answer: "\\(MLT^{-1}\\)" },
        { prompt: "Dimensions of angular frequency?", answer: "\\(T^{-1}\\)" },
        { prompt: "Dimensions of density?", answer: "\\(ML^{-3}\\)" },
        { prompt: "Two quantities with the dimensions of energy?", answer: "work and torque", method: "Heat is another one." },
      ],
      pyqExampleId: "6676d2ec-b208-47c9-a674-571ec0af83d9",
      traps: [
        {
          title: "Numbers have no dimensions",
          body: "\\(6\\pi\\), \\(\\dfrac12\\) and angles are plain numbers. Leave them out.",
        },
        {
          title: "h goes with angular momentum",
          body: "Planck's constant is energy multiplied by time. Energy itself is offered as an option.",
        },
        {
          title: "Torque is not angular momentum",
          body: "Torque has \\(T^{-2}\\) and angular momentum has \\(T^{-1}\\). A KEAM mismatch question gave torque the power \\(T^{-1}\\).",
        },
        {
          title: "More than one quantity can fit",
          body: "Frequency, angular velocity and radioactive activity all have \\(T^{-1}\\). Dimensions alone cannot separate them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepum-units",
      name: "Matching a quantity with its unit",
      intuition:
        "A unit follows the defining equation in the same way. Read the words of the name: density means per volume, and intensity means per area.",
      definition:
        "- Pressure: pascal \\(=N\\,m^{-2}\\), also bar, atm, torr and mm of Hg.\n" +
        "- Specific heat capacity: \\(J\\,kg^{-1}K^{-1}\\).\n" +
        "- Surface tension: \\(N\\,m^{-1}\\), the same as \\(J\\,m^{-2}\\).\n" +
        "- Modulus of elasticity: \\(N\\,m^{-2}\\). Its reciprocal is compressibility.\n" +
        "- \\(1\\ N\\,s=1\\ kg\\,m\\,s^{-1}\\).\n" +
        "- \\(1\\ \\mu\\mathrm{m}=10^{-6}\\) m \\(=10^6\\) pm.\n" +
        "- 1 barn \\(=10^{-28}\\ \\mathrm{m^2}\\), used for nuclear areas.",
      formula: {
        label: "Pascal",
        latex: "1\\ \\text{Pa}=1\\ \\text{N m}^{-2}=1\\ \\text{J m}^{-3}",
      },
      authoredExample: {
        prompt: "Show that pressure and energy per unit volume have the same unit.",
        steps: [
          "\\(N\\,m^{-2}=\\dfrac{N\\,m}{m^3}\\).",
          "\\(N\\,m\\) is the joule.",
        ],
        answer: "Both are \\(J\\,m^{-3}\\).",
      },
      selfCheckExample: {
        prompt: "Find the SI unit of thermal conductivity from \\(\\dfrac Qt=\\dfrac{KA\\Delta T}{d}\\).",
        steps: [
          "\\(K=\\dfrac{Q}{t}\\cdot\\dfrac{d}{A\\Delta T}\\), so \\(W\\cdot\\dfrac{m}{m^2K}\\).",
        ],
        answer: "\\(W\\,m^{-1}K^{-1}\\)",
      },
      practiceSet: [
        { prompt: "Unit of power in base units?", answer: "\\(kg\\,m^2s^{-3}\\)" },
        { prompt: "1 bar in pascal?", answer: "\\(10^5\\) Pa" },
        { prompt: "Unit of surface tension?", answer: "\\(N\\,m^{-1}\\)" },
        { prompt: "Is mm of Hg a unit of length or pressure?", answer: "pressure" },
      ],
      pyqExampleId: "8a83716a-c56e-41b2-9c3f-5c24c8bf5aa9",
      traps: [
        {
          title: "Force is not pressure",
          body: "The newton measures force. Divide it by an area to get a pressure.",
        },
        {
          title: "Per area or per volume",
          body: "\\(J\\,m^{-2}\\) is energy per area. A quantity called a density of energy needs \\(m^{-3}\\).",
        },
      ],
    },
  ],
};
