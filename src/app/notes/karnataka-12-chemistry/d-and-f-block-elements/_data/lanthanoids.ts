import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_DF_LANTHANOIDS_NOTE: SubtopicNote = {
  subtopicName: "The Lanthanoids",
  title: "Lanthanoid Contraction and the Oxidation States of the Lanthanoids",
  oneLineDefinition:
    "The lanthanoids, Ce to Lu, fill the 4f subshell; their radii fall steadily from lanthanum to lutetium (the lanthanoid contraction), and they keep mainly to +3, with cerium the best known +4.",
  whyItMatters:
    "5 questions, and lanthanoid contraction is in four of them: asked at every sitting in the bank, with two consequences (2024 and 2026 Exam 1, 3 marks), one consequence (2026 Exam 2, 2 marks), and with the oxidation states of lanthanoids and actinoids compared (2025, 3 marks). A 2026 (Exam 2) blank asks the lanthanoid well known for the +4 state.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacdf-ln-contraction",
      name: "Lanthanoid contraction and its consequences",
      intuition:
        "Walk along the lanthanoids and each step adds a proton to the nucleus and an electron to the 4f subshell. A 4f electron is a poor screen for its neighbours, so each new proton is felt a little more, and the atom is pulled in a little tighter every time.",
      definition:
        "- **Definition:** the steady decrease in the atomic and ionic radii of the lanthanoids from lanthanum to lutetium with increasing atomic number.\n" +
        "- **Cause:** the imperfect shielding of one electron by another in the same subshell. Each added electron enters 4f, and 4f electrons shield one another poorly from the rising nuclear charge.\n" +
        "- The fall is regular for the M³⁺ ions; for the atoms it is not quite regular.\n" +
        "- **Consequence 1:** the second and third transition series have almost the same radii (Zr 160 pm, Hf 159 pm), so their members have very similar physical and chemical properties, much more alike than the usual family relationship would suggest.\n" +
        "- **Consequence 2:** because of these almost identical radii, zirconium and hafnium occur together in nature and are very difficult to separate.\n" +
        "- **A 3-mark answer:** the definition (1 mark), the cause in one line, and two consequences with the Zr and Hf example.",
      table: {
        columns: ["Point", "What to write"],
        rows: [
          {
            cells: ["Definition", "Steady decrease in atomic and ionic radii from La to Lu"],
            noteAmber: "Asked at every sitting in the bank: 2024, 2025 and both 2026 exams.",
          },
          { cells: ["Cause", "Poor shielding of one 4f electron by another, so the rising nuclear charge pulls harder"] },
          { cells: ["Consequence on size", "4d and 5d members of a group have nearly equal radii: Zr 160 pm, Hf 159 pm"] },
          { cells: ["Consequence on properties", "Zr and Hf are very alike, occur together in nature and are hard to separate"] },
        ],
      },
      practiceSet: [
        { prompt: "Zirconium and titanium are in the same group, and so are zirconium and hafnium. Which pair is closer in size, and why?", answer: "Zirconium and hafnium: the lanthanoid contraction cancels the size increase expected from Zr to Hf" },
        { prompt: "In which subshell do the added electrons shield poorly across the lanthanoid series?", answer: "The 4f subshell" },
        { prompt: "Is the decrease in radius regular for the Ln³⁺ ions or for the metal atoms?", answer: "Regular for the Ln³⁺ ions; for the atoms it is not quite regular" },
      ],
      pyqExampleId: "550fe0b0-96c6-4210-af24-7e2e7fcefb9a",
      traps: [
        {
          title: "Saying the size increases",
          body: "Atomic number rises along the series but the radius FALLS, from lanthanum to lutetium. That fall is the contraction.",
        },
        {
          title: "\"More protons\" as the whole cause",
          body: "Every element in any period adds a proton. The reason special to the lanthanoids is the POOR SHIELDING by 4f electrons.",
        },
        {
          title: "A consequence without its example",
          body: "Name the pair: zirconium (160 pm) and hafnium (159 pm). \"Elements become similar\" with no names leaves the examiner guessing which elements you mean.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kacdf-ln-plus-four",
      name: "Oxidation states of the lanthanoids, and how the actinoids differ",
      intuition:
        "Most lanthanoids give up three electrons and stop. A few go one step further or stop one short when that leaves the 4f subshell empty, half-filled or full, because those arrangements are extra stable. Such an ion then tries to get back to +3.",
      definition:
        "- **+3** is the principal oxidation state of the lanthanoids.\n" +
        "- **+2 and +4** appear occasionally, from the extra stability of an empty, half-filled or filled f subshell.\n" +
        "- **Cerium, +4:** Ce⁴⁺ has the noble gas configuration (\\(4f^0\\)). It is a strong oxidising agent that goes back to +3 (\\(E^\\circ\\) for Ce⁴⁺/Ce³⁺ is +1.74 V).\n" +
        "- **Europium and ytterbium, +2:** Eu²⁺ (\\(4f^7\\)) is a strong reducing agent and Yb²⁺ (\\(4f^{14}\\)) is a reductant; both change to +3.\n" +
        "- Pr, Nd, Tb and Dy also show +4, but only in oxides, MO₂.\n" +
        "- **Compared with the actinoids:** both series show +3 as the common state. The actinoids show a much wider range (up to +7 for Np), because their 5f, 6d and 7s levels have comparable energies.",
      table: {
        columns: ["Ion", "f configuration", "Behaviour"],
        rows: [
          {
            cells: ["Ce⁴⁺", "4f⁰", "Strong oxidising agent, returns to +3"],
            noteAmber: "Board 2026 (Exam 2) asked, as a blank, the lanthanoid well known for the +4 state.",
          },
          { cells: ["Tb⁴⁺", "4f⁷", "Oxidising agent"] },
          { cells: ["Eu²⁺", "4f⁷", "Strong reducing agent, goes to +3"] },
          { cells: ["Yb²⁺", "4f¹⁴", "Reducing agent"] },
          {
            cells: ["Ln³⁺ (most members)", "4f¹ to 4f¹⁴", "The common, stable state"],
            noteAmber: "Board 2025 asked one similarity and one difference between lanthanoids and actinoids in oxidation states.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Is Eu²⁺ an oxidising agent or a reducing agent?", answer: "A strong reducing agent: it gives up an electron to reach the common +3 state" },
        { prompt: "Name a lanthanoid other than cerium that shows +4, and say in what kind of compound.", answer: "Pr, Nd, Tb or Dy, but only in oxides of formula MO₂" },
        { prompt: "Why is Ce⁴⁺ a good oxidising agent?", answer: "It readily takes an electron to return to the common +3 state (E° for Ce⁴⁺/Ce³⁺ is +1.74 V)" },
      ],
      pyqExampleId: "c1fe375a-747a-468e-be69-830d8307d4f3",
      traps: [
        {
          title: "Calling +4 the common state",
          body: "Ce⁴⁺ is a special case, and it is an oxidising agent because it wants to go BACK to +3. The state common to the lanthanoids is +3.",
        },
        {
          title: "A comparison with one side",
          body: "\"Actinoids show many oxidation states\" is half a difference. Say what the lanthanoids do on the same point: mainly +3, with only a few +2 and +4.",
        },
      ],
    },
  ],
};
