import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_MN_IONIC_NOTE: SubtopicNote = {
  subtopicName: "Ionic Compounds and their Properties",
  title: "Ionic Compounds: Electron Transfer and Properties",
  oneLineDefinition:
    "A metal atom gives its valence electrons to a non-metal atom so that both reach a stable octet, and the oppositely charged ions formed are held by an ionic bond.",
  whyItMatters:
    "2 questions, both an electron dot diagram: magnesium chloride in 2023, paired with why zinc and nitric acid give no hydrogen, and sodium chloride in 2026. Marks go to the electron arrangement of each atom, the arrows that show the transfer and the charges on the ions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktsmn-dot-transfer",
      name: "Electron dot diagrams of ionic compounds",
      intuition:
        "Think of a metal atom as carrying a few spare coins it is happy to give away, and a non-metal atom as needing just a few to complete a set of eight. The handover makes one ion positive and the other negative, and opposite charges pull together.",
      definition:
        "- Write the **electronic configuration** of each atom first, for example Mg (2, 8, 2) and Cl (2, 8, 7).\n" +
        "- Draw only the **valence electrons**, as dots for one atom and crosses for the other, so the transfer is easy to follow.\n" +
        "- Draw an **arrow** for each electron that moves from the metal to the non-metal.\n" +
        "- Show the ions with their **charges**, the non-metal ion in square brackets with eight electrons round it.\n" +
        "- The ions are held by strong **electrostatic attraction**: an **ionic (electrovalent) bond**.\n" +
        "- **Properties:** ionic compounds are hard solids, usually brittle, with high melting and boiling points; they dissolve in water but not in kerosene or petrol; they conduct electricity when melted or dissolved, not as solids, because ions in a solid are fixed in place.",
      formula: {
        label: "Aluminium fluoride: three electrons move, one to each fluorine",
        latex: "\\text{Al} \\rightarrow \\text{Al}^{3+} + 3e^-;\\quad 3\\text{F} + 3e^- \\rightarrow 3\\text{F}^-",
      },
      authoredExample: {
        prompt: "Show the formation of calcium oxide by the transfer of electrons. Calcium has atomic number 20 and oxygen 8.",
        steps: [
          "Configurations: Ca (2, 8, 8, 2) has two valence electrons; O (2, 6) has six and needs two more.",
          "Draw Ca with two crosses and O with six dots. Two arrows carry both crosses from Ca to O.",
          "\\(\\text{Ca} \\rightarrow \\text{Ca}^{2+} + 2e^-\\) and \\(\\text{O} + 2e^- \\rightarrow \\text{O}^{2-}\\).",
          "Result: \\(\\text{Ca}^{2+}\\) (2, 8, 8) and \\([\\text{O}]^{2-}\\) (2, 8), both with a full octet, held by an ionic bond in CaO.",
        ],
        answer: "Ca gives two electrons to O: Ca²⁺ and O²⁻ form, giving CaO",
      },
      selfCheckExample: {
        prompt: "Potassium (atomic number 19) forms potassium oxide with oxygen (atomic number 8). How many potassium atoms does one oxygen atom need, and what is the formula?",
        steps: [
          "K (2, 8, 8, 1) can give only one electron.",
          "O (2, 6) needs two electrons, so two potassium atoms each give one.",
          "\\(2\\text{K} \\rightarrow 2\\text{K}^+ + 2e^-\\) and \\(\\text{O} + 2e^- \\rightarrow \\text{O}^{2-}\\).",
        ],
        answer: "Two potassium atoms; the compound is K₂O",
      },
      practiceSet: [
        { prompt: "What is the electronic configuration of the magnesium ion, Mg²⁺?", answer: "2, 8" },
        { prompt: "Why do ionic compounds have high melting points?", answer: "A lot of energy is needed to break the strong attraction between the oppositely charged ions" },
        { prompt: "In which solvent does an ionic compound usually dissolve: water or kerosene?", answer: "Water" },
      ],
      pyqExampleId: "d5a17a8e-198e-40b5-b643-62396f691885",
      traps: [
        {
          title: "Electrons shared, not given",
          body: "In an ionic compound the metal GIVES its electrons away. Drawing a shared pair between the atoms is a covalent bond and loses the marks.",
        },
        {
          title: "Charges left off the ions",
          body: "The final picture must show the charges: Na⁺ and [Cl]⁻, or Mg²⁺ and two [Cl]⁻. Ions drawn without charges are only atoms moved about.",
        },
        {
          title: "Solid salts said to conduct",
          body: "A solid ionic compound does not conduct, because its ions cannot move. It conducts only when molten or dissolved in water.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktsmn-acid-hydrogen",
      name: "Metals with dilute acids, and the nitric acid exception",
      intuition:
        "Drop magnesium into dilute hydrochloric acid and it fizzes with hydrogen. Copper sits there doing nothing. Nitric acid is the odd one: even a reactive metal gives almost no hydrogen with it, because the acid destroys the hydrogen as it forms.",
      definition:
        "- **Metal + dilute acid → salt + hydrogen.** The gas burns with a pop sound.\n" +
        "- With dilute hydrochloric acid the reactivity falls in the order **Mg > Al > Zn > Fe**; **copper does not react**.\n" +
        "- **Nitric acid gives no hydrogen** with most metals: it is a strong oxidising agent, so it oxidises the hydrogen to water and is itself reduced to oxides of nitrogen (N₂O, NO, NO₂).\n" +
        "- The exceptions: **magnesium and manganese** give hydrogen with very dilute nitric acid.\n" +
        "- **Aqua regia** is concentrated hydrochloric acid and concentrated nitric acid in the ratio 3 : 1. It dissolves gold and platinum.",
      formula: {
        label: "Iron with dilute hydrochloric acid",
        latex: "\\text{Fe} + 2\\text{HCl} \\rightarrow \\text{FeCl}_2 + \\text{H}_2",
      },
      authoredExample: {
        prompt: "Magnesium ribbon is added to dilute sulphuric acid. Write the equation and give a test for the gas.",
        steps: [
          "A metal and a dilute acid give a salt and hydrogen.",
          "\\(\\text{Mg} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{MgSO}_4 + \\text{H}_2\\). Check: Mg 1 = 1, H 2 = 2, S 1 = 1, O 4 = 4.",
          "Bring a burning splinter to the mouth of the tube: the gas burns with a pop sound, so it is hydrogen.",
        ],
        answer: "Mg + H₂SO₄ → MgSO₄ + H₂; hydrogen burns with a pop",
      },
      selfCheckExample: {
        prompt: "Balance the equation for aluminium with dilute hydrochloric acid.",
        steps: [
          "Unbalanced: \\(\\text{Al} + \\text{HCl} \\rightarrow \\text{AlCl}_3 + \\text{H}_2\\).",
          "AlCl₃ has 3 Cl, and H₂ has 2 H. The smallest number that both 3 and 2 divide is 6, so take 6 HCl.",
          "\\(2\\text{Al} + 6\\text{HCl} \\rightarrow 2\\text{AlCl}_3 + 3\\text{H}_2\\). Check: Al 2 = 2, H 6 = 6, Cl 6 = 6.",
        ],
        answer: "2Al + 6HCl → 2AlCl₃ + 3H₂",
      },
      practiceSet: [
        { prompt: "Name the two metals that give hydrogen with very dilute nitric acid.", answer: "Magnesium and manganese" },
        { prompt: "What is aqua regia?", answer: "A fresh mixture of concentrated hydrochloric acid and concentrated nitric acid in the ratio 3 : 1" },
        { prompt: "Does copper give hydrogen with dilute hydrochloric acid?", answer: "No. Copper does not react with dilute hydrochloric acid" },
      ],
      pyqExampleId: "67285237-734a-4152-bd9e-02c7b89f1431",
      traps: [
        {
          title: "Half the nitric acid reason",
          body: "\"Nitric acid is an oxidising agent\" is only half the answer. Add what it does: it oxidises the hydrogen to water and is itself reduced to nitrogen oxides.",
        },
        {
          title: "Aqua regia ratio reversed",
          body: "It is THREE parts hydrochloric acid to ONE part nitric acid. Writing 1 : 3 is a common slip.",
        },
      ],
    },
  ],
};
