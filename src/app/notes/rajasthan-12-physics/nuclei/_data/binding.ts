import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_NU_BINDING_NOTE: SubtopicNote = {
  subtopicName: "Mass-Energy and Nuclear Binding Energy",
  title: "Mass Defect, Binding Energy and the Nuclear Force",
  oneLineDefinition:
    "The mass missing when nucleons join into a nucleus is the mass defect Δm; its energy, Δm c² (931.5 MeV for each u), is the binding energy, and the strong, short-range nuclear force is what holds the nucleons together.",
  whyItMatters:
    "4 questions. In 2023 a written question asked you to define nuclear fusion, nuclear fission and mass defect. In 2025 an MCQ asked what the binding energy of a nucleus is equal to, and a written question asked about the nuclear force and the graph of binding energy per nucleon against mass number. In 2026 a very short answer asked for the binding energy per nucleon of oxygen-16. The graph question carries the most marks: learn the curve's shape and its values.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpnu-mass-defect",
      name: "Mass defect and binding energy per nucleon",
      intuition:
        "Put a nucleus on one pan of a balance and all its protons and neutrons, kept apart, on the other: the loose nucleons are heavier. When they joined, that missing mass left as energy, by E = mc². To pull the nucleus apart you must give back exactly that much energy, and that is the binding energy.",
      definition:
        "- **Mass-energy relation:** \\(E = mc^2\\), with \\(m\\) in kilogram and \\(c = 3 \\times 10^{8}\\) m/s. Mass and energy together are conserved, not each on its own.\n" +
        "- **1 u is worth 931.5 MeV**, and \\(1\\ \\text{MeV} = 1.6 \\times 10^{-13}\\) J.\n" +
        "- **Mass defect:** \\(\\Delta M = [Zm_p + (A - Z)m_n] - M\\), with \\(M\\) the mass of the nucleus. It is always positive.\n" +
        "- With ATOMIC masses, use the mass of a hydrogen atom \\(m_H\\) in place of \\(m_p\\), so the electrons cancel.\n" +
        "- **Binding energy:** the energy needed to break the nucleus into its separate nucleons, \\(E_b = \\Delta M c^2 = \\Delta M\\ (\\text{in u}) \\times 931.5\\) MeV.\n" +
        "- **Binding energy per nucleon:** \\(E_{bn} = \\dfrac{E_b}{A}\\). The bigger it is, the more firmly the nucleus is held together.",
      formula: {
        label: "Mass defect and binding energy",
        latex: "\\Delta M = [Zm_p + (A - Z)m_n] - M, \\qquad E_b = \\Delta M \\times 931.5\\ \\text{MeV}, \\qquad E_{bn} = \\frac{E_b}{A}",
        symbols: [
          { symbol: "\\(\\Delta M\\)", meaning: "mass defect, in u" },
          { symbol: "\\(m_p, m_n\\)", meaning: "mass of a proton and of a neutron" },
          { symbol: "\\(M\\)", meaning: "mass of the nucleus" },
          { symbol: "\\(E_{bn}\\)", meaning: "binding energy per nucleon, in MeV" },
        ],
      },
      authoredExample: {
        prompt:
          "Find the binding energy and the binding energy per nucleon of \\({}^{7}_{3}\\text{Li}\\). Atomic mass of \\({}^{7}\\text{Li}\\) = 7.016004 u, \\(m_H\\) = 1.007825 u, \\(m_n\\) = 1.008665 u.",
        steps: [
          "Given: Z = 3, A = 7, so N = 4. The masses are atomic masses, so use \\(m_H\\).",
          "Formula: \\(\\Delta M = 3m_H + 4m_n - M\\).",
          "Substitution: \\(\\Delta M = 3.023475 + 4.034660 - 7.016004 = 0.042131\\) u.",
          "\\(E_b = 0.042131 \\times 931.5 = 39.25\\) MeV.",
          "\\(E_{bn} = \\dfrac{39.25}{7} = 5.61\\) MeV per nucleon.",
          "Answer: binding energy 39.25 MeV, about 5.61 MeV per nucleon.",
        ],
        answer: "39.25 MeV; about 5.61 MeV per nucleon",
      },
      selfCheckExample: {
        prompt: "A nucleus of mass number 58 has a binding energy per nucleon of 8.7 MeV. How much energy separates it completely into its nucleons?",
        steps: ["\\(E_b = A \\times E_{bn} = 58 \\times 8.7 = 504.6\\) MeV."],
        answer: "504.6 MeV",
      },
      practiceSet: [
        { prompt: "What energy, in MeV, is equivalent to a mass of 0.004 u?", answer: "\\(0.004 \\times 931.5 = 3.726\\) MeV" },
        { prompt: "Find the energy equivalent of 5 mg of matter.", answer: "\\(E = 5 \\times 10^{-6} \\times (3 \\times 10^{8})^2 = 4.5 \\times 10^{11}\\) J" },
        { prompt: "How many joules make 1 MeV?", answer: "\\(1.6 \\times 10^{-13}\\) J" },
        { prompt: "When free protons and neutrons join to make a nucleus, is energy given out or taken in?", answer: "Given out: the nucleus is lighter, and the lost mass leaves as energy" },
      ],
      pyqExampleId: "957bd7c5-5681-41b1-86a9-c06caec6cedc",
      traps: [
        {
          title: "Mass left in grams",
          body: "\\(E = mc^2\\) gives joule only with the mass in kilogram. A mass kept in grams makes the answer a thousand times too large.",
        },
        {
          title: "The speed of light not squared",
          body: "Square \\(c\\): \\((3 \\times 10^{8})^2 = 9 \\times 10^{16}\\). Multiplying by \\(3 \\times 10^{8}\\) only is a common slip.",
        },
        {
          title: "Binding energy said to be the mass of the nucleus",
          body: "In an MCQ the options often name the proton, the neutron and the nucleus. Binding energy is the energy of the MASS DEFECT, \\(\\Delta M c^2\\), not of any whole particle.",
        },
        {
          title: "Dividing by Z",
          body: "Binding energy per nucleon is the binding energy divided by A, the number of NUCLEONS, not by the number of protons.",
        },
        {
          title: "No unit at the end",
          body: "A binding energy ends in MeV and a mass defect in u. The bare number loses the last mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpnu-force-curve",
      name: "The nuclear force and the binding energy curve",
      intuition:
        "Protons push each other apart, yet a nucleus holds together, so a stronger pull must act between nucleons. That pull reaches only a few femtometres: each nucleon grips its near neighbours and no more. Plot how firmly each nucleon is held against the size of the nucleus and the graph climbs fast, levels off, and droops slowly for the heaviest nuclei.",
      definition:
        "**Nuclear force** (the strong attraction between nucleons):\n" +
        "- Much stronger than the Coulomb force between protons, and far stronger than gravity.\n" +
        "- Short range: it falls to zero once two nucleons are more than a few femtometres apart.\n" +
        "- Nearly the same between neutron and neutron, proton and neutron, and proton and proton: it does not depend on charge.\n" +
        "- Attractive for separations above about 0.8 fm, strongly repulsive below it. It has no simple formula.\n" +
        "**The graph:** binding energy per nucleon \\(E_{bn}\\) (MeV) on the y-axis, mass number A on the x-axis.\n" +
        "- Low for light nuclei (A below 30) and rising steeply.\n" +
        "- Nearly flat, about 8 MeV, for A from 30 to 170; the peak, about 8.75 MeV, is at A = 56.\n" +
        "- Falling slowly for heavy nuclei, to about 7.6 MeV at A = 238.\n" +
        "**What it tells you:** the flat middle shows the force saturates (each nucleon feels only its neighbours). A heavy nucleus gains binding energy per nucleon by splitting (fission), and light nuclei gain it by joining (fusion), so both give out energy.",
      table: {
        columns: ["Part of the answer", "What to write"],
        rows: [
          { cells: ["Strength", "Much stronger than the Coulomb force, so it beats the repulsion between protons"] },
          { cells: ["Range", "A few femtometres only; this is why the force saturates"] },
          { cells: ["Charge", "About the same for n with n, p with n and p with p"] },
          { cells: ["Very close nucleons", "Repulsive below about 0.8 fm"] },
          {
            cells: ["Graph axes", "Binding energy per nucleon in MeV against mass number A"],
            noteAmber: "Board 2025 asked for the nuclear force and this graph with its explanation.",
          },
          { cells: ["Graph shape", "Steep rise for light nuclei, flat near 8 MeV for A = 30 to 170, peak near A = 56, slow fall after A = 170"] },
          { cells: ["Meaning", "Fission of heavy nuclei and fusion of light nuclei both release energy"] },
        ],
      },
      selfCheckExample: {
        prompt: "A nucleus of mass number 240 splits into two nuclei of mass number 120. Use the binding energy curve to say whether energy is released, and why.",
        steps: [
          "On the curve, a nucleus near A = 120 has a higher binding energy per nucleon than one near A = 240.",
          "So after the split the nucleons are held more firmly, and the extra binding energy comes out.",
        ],
        answer: "Yes, energy is released, because the binding energy per nucleon rises",
      },
      practiceSet: [
        { prompt: "Why is the binding energy per nucleon nearly constant for middle-sized nuclei?", answer: "The nuclear force is short-ranged, so each nucleon is bound only by its near neighbours: the force saturates" },
        { prompt: "Does the nuclear force between two neutrons differ much from that between two protons?", answer: "No. It is nearly the same; it does not depend on charge" },
        { prompt: "Is the nuclear force attractive at every separation?", answer: "No. It is attractive above about 0.8 fm and strongly repulsive below it" },
      ],
      pyqExampleId: "610c8a88-76c0-49af-8c3b-06d824f29d95",
      traps: [
        {
          title: "The peak put at uranium",
          body: "The heaviest nuclei are NOT the most firmly bound. The peak is at middle-sized nuclei near iron; uranium sits on the falling part.",
        },
        {
          title: "Calling the nuclear force long range",
          body: "It acts only over a few femtometres. A long-range force would make the binding energy per nucleon keep growing with A, which the graph does not show.",
        },
        {
          title: "A graph with no labels",
          body: "The diagram carries marks. Label both axes with their units and mark the peak and the flat middle; a bare hump earns little.",
        },
      ],
    },
  ],
};
