import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_NU_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Nuclear Energy",
  title: "Nuclear Energy: Fission and Fusion",
  oneLineDefinition:
    "Energy is released when nuclei change into more tightly bound ones: in fission a heavy nucleus such as uranium-235, struck by a neutron, splits into two middle-sized nuclei with about 200 MeV; in fusion light nuclei join into a heavier one, which needs a very high temperature and powers the sun.",
  whyItMatters:
    "2 questions: a 2023 MCQ on where the Bhabha Atomic Research Centre is, and a 2024 written OR asking to explain nuclear fission and fusion with one example of each. For the written answer give a definition, a balanced equation with its energy, and one use for each process.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppnu-fission-fusion",
      name: "Fission and fusion: why both release energy",
      intuition:
        "On the binding energy curve, middle-sized nuclei sit at the top: they are the most tightly bound. So energy comes out from both ends. Break a very heavy nucleus into middle-sized pieces, or push two very light nuclei together, and the nucleons end up more tightly held; the extra binding energy is set free.",
      definition:
        "- **Nuclear fission:** a heavy nucleus splits into two nuclei of intermediate mass. NCERT's example: \\({}^{1}_{0}\\text{n} + {}^{235}_{92}\\text{U} \\rightarrow {}^{236}_{92}\\text{U} \\rightarrow {}^{144}_{56}\\text{Ba} + {}^{89}_{36}\\text{Kr} + 3\\,{}^{1}_{0}\\text{n}\\). About **200 MeV** per fissioning nucleus. The fragments are radioactive.\n" +
        "- Fission is the source of energy in nuclear reactors; uncontrolled fission gives the energy of an atom bomb.\n" +
        "- **Nuclear fusion:** two light nuclei join into a heavier, more tightly bound nucleus. NCERT's examples: \\({}^{1}_{1}\\text{H} + {}^{1}_{1}\\text{H} \\rightarrow {}^{2}_{1}\\text{H} + e^{+} + \\nu + 0.42\\) MeV, and \\({}^{2}_{1}\\text{H} + {}^{2}_{1}\\text{H} \\rightarrow {}^{3}_{2}\\text{He} + \\text{n} + 3.27\\) MeV.\n" +
        "- Fusing nuclei must overcome their Coulomb repulsion (about 400 keV for two protons), so fusion needs a very high temperature: **thermonuclear fusion**. It is the source of energy of the sun and the stars.\n" +
        "- In a nuclear equation the protons and the neutrons are each conserved: the mass numbers and the atomic numbers add up the same on both sides.",
      formula: {
        label: "Energy from a change in binding energy",
        latex: "Q \\approx A\\,\\left(E_{bn,\\ \\text{products}} - E_{bn,\\ \\text{reactants}}\\right)",
        symbols: [
          { symbol: "\\(Q\\)", meaning: "energy released" },
          { symbol: "\\(A\\)", meaning: "total number of nucleons taking part" },
          { symbol: "\\(E_{bn}\\)", meaning: "binding energy per nucleon" },
        ],
      },
      authoredExample: {
        prompt:
          "A nucleus of mass number 200, with binding energy per nucleon 7.8 MeV, splits into two nuclei of mass number 100, each with binding energy per nucleon 8.6 MeV. Estimate the energy released.",
        steps: [
          "Given: A = 200; \\(E_{bn}\\) rises from 7.8 MeV to 8.6 MeV.",
          "Gain per nucleon \\(= 8.6 - 7.8 = 0.8\\) MeV.",
          "Formula: \\(Q \\approx A \\times\\) gain per nucleon \\(= 200 \\times 0.8\\).",
          "Answer: about 160 MeV released, as heat in the end.",
        ],
        answer: "About 160 MeV",
      },
      selfCheckExample: {
        prompt: "Find x in \\({}^{1}_{0}\\text{n} + {}^{235}_{92}\\text{U} \\rightarrow {}^{140}_{54}\\text{Xe} + {}^{94}_{38}\\text{Sr} + x\\,{}^{1}_{0}\\text{n}\\).",
        steps: [
          "Mass numbers: \\(1 + 235 = 140 + 94 + x\\), so \\(x = 2\\).",
          "Atomic numbers check: \\(92 = 54 + 38\\).",
        ],
        answer: "x = 2",
      },
      practiceSet: [
        { prompt: "Which process gives the energy of an atom bomb?", answer: "Uncontrolled nuclear fission" },
        { prompt: "What is the temperature of the interior of the sun?", answer: "About \\(1.5 \\times 10^{7}\\) K" },
        { prompt: "In the sun, four hydrogen nuclei end up as one helium nucleus. About how much energy is released?", answer: "About 26.7 MeV" },
        { prompt: "Why must light nuclei be very hot before they can fuse?", answer: "Both are positive and repel; only fast-moving nuclei can come close enough for the short-range nuclear force to act" },
      ],
      pyqExampleId: "affa8ede-b018-44ac-abe4-871720f1456c",
      traps: [
        {
          title: "Fission inside the sun",
          body: "The sun runs on FUSION of hydrogen into helium. Fission is what runs a nuclear reactor.",
        },
        {
          title: "200 MeV per nucleon",
          body: "About 200 MeV is released per FISSIONING NUCLEUS. The gain per nucleon is under 1 MeV.",
        },
        {
          title: "An unbalanced example",
          body: "Check your equation before you move on: the mass numbers on the two sides must add up the same, and so must the atomic numbers. Count the neutrons that come out.",
        },
        {
          title: "One process explained, the other only named",
          body: "When both fission and fusion are asked, each needs its own definition and its own example. An answer that explains one and only names the other loses half the marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppnu-energy-facts",
      name: "Facts about nuclear energy to recall",
      intuition:
        "One-mark questions on this page ask a single fact: how much energy, how hot, which process, or where. Learn them as a short list.",
      definition:
        "- The energies of chemical reactions, such as burning coal, are of the order of electron volts; a nuclear reaction releases energy of the order of MeV.\n" +
        "- In controlled fusion the fuel is heated to about \\(10^{8}\\) K and becomes a plasma, a mixture of positive ions and electrons; no container can stand that heat, so the plasma must be confined. Several countries, India among them, are developing such techniques.\n" +
        "- **Not in the present NCERT book:** the Bhabha Atomic Research Centre (BARC), India's main nuclear research centre, is at Trombay, Mumbai. The 2023 paper asked it; give it a minute, not an hour.",
      table: {
        columns: ["Fact", "What to write"],
        rows: [
          { cells: ["Energy from fission of 1 kg of uranium", "About 10¹⁴ J"] },
          { cells: ["Energy from burning 1 kg of coal", "About 10⁷ J"] },
          { cells: ["Energy per fission of uranium-235", "About 200 MeV"] },
          { cells: ["Nuclear reactor", "Works on controlled nuclear fission"] },
          { cells: ["Fuel of the sun", "Hydrogen in its core, burned into helium by fusion"] },
          {
            cells: ["Bhabha Atomic Research Centre", "Trombay, Mumbai"],
            noteAmber: "Board 2023 asked where BARC is, as an MCQ. The present NCERT book does not name it.",
          },
        ],
      },
      practiceSet: [
        { prompt: "In what state is the fuel of a fusion reactor heated to about \\(10^{8}\\) K?", answer: "Plasma, a mixture of positive ions and electrons" },
        { prompt: "On what does a nuclear reactor work?", answer: "Controlled nuclear fission" },
        { prompt: "What is burned in the core of the sun, and into what?", answer: "Hydrogen, into helium, by nuclear fusion" },
      ],
      pyqExampleId: "5a731811-48c5-4481-adf9-8f4a2b1d7941",
      traps: [
        {
          title: "BARC in New Delhi",
          body: "New Delhi is the capital, which is why a hurried student picks it. BARC is at Trombay in Mumbai.",
        },
        {
          title: "Chemical and nuclear energy of the same order",
          body: "Per kilogram, fission of uranium gives about 10⁷ times the energy of burning coal: 10¹⁴ J against 10⁷ J.",
        },
      ],
    },
  ],
};
