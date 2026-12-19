import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_NU_BINDING_NOTE: SubtopicNote = {
  subtopicName: "Mass-Energy and Nuclear Binding Energy",
  title: "Mass-Energy and Binding Energy",
  oneLineDefinition:
    "Mass and energy are equivalent, E = mc², with 1 u equal to 931 MeV; a nucleus weighs less than its separate nucleons by the mass defect Δm, and Δm c² is its binding energy, which per nucleon peaks near iron at about 8.8 MeV.",
  whyItMatters:
    "3 questions, all MCQs: E = mc² (2022), the energy equal to 1 amu (2025, 931 MeV) and the energy from a mass defect of 1 mg (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpnu-mass-energy",
      name: "E = mc², mass defect and binding energy",
      intuition:
        "Put protons and neutrons together and the nucleus weighs a little LESS than the parts did. That missing mass has gone out as energy, and you would have to put the same energy back to pull the nucleus apart: that is its binding energy.",
      definition:
        "- **Mass-energy equivalence:** \\(E = mc^2\\). 1 kg ≡ \\(9 \\times 10^{16}\\) J; **1 u ≡ 931 MeV** (1 MeV = \\(1.6 \\times 10^{-13}\\) J).\n" +
        "- **Mass defect:** \\(\\Delta m = [Zm_p + (A - Z)m_n] - M_{nucleus}\\).\n" +
        "- **Binding energy:** \\(E_b = \\Delta m\\,c^2 = \\Delta m(\\text{u}) \\times 931\\) MeV.\n" +
        "- **Binding energy per nucleon** \\(E_b/A\\): about 8 MeV for middle nuclei, highest (about 8.8 MeV) near iron-56; lower for very light and very heavy nuclei. So heavy nuclei release energy by **fission** and light ones by **fusion**.\n" +
        "- **Nuclear force:** very strong, short range (a few fm), attractive, the same between any two nucleons, independent of charge.",
      formula: { label: "Binding energy", latex: "E_b = \\Delta m\\, c^2, \\qquad 1\\ \\text{u} \\equiv 931\\ \\text{MeV}" },
      authoredExample: {
        prompt: "The mass defect of a helium-4 nucleus is 0.0304 u. Find its binding energy and binding energy per nucleon.",
        steps: [
          "\\(E_b = 0.0304 \\times 931 \\approx 28.3\\) MeV.",
          "Per nucleon: \\(\\dfrac{28.3}{4} \\approx 7.1\\) MeV.",
        ],
        answer: "About 28.3 MeV; about 7.1 MeV per nucleon",
      },
      selfCheckExample: {
        prompt: "How much energy is equivalent to 2 g of mass?",
        steps: ["\\(E = 2 \\times 10^{-3} \\times (3 \\times 10^8)^2 = 1.8 \\times 10^{14}\\) J."],
        answer: "1.8 × 10¹⁴ J",
      },
      practiceSet: [
        { prompt: "What is the energy equivalent of 1 u?", answer: "931 MeV" },
        { prompt: "Which nucleus has about the highest binding energy per nucleon?", answer: "Iron-56" },
        { prompt: "Is the nuclear force long range or short range?", answer: "Short range" },
      ],
      pyqExampleId: "bd465377-7367-4fcc-a463-f8e8250da569",
      traps: [
        {
          title: "Mass in grams in E = mc²",
          body: "Use kilogram: 1 mg = 10⁻⁶ kg, 1 g = 10⁻³ kg. Forgetting this is the usual factor-of-1000 slip.",
        },
        {
          title: "Nucleus heavier than its parts",
          body: "The nucleus is LIGHTER than its separate nucleons; the difference is the mass defect.",
        },
        {
          title: "913 or 139 MeV",
          body: "1 u ≡ 931 MeV. The board's options shuffle the same digits; learn 931.",
        },
      ],
    },
  ],
};
