import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_SE_BANDS_NOTE: SubtopicNote = {
  subtopicName: "Classification of Metals, Conductors and Semiconductors",
  title: "Metals, Semiconductors and Insulators: Energy Bands",
  oneLineDefinition:
    "Solids are sorted by the energy gap Eg between the filled valence band and the conduction band above it: no gap in a metal, a small gap (under 3 eV) in a semiconductor such as Si (1.1 eV) or Ge (0.7 eV), and a gap over 3 eV in an insulator such as diamond (5.4 eV).",
  whyItMatters:
    "6 questions, at least one in every year from 2023 to 2026. The objective parts asked the energy gap of germanium (2023 MCQ, 0.72 eV), the name of the band above the valence band (2024 blank), whether silicon and germanium are compound semiconductors (2024 true or false) and whether heating lowers a semiconductor's conductance (2026 true or false). Both written questions came in 2025: why carbon is an insulator while silicon and germanium are semiconductors, and why a semiconductor passes current only when it is warmer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mppse-gap",
      name: "Valence band, conduction band and the energy gap",
      intuition:
        "Think of two floors in a building. The lower floor (valence band) is packed full of electrons, so nobody can move about. The upper floor (conduction band) is empty and roomy. An electron conducts only if it can climb to the upper floor, and the height of the staircase is the energy gap. No staircase at all: a metal. A short one that heat can climb: a semiconductor. A tall one: an insulator.",
      definition:
        "- **Valence band:** the lower band, made of closely spaced energy states that are completely filled.\n" +
        "- **Conduction band:** the band just above the valence band. An electron that reaches it is free to move and carry current.\n" +
        "- **Energy gap (forbidden gap) \\(E_g\\):** the energy between the top of the valence band and the bottom of the conduction band. No electron can sit inside it.\n" +
        "- **Metal:** the conduction band is partly filled, or the two bands overlap, so there is no gap and many electrons conduct.\n" +
        "- **Insulator:** \\(E_g > 3\\) eV. Heat at room temperature cannot lift electrons across, so it does not conduct.\n" +
        "- **Semiconductor:** \\(E_g < 3\\) eV. At room temperature some electrons cross, so it conducts a little.\n" +
        "- **C, Si and Ge** all have four valence electrons and the same lattice, but their gaps are 5.4 eV, 1.1 eV and 0.7 eV. The bonding electrons of C are in its second shell, close to the nucleus and held tightly; those of Si and Ge are in the third and fourth shells and held less tightly. So C (diamond) is an insulator, while Si and Ge are semiconductors. Tin, also in group IV, has a gap of 0 eV and is a metal.\n" +
        "- **Elemental semiconductors:** Si and Ge. **Compound semiconductors:** CdS, GaAs, CdSe, InP.",
      table: {
        columns: ["Kind of solid", "Energy gap Eg", "Electrons in the conduction band at room temperature", "Example from the book"],
        rows: [
          {
            cells: ["Metal", "No gap: bands overlap or the conduction band is partly filled", "A very large number", "Tin (gap 0 eV)"],
          },
          {
            cells: ["Semiconductor", "Small, under 3 eV", "A few, crossed over by heat", "Si (1.1 eV), Ge (about 0.7 eV)"],
            noteAmber: "Board 2023 asked the gap of germanium: 0.72 eV. 2025 asked why Si and Ge are semiconductors when C is not.",
          },
          {
            cells: ["Insulator", "Large, over 3 eV", "Practically none", "Diamond, C (5.4 eV)"],
          },
        ],
      },
      practiceSet: [
        { prompt: "What is the energy gap of silicon, in eV?", answer: "About 1.1 eV" },
        { prompt: "Name the band that lies just above the valence band.", answer: "The conduction band" },
        { prompt: "Is gallium arsenide an elemental or a compound semiconductor?", answer: "A compound semiconductor" },
        { prompt: "Tin is in the same group as silicon. Why is tin a metal?", answer: "Its energy gap is 0 eV, so electrons conduct freely" },
      ],
      pyqExampleId: "2a19606e-bc7e-4773-b39f-06a9bf3b4daf",
      traps: [
        {
          title: "Silicon and germanium called compound semiconductors",
          body: "Si and Ge are ELEMENTAL semiconductors: each is one element. Compound semiconductors are made of two or more elements, such as GaAs and CdS. A true or false part on this is false.",
        },
        {
          title: "Picking 1.1 eV for germanium",
          body: "1.1 eV is silicon's gap. Germanium's gap is smaller, about 0.7 eV (0.72 eV). In an MCQ the two values sit side by side, so match each to its element.",
        },
        {
          title: "Saying the lattice makes carbon an insulator",
          body: "C, Si and Ge have the SAME lattice. The difference is the size of the energy gap: large for carbon, small for silicon and germanium. An answer that blames the structure loses the mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppse-heat",
      name: "Why a semiconductor conducts better when hot",
      intuition:
        "In a metal the free electrons are already there, and heating only makes the atoms jiggle more and get in their way. In a semiconductor there are hardly any free carriers to start with. Heat is what makes them, by breaking bonds. So warming helps a semiconductor and hinders a metal.",
      definition:
        "- At \\(T = 0\\) K every covalent bond in pure Si or Ge is whole, no electron is in the conduction band, and the crystal behaves as an **insulator**.\n" +
        "- As the temperature rises, thermal energy breaks some bonds. Each broken bond sends one electron into the conduction band and leaves one **hole** in the valence band.\n" +
        "- More carriers means more current: the **conductivity of a semiconductor increases** (its resistance falls) as it is heated.\n" +
        "- A metal does the opposite: its resistance rises with temperature, because it already has its free electrons.\n" +
        "- A full written answer names the small energy gap, says that heat lifts electrons across it, and says that the electrons and holes so made carry the current.",
      authoredExample: {
        prompt: "A copper wire and a pure silicon rod are both warmed from 300 K to 350 K. State how the resistance of each changes, with the reason.",
        steps: [
          "Copper is a metal. It already has a very large number of free electrons; heating makes its atoms vibrate more, the electrons collide more often, so its resistance increases.",
          "Silicon is a semiconductor with a small gap (1.1 eV). Heating breaks more covalent bonds and lifts more electrons into the conduction band, leaving as many holes behind.",
          "The extra electrons and holes carry current, so the resistance of silicon decreases.",
        ],
        answer: "Copper: resistance rises. Silicon: resistance falls, because heat creates more electron-hole pairs.",
      },
      selfCheckExample: {
        prompt: "How does pure germanium behave at a temperature of 0 K, and why?",
        steps: [
          "At 0 K no bond is broken, so there is no electron in the conduction band and no hole in the valence band.",
          "With no free carriers it cannot conduct.",
        ],
        answer: "As an insulator",
      },
      practiceSet: [
        { prompt: "When a semiconductor is heated, what happens to the number of holes in it?", answer: "It increases" },
        { prompt: "Does the resistance of a metal rise or fall when it is heated?", answer: "It rises" },
        { prompt: "What does a broken covalent bond in pure silicon produce?", answer: "One free electron and one hole" },
      ],
      pyqExampleId: "d12e2757-3ff4-4b1c-af88-3f48ae19570d",
      traps: [
        {
          title: "Treating a semiconductor like a metal",
          body: "Heating a metal raises its resistance, but heating a semiconductor LOWERS it, so its conductance goes up. A true or false part that says a semiconductor's conductance falls on heating is false.",
        },
        {
          title: "Leaving out the energy gap",
          body: "\"Heat gives energy\" alone is half an answer. Say that the gap is small, that heat lifts electrons across it into the conduction band, and that holes are left behind.",
        },
      ],
    },
  ],
};
