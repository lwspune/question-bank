import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_SC_MATERIALS_NOTE: SubtopicNote = {
  subtopicName: "Energy Bands and Doping",
  title: "Energy Bands and Doping",
  oneLineDefinition:
    "What separates metals, semiconductors and insulators, and how doping changes silicon.",
  whyItMatters:
    "6 questions, 2 from 2022 and 2 from 2025, all EASY. Learn a few values by heart.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpsc-bands",
      name: "Bands and resistivity",
      intuition:
        "Electrons in a solid live in bands, like people on two floors. If the floors overlap, everybody can walk about: a metal. If there is a small step, a few get up: a semiconductor. If the step is high, nobody does.",
      definition:
        "- Metal: bands overlap, \\(\\rho\\) from \\(10^{-2}\\) to \\(10^{-8}\\ \\Omega\\,m\\).\n" +
        "- Semiconductor: gap below 3 eV, \\(\\rho\\) from \\(10^{-5}\\) to \\(10^6\\ \\Omega\\,m\\).\n" +
        "- Insulator: gap above 3 eV, \\(\\rho\\) from \\(10^{11}\\) to \\(10^{19}\\ \\Omega\\,m\\).\n" +
        "- Gaps: Ge 0.7 eV, Si 1.1 eV, diamond 5.4 eV.\n" +
        "- \\(\\sigma=\\dfrac1\\rho\\), so its powers have the other sign.",
      formula: {
        label: "Conductivity",
        latex: "\\sigma=\\dfrac1\\rho",
      },
      authoredExample: {
        prompt: "A solid has \\(\\rho=2\\times10^{-4}\\ \\Omega\\,m\\) and a gap of 1.4 eV. Find \\(\\sigma\\) and the kind of solid.",
        steps: [
          "\\(\\dfrac1{2\\times10^{-4}}\\).",
          "The gap is below 3 eV.",
        ],
        answer: "\\(5000\\ S\\,m^{-1}\\), a semiconductor",
      },
      selfCheckExample: {
        prompt: "Which conducts better at room temperature, pure Ge or pure Si?",
        steps: [
          "Ge has the smaller gap.",
        ],
        answer: "Germanium",
      },
      practiceSet: [
        { prompt: "Gap of silicon?", answer: "1.1 eV" },
        { prompt: "Pure semiconductor at 0 K behaves like?", answer: "An insulator" },
        { prompt: "Gap of a metal?", answer: "None (overlap)" },
        { prompt: "Heated semiconductor: conductivity?", answer: "Rises" },
      ],
      pyqExampleId: "8f481bc8-44f3-46b6-a858-4220ef9fa0cd",
      traps: [
        {
          title: "Check the pair",
          body: "\\(\\rho\\) and \\(\\sigma\\) must be inverse: \\(10^{-2}\\) to \\(10^{-8}\\) goes with \\(10^2\\) to \\(10^8\\). The pair with \\(10^5-10^{-6}\\) fails this test.",
        },
        {
          title: "Ohm centimetre",
          body: "The 2022 question uses \\(\\Omega\\)-cm, not \\(\\Omega\\,m\\). Even so, only one range lies in the middle, between metals and insulators.",
        },
        {
          title: "Point in the wrong place",
          body: "0.071 eV was printed beside 0.71 eV. The gap of germanium is a little below that of silicon.",
        },
        {
          title: "Carbon is not a metal here",
          body: "Diamond, silicon and germanium have a gap. Only copper has overlapping bands.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpsc-doping",
      name: "n-type and p-type",
      intuition:
        "Silicon has four bonds. An atom with five outer electrons has one to spare, and it moves easily. An atom with three leaves a hole, an empty seat that others can fill.",
      definition:
        "- n-type: group 15 (P, As, Sb), donors. Electrons are the majority.\n" +
        "- p-type: group 13 (B, Al, In, Ga), acceptors. Holes are the majority.\n" +
        "- Donor level: just below the conduction band. Acceptor level: just above the valence band.\n" +
        "- \\(n_en_h=n_i^2\\).\n" +
        "- Both types are electrically neutral.",
      formula: {
        label: "Mass action",
        latex: "n_e\\,n_h=n_i^2",
      },
      authoredExample: {
        prompt: "Silicon with \\(n_i=1.5\\times10^{16}\\ m^{-3}\\) gets \\(5\\times10^{22}\\) donors per \\(m^3\\). Find the number of holes.",
        steps: [
          "\\(\\dfrac{2.25\\times10^{32}}{5\\times10^{22}}\\).",
        ],
        answer: "\\(4.5\\times10^9\\ m^{-3}\\)",
      },
      selfCheckExample: {
        prompt: "Germanium is doped with antimony. Which type is it?",
        steps: [
          "Antimony has 5 outer electrons.",
        ],
        answer: "n-type",
      },
      practiceSet: [
        { prompt: "Charge of a p-type crystal?", answer: "Zero" },
        { prompt: "Boron in silicon gives?", answer: "p-type" },
        { prompt: "Minority carriers in n-type?", answer: "Holes" },
        { prompt: "Pure semiconductor: nₑ compared with nₕ?", answer: "Equal" },
      ],
      pyqExampleId: "78339684-0138-4450-958f-32f12fa5e70e",
      traps: [
        {
          title: "Order of the pair",
          body: "The question asks for n-type first and p-type second. So phosphorus first, indium second. Arsenic and phosphorus both give n-type.",
        },
        {
          title: "Donor high, acceptor low",
          body: "The donor level is near the conduction band. \"Above the top of the valence band\" describes the acceptor.",
        },
      ],
    },
  ],
};
