import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SS_AMORPHOUS_NOTE: SubtopicNote = {
  subtopicName: "Amorphous and Crystalline Solids",
  title: "Amorphous and Crystalline Solids",
  oneLineDefinition:
    "A crystalline solid has its particles in a regular pattern repeated through the whole solid (long-range order), a sharp melting point and anisotropy; an amorphous solid such as glass has only short-range order, softens over a range and is isotropic.",
  whyItMatters:
    "3 questions: one each from 2023, 2024 and 2025. The 2023 short answer asks what crystalline solids are with an example; the 2024 and 2025 MCQs both pick glass as the solid that is not crystalline.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcss-amorphous",
      name: "Crystalline against amorphous",
      intuition:
        "In a crystal the same small pattern repeats again and again in every direction, like tiles on a floor. In glass the particles are frozen in place as they were in the liquid, so the order lasts only a few particles.",
      definition:
        "- **Crystalline:** long-range order; sharp melting point; definite heat of fusion; **anisotropic** (properties differ with direction); cleave along planes. Examples: NaCl, quartz, diamond, copper, ice.\n" +
        "- **Amorphous:** short-range order only; soften over a range of temperature; **isotropic**; irregular cut surfaces. Examples: **glass**, rubber, plastics, amorphous silica.\n" +
        "- Glass is sometimes called a **supercooled liquid** because it flows very slowly.",
      table: {
        columns: ["Property", "Crystalline", "Amorphous"],
        rows: [
          { cells: ["Order", "Long range", "Short range"] },
          { cells: ["Melting", "Sharp melting point", "Softens over a range"] },
          { cells: ["Physical properties", "Anisotropic", "Isotropic"] },
          { cells: ["Examples", "NaCl, quartz, diamond", "Glass, rubber, plastics"] },
        ],
      },
      practiceSet: [
        { prompt: "Is quartz crystalline or amorphous?", answer: "Crystalline (glass is the amorphous form of silica)" },
        { prompt: "Why is glass called a supercooled liquid?", answer: "It has no long-range order and flows very slowly" },
        { prompt: "Which kind of solid is anisotropic?", answer: "Crystalline" },
      ],
      pyqExampleId: "8932e707-828b-4e75-bed2-b45a2960a2b0",
      traps: [
        {
          title: "Graphite or rhombic sulphur as amorphous",
          body: "Graphite, diamond, common salt and rhombic sulphur are all crystalline. Glass is the usual amorphous answer.",
        },
        {
          title: "Anisotropic for amorphous",
          body: "Amorphous solids are ISOTROPIC: with no long-range order, they look the same in every direction.",
        },
      ],
    },
  ],
};
