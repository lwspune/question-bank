import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_DF_LANTHANOIDS_NOTE: SubtopicNote = {
  subtopicName: "The Lanthanoids",
  title: "The Lanthanoids and the Lanthanoid Contraction",
  oneLineDefinition:
    "The steady shrinking of the lanthanoid atoms and ions from lanthanum to lutetium, its cause in the poor shielding by 4f electrons, its consequences for zirconium and hafnium and for the basic strength of the hydroxides, and the +3, +2 and +4 oxidation states.",
  whyItMatters:
    "12 questions from the 2024, 2025 and 2026 papers. The lanthanoid contraction comes every year: its meaning and cause (2024, 2025, 2026), its consequences (2024, 2026), the order of basic strength of the hydroxides and oxides (2024, 2026), and in 2026 a one-mark MCQ on the block in which it is seen. The paper also asked how many oxidation states the lanthanoids show (2025), why cerium is stable in both +3 and +4 (2024), and the general configuration of the inner transition elements (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcdf-contraction",
      name: "Lanthanoid contraction and its cause",
      intuition:
        "Going from lanthanum to lutetium, each step adds one proton to the nucleus and one electron to the deep 4f subshell. The 4f electrons are poor at screening one another from the extra nuclear charge, so the whole electron cloud is pulled in a little more at every step. Fourteen small steps add up to a clear shrink.",
      definition:
        "- **Lanthanoid contraction:** the steady decrease in the atomic and ionic (Ln³⁺) radii of the lanthanoids from lanthanum to lutetium as the atomic number increases.\n" +
        "- **Cause:** the nuclear charge rises by one at each step while the added electron enters the 4f subshell. The shielding of one 4f electron by another is imperfect, less than that of one d electron by another, so the effective nuclear charge felt by the outer electrons increases and the size decreases.\n" +
        "- The decrease is regular for the Ln³⁺ ions; for the atoms it is less regular.\n" +
        "- It is a property of the **f-block** (the 4f series). The actinoids show a similar actinoid contraction.\n" +
        "- A short-note answer has four parts: the definition, the cause, one figure for the size change, and one consequence (Zr and Hf).",
      table: {
        columns: ["Ion", "Atomic number of the element", "Radius of the Ln³⁺ ion (pm)"],
        rows: [
          { cells: ["La³⁺", "57", "106"] },
          { cells: ["Nd³⁺", "60", "99"] },
          { cells: ["Gd³⁺", "64", "94"] },
          { cells: ["Ho³⁺", "67", "89"] },
          {
            cells: ["Yb³⁺", "70", "86"],
            noteAmber: "Board 2026 set a short note on the lanthanoid contraction, and an MCQ on the block in which it is seen.",
            pyqExampleId: "1c3d4850-a2a4-460f-83d0-c68c5704e16f",
          },
        ],
        caption: "The ion shrinks by about 20 pm over thirteen elements, a little at each step.",
      },
      selfCheckExample: {
        prompt: "Which is smaller, Sm³⁺ (Z = 62) or Er³⁺ (Z = 68)? Give the reason.",
        steps: [
          "Erbium comes six places after samarium in the series.",
          "Along the series the 4f electrons shield poorly, so the rising nuclear charge pulls the ion in.",
        ],
        answer: "Er³⁺ (88 pm against 96 pm for Sm³⁺), because of the lanthanoid contraction",
      },
      practiceSet: [
        { prompt: "Which subshell receives the added electrons across the lanthanoids?", answer: "4f" },
        { prompt: "Which shield the nuclear charge less well: 4f electrons or d electrons?", answer: "4f electrons" },
        { prompt: "Name the similar contraction seen in the 5f series.", answer: "The actinoid contraction" },
      ],
      pyqExampleId: "1c3d4850-a2a4-460f-83d0-c68c5704e16f",
      traps: [
        {
          title: "Defining it as a decrease in atomic number",
          body: "The contraction is a decrease in SIZE (atomic and ionic radii) while the atomic number increases. Write \"radii decrease from La to Lu\".",
        },
        {
          title: "Saying 4f electrons do not shield at all",
          body: "They do shield, only poorly: one 4f electron screens another imperfectly. \"Poor shielding\" is the phrase that earns the mark.",
        },
        {
          title: "Giving the definition without the cause",
          body: "\"Explain with reason\" needs both halves: what shrinks, and why (rising nuclear charge with poor 4f shielding).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcdf-lncons",
      name: "Consequences of the lanthanoid contraction",
      intuition:
        "Hafnium, the first element after the lanthanoids in group 4, should be bigger than zirconium above it. But the fourteen lanthanoids squeezed in before it have pulled everything in, so hafnium ends up the same size as zirconium. The shrink also makes each lanthanoid ion a little more able to pull on the oxygen of a hydroxide.",
      definition:
        "- **Second and third transition series alike in size:** Zr 160 pm and Hf 159 pm. Elements of the 4d and 5d series in the same group have very similar properties, occur together in nature and are difficult to separate.\n" +
        "- **Lanthanoids alike:** their sizes differ so little that they are very similar to one another and hard to separate.\n" +
        "- **Basic strength of the hydroxides falls from La(OH)₃ to Lu(OH)₃.** As Ln³⁺ gets smaller, it pulls harder on the oxygen, the Ln-OH bond becomes more covalent, and OH⁻ is released less readily. The oxides Ln₂O₃ follow the same order.\n" +
        "- **Increasing order of basic strength:** \\(\\text{Lu(OH)}_3 < \\dots < \\text{Ce(OH)}_3 < \\text{La(OH)}_3\\), and \\(\\text{Lu}_2\\text{O}_3 < \\dots < \\text{Ce}_2\\text{O}_3 < \\text{La}_2\\text{O}_3\\).",
      table: {
        columns: ["Consequence", "What to write"],
        rows: [
          {
            cells: ["Zr and Hf have almost the same radius", "Zr 160 pm, Hf 159 pm; so they have very similar properties, occur together and are hard to separate"],
            noteAmber: "Board 2026 asked the meaning and consequences of the lanthanoid contraction.",
            pyqExampleId: "b2511bb3-bcd9-4003-a1b9-85480707761c",
          },
          { cells: ["The lanthanoids are hard to separate", "Their ions differ very little in size, so their properties are very alike"] },
          {
            cells: ["La(OH)₃ is a stronger base than Lu(OH)₃", "Lu³⁺ is smaller, so the Lu-OH bond is more covalent and gives OH⁻ less readily"],
            pyqExampleId: "52695a0b-66cc-4799-b27a-58e207035209",
          },
          {
            cells: ["Basic strength of the oxides and hydroxides decreases from La to Lu", "Covalent character rises as the Ln³⁺ ion shrinks"],
            noteAmber: "Board 2026 asked these in increasing order of basic nature.",
            pyqExampleId: "145dd0a7-1053-41ab-8634-03b6ba6115d9",
          },
        ],
        caption: "The present NCERT book says the lanthanoid hydroxides are basic; the fall in basic strength along the series follows from the shrinking ion.",
      },
      selfCheckExample: {
        prompt: "Arrange La(OH)₃, Gd(OH)₃ and Lu(OH)₃ in increasing order of basic strength.",
        steps: [
          "Ion size falls La³⁺ > Gd³⁺ > Lu³⁺, so covalent character rises in that order.",
          "The more covalent the M-OH bond, the weaker the base.",
        ],
        answer: "Lu(OH)₃ < Gd(OH)₃ < La(OH)₃",
      },
      practiceSet: [
        { prompt: "Why are zirconium and hafnium difficult to separate?", answer: "Lanthanoid contraction gives them almost the same radius (160 and 159 pm), so their properties are very similar" },
        { prompt: "Which is the strongest base among the lanthanoid hydroxides?", answer: "La(OH)₃" },
        { prompt: "Which oxide is the least basic, La₂O₃ or Lu₂O₃?", answer: "Lu₂O₃" },
      ],
      pyqExampleId: "b2511bb3-bcd9-4003-a1b9-85480707761c",
      traps: [
        {
          title: "Writing the basic order the wrong way round",
          body: "\"Increasing order\" starts with the weakest base, Lu(OH)₃, and ends with La(OH)₃. Read whether the question wants increasing or decreasing before you write.",
        },
        {
          title: "Blaming the group for Zr and Hf",
          body: "Being in the same group does not make two elements the same size; Ti is much smaller than Zr. The equal size of Zr and Hf is a consequence of the lanthanoid contraction.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcdf-lnox",
      name: "Oxidation states of the lanthanoids",
      intuition:
        "Every lanthanoid is comfortable at +3. A few step to +2 or +4 when that leaves the 4f subshell empty, half-filled or full, but they would rather go back to +3. That is why Ce⁴⁺ is an oxidising agent and Eu²⁺ a reducing agent.",
      definition:
        "- **General configuration of the lanthanoids:** \\([\\text{Xe}]4f^{1-14}5d^{0-1}6s^2\\); of the actinoids \\([\\text{Rn}]5f^{1-14}6d^{0-1}7s^2\\).\n" +
        "- **+3** is the principal oxidation state of all the lanthanoids.\n" +
        "- **+4:** Ce⁴⁺ (\\(4f^0\\), noble gas configuration) is a strong oxidant that reverts to +3; \\(E^\\circ(\\text{Ce}^{4+}/\\text{Ce}^{3+}) = +1.74\\) V. Tb⁴⁺ (\\(4f^7\\)) is also an oxidant. Pr, Nd, Tb and Dy show +4 only in oxides, MO₂.\n" +
        "- **+2:** Eu²⁺ (\\(4f^7\\)) and Yb²⁺ (\\(4f^{14}\\)) are reducing agents that change to +3; samarium behaves like europium.\n" +
        "- So the lanthanoids show three oxidation states, +2, +3 and +4, with +3 by far the most common. These extra states come from the extra stability of empty, half-filled and filled f subshells.\n" +
        "- Neither La³⁺ nor Lu³⁺ is coloured; most other Ln³⁺ ions are.",
      table: {
        columns: ["Ion", "4f configuration", "Behaviour"],
        rows: [
          {
            cells: ["Ce⁴⁺", "4f⁰", "Oxidising agent; returns to Ce³⁺"],
            noteAmber: "Board 2024 asked why cerium (58) is stable in both +3 and +4.",
            pyqExampleId: "3afbac95-33cd-4c21-9c05-af089b87a626",
          },
          { cells: ["Tb⁴⁺", "4f⁷", "Oxidising agent"] },
          { cells: ["Eu²⁺", "4f⁷", "Reducing agent; changes to Eu³⁺"] },
          { cells: ["Yb²⁺", "4f¹⁴", "Reducing agent"] },
          {
            cells: ["Most Ln³⁺", "4f¹ to 4f¹⁴", "The common, stable state"],
            pyqExampleId: "7d1bc975-8c7a-4cee-bd41-ca233d90de22",
          },
        ],
        caption: "Ce is [Xe]4f¹5d¹6s². Losing 6s² and 5d¹ gives Ce³⁺ (4f¹); losing the 4f electron as well gives Ce⁴⁺ (4f⁰).",
      },
      selfCheckExample: {
        prompt: "Europium (Z = 63) is [Xe]4f⁷6s². Why does it form a Eu²⁺ ion, and is Eu²⁺ oxidising or reducing?",
        steps: [
          "Losing the two 6s electrons leaves 4f⁷, a half-filled f subshell, which is extra stable.",
          "+3 is still the common state, so Eu²⁺ readily gives up one more electron.",
        ],
        answer: "Eu²⁺ has the half-filled 4f⁷ configuration; it is a strong reducing agent",
      },
      practiceSet: [
        { prompt: "What is the principal oxidation state of the lanthanoids?", answer: "+3" },
        { prompt: "Write the general outer configuration of the lanthanoids.", answer: "\\([\\text{Xe}]4f^{1-14}5d^{0-1}6s^2\\)" },
        { prompt: "Which two Ln³⁺ ions are colourless?", answer: "La³⁺ (4f⁰) and Lu³⁺ (4f¹⁴)" },
      ],
      pyqExampleId: "3afbac95-33cd-4c21-9c05-af089b87a626",
      traps: [
        {
          title: "Calling Ce⁴⁺ a reducing agent",
          body: "Ce⁴⁺ tends to go back to Ce³⁺ by TAKING an electron, so it is an oxidising agent. Eu²⁺ and Yb²⁺ GIVE an electron to reach +3, so they are reducing.",
        },
        {
          title: "Naming only +3",
          body: "Asked how many oxidation states the lanthanoids show, give three, +2, +3 and +4, then say +3 is the principal one, with one example each for +2 and +4.",
        },
      ],
    },
  ],
};
