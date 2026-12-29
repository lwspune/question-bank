import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_CE_RESISTANCE_NOTE: SubtopicNote = {
  subtopicName: "Resistance and Resistivity",
  title: "Resistance and Resistivity",
  oneLineDefinition:
    "How size, material and temperature change the resistance of a wire.",
  whyItMatters:
    "15 questions: 4 from KEAM Pharmacy and 11 from KEAM Engineering (5 from 2026). Resistivity belongs to the material, resistance to the wire.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepce-size",
      name: "Resistance of a wire",
      intuition:
        "A long wire is like many short ones in series. A thick wire is like many thin ones side by side.",
      definition:
        "- \\(R=\\dfrac{\\rho l}{A}\\).\n" +
        "- \\(\\rho=\\dfrac{m}{ne^2\\tau}\\), so \\(\\rho\\propto\\dfrac1n\\) and \\(\\rho\\propto\\dfrac1\\tau\\). It does not depend on \\(l\\) or \\(A\\).\n" +
        "- Same material, given masses: \\(R\\propto\\dfrac{l^2}{\\text{mass}}\\).\n" +
        "- Wire stretched to \\(n\\) times its length: \\(R\\) becomes \\(n^2\\) times.\n" +
        "- Tolerance band of a carbon resistor: gold 5%, silver 10%, no band 20%.",
      visualizationSlug: "resistance-wire-geometry",
      formula: {
        label: "Resistance",
        latex: "R=\\dfrac{\\rho l}{A}",
      },
      authoredExample: {
        prompt: "Two copper wires have masses \\(2:1\\) and lengths \\(4:1\\). Find the ratio of their resistances.",
        steps: [
          "\\(R\\propto\\dfrac{l^2}{m}\\).",
          "\\(\\dfrac{16}{2}:\\dfrac11\\).",
        ],
        answer: "\\(8:1\\)",
      },
      selfCheckExample: {
        prompt: "A wire of \\(6\\ \\Omega\\) is stretched to double its length. Find its resistance.",
        steps: [
          "The volume is constant, so the area is halved.",
        ],
        answer: "\\(24\\ \\Omega\\)",
      },
      practiceSet: [
        { prompt: "Length and area both tripled: resistance?", answer: "unchanged" },
        { prompt: "Radius halved, same length: resistance?", answer: "4 times" },
        { prompt: "Wire cut in half: resistivity?", answer: "unchanged" },
        { prompt: "Unit of resistivity?", answer: "\\(\\Omega\\,m\\)" },
      ],
      pyqExampleId: "80d8fc6e-e644-420e-9d7a-e89d2e974607",
      traps: [
        {
          title: "Square centimetres",
          body: "\\(1\\text{ cm}^2=10^{-4}\\text{ m}^2\\). Each lost power of ten is among the options.",
        },
        {
          title: "Mass brings the length twice",
          body: "With given masses, the area is \\(\\dfrac{m}{dl}\\). So the length appears squared, not once.",
        },
        {
          title: "Inverse in n",
          body: "More free electrons make a better conductor, so the resistivity falls.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepce-temperature",
      name: "Effect of temperature",
      intuition:
        "In a metal heat makes the collisions more frequent, so the resistance rises. In a semiconductor heat frees more carriers, and the resistance falls.",
      definition:
        "- \\(R_t=R_0(1+\\alpha t)\\) with \\(R_0\\) at \\(0^\\circ C\\).\n" +
        "- Two temperatures: \\(\\dfrac{R_2}{R_1}=\\dfrac{1+\\alpha t_2}{1+\\alpha t_1}\\), so \\(\\alpha=\\dfrac{R_2-R_1}{R_1t_2-R_2t_1}\\).\n" +
        "- Metals and alloys such as copper and nichrome: \\(\\alpha>0\\). Germanium and silicon: \\(\\alpha<0\\).\n" +
        "- Alloys change very little, so they are used for standard resistors.",
      formula: {
        label: "Coefficient from two readings",
        latex: "\\alpha=\\dfrac{R_2-R_1}{R_1t_2-R_2t_1}",
      },
      authoredExample: {
        prompt: "A coil has \\(5\\ \\Omega\\) at 20 °C and \\(6\\ \\Omega\\) at 40 °C. Find \\(\\alpha\\).",
        steps: [
          "\\(\\dfrac{6-5}{5\\times40-6\\times20}=\\dfrac{1}{80}\\).",
        ],
        answer: "0.0125 per °C",
      },
      selfCheckExample: {
        prompt: "A wire has \\(10\\ \\Omega\\) at 0 °C and \\(\\alpha=4\\times10^{-3}\\) per °C. Find its resistance at 100 °C.",
        steps: [
          "\\(10(1+0.4)\\).",
        ],
        answer: "\\(14\\ \\Omega\\)",
      },
      practiceSet: [
        { prompt: "Silicon is heated: resistivity?", answer: "falls" },
        { prompt: "Copper is heated: resistivity?", answer: "rises" },
        { prompt: "\\(R_0=8\\ \\Omega\\), \\(\\alpha=5\\times10^{-3}\\), t = 50 °C?", answer: "\\(10\\ \\Omega\\)" },
        { prompt: "Sign of α for germanium?", answer: "negative" },
      ],
      pyqExampleId: "264c39ad-3c41-4694-8ac7-1f561f4485c9",
      traps: [
        {
          title: "Which resistance is R₀",
          body: "KEAM's keys use the resistance at \\(0^\\circ C\\). Starting from the first reading gives another number, and it can be printed as well.",
        },
        {
          title: "Nichrome is a conductor",
          body: "It has a high resistivity, but the resistivity still rises with temperature. It does not behave like germanium.",
        },
        {
          title: "Cross terms",
          body: "In the formula for \\(\\alpha\\) each resistance is multiplied by the other temperature.",
        },
      ],
    },
  ],
};
