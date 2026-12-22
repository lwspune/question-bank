import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_CAT_ATOMS_NOTE: SubtopicNote = {
  subtopicName: "Atoms and the Periodic Table",
  title: "Atoms and the Periodic Table",
  oneLineDefinition:
    "What Rutherford's gold foil showed, how protons and neutrons give the atomic and mass numbers, how electrons fill the K, L and M shells, and why a group's members behave alike.",
  whyItMatters:
    "Eight questions in the bank, all EASY, each from a different one of eight June shifts. Two ask about Rutherford's gold foil, one about isotope symbols, one about a shell filling, and four about groups and periodic trends, so four short ideas cover the whole chapter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrucatat-models",
      name: "Atomic models and who found which particle",
      intuition:
        "The atom was pictured again and again as new experiments looked inside it. Each scientist is remembered for one particle or one model, and RRB asks that one pairing.",
      definition:
        "How the picture changed:\n" +
        "- **Dalton** (1808): matter is made of tiny atoms that cannot be split; each element has its own kind of atom.\n" +
        "- **J. J. Thomson** found the **electron** (1897) and pictured the atom as a positive ball with electrons stuck in it, like seeds in a watermelon.\n" +
        "- **Rutherford** fired **alpha particles** at a very thin **gold foil** and found the **nucleus** (1911).\n" +
        "- **Bohr** (1913) put the electrons in fixed **shells** (orbits) around the nucleus.\n" +
        "- **Chadwick** found the **neutron** (1932).\n\n" +
        "What the gold foil showed:\n" +
        "- Most alpha particles went **straight through**: the atom is mostly empty space.\n" +
        "- Some were turned aside by small angles: the positive charge is packed together, not spread out.\n" +
        "- Very few (about one in 12,000) **bounced back**: all the positive charge and nearly all the mass sit in a **tiny, dense centre**, the nucleus.",
      table: {
        columns: ["Scientist", "Year", "Known for"],
        rows: [
          { cells: ["John Dalton", "1808", "Atomic theory: atoms cannot be split"] },
          { cells: ["J. J. Thomson", "1897", "Discovered the electron"] },
          {
            cells: ["Ernest Rutherford", "1911", "Gold foil experiment: discovered the nucleus"],
            pyqExampleId: "9b649b36-a97f-4870-9393-8f0522a4612c",
          },
          { cells: ["Niels Bohr", "1913", "Electrons move in fixed shells"] },
          { cells: ["James Chadwick", "1932", "Discovered the neutron"] },
        ],
        caption: "One scientist, one discovery: match the name to the particle first.",
      },
      pyqExampleId: "7bc028d5-1ec1-45bd-b4a6-7515aa8ba87a",
      selfCheckExample: {
        prompt:
          "In Rutherford's experiment most of the alpha particles passed straight through the gold foil. What did this tell him about the atom?",
        steps: [
          "A particle that passes straight through has hit nothing in its path.",
          "Since most of them did this, most of the atom must hold nothing that can stop them.",
        ],
        answer: "Most of the atom is empty space.",
      },
      practiceSet: [
        { prompt: "Who discovered the neutron, and in which year?", answer: "James Chadwick, in 1932" },
        { prompt: "Which particle did J. J. Thomson discover?", answer: "The electron" },
        { prompt: "Which scientist placed electrons in fixed shells around the nucleus?", answer: "Niels Bohr" },
        { prompt: "Which particles did Rutherford fire at the gold foil?", answer: "Alpha particles" },
      ],
      tricks: [
        {
          title: "Gold foil means nucleus",
          body:
            "Whenever a stem says gold foil or alpha particle scattering, the answer is **Rutherford** and the thing found is the **nucleus**. Strike Dalton, Boyle and Mendeleev at once: none of them worked inside the atom.",
        },
      ],
      traps: [
        {
          title: "Rutherford did not find the electron or the neutron",
          body:
            "The gold foil revealed the **nucleus**. The **electron** was Thomson's discovery and the **neutron** was Chadwick's, many years later.",
        },
        {
          title: "Shells are Bohr's idea, not Rutherford's",
          body:
            "Rutherford placed a nucleus at the centre but could not say how the electrons stay around it. **Bohr** added the fixed shells in 1913.",
        },
        {
          title: "Dalton's atoms could not be split",
          body:
            "Dalton said atoms are **indivisible**. The later discovery of electrons, protons and neutrons showed atoms do have parts, so a statement that Dalton found the parts of the atom is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrucatat-numbers",
      name: "Atomic number, mass number and isotopes",
      intuition:
        "The protons fix which element an atom is. Add the neutrons and you get its mass number. Atoms of one element can carry different numbers of neutrons, and those are its isotopes.",
      definition:
        "- **Atomic number (Z)** = number of **protons**. It decides the element: every atom with 6 protons is carbon.\n" +
        "- **Mass number (A)** = **protons + neutrons**. Electrons are too light to count.\n" +
        "- In a symbol the **mass number goes on top** and the **atomic number at the bottom**, both on the left.\n" +
        "- **Isotopes**: same element, so **same atomic number**, but **different mass numbers** (different neutrons). Hydrogen has three: protium (no neutron), deuterium (one neutron) and tritium (two neutrons). Isotopes of an element have the same chemical properties.\n" +
        "- **Isobars**: **different elements** with the **same mass number**, for example argon-40 (Z = 18) and calcium-40 (Z = 20).",
      formula: {
        label: "Mass number and neutrons",
        latex: "A = Z + N \\qquad N = A - Z",
        symbols: [
          { symbol: "\\(A\\)", meaning: "mass number (protons plus neutrons)" },
          { symbol: "\\(Z\\)", meaning: "atomic number (protons)" },
          { symbol: "\\(N\\)", meaning: "number of neutrons" },
        ],
      },
      authoredExample: {
        prompt: "An atom has 11 protons and 12 neutrons. It is sodium. Write its symbol with both numbers.",
        steps: [
          "The atomic number is the proton count: \\(Z = 11\\).",
          "The mass number adds the neutrons: \\(A = 11 + 12 = 23\\).",
          "Mass number on top, atomic number at the bottom.",
        ],
        answer: "\\({}^{23}_{11}\\text{Na}\\)",
      },
      pyqExampleId: "99317498-0b09-4b71-bf4b-f68e5fb89218",
      selfCheckExample: {
        prompt: "An atom of carbon has mass number 14 and atomic number 6. How many neutrons does it have?",
        steps: ["Neutrons = mass number minus atomic number.", "\\(14 - 6 = 8\\)."],
        answer: "8 neutrons.",
      },
      practiceSet: [
        { prompt: "An atom has 8 protons and 10 neutrons. What is its mass number?", answer: "18" },
        { prompt: "How many neutrons are in an atom of \\({}^{40}_{20}\\text{Ca}\\)?", answer: "20 (40 minus 20)" },
        {
          prompt: "What are atoms of the same element with different mass numbers called?",
          answer: "Isotopes",
        },
        {
          prompt: "Argon-40 and calcium-40 have the same mass number. What is such a pair called?",
          answer: "Isobars",
        },
        { prompt: "How many neutrons does tritium have?", answer: "Two" },
      ],
      tricks: [
        {
          title: "Check the bottom number first",
          body:
            "Isotopes of one element must show the **same bottom number** (the protons). Any option whose bottom numbers differ, or whose bottom number is the neutron count, is out before you add anything.",
        },
      ],
      traps: [
        {
          title: "The neutron count is not the atomic number",
          body:
            "The bottom number is always the **proton** count. Writing the neutrons there gives a symbol for a different element.",
        },
        {
          title: "The mass number is protons plus neutrons",
          body:
            "The top number is the **total** of protons and neutrons, not the neutrons alone. An atom with 9 protons and 10 neutrons has mass number 19, not 10.",
        },
        {
          title: "Isotopes differ in neutrons, isobars in protons",
          body:
            "**Isotopes** keep the proton count and change the neutrons. **Isobars** keep the mass number and are different elements, so their proton counts differ.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrucatat-shells",
      name: "Filling the K, L and M shells",
      intuition:
        "Electrons fill the shells from the inside out. Each shell has a fixed room, and the outer shell never holds more than eight, so a quick count gives any light element's configuration.",
      definition:
        "Rules for the first 20 elements:\n" +
        "1. Count the electrons: in a neutral atom they equal the **atomic number**.\n" +
        "2. Fill **K** first (room for **2**), then **L** (room for **8**), then **M**.\n" +
        "3. A shell starts only when the one inside it is **full**.\n" +
        "4. The **outermost** shell holds at most **8**, so after M has 8 the next electrons go to **N**.\n\n" +
        "The electrons in the outermost shell are the **valence electrons**.",
      formula: {
        label: "Most electrons a shell can hold",
        latex: "\\text{capacity of shell } n = 2n^2 \\qquad K = 2,\\ L = 8,\\ M = 18",
        symbols: [{ symbol: "\\(n\\)", meaning: "shell number: 1 for K, 2 for L, 3 for M" }],
      },
      authoredExample: {
        prompt: "Write the electronic configuration of sulphur (atomic number 16).",
        steps: [
          "Sulphur has 16 electrons.",
          "K takes 2, leaving 14.",
          "L takes 8, leaving 6.",
          "The 6 go to M.",
        ],
        answer: "K = 2, L = 8, M = 6, that is 2, 8, 6.",
      },
      pyqExampleId: "8bd9dcf6-96ba-4c59-9776-2bbee70e3b65",
      selfCheckExample: {
        prompt: "Write the electronic configuration of aluminium (atomic number 13).",
        steps: ["K takes 2, leaving 11.", "L takes 8, leaving 3.", "The 3 go to M."],
        answer: "2, 8, 3.",
      },
      practiceSet: [
        { prompt: "Write the electronic configuration of magnesium (atomic number 12).", answer: "2, 8, 2" },
        { prompt: "Write the electronic configuration of argon (atomic number 18).", answer: "2, 8, 8" },
        { prompt: "Which element, of atomic number 17, has the configuration 2, 8, 7?", answer: "Chlorine" },
        {
          prompt: "Write the electronic configuration of potassium (atomic number 19).",
          answer: "2, 8, 8, 1 (the outer shell cannot take a ninth electron)",
        },
        { prompt: "How many valence electrons does nitrogen (atomic number 7) have?", answer: "5 (configuration 2, 5)" },
      ],
      tricks: [
        {
          title: "The first two numbers are fixed",
          body:
            "For any element after neon, the configuration starts **2, 8**. Strike every option that does not, then subtract 10 from the atomic number to get the rest.",
        },
      ],
      traps: [
        {
          title: "L must be full before M starts",
          body:
            "An option like 2, 7, 6 puts electrons in M while L still has room. That is never allowed: L takes all **8** first.",
        },
        {
          title: "Potassium is 2, 8, 8, 1",
          body:
            "M can hold 18 in all, but as the **outermost** shell it stops at **8**. So potassium's nineteenth electron starts the N shell instead of making M 9.",
        },
        {
          title: "The numbers must add up to the atomic number",
          body:
            "A neutral atom has as many electrons as protons. If an option's numbers do not add up to the atomic number, it is wrong whatever its shape.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrucatat-groups",
      name: "Groups, valence electrons and periodic trends",
      intuition:
        "The modern periodic table lines up the elements by atomic number. A column (group) shares the same number of outer electrons, so its members react alike. Moving down adds a shell each time; moving across adds protons to the same shells.",
      definition:
        "- The modern table has **18 groups** (columns) and **7 periods** (rows), in order of **atomic number**.\n" +
        "- Elements in one **group** have the **same number of valence electrons** and the same kind of outer configuration, so they show **similar chemical properties**.\n" +
        "- **Down a group** the valence electrons **stay the same** and one **new shell** is added at each step. **Across a period** the shells stay the same and the valence electrons rise from 1 to 8.\n" +
        "- Group 1 (lithium, sodium, potassium going down) are the alkali metals, with 1 valence electron. Group 17 (fluorine, chlorine, bromine, iodine) are the halogens, with 7.\n" +
        "- Group 18 are the **noble gases** (helium, neon, argon). Their outer shell is **completely filled** (8, or 2 for helium), so they hardly react.\n" +
        "- **Metallic character** is the ease of losing electrons. Down a group, the bigger atom holds its outer electrons less tightly, so the **ionization energy falls** and metallic character **rises**.",
      table: {
        columns: ["Property", "Across a period (left to right)", "Down a group"],
        rows: [
          {
            cells: ["Valence electrons", "Increase from 1 to 8", "Stay the same"],
            pyqExampleId: "dd3120d4-e843-4ce0-8185-d9191f06f6db",
          },
          { cells: ["Number of shells", "Stays the same", "Increases by one each step"] },
          { cells: ["Atomic size", "Decreases", "Increases"] },
          { cells: ["Ionization energy", "Increases", "Decreases"] },
          {
            cells: ["Metallic character", "Decreases", "Increases"],
            pyqExampleId: "8a470867-3e04-4259-afdb-786fcdfab4ad",
          },
          { cells: ["Electronegativity", "Increases", "Decreases"] },
        ],
        caption: "Down a group, the new shell explains every row: bigger atom, looser outer electrons.",
      },
      pyqExampleId: "8b931eda-736b-433f-8f83-c86585805af8",
      selfCheckExample: {
        prompt:
          "Going across Period 3 from sodium to chlorine, does the atomic size grow or shrink, and why?",
        steps: [
          "Across a period no new shell is added.",
          "Each step adds one proton, which pulls the same shells in more tightly.",
        ],
        answer: "It shrinks, because the growing nuclear charge pulls the electrons closer.",
      },
      practiceSet: [
        { prompt: "How many valence electrons does each halogen (Group 17) have?", answer: "Seven" },
        { prompt: "Why is neon almost unreactive?", answer: "Its outer shell is completely filled with 8 electrons" },
        { prompt: "Which is more metallic, sodium or potassium?", answer: "Potassium, since it is lower in Group 1" },
        { prompt: "Across a period from left to right, does ionization energy rise or fall?", answer: "It rises" },
        { prompt: "How many groups does the modern periodic table have?", answer: "18" },
      ],
      tricks: [
        {
          title: "One new shell explains the whole column",
          body:
            "Down a group, start from the extra shell: size **up**, ionization energy **down**, metallic character **up**, valence electrons **unchanged**. Across a period every arrow flips except the shells, which stay put.",
        },
      ],
      traps: [
        {
          title: "Valence electrons change across, not down",
          body:
            "Going **down** a group the valence electrons **stay the same**; only a shell is added. They change by one at each step **across** a period.",
        },
        {
          title: "Noble gases have high ionization energy",
          body:
            "A full outer shell holds its electrons very firmly, so noble gases have **high**, not low, ionization energy. Their calm comes from the **filled valence shell**, not from their mass.",
        },
        {
          title: "Atomic mass does not make a group alike",
          body:
            "Atomic number, atomic mass and atomic size all **change** down a group. What members share is the **valence electron configuration**.",
        },
        {
          title: "Ionization energy is never constant down a group",
          body:
            "Each new shell puts the outer electrons farther out, so ionization energy **falls** step by step. Any option that calls it constant is wrong.",
        },
      ],
    },
  ],
};
