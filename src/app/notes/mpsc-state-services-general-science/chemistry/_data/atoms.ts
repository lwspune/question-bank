import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_CH_ATOMS_NOTE: SubtopicNote = {
  subtopicName: "Atoms and Isotopes",
  title: "Atoms and Isotopes",
  oneLineDefinition:
    "Atomic and mass numbers, isotopes, isobars and isotones, why an atom is neutral, Thomson's model, and the isotopes of hydrogen and oxygen.",
  whyItMatters:
    "Eight questions in the bank, four of them on the isotopes of hydrogen and oxygen. Learn protium, deuterium and tritium by heart.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscschat-atom",
      name: "Inside the atom",
      intuition:
        "Protons fix which element an atom is, neutrons add mass, and electrons balance the protons' charge.",
      definition:
        "- **Atomic number** = number of protons. **Mass number** = protons + neutrons.\n" +
        "- The nucleus is **positive**, and its charge equals the total negative charge of the electrons, so the atom is **neutral**.\n" +
        "- **Thomson's model** (positive sphere with electrons in it) explained only the atom's **overall neutrality**.\n" +
        "- Same protons: **isotopes**. Same mass number: **isobars**. Same neutrons: **isotones**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Atomic number = protons; mass number = protons + neutrons: which is incorrect?", "Neither"], pyqExampleId: "aab60da4-b0ac-4ad4-ae38-e059c9d6a6f1" },
          { cells: ["Different atomic numbers and masses, same neutrons", "Isotones"], pyqExampleId: "b2ba4de6-03ea-4e07-9da0-f5a4e88f5ec8" },
          { cells: ["What Thomson's model explained correctly", "Overall neutrality of the atom"], pyqExampleId: "429b0662-537d-4eda-b60b-623ffb61b0c6" },
          { cells: ["Atom is neutral; nucleus carries a negative charge", "(a) correct, (b) incorrect"], pyqExampleId: "86a63055-5c8e-4fab-8a4f-885851038b7f" },
        ],
      },
      pyqExampleId: "b2ba4de6-03ea-4e07-9da0-f5a4e88f5ec8",
      selfCheckExample: {
        prompt: "Carbon-14 and nitrogen-14 have different atomic numbers but the same mass number. What are they called?",
        steps: ["Same atomic number would make them isotopes.", "Same mass number makes them isobars."],
        answer: "Isobars.",
      },
      practiceSet: [
        { prompt: "What does the atomic number count?", answer: "The protons in the nucleus" },
        { prompt: "What do isotones have in common?", answer: "The same number of neutrons" },
      ],
      traps: [
        {
          title: "Isotones share neutrons",
          body: "**Isotopes** share protons, **isobars** share mass number, **isotones** share **neutrons**: the n in isotones is for neutrons.",
        },
        {
          title: "The nucleus is positive",
          body: "The nucleus balances the electrons with a **positive** charge. A statement that it carries a negative charge is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscschat-isotopes",
      name: "Isotopes of hydrogen and oxygen",
      intuition: "Isotopes (समस्थानिक) are the same element with different numbers of neutrons, so they differ only in mass.",
      definition:
        "- Hydrogen: **protium** (mass 1), **deuterium** (mass 2, **heavy hydrogen**, जड हायड्रोजन), **tritium** (mass 3, radioactive). Mass ratio **1 : 2 : 3**.\n" +
        "- All three have atomic number **1**.\n" +
        "- Oxygen occurs naturally as **three** isotopes: \\(^{16}\\mathrm{O}\\), \\(^{17}\\mathrm{O}\\) and \\(^{18}\\mathrm{O}\\).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Isotope called heavy hydrogen", "Deuterium"], pyqExampleId: "6f3a7319-dbd6-49ea-8649-904cfdb3913c" },
          { cells: ["Hydrogen isotopes and their mass ratio", "Protium, deuterium, tritium; 1 : 2 : 3"], pyqExampleId: "4b916784-1964-4b9a-b70e-952cd8e2c88d" },
          { cells: ["Atomic number of tritium", "1"], pyqExampleId: "c5df891b-0c90-41f0-b490-60f6f4f121a9" },
          { cells: ["Number of natural isotopes of oxygen", "3"], pyqExampleId: "72c16529-c4c9-4408-93e1-ce0303b50c75" },
        ],
      },
      pyqExampleId: "6f3a7319-dbd6-49ea-8649-904cfdb3913c",
      selfCheckExample: {
        prompt: "How many neutrons are in a tritium nucleus?",
        steps: ["Tritium has mass number 3 and one proton.", "Neutrons = 3 − 1."],
        answer: "Two.",
      },
      practiceSet: [{ prompt: "Which hydrogen isotope is radioactive?", answer: "Tritium" }],
      traps: [
        {
          title: "Heavy hydrogen is deuterium",
          body: "Tritium is heavier still, but the name **heavy hydrogen** belongs to **deuterium**, the isotope in heavy water.",
        },
        {
          title: "Tritium is still hydrogen",
          body: "Its mass number is 3, but it has one proton, so its **atomic number is 1**. The 03 option confuses the two numbers.",
        },
      ],
    },
  ],
};
