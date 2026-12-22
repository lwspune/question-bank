import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_MN_IONIC_NOTE: SubtopicNote = {
  subtopicName: "Ionic Compounds and their Properties",
  title: "Atoms, Ions and Electrovalent Compounds",
  oneLineDefinition:
    "A metal atom loses electrons to become a positive ion and a non-metal atom gains them to become a negative ion, and the compound held together by the attraction of these ions is an ionic or electrovalent compound.",
  whyItMatters:
    "2 questions, both in 2025: a written answer on the difference between an atom and an ion, and an MCQ asking what compounds formed by transfer of electrons are called.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btsmn-atom-to-ion",
      name: "Atom and ion: losing and gaining electrons",
      intuition:
        "An atom is like a balanced scale: as many positive protons as negative electrons, so it carries no charge. Take an electron away and the plus side wins; add one and the minus side wins. That charged atom is an ion.",
      definition:
        "- An **atom** is **electrically neutral**: the number of protons equals the number of electrons.\n" +
        "- An **ion** is a **charged particle** formed when an atom **loses or gains electrons**.\n" +
        "- **Cation:** a **positive** ion, formed when an atom **loses** electrons. Metals form cations (K⁺, Mg²⁺, Al³⁺).\n" +
        "- **Anion:** a **negative** ion, formed when an atom **gains** electrons. Non-metals form anions (O²⁻, S²⁻, F⁻).\n" +
        "- Atoms lose or gain electrons to get a completely filled outer shell (an **octet**, like a noble gas).\n" +
        "- For a \"difference\" answer, give the charge, how it forms, and one example of each.",
      formula: {
        label: "Magnesium atom forming a magnesium ion",
        latex: "\\text{Mg} \\rightarrow \\text{Mg}^{2+} + 2e^-",
      },
      authoredExample: {
        prompt: "A magnesium atom has the electronic configuration 2, 8, 2. What ion does it form, and how?",
        steps: [
          "Its outer shell has 2 electrons. Losing them is easier than gaining 6 more.",
          "After losing 2 electrons, the configuration becomes 2, 8: a full outer shell.",
          "It now has 2 more protons than electrons, so its charge is \\(+2\\): \\(\\text{Mg} \\rightarrow \\text{Mg}^{2+} + 2e^-\\).",
        ],
        answer: "It loses two electrons and forms the cation Mg²⁺ (configuration 2, 8)",
      },
      selfCheckExample: {
        prompt: "An oxygen atom (configuration 2, 6) forms an ion. Is it a cation or an anion, and what is its charge?",
        steps: [
          "Its outer shell has 6 electrons; gaining 2 completes the octet.",
          "Gaining 2 electrons gives 2 more electrons than protons.",
        ],
        answer: "An anion, O²⁻ (charge -2)",
      },
      practiceSet: [
        { prompt: "Name the cation and the anion in magnesium chloride, MgCl₂.", answer: "Cation Mg²⁺, anion Cl⁻" },
        { prompt: "Do metals form positive or negative ions?", answer: "Positive ions (cations), by losing electrons" },
        { prompt: "Why is an atom electrically neutral?", answer: "It has equal numbers of protons and electrons" },
      ],
      pyqExampleId: "8143259c-6664-4e4f-8ae0-d3ada26d56e1",
      traps: [
        {
          title: "A positive ion has gained protons",
          body: "Protons never change in a chemical reaction. A positive ion has LOST electrons; a negative ion has GAINED them.",
        },
        {
          title: "A difference answer with no example",
          body: "Two marks usually need the charge, the way each forms and an example. A one-line answer leaves marks on the table.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsmn-electrovalent",
      name: "Ionic (electrovalent) compounds and their properties",
      intuition:
        "When sodium meets chlorine, sodium hands over one electron and chlorine takes it. The two oppositely charged ions then hold each other tightly, and that tight hold explains almost every property of common salt.",
      definition:
        "- Compounds formed by the **transfer of electrons from a metal to a non-metal** are **ionic compounds**, also called **electrovalent compounds**.\n" +
        "- Example: in sodium chloride, sodium (2, 8, 1) gives one electron to chlorine (2, 8, 7), forming Na⁺ and Cl⁻.\n" +
        "- Compounds formed by **sharing** electrons are **covalent**, not electrovalent; organic compounds are mostly covalent.",
      table: {
        columns: ["Property", "Ionic compounds", "Reason"],
        rows: [
          {
            cells: ["How they form", "Transfer of electrons, metal to non-metal", "Metal loses, non-metal gains electrons"],
            noteAmber: "Board 2025 asked the name of compounds formed by electron transfer: electrovalent.",
          },
          { cells: ["Physical nature", "Solids, somewhat hard and brittle", "Strong attraction between ions"] },
          { cells: ["Melting and boiling points", "High", "Much energy is needed to break the strong attraction"] },
          { cells: ["Solubility", "Soluble in water, insoluble in kerosene and petrol", "Water separates the ions"] },
          { cells: ["Electrical conduction", "Conduct when molten or dissolved, not as a solid", "Ions move freely only when melted or dissolved"] },
        ],
      },
      practiceSet: [
        { prompt: "Why do ionic compounds have high melting points?", answer: "A large amount of energy is needed to break the strong attraction between the ions" },
        { prompt: "Does solid sodium chloride conduct electricity?", answer: "No; it conducts only when molten or dissolved in water, when its ions can move" },
        { prompt: "What are compounds formed by sharing of electrons called?", answer: "Covalent compounds" },
      ],
      pyqExampleId: "9937c96e-e58d-4e44-a635-cab9cc8e83de",
      traps: [
        {
          title: "Transfer called covalent",
          body: "Covalent compounds share electrons. Transfer of electrons gives ionic, also named electrovalent, compounds.",
        },
        {
          title: "Solid salt conducts",
          body: "In the solid, the ions are locked in place and cannot carry current. They conduct only after melting or dissolving.",
        },
      ],
    },
  ],
};
