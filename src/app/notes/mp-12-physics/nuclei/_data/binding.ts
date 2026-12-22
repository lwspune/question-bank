import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_NU_BINDING_NOTE: SubtopicNote = {
  subtopicName: "Mass-Energy and Nuclear Binding Energy",
  title: "Mass-Energy Equivalence and Binding Energy",
  oneLineDefinition:
    "Mass is a form of energy, E = mc², and 1 u is equivalent to 931.5 MeV; a nucleus is lighter than its separate protons and neutrons by the mass defect Δm, and the energy Δm c² needed to pull it apart is its binding energy.",
  whyItMatters:
    "2 questions, both written OR choices and both numericals: the binding energy in MeV of a nitrogen nucleus from its mass (2025), and the energy equivalent of 1 g of matter (2026). Marks go to the formula, the substitution with units and the answer with its unit, so show each step.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppnu-mass-energy",
      name: "Mass-energy equivalence, E = mc²",
      intuition:
        "Einstein showed that mass is stored energy. The factor c² is enormous, so a speck of mass is worth a huge amount of energy. In a nuclear reaction a little mass disappears and the same amount of energy appears; nothing is lost, it only changes form.",
      definition:
        "- **Einstein's relation:** \\(E = mc^2\\), with \\(c \\approx 3 \\times 10^{8}\\) m/s. Mass and energy are not conserved separately; together they are.\n" +
        "- Always put \\(m\\) in **kilogram** to get \\(E\\) in joule.\n" +
        "- **1 u ≡ 931.5 MeV:** \\(1.6605 \\times 10^{-27}\\) kg \\(\\times c^2 = 1.4924 \\times 10^{-10}\\) J, and dividing by \\(1.602 \\times 10^{-19}\\) J/eV gives 931.5 MeV.\n" +
        "- \\(1\\ \\text{MeV} = 1.6 \\times 10^{-13}\\) J.\n" +
        "- Fission of 1 kg of uranium gives about \\(10^{14}\\) J; burning 1 kg of coal gives about \\(10^{7}\\) J.",
      formula: {
        label: "Mass-energy relation",
        latex: "E = mc^2, \\qquad 1\\ \\text{u} \\equiv 931.5\\ \\text{MeV}",
        symbols: [
          { symbol: "\\(m\\)", meaning: "mass converted, in kilogram" },
          { symbol: "\\(c\\)", meaning: "speed of light in vacuum, about 3 × 10⁸ m/s" },
        ],
      },
      authoredExample: {
        prompt: "Fission of 1 kg of uranium releases about \\(10^{14}\\) J. How much mass is turned into energy?",
        steps: [
          "Given: \\(E = 10^{14}\\) J, \\(c = 3 \\times 10^{8}\\) m/s.",
          "Formula: \\(E = mc^2\\), so \\(m = \\dfrac{E}{c^2}\\).",
          "Substitution: \\(m = \\dfrac{10^{14}}{(3 \\times 10^{8})^2} = \\dfrac{10^{14}}{9 \\times 10^{16}}\\) kg.",
          "Answer: \\(m \\approx 1.1 \\times 10^{-3}\\) kg, about 1.1 g out of the whole kilogram.",
        ],
        answer: "About \\(1.1 \\times 10^{-3}\\) kg",
      },
      selfCheckExample: {
        prompt: "In a nuclear reaction the total mass falls by 0.25 u. How much energy, in MeV, is released?",
        steps: ["\\(E = 0.25 \\times 931.5 \\approx 232.9\\) MeV."],
        answer: "About 232.9 MeV",
      },
      practiceSet: [
        { prompt: "How many joules make 1 MeV?", answer: "\\(1.6 \\times 10^{-13}\\) J" },
        { prompt: "Fission of 1 kg of uranium gives about \\(10^{14}\\) J and burning 1 kg of coal about \\(10^{7}\\) J. How many times more is the nuclear energy?", answer: "About \\(10^{7}\\) times" },
        { prompt: "Are mass and energy conserved separately in a nuclear reaction?", answer: "No. Mass can change into energy; it is the total of mass energy and other energy that is conserved" },
      ],
      pyqExampleId: "96271086-c9f4-4c82-adb7-01960ab0e88d",
      traps: [
        {
          title: "Mass left in grams",
          body: "E = mc² gives joule only when m is in kilogram. Leaving grams makes the answer a thousand times too big.",
        },
        {
          title: "c not squared",
          body: "Square the speed of light: \\((3 \\times 10^{8})^2 = 9 \\times 10^{16}\\). Writing \\(3 \\times 10^{8}\\) alone is the commonest slip in this numerical.",
        },
        {
          title: "931.5 per kilogram",
          body: "931.5 MeV is the energy of ONE atomic mass unit, not of one kilogram. Use it only when the mass is in u.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppnu-binding",
      name: "Mass defect, binding energy and binding energy per nucleon",
      intuition:
        "Weigh the protons and neutrons one by one, then weigh the nucleus they make: the nucleus is lighter. The missing mass went out as energy when the nucleons came together, and you must put exactly that energy back to pull them apart again.",
      definition:
        "Steps of a binding energy answer:\n" +
        "- **Mass defect:** \\(\\Delta M = [Zm_p + (A - Z)m_n] - M\\), where \\(M\\) is the mass of the nucleus.\n" +
        "- If the data give ATOMIC masses, use the hydrogen atom's mass \\(m_H\\) in place of \\(m_p\\): the Z electrons on each side cancel.\n" +
        "- **Binding energy:** \\(E_b = \\Delta M\\,c^2 = \\Delta M(\\text{in u}) \\times 931.5\\) MeV.\n" +
        "- **Binding energy per nucleon:** \\(E_{bn} = \\dfrac{E_b}{A}\\), the average energy to take one nucleon out. The larger it is, the more tightly the nucleus is bound.\n" +
        "- **The curve of \\(E_{bn}\\) against A:** nearly constant, about 8 MeV, for \\(30 < A < 170\\); highest, about 8.75 MeV, at \\(A = 56\\); lower for light nuclei (\\(A < 30\\)) and heavy ones (\\(A > 170\\)), about 7.6 MeV at \\(A = 238\\).",
      formula: {
        label: "Binding energy",
        latex: "E_b = \\left\\{[Zm_p + (A - Z)m_n] - M\\right\\}c^2, \\qquad E_{bn} = \\frac{E_b}{A}",
        symbols: [
          { symbol: "\\(M\\)", meaning: "mass of the nucleus" },
          { symbol: "\\(m_p, m_n\\)", meaning: "masses of a proton and a neutron" },
          { symbol: "\\(E_{bn}\\)", meaning: "binding energy per nucleon" },
        ],
      },
      authoredExample: {
        prompt:
          "Nucleus P has A = 90 and binding energy 783 MeV. Nucleus Q has A = 210 and binding energy 1638 MeV. Which nucleus is more tightly bound?",
        steps: [
          "Formula: \\(E_{bn} = \\dfrac{E_b}{A}\\).",
          "For P: \\(E_{bn} = \\dfrac{783}{90} = 8.7\\) MeV per nucleon.",
          "For Q: \\(E_{bn} = \\dfrac{1638}{210} = 7.8\\) MeV per nucleon.",
          "Answer: P is more tightly bound. Q has the larger total binding energy only because it has more nucleons.",
        ],
        answer: "P (8.7 MeV per nucleon against 7.8 MeV)",
      },
      selfCheckExample: {
        prompt: "The mass defect of an oxygen nucleus \\({}^{16}_{8}\\text{O}\\) is 0.13691 u. Find its binding energy per nucleon.",
        steps: [
          "\\(E_b = 0.13691 \\times 931.5 \\approx 127.5\\) MeV.",
          "\\(E_{bn} = \\dfrac{127.5}{16} \\approx 7.97\\) MeV.",
        ],
        answer: "About 7.97 MeV per nucleon",
      },
      practiceSet: [
        { prompt: "Define mass defect.", answer: "The difference between the total mass of the separate nucleons of a nucleus and the mass of the nucleus itself" },
        { prompt: "About what is the binding energy per nucleon of \\({}^{238}\\text{U}\\)?", answer: "About 7.6 MeV" },
        { prompt: "What does the nearly constant binding energy per nucleon for 30 < A < 170 tell us about the nuclear force?", answer: "That it is short-ranged: a nucleon is held only by its near neighbours" },
      ],
      pyqExampleId: "dabc4920-ddc2-4f8d-a2b3-93fbca7759f2",
      traps: [
        {
          title: "The nucleus heavier than its parts",
          body: "The nucleus is always LIGHTER than its separate protons and neutrons. A negative mass defect means the subtraction was done the wrong way round.",
        },
        {
          title: "Mixing atomic and nuclear masses",
          body: "If the given mass is an atomic mass, use the hydrogen ATOM's mass, not the proton's. Mixing the two leaves the electrons' mass in the answer.",
        },
        {
          title: "Total binding energy as the test of stability",
          body: "Compare binding energy PER NUCLEON. A heavy nucleus has a big total only because it has many nucleons.",
        },
        {
          title: "Answer without its unit",
          body: "End a binding energy answer with MeV, and a mass defect with u. A bare number loses the last mark.",
        },
      ],
    },
  ],
};
