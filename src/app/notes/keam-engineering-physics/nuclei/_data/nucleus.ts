import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_NU_NUCLEUS_NOTE: SubtopicNote = {
  subtopicName: "Nucleus and Binding Energy",
  title: "Nucleus and Binding Energy",
  oneLineDefinition:
    "Neutron number, size and density of nuclei, and mass turned into energy.",
  whyItMatters:
    "14 questions: 6 from KEAM Pharmacy and 8 from KEAM Engineering (5 from 2024). Mass number minus atomic number gives the neutrons.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepnu-size",
      name: "Isotones, nuclear size and density",
      intuition:
        "Nucleons are packed side by side like balls. So the volume grows with their number, and the density is the same for all nuclei.",
      definition:
        "- Isotopes: same \\(Z\\). Isobars: same \\(A\\). Isotones: same \\(N=A-Z\\).\n" +
        "- \\(R=R_0A^{1/3}\\), with \\(R_0\\approx1.2\\times10^{-15}\\) m. A nucleus is about \\(10^{-15}\\) m, an atom about \\(10^{-10}\\) m.\n" +
        "- Volume \\(\\propto A\\), so the density (about \\(2.3\\times10^{17}\\ kg\\,m^{-3}\\)) does not depend on \\(A\\).",
      formula: {
        label: "Nuclear radius",
        latex: "R=R_0A^{1/3}",
      },
      authoredExample: {
        prompt: "Are \\(^{39}_{19}K\\) and \\(^{40}_{20}Ca\\) isotones?",
        steps: [
          "\\(39-19=20\\) and \\(40-20=20\\).",
        ],
        answer: "Yes, both have 20 neutrons.",
      },
      selfCheckExample: {
        prompt: "Find the ratio of the radii of nuclei with mass numbers 27 and 125.",
        steps: [
          "\\(27^{1/3}:125^{1/3}\\).",
        ],
        answer: "\\(3:5\\)",
      },
      practiceSet: [
        { prompt: "Mass numbers 1:8: ratio of the densities?", answer: "\\(1:1\\)" },
        { prompt: "Mass numbers 1:8: ratio of the radii?", answer: "\\(1:2\\)" },
        { prompt: "Neutrons in uranium 238 (Z = 92)?", answer: "146" },
        { prompt: "Same A, different Z: name?", answer: "isobars" },
      ],
      pyqExampleId: "10f2ed81-4828-493a-9ce7-8587c1e83ebc",
      traps: [
        {
          title: "Density has no A",
          body: "Both mass and volume are proportional to \\(A\\). The options \\(2:3\\) and \\(3:2\\) come from using only one of them.",
        },
        {
          title: "Which number is above",
          body: "The upper number is the mass number, the lower is the atomic number. Isotones have neither of them equal.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepnu-binding",
      name: "Mass defect and binding energy",
      intuition:
        "A nucleus weighs less than its parts. The missing mass left as energy when the nucleus was formed, and it must be returned to break it.",
      definition:
        "- \\(E=mc^2\\), and 1 u \\(=931.5\\) MeV.\n" +
        "- \\(\\Delta m=Zm_p+(A-Z)m_n-M\\), and \\(BE=\\Delta m\\times931.5\\) MeV.\n" +
        "- Binding energy per nucleon is about 8 MeV and nearly constant for middle nuclei, with its peak near iron.\n" +
        "- Reason: the nuclear force has a short range, so each nucleon holds only its neighbours. With at most \\(p\\) neighbours the energy per nucleon is \\(pk\\).\n" +
        "- The mass of a nucleus expected from its parts is \\(Zm_p+(A-Z)m_n\\). The real mass is smaller.",
      visualizationSlug: "jee-binding-energy-curve",
      formula: {
        label: "Binding energy",
        latex: "BE=\\left[Zm_p+(A-Z)m_n-M\\right]c^2",
      },
      authoredExample: {
        prompt: "Find the binding energy of the deuteron: \\(m_p=1.0073\\) u, \\(m_n=1.0087\\) u, \\(M=2.0136\\) u.",
        steps: [
          "\\(\\Delta m=2.0160-2.0136=0.0024\\) u.",
          "\\(0.0024\\times931.5\\).",
        ],
        answer: "About 2.2 MeV",
      },
      selfCheckExample: {
        prompt: "Find the energy in 2 mg of matter.",
        steps: [
          "\\(2\\times10^{-6}\\times9\\times10^{16}\\).",
        ],
        answer: "\\(1.8\\times10^{11}\\) J",
      },
      practiceSet: [
        { prompt: "1 u in MeV?", answer: "931.5" },
        { prompt: "Element near the peak of the curve?", answer: "iron" },
        { prompt: "Total binding energy 160 MeV, A = 20: per nucleon?", answer: "8 MeV" },
        { prompt: "Mass of a nucleus compared with its nucleons?", answer: "smaller" },
      ],
      pyqExampleId: "c9b745be-b0e5-47cd-9417-1801f06a1c3f",
      traps: [
        {
          title: "Two protons and two neutrons",
          body: "Count each kind. Leaving out one nucleon gives an impossible mass defect.",
        },
        {
          title: "Decimal place",
          body: "28.4 and 2.84 MeV are both printed. For four nucleons at about 7 MeV each, 28 is the sensible value.",
        },
        {
          title: "Gram to kilogram",
          body: "\\(c^2\\) needs the mass in kg. A gram is \\(10^{-3}\\) kg.",
        },
      ],
    },
  ],
};
