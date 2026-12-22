import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_NU_BINDING_NOTE: SubtopicNote = {
  subtopicName: "Mass-Energy and Nuclear Binding Energy",
  title: "Mass Defect, Binding Energy and the Binding Energy Curve",
  oneLineDefinition:
    "A nucleus weighs less than its separate protons and neutrons; this mass defect ΔM, turned into energy by E = mc² with 1 u equal to 931.5 MeV, is the binding energy, and the binding energy per nucleon tells how stable the nucleus is.",
  whyItMatters:
    "3 questions, one from each year. 2024 set a 3-mark numerical: the binding energy and the binding energy per nucleon of a nitrogen nucleus from its mass defect. 2025 asked a one-mark MCQ on what the binding energy per nucleon measures. 2026 (Exam 1) asked for three conclusions from the binding energy per nucleon against mass number curve, for 3 marks. Learn the two formulas with their units and four facts about the curve, each with its number.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapnu-mass-defect",
      name: "Mass defect, binding energy and binding energy per nucleon",
      intuition:
        "Put the protons and neutrons of a nucleus on a balance one by one, then weigh the finished nucleus: it is lighter. That missing mass left as energy when the nucleons came together. To pull the nucleus apart again you must give back exactly that much energy, so it measures how firmly the nucleus is held.",
      definition:
        "- **Mass and energy:** \\(E = mc^2\\). One atomic mass unit is worth \\(931.5\\) MeV, so a mass in u times 931.5 gives energy in MeV.\n" +
        "- **Mass defect:** \\(\\Delta M = [Zm_p + (A - Z)m_n] - M\\), where \\(M\\) is the mass of the nucleus. With ATOMIC masses, use the hydrogen atom's mass \\(m_H\\) in place of \\(m_p\\) so the electrons cancel.\n" +
        "- **Binding energy:** \\(E_b = \\Delta M\\,c^2\\), the energy needed to separate the nucleus into its protons and neutrons.\n" +
        "- **Binding energy per nucleon:** \\(E_{bn} = \\dfrac{E_b}{A}\\), the average energy holding each nucleon.\n" +
        "- **Stability:** the larger \\(E_{bn}\\), the more tightly bound and so the more stable the nucleus. Compare nuclei by \\(E_{bn}\\), not by the total \\(E_b\\).",
      formula: {
        label: "Binding energy and binding energy per nucleon",
        latex: "E_b = \\Delta M \\times 931.5\\ \\text{MeV} \\quad (\\Delta M \\text{ in u}), \\qquad E_{bn} = \\frac{E_b}{A}",
        symbols: [
          { symbol: "\\(\\Delta M\\)", meaning: "mass defect, in atomic mass units" },
          { symbol: "\\(E_b\\)", meaning: "binding energy of the nucleus" },
          { symbol: "\\(A\\)", meaning: "mass number, the number of nucleons" },
          { symbol: "\\(E_{bn}\\)", meaning: "binding energy per nucleon" },
        ],
      },
      authoredExample: {
        prompt:
          "The atomic mass of \\({}^{9}_{4}\\text{Be}\\) is 9.012182 u. Taking \\(m_H = 1.007825\\) u and \\(m_n = 1.008665\\) u, find its mass defect, binding energy and binding energy per nucleon.",
        steps: [
          "Given: \\(Z = 4\\), \\(A = 9\\), so \\(N = 5\\); \\(M = 9.012182\\) u.",
          "Formula: \\(\\Delta M = Zm_H + Nm_n - M\\).",
          "Substitution: \\(\\Delta M = 4(1.007825) + 5(1.008665) - 9.012182 = 4.031300 + 5.043325 - 9.012182 = 0.062443\\) u.",
          "Binding energy: \\(E_b = 0.062443 \\times 931.5 \\approx 58.17\\) MeV.",
          "Per nucleon: \\(E_{bn} = \\dfrac{58.17}{9} \\approx 6.46\\) MeV.",
        ],
        answer: "\\(\\Delta M = 0.062443\\) u, \\(E_b \\approx 58.17\\) MeV, \\(E_{bn} \\approx 6.46\\) MeV",
      },
      selfCheckExample: {
        prompt: "A nucleus of mass number 32 has a mass defect of 0.29170 u. Find its binding energy per nucleon.",
        steps: [
          "\\(E_b = 0.29170 \\times 931.5 \\approx 271.7\\) MeV.",
          "\\(E_{bn} = \\dfrac{271.7}{32} \\approx 8.49\\) MeV.",
        ],
        answer: "About 8.49 MeV per nucleon",
      },
      practiceSet: [
        { prompt: "Define binding energy per nucleon.", answer: "The binding energy of a nucleus divided by its mass number: the average energy needed to remove one nucleon" },
        { prompt: "What energy, in MeV, is equivalent to a mass of 0.5 u?", answer: "\\(0.5 \\times 931.5 = 465.75\\) MeV" },
        { prompt: "Nucleus X has \\(E_{bn} = 8.6\\) MeV and nucleus Y has \\(E_{bn} = 7.9\\) MeV. Which is more stable?", answer: "X, because its nucleons are more tightly bound" },
      ],
      pyqExampleId: "728710b2-f776-4e3b-971a-ba0c26225537",
      traps: [
        {
          title: "Binding energy per nucleon read as a measure of mass",
          body: "It measures STABILITY: how firmly each nucleon is held. The MCQ lists radius, mass and volume beside it; none of those is what the per-nucleon value tells you.",
        },
        {
          title: "Dividing by Z",
          body: "Binding energy per NUCLEON divides by \\(A\\), the number of protons and neutrons, never by the number of protons alone.",
        },
        {
          title: "931.5 used with a mass in kilogram",
          body: "The factor 931.5 MeV belongs to a mass in u. If the mass is in kilogram, use \\(E = mc^2\\) to get joule instead.",
        },
        {
          title: "No unit on the answer",
          body: "A mass defect ends in u and a binding energy in MeV. A bare number in a 3-mark numerical loses the last mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapnu-be-curve",
      name: "The binding energy per nucleon curve and its conclusions",
      intuition:
        "Plot the binding energy per nucleon of every nucleus against its mass number. The curve climbs steeply for light nuclei, flattens near 8 MeV across the middle and sags slowly for the heaviest. Anything that moves nucleons towards the middle of the curve, by splitting a heavy nucleus or joining light ones, makes them more tightly bound and sets energy free.",
      definition:
        "- **The graph:** \\(E_{bn}\\) in MeV on the y-axis, mass number \\(A\\) on the x-axis.\n" +
        "- **Flat middle:** \\(E_{bn}\\) is nearly constant, about 8 MeV, for \\(30 < A < 170\\). This shows that the nuclear force is short-ranged: a nucleon feels only its close neighbours (saturation).\n" +
        "- **Peak:** a maximum of about 8.75 MeV near \\(A = 56\\) (iron), the most tightly bound nuclei.\n" +
        "- **Both ends lower:** \\(E_{bn}\\) is smaller for light nuclei (\\(A < 30\\)) and for heavy nuclei (\\(A > 170\\)); about 7.6 MeV for \\(A = 238\\).\n" +
        "- **Fission:** a heavy nucleus splitting into two middle-mass nuclei raises \\(E_{bn}\\), so energy is released.\n" +
        "- **Fusion:** very light nuclei joining into a heavier one also raise \\(E_{bn}\\), so energy is released. This is the energy source of the sun.",
      table: {
        columns: ["Part of the curve", "What the curve shows", "Conclusion to write"],
        rows: [
          {
            cells: ["Middle, A from 30 to 170", "Nearly constant, about 8 MeV", "The nuclear force is short-ranged and saturates"],
            noteAmber: "Board 2026 (Exam 1) asked for three conclusions from this curve.",
          },
          { cells: ["Near A = 56 (iron)", "The highest value, about 8.75 MeV", "These nuclei are the most stable"] },
          { cells: ["Light nuclei, A below 30", "Lower and rising steeply", "Fusing light nuclei releases energy"] },
          { cells: ["Heavy nuclei, A above 170", "Lower, falling slowly to about 7.6 MeV at A = 238", "Splitting a heavy nucleus (fission) releases energy"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A nucleus of mass number 230 with \\(E_{bn} = 7.65\\) MeV splits into two nuclei of mass number 115, each with \\(E_{bn} = 8.45\\) MeV. Estimate the energy released.",
        steps: [
          "The 230 nucleons each become more tightly bound by \\(8.45 - 7.65 = 0.80\\) MeV.",
          "Energy released \\(\\approx 230 \\times 0.80 = 184\\) MeV.",
        ],
        answer: "About 184 MeV",
      },
      practiceSet: [
        { prompt: "Name the element whose nuclei sit at the peak of the binding energy per nucleon curve.", answer: "Iron, with A = 56" },
        { prompt: "Over which range of mass number is the binding energy per nucleon nearly constant, and at about what value?", answer: "From about A = 30 to A = 170, at about 8 MeV" },
        { prompt: "Why does joining two very light nuclei release energy?", answer: "The heavier nucleus formed has a higher binding energy per nucleon, so the system becomes more tightly bound and the difference is set free" },
      ],
      pyqExampleId: "f44638d0-7b99-4627-bf1c-b2759ff63464",
      traps: [
        {
          title: "The heaviest nuclei taken as the most stable",
          body: "The curve peaks near A = 56, not at the end. Uranium has a large total binding energy but a lower value per nucleon.",
        },
        {
          title: "Constant across the whole curve",
          body: "Only the middle region is nearly flat. Light and heavy nuclei both sit lower, and that is exactly why fusion and fission release energy.",
        },
        {
          title: "Describing the axes instead of drawing conclusions",
          body: "When the question asks for conclusions, each point must say what the curve shows AND what follows from it, with its number (8 MeV, 8.75 MeV at A = 56). A sketch, if you add one, needs both axes labelled.",
        },
      ],
    },
  ],
};
