import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_SS_DEFECTS_NOTE: SubtopicNote = {
  subtopicName: "Imperfections in Solids",
  title: "Imperfections in Solids: Point Defects",
  oneLineDefinition:
    "Point defects in crystals: stoichiometric defects (vacancy, interstitial, Schottky, Frenkel) and their effect on density, and non-stoichiometric defects, metal excess with F-centres and metal deficiency.",
  whyItMatters:
    "6 questions, all from the 2023 UP Board paper, the largest group in this chapter. The Schottky defect came three times (explain it, give its effect on density, draw it), and the paper also asked the interstitial defect, the F-centre, and an MCQ on which defect is not stoichiometric.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upcss-stoichiometric",
      name: "Stoichiometric defects: vacancy, interstitial, Schottky and Frenkel",
      intuition:
        "A real crystal always has a few particles out of place. In a stoichiometric defect the ratio of the particles is not changed: either a balanced set is missing, or a particle has moved to a wrong place. Missing particles make the crystal lighter for the same volume, so its density falls; extra particles squeezed in raise it; a particle that only moves leaves the density as it was.",
      definition:
        "- **Vacancy defect:** some lattice sites are empty. Density decreases.\n" +
        "- **Interstitial defect:** some particles occupy positions between the lattice sites (interstitial sites). Density increases. These two are seen in non-ionic solids.\n" +
        "- **Schottky defect:** in an ionic solid, equal numbers of cations and anions are missing, so the crystal stays neutral. **Density decreases.** Shown by highly ionic compounds with cations and anions of similar size: NaCl, KCl, CsCl, AgBr.\n" +
        "- **Frenkel (dislocation) defect:** in an ionic solid, the smaller ion (usually the cation) leaves its site and goes into an interstitial site. **Density does not change.** Shown when the ions differ greatly in size: ZnS, AgCl, AgBr, AgI.\n" +
        "- AgBr shows both Schottky and Frenkel defects.\n" +
        "- **Diagram of a Schottky defect:** a grid of alternating Na⁺ and Cl⁻ ions with one Na⁺ site and one Cl⁻ site left empty.",
      table: {
        columns: ["Defect", "What happens", "Density", "Examples"],
        rows: [
          { cells: ["Vacancy", "Some lattice sites empty", "Decreases", "Non-ionic solids"] },
          { cells: ["Interstitial", "Extra particles between lattice sites", "Increases", "Non-ionic solids"], pyqExampleId: "578e52f3-627e-460a-80e2-e2428cae3b56", noteAmber: "UP Board 2023 asked the interstitial defect." },
          { cells: ["Schottky", "Equal numbers of cations and anions missing", "Decreases", "NaCl, KCl, CsCl, AgBr"], pyqExampleId: "c77054e8-e252-4064-bd8c-36cc235421d3", noteAmber: "UP Board 2023 asked it three times, once with a diagram." },
          { cells: ["Frenkel", "Smaller ion shifts to an interstitial site", "No change", "ZnS, AgCl, AgBr, AgI"] },
        ],
      },
      practiceSet: [
        { prompt: "Which defect lowers the density of an ionic crystal?", answer: "The Schottky defect" },
        { prompt: "Why does the Frenkel defect not change the density?", answer: "No ion leaves the crystal; one only moves from its site to an interstitial site" },
        { prompt: "Name a compound that shows both Schottky and Frenkel defects.", answer: "Silver bromide, AgBr" },
      ],
      pyqExampleId: "564a36df-2f58-4fa2-bdf2-384d4bcf3a12",
      traps: [
        {
          title: "Schottky with one kind of ion",
          body: "In a Schottky defect cations AND anions are missing in equal numbers, so the crystal stays electrically neutral. Missing cations alone is a different (non-stoichiometric) defect.",
        },
        {
          title: "Frenkel moves the bigger ion",
          body: "It is the smaller ion, usually the cation such as Ag⁺ or Zn²⁺, that moves into an interstitial site.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcss-nonstoichiometric",
      name: "Non-stoichiometric defects and F-centres",
      intuition:
        "Sometimes the ratio of the ions itself is upset: a crystal ends up with a little more metal or a little less than its formula says. To stay neutral it must make up the charge somehow. An extra electron sitting in the hole left by a missing anion is the most striking way, because that trapped electron absorbs light and colours the crystal.",
      definition:
        "- **Non-stoichiometric defects** change the ratio of the particles from the one in the formula.\n" +
        "- **Metal excess by anion vacancies:** heating NaCl in sodium vapour puts Na atoms on the surface; Cl⁻ ions diffuse out to join them as NaCl, and the electrons released by the Na atoms diffuse into the crystal and occupy the anion vacancies.\n" +
        "- **F-centre:** an anion vacancy occupied by an unpaired electron (F from the German Farbe, colour). F-centres absorb visible light and colour the crystal: NaCl yellow, LiCl pink, KCl violet.\n" +
        "- **Metal excess by extra cations:** ZnO is white when cold and yellow when hot; on heating it loses oxygen, and the extra Zn²⁺ ions and their electrons go into interstitial sites.\n" +
        "- **Metal deficiency:** a metal that shows variable valency has fewer cations than the formula, with some ions in a higher oxidation state to balance the charge, as in FeO, which is really about Fe₀.₉₅O.",
      table: {
        columns: ["Defect", "How it arises", "Result"],
        rows: [
          { cells: ["Metal excess (anion vacancy)", "Electrons fill the sites of missing anions", "F-centres; coloured crystals"], pyqExampleId: "0c40f004-0b18-4946-8c45-2a2feddbb4ed", noteAmber: "UP Board 2023 MCQ: the metal excess defect is the one that is not stoichiometric." },
          { cells: ["Metal excess (extra cations)", "Extra cations and electrons in interstitial sites", "ZnO turns yellow on heating"] },
          { cells: ["Metal deficiency", "Missing cations, balanced by ions of higher charge", "FeO is really Fe₀.₉₅O"] },
        ],
      },
      practiceSet: [
        { prompt: "What colour does excess lithium give to LiCl?", answer: "Pink" },
        { prompt: "What occupies an F-centre?", answer: "An unpaired electron, in an anion vacancy" },
        { prompt: "Why is zinc oxide yellow when hot?", answer: "It loses oxygen on heating; the extra Zn²⁺ ions and electrons in interstitial sites cause a metal excess defect" },
      ],
      pyqExampleId: "9158e964-6a96-4b3c-b34f-a4d715e8f738",
      traps: [
        {
          title: "F-centre holds an ion",
          body: "An F-centre is an anion site holding an electron, not a misplaced ion. The electron gives the colour.",
        },
        {
          title: "Metal excess is not Frenkel",
          body: "Frenkel, Schottky and interstitial defects keep the formula ratio, so they are stoichiometric. Metal excess and metal deficiency change it.",
        },
      ],
    },
  ],
};
