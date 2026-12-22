import type { SubtopicNote } from "@/app/notes/_types";

export const MP_CH_DF_COMPOUNDS_NOTE: SubtopicNote = {
  subtopicName: "Some Important Compounds of Transition Elements",
  title: "Potassium Dichromate, Potassium Permanganate and the MO₄ Ions",
  oneLineDefinition:
    "Chromate, dichromate, manganate and permanganate are oxoanions of Cr(VI), Mn(VI) and Mn(VII); the MO₄ ions are tetrahedral, and K₂Cr₂O₇ and KMnO₄ are strong oxidising agents.",
  whyItMatters:
    "3 questions: a 2025 one-word part asks the chemical formula of potassium dichromate, and 2026 asks the structure and hybridisation of the chromate ion, with the manganate ion as its OR choice.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpcdf-mo4-shape",
      name: "Shape and hybridisation of the MO₄ ions",
      intuition:
        "In each of these ions one metal atom sits at the centre of a tetrahedron with an oxygen atom at every corner, just like the carbon of methane. Four bonds pointing to four corners need four orbitals: one s and three d.",
      definition:
        "- **Chromate, CrO₄²⁻:** Cr in +6 (\\(3d^0\\)); tetrahedral; yellow.\n" +
        "- **Dichromate, Cr₂O₇²⁻:** two CrO₄ tetrahedra sharing one corner oxygen, with a Cr-O-Cr angle of 126°; orange.\n" +
        "- **Manganate, MnO₄²⁻:** Mn in +6 with one d electron; tetrahedral; green and paramagnetic.\n" +
        "- **Permanganate, MnO₄⁻:** Mn in +7 (\\(3d^0\\)); tetrahedral; purple and diamagnetic.\n" +
        "- **Hybridisation:** the metal uses one s and three d orbitals, \\(d^3s\\) (also written \\(sd^3\\)), which points four bonds to the corners of a tetrahedron. The π bonds form by overlap of oxygen p orbitals with metal d orbitals.\n" +
        "- In the answer, sketch the tetrahedron with the metal at the centre and four O atoms at the corners, and write the metal's oxidation state.",
      table: {
        columns: ["Ion", "Oxidation state of the metal", "Shape", "Colour", "Magnetic nature"],
        rows: [
          {
            cells: ["CrO₄²⁻ (chromate)", "+6", "Tetrahedral", "Yellow", "Diamagnetic"],
            noteAmber: "Board 2026 asked the structure and hybridisation of the chromate ion, with the manganate ion as the OR.",
          },
          { cells: ["Cr₂O₇²⁻ (dichromate)", "+6", "Two tetrahedra sharing a corner", "Orange", "Diamagnetic"] },
          { cells: ["MnO₄²⁻ (manganate)", "+6", "Tetrahedral", "Green", "Paramagnetic (one unpaired electron)"] },
          { cells: ["MnO₄⁻ (permanganate)", "+7", "Tetrahedral", "Purple", "Diamagnetic"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is the manganate ion paramagnetic but the permanganate ion diamagnetic?", answer: "Mn(VI) in MnO₄²⁻ has one unpaired d electron; Mn(VII) in MnO₄⁻ has none (d⁰)" },
        { prompt: "Describe the shape of the dichromate ion.", answer: "Two CrO₄ tetrahedra sharing one corner oxygen, with a Cr-O-Cr angle of 126°" },
        { prompt: "What is the oxidation state of chromium in the chromate ion and in the dichromate ion?", answer: "+6 in both" },
      ],
      pyqExampleId: "bd1f8c94-1103-4158-8f2f-9458373f8897",
      traps: [
        {
          title: "Drawing the MO₄ ions square planar",
          body: "Chromate, manganate and permanganate are all TETRAHEDRAL, with the metal at the centre and an O atom at each corner.",
        },
        {
          title: "Giving chromium +7 in dichromate",
          body: "Chromium is +6 in both chromate and dichromate. Changing one into the other is a change of pH, not of oxidation state.",
        },
        {
          title: "Mixing up manganate and permanganate",
          body: "Manganate is MnO₄²⁻ (Mn +6, green); permanganate is MnO₄⁻ (Mn +7, purple). The extra negative charge belongs to manganate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpcdf-dichromate-kmno4",
      name: "Potassium dichromate and potassium permanganate",
      intuition:
        "Both salts hold a metal in a high oxidation state, so both are hungry for electrons. That is why they are the two oxidising agents of every titration lab.",
      definition:
        "- **K₂Cr₂O₇** (orange crystals) is made from chromite ore, FeCr₂O₄. Fusion with sodium carbonate in air gives sodium chromate: \\(4\\text{FeCr}_2\\text{O}_4 + 8\\text{Na}_2\\text{CO}_3 + 7\\text{O}_2 \\rightarrow 8\\text{Na}_2\\text{CrO}_4 + 2\\text{Fe}_2\\text{O}_3 + 8\\text{CO}_2\\)\n" +
        "- Acid turns the yellow chromate into orange dichromate: \\(2\\text{Na}_2\\text{CrO}_4 + 2\\text{H}^+ \\rightarrow \\text{Na}_2\\text{Cr}_2\\text{O}_7 + 2\\text{Na}^+ + \\text{H}_2\\text{O}\\); then \\(\\text{Na}_2\\text{Cr}_2\\text{O}_7 + 2\\text{KCl} \\rightarrow \\text{K}_2\\text{Cr}_2\\text{O}_7 + 2\\text{NaCl}\\).\n" +
        "- In acid it is a strong oxidising agent: \\(\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\rightarrow 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}\\).\n" +
        "- **KMnO₄** (dark purple crystals) is made from pyrolusite, MnO₂: fusion with KOH and an oxidising agent gives green K₂MnO₄, which disproportionates in neutral or acid solution to permanganate.\n" +
        "- In acid: \\(\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\rightarrow \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}\\).",
      table: {
        columns: ["Point", "Potassium dichromate", "Potassium permanganate"],
        rows: [
          {
            cells: ["Formula", "K₂Cr₂O₇", "KMnO₄"],
            noteAmber: "Board 2025 asked the chemical formula of potassium dichromate.",
          },
          { cells: ["Ore", "Chromite, FeCr₂O₄", "Pyrolusite, MnO₂"] },
          { cells: ["Colour of crystals", "Orange", "Dark purple"] },
          { cells: ["Oxidation state of the metal", "+6", "+7"] },
          { cells: ["In acid, reduced to", "Cr³⁺ (6 electrons per Cr₂O₇²⁻)", "Mn²⁺ (5 electrons per MnO₄⁻)"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the ore from which potassium permanganate is made.", answer: "Pyrolusite, MnO₂" },
        { prompt: "What does acidified potassium dichromate become when it oxidises iron(II) ions?", answer: "Cr³⁺ ions, while Fe²⁺ becomes Fe³⁺" },
        { prompt: "Write the formula of potassium manganate.", answer: "K₂MnO₄" },
      ],
      pyqExampleId: "14286b9d-3c4f-4347-9680-f5a906a91dab",
      traps: [
        {
          title: "Writing KCr₂O₇ or K₂CrO₇",
          body: "The dichromate ion is Cr₂O₇²⁻, and two K⁺ balance its charge: K₂Cr₂O₇. K₂CrO₄ is potassium chromate, a different salt.",
        },
        {
          title: "Swapping the electron counts",
          body: "In acid, one Cr₂O₇²⁻ takes 6 electrons (two Cr going from +6 to +3); one MnO₄⁻ takes 5 (Mn going from +7 to +2).",
        },
      ],
    },
  ],
};
