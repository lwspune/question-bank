import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_DF_USES_NOTE: SubtopicNote = {
  subtopicName: "Some Applications of d- and f-Block Elements",
  title: "Uses of d- and f-Block Elements: Catalysts, Steel and Mischmetall",
  oneLineDefinition:
    "Iron and steels are the chief construction materials, several transition metals and their compounds are industrial catalysts (iron, nickel, V₂O₅, the Ziegler catalyst, PdCl₂), and the lanthanoid alloy mischmetall goes into bullets, shells and lighter flints.",
  whyItMatters:
    "1 question: a 2025 fill in the blank asks which metal is the catalyst in the hydrogenation of fats. A one-mark blank wants one exact name, so learn each catalyst with its own reaction.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcdf-catalyst-uses",
      name: "Catalysts and other industrial uses",
      intuition:
        "A transition metal can change its oxidation state easily and its surface can hold reacting molecules for a moment. Those two habits make it a good catalyst, which is why most big industrial reactions in this chapter run over a d-block metal or its compound.",
      definition:
        "- **Construction:** iron and steels; steel making adds carbon and alloying metals such as Cr, Mn and Ni.\n" +
        "- **Catalysts to learn as pairs:** iron in the Haber process (ammonia from N₂ and H₂); finely divided nickel for the hydrogenation of fats; vanadium pentoxide, V₂O₅, when sulphuric acid is made and SO₂ must be oxidised; the Ziegler catalyst, TiCl₄ together with Al(CH₃)₃, when polythene is made; PdCl₂ in the Wacker process (ethyne to ethanal).\n" +
        "- **Other uses:** dry cells take MnO₂, and the battery industry also needs zinc and Ni/Cd; photography relies on light-sensitive AgBr; copper, silver and gold (group 11) are still called the coinage metals.\n" +
        "- **f-block use:** mischmetall is an alloy of roughly 95% lanthanoid metal with 5% iron and small amounts of S, C, Ca and Al. Mixed into a magnesium-based alloy it makes bullets and shells, and it is also the flint of a lighter.",
      table: {
        columns: ["Substance", "Use"],
        rows: [
          { cells: ["Iron", "Catalyst in the Haber process for ammonia"] },
          {
            cells: ["Nickel (finely divided)", "Catalyst for the hydrogenation of fats"],
            noteAmber: "Board 2025 asked this as a fill in the blank.",
          },
          { cells: ["V₂O₅", "Catalyst for oxidising SO₂ in the manufacture of sulphuric acid"] },
          { cells: ["TiCl₄ with Al(CH₃)₃", "Ziegler catalyst for polythene"] },
          { cells: ["PdCl₂", "Wacker process, ethyne to ethanal"] },
          { cells: ["AgBr", "Photography (light-sensitive)"] },
          { cells: ["MnO₂", "Dry battery cells"] },
          { cells: ["Mischmetall", "Magnesium-based alloy for bullets and shells; lighter flints"] },
        ],
      },
      practiceSet: [
        { prompt: "Which compound is the catalyst in the Wacker process?", answer: "PdCl₂ (palladium chloride)" },
        { prompt: "Name the two compounds that together form the Ziegler catalyst.", answer: "TiCl₄ and Al(CH₃)₃" },
        { prompt: "Which silver compound is used in photography, and why?", answer: "AgBr, because it is sensitive to light" },
      ],
      pyqExampleId: "31cb9736-3cfc-42c4-bdf2-e154c5d4f0a1",
      traps: [
        {
          title: "Swapping the Haber and contact catalysts",
          body: "Iron catalyses ammonia synthesis (Haber); V₂O₅ catalyses the oxidation of SO₂ for sulphuric acid. Keep each catalyst with its own reaction.",
        },
        {
          title: "Giving only TiCl₄ for the Ziegler catalyst",
          body: "The Ziegler catalyst is TiCl₄ together with Al(CH₃)₃. Naming one compound alone is incomplete.",
        },
        {
          title: "Calling mischmetall a pure lanthanoid",
          body: "Mischmetall is a mixture of metals. Lanthanoid metal makes up roughly 95% of it and iron about 5%, with small traces of other elements.",
        },
      ],
    },
  ],
};
