import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_SE_BANDS_NOTE: SubtopicNote = {
  subtopicName: "Classification of Metals, Conductors and Semiconductors",
  title: "Conductors, Semiconductors and Insulators by Energy Gap",
  oneLineDefinition:
    "A solid is a metal when its valence and conduction bands overlap or the conduction band is part filled, a semiconductor when the energy gap Eg between them is small (silicon about 1.1 eV, germanium about 0.7 eV), and an insulator when Eg is more than 3 eV.",
  whyItMatters:
    "3 questions, one in each year from 2024 to 2026, all one-mark Part A items. The 2024 paper asked a fill in the blank (the gap of an insulator is greater than 3 eV), the 2025 paper an MCQ on the energy gap of silicon, and the 2026 Exam 1 paper an MCQ on which pair is elemental semiconductors.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kapse-gap",
      name: "Energy bands and the size of the energy gap",
      intuition:
        "Picture electrons as people in a two-storey hall. The ground floor (valence band) is so crowded that nobody can move. The upper floor (conduction band) is open space where anyone can walk about and so carry current. What decides the solid is the climb between the floors. No climb at all: a metal. A short climb that room heat can manage: a semiconductor. A climb too tall for heat: an insulator.",
      definition:
        "- **Energy band:** in a crystal, the energy levels of the atoms spread out into a band of very closely spaced levels.\n" +
        "- **Valence band:** the band holding the valence electrons. At 0 K it is completely filled.\n" +
        "- **Conduction band:** the next band up. An electron that reaches it is free to move and carry current.\n" +
        "- **Energy gap (forbidden gap) \\(E_g\\):** the gap between the top of the valence band and the bottom of the conduction band. No electron state lies in it.\n" +
        "- **Metal:** the conduction band is partly filled, or it overlaps the valence band. There is no gap, so a large number of electrons conduct.\n" +
        "- **Insulator:** \\(E_g > 3\\) eV. Heat cannot lift electrons across, so there are no electrons in the conduction band.\n" +
        "- **Semiconductor:** \\(E_g < 3\\) eV. At room temperature some electrons gain enough heat energy to cross, so it conducts a little.\n" +
        "- Carbon (diamond), silicon and germanium have the same crystal structure, but their gaps are 5.4 eV, 1.1 eV and 0.7 eV. So diamond is an insulator while Si and Ge are semiconductors.",
      table: {
        columns: ["Kind of solid", "Band picture", "Energy gap Eg", "Example from the book"],
        rows: [
          {
            cells: ["Metal", "Conduction band part filled, or the bands overlap", "No gap", "Tin, a group 14 element with a gap of 0 eV"],
          },
          {
            cells: ["Semiconductor", "A small gap that heat can bridge", "Less than 3 eV", "Silicon (about 1.1 eV), germanium (about 0.7 eV)"],
            noteAmber: "Board 2025 asked the energy gap of silicon as an MCQ.",
          },
          {
            cells: ["Insulator", "A wide gap, empty conduction band", "More than 3 eV", "Diamond (5.4 eV)"],
            pyqExampleId: "953d026d-9a73-4bc2-a276-df87f2c6a6f6",
            noteAmber: "Board 2024 asked this as a fill in the blank: the gap of an insulator is greater than 3 eV.",
          },
        ],
      },
      practiceSet: [
        { prompt: "What is the energy gap of germanium, in eV?", answer: "About 0.7 eV" },
        { prompt: "A crystal has an energy gap of 4.2 eV. Is it a metal, a semiconductor or an insulator?", answer: "An insulator" },
        { prompt: "In which kind of solid do the valence band and the conduction band overlap?", answer: "A metal" },
        { prompt: "What is the name of the band that holds the valence electrons?", answer: "The valence band" },
      ],
      pyqExampleId: "953d026d-9a73-4bc2-a276-df87f2c6a6f6",
      traps: [
        {
          title: "Mixing up the gaps of silicon and germanium",
          body: "Silicon has the larger gap, about 1.1 eV; germanium has the smaller one, about 0.7 eV. An MCQ often prints both values as options, so tie each value to its element.",
        },
        {
          title: "Writing \"energy band\" where the gap is meant",
          body: "A band is a range of allowed levels; the gap is the forbidden energy between two bands. When a question says the \"value of the energy band\" of an insulator, it means the energy gap, and the right word in the blank compares its size.",
        },
        {
          title: "Blaming the crystal structure for diamond being an insulator",
          body: "C, Si and Ge have the same structure. The difference is the size of the energy gap: 5.4 eV for diamond, far smaller for Si and Ge. An answer that points at the structure misses the reason.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapse-kinds",
      name: "Resistivity classes and elemental and compound semiconductors",
      intuition:
        "Before bands, the first sort is a simple one: how strongly does the solid resist current? Metals barely resist, insulators resist enormously, and semiconductors sit in the middle. Among the semiconductors, some are a single element and some are made of two or more elements joined together.",
      definition:
        "- **By resistivity \\(\\rho\\)** (the values show the order of size only):\n" +
        "- Metals: very low resistivity, \\(\\rho \\sim 10^{-2}\\) to \\(10^{-8}\\ \\Omega\\,\\text{m}\\).\n" +
        "- Semiconductors: in between, \\(\\rho \\sim 10^{-5}\\) to \\(10^{6}\\ \\Omega\\,\\text{m}\\).\n" +
        "- Insulators: very high resistivity, \\(\\rho \\sim 10^{11}\\) to \\(10^{19}\\ \\Omega\\,\\text{m}\\).\n" +
        "- **Elemental semiconductors:** a single element, silicon (Si) and germanium (Ge), both of group 14 with four valence electrons.\n" +
        "- **Compound semiconductors:** made of two or more elements. Inorganic ones are CdS, GaAs, CdSe and InP; organic ones include anthracene and doped phthalocyanines; organic polymers include polypyrrole, polyaniline and polythiophene.\n" +
        "- Most devices today are made of Si or Ge or of inorganic compound semiconductors.",
      table: {
        columns: ["Group", "What it is made of", "Examples from the book"],
        rows: [
          {
            cells: ["Elemental semiconductor", "One element of group 14", "Silicon and germanium"],
            noteAmber: "Board 2026 (Exam 1) asked which pair is elemental: silicon and germanium.",
          },
          { cells: ["Inorganic compound semiconductor", "Two elements combined", "CdS, GaAs, CdSe, InP"] },
          { cells: ["Organic semiconductor", "Organic molecules", "Anthracene, doped phthalocyanines"] },
          { cells: ["Organic polymer semiconductor", "Long chain polymers", "Polypyrrole, polyaniline, polythiophene"] },
        ],
      },
      practiceSet: [
        { prompt: "Is cadmium sulphide an elemental or a compound semiconductor?", answer: "A compound semiconductor" },
        { prompt: "Which class of solid has resistivity of the order of 10 to the power 15 ohm metre?", answer: "An insulator" },
        { prompt: "Name one organic polymer that behaves as a semiconductor.", answer: "Polyaniline (or polypyrrole, or polythiophene)" },
      ],
      pyqExampleId: "da11aa76-9559-474f-ad22-df3e1815da2b",
      traps: [
        {
          title: "Picking a metal as a semiconductor partner",
          body: "Aluminium is a metal, not a semiconductor, so any option pairing silicon with aluminium is wrong. Only Si and Ge are the elemental semiconductors.",
        },
        {
          title: "Calling cadmium or gallium an elemental semiconductor",
          body: "Cadmium and gallium appear only inside compounds such as CdS and GaAs. On its own neither is a semiconductor, so an option naming one of them as an elemental semiconductor is wrong.",
        },
      ],
    },
  ],
};
