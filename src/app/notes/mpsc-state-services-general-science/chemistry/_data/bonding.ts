import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_CH_BONDING_NOTE: SubtopicNote = {
  subtopicName: "Periodic Table and Chemical Bonding",
  title: "Periodic Table and Chemical Bonding",
  oneLineDefinition:
    "Dobereiner's triads, trends in atomic radius, ionisation energy and electronegativity, ionic and covalent bonds, polar molecules, Lewis acids, VSEPR shapes and a nickel complex.",
  whyItMatters:
    "Thirteen questions in the bank, four of them on trends across the periodic table. The rest ask which bond forms or what shape a molecule takes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscschbo-periodic",
      name: "Trends in the periodic table",
      intuition:
        "Going down a group adds a shell; going across a period adds protons that pull the same shell tighter.",
      definition:
        "- **Dobereiner's triad**: the middle element's atomic mass is about the average of the other two (Ca, **Sr**, Ba).\n" +
        "- Atomic radius **increases down** a group and **decreases across** a period.\n" +
        "- Removing an electron gets harder as the positive charge grows: \\(\\mathrm{Mg^{2+}}\\) has the highest ionisation energy of Mg, \\(\\mathrm{Mg^+}\\), \\(\\mathrm{Mg^{2+}}\\).\n" +
        "- **Fluorine** has the highest electronegativity (विद्युतऋणता).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Middle element of the triad Ca, M, Ba", "Sr"], pyqExampleId: "7d8d586f-9536-48e6-9d7f-f2fb7aa84be8" },
          { cells: ["True statements about atomic radius", "Increases top to bottom, decreases left to right"], pyqExampleId: "47324c81-d215-4486-81da-bb898c3cdd0c" },
          { cells: ["Maximum ionisation energy among Mg, \\(\\mathrm{Mg^+}\\), \\(\\mathrm{Mg^{2+}}\\)", "\\(\\mathrm{Mg^{2+}}\\)"], pyqExampleId: "649a2fb0-0f73-482e-8887-ba56bfdb9c19" },
          { cells: ["Highest electronegativity", "Fluorine"], pyqExampleId: "f55006f5-f2aa-49a3-850e-5f16c701f4a4" },
        ],
      },
      pyqExampleId: "47324c81-d215-4486-81da-bb898c3cdd0c",
      selfCheckExample: {
        prompt: "Sodium and chlorine are in the same period. Which atom is larger?",
        steps: ["Across a period the nuclear charge rises.", "Sodium is on the left, chlorine on the right."],
        answer: "Sodium.",
      },
      practiceSet: [
        { prompt: "Which element is the most electronegative?", answer: "Fluorine" },
        { prompt: "How does atomic radius change down a group?", answer: "It increases" },
      ],
      traps: [
        {
          title: "Radius shrinks across a period",
          body: "Adding protons across a period pulls the electrons **closer**, so the radius **decreases** left to right.",
        },
        {
          title: "Fluorine beats oxygen",
          body: "Oxygen is second. **Fluorine** has the highest electronegativity of all elements.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscschbo-bonds",
      name: "Ionic and covalent bonds",
      intuition:
        "A metal hands its outer electrons to a non-metal to make an ionic bond; two non-metals share electrons to make a covalent one.",
      definition:
        "- Atoms in a molecule are held by **intramolecular** forces; forces between molecules are intermolecular.\n" +
        "- In CaO, **calcium gives both** valence electrons to one oxygen atom. In \\(\\mathrm{MgCl_2}\\) the bond is **ionic**.\n" +
        "- HF and water are **polar**; methane and carbon dioxide are **non-polar**; \\(\\mathrm{SO_2}\\) is bent and **polar**.\n" +
        "- A **Lewis acid** accepts an electron pair: \\(\\mathrm{BF_3}\\), \\(\\mathrm{BCl_3}\\), \\(\\mathrm{BeCl_2}\\). \\(\\mathrm{BaCl_2}\\) is not one.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Atoms in a molecule are held by", "Intramolecular forces"], pyqExampleId: "357e05ea-56ef-4bf2-9ecb-f2cffe39eff0" },
          { cells: ["How CaO reaches stable octets", "Ca gives its two valence electrons to the same O atom"], pyqExampleId: "83b802d5-06cc-4582-ba23-7e53eea816b7" },
          { cells: ["Bond between Mg and Cl in \\(\\mathrm{MgCl_2}\\)", "Ionic only"], pyqExampleId: "a876da4c-09fe-49bf-bb66-fd03230ee5e2" },
          { cells: ["Polar HF and water; non-polar methane and \\(\\mathrm{CO_2}\\); non-polar \\(\\mathrm{SO_2}\\)", "a and b"], pyqExampleId: "4150030a-66e1-4fbd-b492-b130624046fe" },
          { cells: ["Not a Lewis acid", "\\(\\mathrm{BaCl_2}\\)"], pyqExampleId: "3252f082-fd54-484f-a5b7-163622a34f27" },
        ],
      },
      pyqExampleId: "a876da4c-09fe-49bf-bb66-fd03230ee5e2",
      selfCheckExample: {
        prompt: "What kind of bond holds the two atoms of a chlorine molecule together?",
        steps: ["Both atoms are the same non-metal.", "Neither can take an electron from the other, so they share."],
        answer: "A covalent bond.",
      },
      practiceSet: [
        { prompt: "Is \\(\\mathrm{SO_2}\\) polar or non-polar?", answer: "Polar" },
        { prompt: "What does a Lewis acid accept?", answer: "An electron pair" },
      ],
      traps: [
        {
          title: "SO₂ is bent, CO₂ is straight",
          body: "\\(\\mathrm{CO_2}\\) is linear, so its dipoles cancel. \\(\\mathrm{SO_2}\\) is **bent** and **polar**, so statement c is false.",
        },
        {
          title: "Calcium gives, oxygen takes",
          body: "The metal loses electrons. Options in which oxygen gives electrons to calcium have it backwards.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscschbo-shapes",
      name: "Shapes of molecules",
      intuition: "Electron pairs around an atom push each other as far apart as they can, and lone pairs push hardest.",
      definition:
        "- Repulsion: **lone pair-lone pair > lone pair-bond pair > bond pair-bond pair**.\n" +
        "- \\(\\mathrm{NH_3}\\): three bond pairs and one lone pair, **pyramidal**. \\(\\mathrm{BF_3}\\): three bond pairs, no lone pair, **trigonal planar**.\n" +
        "- In tetrahedral \\(\\mathrm{[Ni(CO)_4]}\\) every electron is paired: **0** unpaired electrons.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Order of electron-pair repulsion", "l.p.-l.p. > l.p.-b.p. > b.p.-b.p."], pyqExampleId: "b1fa72ef-d03e-4442-91a7-668044dae183" },
          { cells: ["Shapes of \\(\\mathrm{NH_3}\\) and \\(\\mathrm{BF_3}\\)", "Pyramidal and planar"], pyqExampleId: "754a226d-1c7b-4513-a55b-ddcde3e8fc4f" },
          { cells: ["Unpaired electrons in \\(\\mathrm{[Ni(CO)_4]}\\)", "0"], pyqExampleId: "6734dece-068b-471b-a1a0-50cebf714ddb" },
        ],
      },
      pyqExampleId: "754a226d-1c7b-4513-a55b-ddcde3e8fc4f",
      selfCheckExample: {
        prompt: "Water has two bond pairs and two lone pairs on oxygen. Is the molecule straight or bent?",
        steps: ["The two lone pairs push the bond pairs together.", "The molecule cannot be linear."],
        answer: "Bent.",
      },
      practiceSet: [{ prompt: "Which pairs repel most strongly?", answer: "Lone pair and lone pair" }],
      traps: [
        {
          title: "One lone pair changes the shape",
          body: "\\(\\mathrm{NH_3}\\) and \\(\\mathrm{BF_3}\\) both have three bonds. Ammonia's **lone pair** makes it pyramidal; \\(\\mathrm{BF_3}\\) has none, so it stays **flat**.",
        },
        {
          title: "Lone pairs push hardest",
          body: "The order runs from lone pair-lone pair, the **largest**, down to bond pair-bond pair. The options reverse or scramble it.",
        },
      ],
    },
  ],
};
