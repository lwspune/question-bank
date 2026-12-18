import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_PC_TRENDS_NOTE: SubtopicNote = {
  subtopicName: "Periodic Trends",
  title: "Periodic Trends: Valency, Atomic Size and Metallic Character",
  oneLineDefinition:
    "Across a period atomic radius and metallic character decrease while electronegativity rises; down a group atomic radius and metallic character increase; valency is the same down a group.",
  whyItMatters:
    "26 questions, twelve of them from board papers. The board asked a five-part set on the atomic radii of period 2 elements (2019), the reason why atomic radius increases down a group (2022, 2026) and decreases across a period (2025), the most electropositive element of period 2 (2024), the smallest atom (2024), the most electronegative atom, the lightest atom and the smallest noble gas (2025), and the group of a metal whose chloride is MCl₂ (2016).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1pc-radius",
      name: "Atomic radius across a period and down a group",
      intuition:
        "Across a period, the nucleus gets more and more positive but the electrons go into the same shell, so the atom is pulled in tighter. Down a group, a whole new shell is added each time, so the atom gets bigger.",
      definition:
        "- **Atomic radius** is the distance between the nucleus of the atom and its outermost shell. It is measured in **picometre (pm)**: 1 pm = 10⁻¹² m.\n" +
        "- **Across a period (left to right): radius decreases.** The atomic number rises one by one, so the positive charge on the nucleus rises by one unit at a time, but the added electron goes into the **same outermost shell**. The greater nuclear charge pulls the electrons in, so the atom gets smaller.\n" +
        "- **Down a group: radius increases.** A **new shell is added** at each step, so the distance between the outermost electron and the nucleus increases. The size increases **in spite of** the increased nuclear charge.\n" +
        "- So the largest atoms are at the bottom left of the table and the smallest at the top right.",
      table: {
        columns: ["Element", "Atomic radius (pm)", "Where it sits"],
        rows: [
          { cells: ["Li, Be, B, C, N, O", "152, 111, 88, 77, 74, 66", "Period 2, left to right: radius falls"] },
          { cells: ["Li, Na, K, Rb, Cs", "152, 186, 231, 244, 262", "Group 1, top to bottom: radius rises"] },
          {
            cells: ["Reason across a period", "Nuclear charge rises, same outer shell", "Electrons pulled in, atom smaller"],
            pyqExampleId: "3a0407ab-5d15-4304-8e77-23f18e7bc1d3",
            noteAmber: "Board 2025 asked this reason; 2019 asked the trend and the order for period 2.",
          },
          {
            cells: ["Reason down a group", "A new shell is added each step", "Outer electron farther away, atom larger"],
            pyqExampleId: "72ff3d82-2db7-4494-a395-bbba88f937da",
            noteAmber: "Board 2022 and 2026 asked this reason.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange the group 1 elements K, Na, Rb, Cs and Li in increasing order of atomic radius.",
        steps: [
          "Down group 1 the order is Li, Na, K, Rb, Cs.",
          "A shell is added at each step, so the radius rises: 152, 186, 231, 244, 262 pm.",
        ],
        answer: "Li < Na < K < Rb < Cs",
      },
      practiceSet: [
        { prompt: "Arrange Na, Mg, P and Cl (all period 3) in decreasing order of atomic radius.", answer: "Na > Mg > P > Cl" },
        { prompt: "In which unit is atomic radius expressed, and how big is it?", answer: "Picometre (pm); 1 pm = 10⁻¹² m" },
        { prompt: "Which has the biggest atom among Mg, Al, S and Cl?", answer: "Magnesium" },
      ],
      pyqExampleId: "3a0407ab-5d15-4304-8e77-23f18e7bc1d3",
      traps: [
        {
          title: "Bigger nucleus, bigger atom",
          body: "Across a period the nuclear charge rises but the atom SHRINKS, because the extra electron goes into the same shell and is pulled in harder.",
        },
        {
          title: "A reason that only states the trend",
          body: "'Atomic radius increases down a group' is the statement. The reason is that a new shell is added each time, moving the outer electron farther from the nucleus.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1pc-metallic",
      name: "Metallic and nonmetallic character",
      intuition:
        "Metals like to give electrons away; nonmetals like to take them in. How tightly the nucleus holds the outer electrons decides which way an atom leans.",
      definition:
        "- Metals form **cations** by losing valence electrons; this tendency is **electropositivity**, the **metallic character** of an element.\n" +
        "- Nonmetals form **anions** by accepting electrons; this tendency is **electronegativity**, the **nonmetallic character**.\n" +
        "- Inner shells lie between the nucleus and the valence shell, so the **effective nuclear charge** on the valence electrons is less than the actual nuclear charge. Metals have few valence electrons (1 to 3) held by a small effective nuclear charge, so they lose them easily.\n" +
        "- **Down a group: metallic character increases.** A new shell moves the valence electrons farther out, the effective nuclear charge falls, and the cation formed has a complete octet (the penultimate shell), which is specially stable.\n" +
        "- **Across a period: metallic character decreases, electronegativity increases.** The nuclear charge rises and the radius falls, so the effective nuclear charge rises and the valence electrons are held more strongly.\n" +
        "- Metals such as sodium and magnesium are on the left of a period, nonmetals such as sulphur and chlorine on the right, and the metalloid silicon in between.",
      table: {
        columns: ["Property", "Left to right in a period", "Down a group"],
        rows: [
          { cells: ["Atomic radius", "Decreases", "Increases"] },
          {
            cells: ["Electropositivity (metallic character)", "Decreases", "Increases"],
            pyqExampleId: "2181bd4e-f266-4871-948f-3df2beab590d",
            noteAmber: "Board 2024 asked the most electropositive element of period 2: lithium.",
          },
          { cells: ["Electronegativity (nonmetallic character)", "Increases", "Decreases"] },
          { cells: ["Reactivity", "Higher for larger electropositivity or electronegativity", "Higher for larger electropositivity or electronegativity"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which of Li, Na and K is the most electropositive, and why?",
        steps: [
          "All three are in group 1, with one valence electron each.",
          "Going down the group a new shell is added, so the valence electron is farther from the nucleus and held less strongly.",
          "Potassium is the lowest of the three, so it loses its electron most easily.",
        ],
        answer: "Potassium, the lowest of the three in group 1",
      },
      practiceSet: [
        { prompt: "Which of Mg, Al, P and Cl has the highest nonmetallic character?", answer: "Chlorine" },
        { prompt: "Which of Be, B, C and N is the most electronegative?", answer: "Nitrogen" },
        { prompt: "What is the electropositivity of an element?", answer: "Its tendency to form a cation by losing valence electrons; its metallic character" },
      ],
      pyqExampleId: "2181bd4e-f266-4871-948f-3df2beab590d",
      traps: [
        {
          title: "Electronegativity rising down a group",
          body: "Down a group electropositivity increases and electronegativity DECREASES. Across a period it is the other way round.",
        },
        {
          title: "Metallic character without the reason",
          body: "In a reason, name the cause: across a period the effective nuclear charge rises, so the valence electrons are held more strongly and are lost less easily.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1pc-extremes",
      name: "Naming the element from a description, and gradation in a group",
      intuition:
        "Most 'name the element' items are the trends taken to their ends: smallest at the top right, most electronegative at the top right of the nonmetals, lightest at the very start.",
      definition:
        "- **Smallest atom:** helium (top right). **Smallest atomic mass:** hydrogen. **Noble gas with the smallest radius:** helium, the top of group 18.\n" +
        "- **Most electronegative atom:** fluorine, the top of group 17. Since larger electronegativity means higher reactivity, fluorine is also the **most reactive nonmetal**.\n" +
        "- **Gradation in the halogen family** (group 17, formula X₂): fluorine (F₂) and chlorine (Cl₂) are **gases**, bromine (Br₂) is a **liquid**, iodine (I₂) is a **solid**.\n" +
        "- **Gradation in group 2:** alkaline earth metals react with water as \\(\\text{M} + 2\\text{H}_2\\text{O} \\rightarrow \\text{M(OH)}_2 + \\text{H}_2\\). Reactivity increases down the group: beryllium does not react with water, magnesium reacts with steam, and calcium, strontium and barium react with water at room temperature at increasing rates.",
      table: {
        columns: ["Description", "Element"],
        rows: [
          { cells: ["Atom having the smallest size", "Helium (He)"] },
          { cells: ["Atom having the smallest atomic mass", "Hydrogen (H)"] },
          {
            cells: ["Most electronegative atom", "Fluorine (F)"],
            pyqExampleId: "15d3241d-0801-4b03-88b8-b5427be4a389",
            noteAmber: "Board 2025 asked this with the lightest atom and the smallest noble gas; 2024 asked the smallest atom.",
          },
          { cells: ["Noble gas with the smallest atomic radius", "Helium (He)"] },
          { cells: ["Most reactive nonmetal", "Fluorine (F)"] },
          { cells: ["Halogen that is a liquid", "Bromine (Br₂)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the physical states of the halogens fluorine, chlorine, bromine and iodine at room temperature.",
        steps: [
          "Going down group 17 the states show a gradation.",
          "F₂ and Cl₂ are gases, Br₂ is a liquid, I₂ is a solid.",
        ],
        answer: "Fluorine and chlorine gases, bromine liquid, iodine solid",
      },
      practiceSet: [
        { prompt: "Which alkaline earth metal does not react with water?", answer: "Beryllium" },
        { prompt: "With what does magnesium react to give its hydroxide and hydrogen?", answer: "With steam" },
        { prompt: "Name the most reactive nonmetal.", answer: "Fluorine" },
      ],
      pyqExampleId: "15d3241d-0801-4b03-88b8-b5427be4a389",
      traps: [
        {
          title: "Hydrogen as the smallest atom",
          body: "Hydrogen has the smallest atomic MASS. The smallest atomic SIZE is helium, at the right end of period 1.",
        },
        {
          title: "A noble gas as the most electronegative",
          body: "Noble gases already have a stable configuration and do not form anions. The most electronegative atom is fluorine.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1pc-valencytrend",
      name: "Periodic trend in valency",
      intuition:
        "Valency follows the outer electrons. Down a group they stay the same, so the valency stays the same. Across a period they grow one by one, so the valency climbs to four and then falls back to zero.",
      definition:
        "- **Down a group:** the number of valence electrons is the same, so the **valency is the same** (group 1: valency 1; group 2: valency 2; group 18: valency 0).\n" +
        "- **Across a period:** valence electrons rise from 1 to 8. The valency rises from 1 to 4 and then falls to 0 (period 2: Li 1, Be 2, B 3, C 4, N 3, O 2, F 1, Ne 0).\n" +
        "- From a compound's formula you can read the valency, and from the valency the group: a metal whose chloride is MCl₂ combines with two chlorine atoms, so its valency is 2 and it is in **group 2**.",
      table: {
        columns: ["Period 2 element", "Valence electrons", "Valency"],
        rows: [
          { cells: ["Li", "1", "1"] },
          { cells: ["Be", "2", "2"] },
          { cells: ["B", "3", "3"] },
          { cells: ["C", "4", "4"] },
          { cells: ["N", "5", "3"] },
          { cells: ["O", "6", "2"] },
          { cells: ["F", "7", "1"] },
          {
            cells: ["Ne", "8", "0"],
            pyqExampleId: "592af3dc-1abd-4f74-8662-308629c2ac98",
            noteAmber: "Board 2016: the chloride of metal M is MCl₂, so M is in group 2.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "The chloride of a metal Z is ZCl. In which group is Z, and what is its valency?",
        steps: [
          "One atom of Z combines with one atom of chlorine (valency 1).",
          "So the valency of Z is 1.",
          "Valency 1 with one valence electron means group 1.",
        ],
        answer: "Group 1, valency 1",
      },
      practiceSet: [
        { prompt: "What is the valency of the elements of group 18?", answer: "Zero" },
        { prompt: "Going down group 2, how does the valency change?", answer: "It stays 2 throughout" },
        { prompt: "In period 3, which element has valency 4?", answer: "Silicon" },
      ],
      pyqExampleId: "592af3dc-1abd-4f74-8662-308629c2ac98",
      traps: [
        {
          title: "Valency rising all the way across a period",
          body: "Valency rises only up to 4 (carbon in period 2) and then falls: nitrogen 3, oxygen 2, fluorine 1, neon 0.",
        },
      ],
    },
  ],
};
