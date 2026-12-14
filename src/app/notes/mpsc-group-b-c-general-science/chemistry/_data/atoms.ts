import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_CH_ATOMS_NOTE: SubtopicNote = {
  subtopicName: "Atoms and the Periodic Table",
  title: "Atoms and the Periodic Table",
  oneLineDefinition:
    "Who found the atom and its parts, atomic and mass numbers, isobars and isotopes, shells and quantum numbers, and how the periodic table is arranged into blocks.",
  whyItMatters:
    "Sixteen questions in the bank, six of them on counting protons, neutrons or electrons. One rule covers most of those: protons give the atomic number, protons plus neutrons the mass number.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgchat-discoveries",
      name: "The atom and the people who found it",
      intuition:
        "The model of the atom grew one discovery at a time: Dalton's solid atom, Thomson's electron, Rutherford's nucleus, Bohr's fixed orbits.",
      definition:
        "- **John Dalton**, an English school teacher, proposed the **atomic theory in 1808**.\n" +
        "- **J.J. Thomson** discovered the **electron** (1897); **Goldstein** the positive rays; **Chadwick** the **neutron**; **Rutherford** the nucleus.\n" +
        "- In **Bohr's model** the angular momentum is a whole multiple of \\(\\frac{h}{2\\pi}\\): \\(mvr = n\\frac{h}{2\\pi}\\).\n" +
        "- A moving body has a **de Broglie wavelength** \\(\\lambda = \\frac{h}{mv}\\), with the mass in kg.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["English school teacher, atomic theory, 1808", "John Dalton"], pyqExampleId: "0dfea946-521b-48ca-85f3-915ef457035a" },
          { cells: ["Discoverer of the electron", "J.J. Thomson"], pyqExampleId: "146a7f31-de3e-4fc9-8708-7ff7c0e2baf1" },
          { cells: ["Model where \\(mvr\\) is a multiple of \\(\\frac{h}{2\\pi}\\)", "Bohr's"], pyqExampleId: "519deda2-d137-4ccc-a565-5b0a2136482c" },
          { cells: ["Wavelength of a 257 g ball at 257 m/s", "\\(10^{-35}\\) m"], pyqExampleId: "297a08e8-6bf1-4c5d-8112-b34f81c910f3" },
        ],
      },
      pyqExampleId: "146a7f31-de3e-4fc9-8708-7ff7c0e2baf1",
      selfCheckExample: {
        prompt: "Who discovered the neutron?",
        steps: ["Thomson found the electron and Rutherford the nucleus.", "The neutral particle came last, found by Chadwick in 1932."],
        answer: "James Chadwick.",
      },
      practiceSet: [
        { prompt: "Who proposed the atomic theory in 1808?", answer: "John Dalton" },
        { prompt: "In whose model is angular momentum quantised?", answer: "Bohr's" },
      ],
      traps: [
        {
          title: "Thomson, not Chadwick",
          body: "**Chadwick** found the neutron and **Goldstein** the positive rays. The electron is **Thomson's**.",
        },
        {
          title: "Grams to kilograms first",
          body: "In \\(\\lambda = \\frac{h}{mv}\\) the mass must be in **kg**: 257 g is 0.257 kg. Leaving it in grams gives an answer a thousand times too small.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgchat-counting",
      name: "Counting protons, neutrons and electrons",
      intuition:
        "The atomic number counts protons, the mass number counts protons and neutrons, and electrons fill shells from the inside out.",
      definition:
        "- **Atomic number** = number of **protons**. **Mass number** = protons + neutrons, so **neutrons = mass number − atomic number**.\n" +
        "- **Isobars** (आयसोबार) have the **same mass number**; isotopes have the same atomic number.\n" +
        "- The most abundant isotope of carbon is **carbon-12**.\n" +
        "- A shell holds at most \\(2n^2\\) electrons: 2, 8, **18**, 32.\n" +
        "- \\(n = 2, l = 0\\) is the **2s** orbital; an atom whose only valence electron is \\(2s^1\\) is **lithium**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Atomic number is", "Number of protons"], pyqExampleId: "f3b529f2-947a-4b14-90fd-3ea88e290651" },
          { cells: ["Isobars have the same", "Sum of protons and neutrons"], pyqExampleId: "f6956fdd-1664-45bb-8529-ac2450f1041c" },
          { cells: ["Mass number of the most abundant carbon isotope", "12"], pyqExampleId: "dcf94be1-373c-4d28-b5e4-da94992a9d41" },
          { cells: ["Neutrons in uranium-238 (atomic number 92)", "238 − 92 = 146"], pyqExampleId: "8da60836-13da-40b8-b929-9fb2bb72096b" },
          { cells: ["Most electrons in the third shell", "18"], pyqExampleId: "9d81b692-913f-4b39-9c05-c323c8c03418" },
          { cells: ["Only valence electron \\(n = 2, l = 0\\)", "Lithium"], pyqExampleId: "ea7ff33c-e5b8-4308-a0d6-0d5649d1b0b7" },
        ],
      },
      pyqExampleId: "8da60836-13da-40b8-b929-9fb2bb72096b",
      selfCheckExample: {
        prompt: "How many neutrons are in sodium-23, atomic number 11?",
        steps: ["Neutrons = mass number − atomic number.", "\\(23 - 11 = 12\\)."],
        answer: "12.",
      },
      practiceSet: [
        { prompt: "How many electrons can the fourth shell hold at most?", answer: "32" },
        { prompt: "What do two isobars have in common?", answer: "The mass number" },
      ],
      traps: [
        {
          title: "Isobars, not isotopes",
          body: "Same **protons** is an isotope. Isobars share the **sum of protons and neutrons** with different atomic numbers.",
        },
        {
          title: "\\(2n^2\\), not the octet",
          body: "The third shell can hold **18**. The option 8 is the most it holds as an outer shell, not its full capacity.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgchat-periodic-table",
      name: "The periodic table",
      intuition:
        "The table orders elements by atomic number, and an element's block tells you which kind of orbital its last electron fills.",
      definition:
        "- **Moseley** based the periodic table (आवर्त सारणी) on **atomic number**, not atomic weight.\n" +
        "- **s-block**: groups 1 and 2, such as Na, Ca, Ba, Ra. **p-block**: groups 13 to 18, such as indium. **d-block**: Cu, Ta, Re. **f-block**: U, Pa.\n" +
        "- **Diagonal relationship** (विकर्ण संबंध): Li and Mg, Be and Al, B and Si.\n" +
        "- **Silicon** is a **metalloid** (धातूसदृश्य). **Sb** is antimony.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Moseley's basis for the table", "Atomic number"], pyqExampleId: "beaefbda-d02b-418f-8855-0fe18b7ca188" },
          { cells: ["Set of s-block elements", "Na, Ca, Ba, Ra"], pyqExampleId: "37e944a0-6836-4350-a3ea-2c376f035e35" },
          { cells: ["p-block element: Fr, U, In or Cu", "Indium"], pyqExampleId: "62fe7469-3768-4a25-af8e-8e69054d6863" },
          { cells: ["Pairs with a diagonal relationship", "B and Si, Li and Mg, Be and Al, all three"], pyqExampleId: "71957281-af0b-4359-a40b-b0e15439a7aa" },
          { cells: ["Metalloid among Al, Si, Pb, Ca", "Silicon"], pyqExampleId: "c13cf411-ba89-4bc1-bfb4-aefcc19623fc" },
          { cells: ["Element with symbol Sb", "Antimony"], pyqExampleId: "51f3b64f-906d-49d1-91f2-80b638a2a9a0" },
        ],
      },
      pyqExampleId: "37e944a0-6836-4350-a3ea-2c376f035e35",
      selfCheckExample: {
        prompt: "In which block is potassium?",
        steps: ["Potassium is in group 1.", "Groups 1 and 2 form the s-block."],
        answer: "The s-block.",
      },
      practiceSet: [
        { prompt: "Which element is diagonally related to lithium?", answer: "Magnesium" },
        { prompt: "On what did Moseley base the periodic table?", answer: "Atomic number" },
      ],
      traps: [
        {
          title: "One stray element spoils a set",
          body: "Ca, Ba and Ra are s-block, but **Ta** is d-block and **Pa** is f-block. Check every element in a set; only Na, Ca, Ba, Ra is all s-block.",
        },
        {
          title: "Sb is not seaborgium",
          body: "Seaborgium is **Sg** and arsenic is **As**. **Sb** comes from the Latin stibium: antimony.",
        },
      ],
    },
  ],
};
