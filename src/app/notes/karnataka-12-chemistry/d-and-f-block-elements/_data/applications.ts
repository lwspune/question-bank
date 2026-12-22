import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_DF_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "Some Applications of d- and f-Block Elements",
  title: "Uses of d- and f-Block Elements: Catalysts, Steels and Mischmetall",
  oneLineDefinition:
    "Iron and steels are the chief construction materials, many transition metals and their compounds are industrial catalysts, and mischmetall, a lanthanoid and iron alloy, goes into bullets, shells and lighter flints.",
  whyItMatters:
    "1 question: a 2025 MCQ matches four catalysts with the reactions they speed up. Learn each catalyst together with its process.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kacdf-catalyst-process",
      name: "Industrial catalysts and other uses",
      intuition:
        "The properties met earlier in the chapter, several oxidation states, complexes and surfaces that hold molecules, are exactly what make these metals and compounds useful in factories. Pair each catalyst with one process and the match-the-list item becomes a recall test.",
      definition:
        "- **Construction:** iron and steels, made by reducing iron oxides, removing impurities and adding carbon and alloying metals such as Cr, Mn and Ni.\n" +
        "- **Catalysts:** V₂O₅ for the oxidation of SO₂ in making sulphuric acid; TiCl₄ with Al(CH₃)₃, the Ziegler catalyst, for polythene; iron in the Haber process for ammonia; nickel for the hydrogenation of fats; PdCl₂ for the oxidation of ethyne to ethanal in the Wacker process; nickel complexes for the polymerisation of alkynes and of other compounds such as benzene.\n" +
        "- **Other uses:** MnO₂ in dry battery cells; Zn and Ni/Cd in batteries; AgBr in photography for its sensitivity to light; Cu, Ag and Au of group 11 as the coinage metals.\n" +
        "- **f-block:** mischmetall, about 95% lanthanoid metal and 5% iron with traces of S, C, Ca and Al, is used in a magnesium-based alloy for bullets and shells, and in lighter flints. Lanthanoids are also used for alloy steels for plates and pipes.",
      table: {
        columns: ["Catalyst", "Process it catalyses"],
        rows: [
          {
            cells: ["V₂O₅", "Oxidation of SO₂ in the manufacture of sulphuric acid"],
            noteAmber: "Board 2025 asked to match four catalysts with their reactions.",
          },
          { cells: ["TiCl₄ with Al(CH₃)₃ (Ziegler catalyst)", "Manufacture of polyethylene (polythene)"] },
          { cells: ["Iron", "Haber process for ammonia from N₂ and H₂"] },
          { cells: ["Nickel", "Hydrogenation of fats"] },
          { cells: ["PdCl₂ (Wacker process)", "Oxidation of ethyne to ethanal"] },
          { cells: ["Nickel complexes", "Polymerisation of alkynes and of benzene"] },
        ],
      },
      practiceSet: [
        { prompt: "Which silver compound does the photographic industry use, and why?", answer: "AgBr, because it is sensitive to light" },
        { prompt: "Name the catalyst used for the hydrogenation of fats.", answer: "Nickel" },
        { prompt: "What is mischmetall made of, and where is it used?", answer: "About 95% lanthanoid metal and 5% iron with traces of S, C, Ca and Al; in a magnesium-based alloy for bullets and shells, and in lighter flints" },
      ],
      pyqExampleId: "df2920ff-f19e-4065-a0d0-e5049d11ac5c",
      traps: [
        {
          title: "Swapping the two nickel entries",
          body: "Nickel METAL catalyses the hydrogenation of fats; nickel COMPLEXES catalyse the polymerisation of alkynes. Read which one the list names.",
        },
        {
          title: "Giving the Ziegler catalyst one part",
          body: "The Ziegler catalyst is titanium tetrachloride WITH trimethylaluminium together. Neither alone is the answer the list wants.",
        },
        {
          title: "Calling mischmetall a pure metal",
          body: "It is an ALLOY of lanthanoid metals with iron, plus small traces of other elements.",
        },
      ],
    },
  ],
};
