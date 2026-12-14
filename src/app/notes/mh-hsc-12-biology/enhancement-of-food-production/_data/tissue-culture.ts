import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_EF_TISSUE_CULTURE_NOTE: SubtopicNote = {
  subtopicName: "Tissue Culture",
  title: "Plant Tissue Culture and Micropropagation",
  oneLineDefinition:
    "Growing plant cells, tissues or organs in vitro on a nutrient medium under aseptic conditions, based on totipotency: the terms explant and callus, the steps of the technique, and micropropagation with its advantages.",
  whyItMatters:
    "Both questions are recent board items: define explant and callus (2025) and four advantages of micropropagation (2026). Learn the definitions word for word and the five advantages as a list.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbef-tissue-culture",
      name: "Tissue culture technique and micropropagation",
      intuition:
        "Any living plant cell still carries the instructions for a whole plant. Feed a tiny piece the right nutrients and hormones in a sterile flask and it grows into a lump of cells, and then into thousands of identical plantlets.",
      definition:
        "Basics:\n" +
        "- **Tissue culture** grows isolated cells, tissues or organs **in vitro** on a solid or liquid nutrient medium under aseptic, controlled conditions. **Haberlandt (1902)** first conceived it.\n" +
        "- It rests on **totipotency**: the inherent ability of a living plant cell to grow, divide and give rise to a whole plant.\n" +
        "- **Explant:** the plant part (cells, tissue or organ) used for culture, taken from a growing stock plant.\n" +
        "- **Callus:** a mass of **undifferentiated cells** formed when the explant's cells divide and redivide on a solid medium. It can be induced to form roots (**rhizogenesis**) and shoots (**caulogenesis**).\n" +
        "- The usual medium is **MS (Murashige and Skoog)**, with minerals, carbohydrates, vitamins, growth hormones and agar.\n" +
        "- Types: callus culture (solid medium) and **suspension culture** (liquid medium, kept shaking).\n\n" +
        "Aseptic conditions and steps:\n" +
        "- Medium sterilised in an **autoclave** at **15 lb/sq inch for 20 minutes**; explant sterilised with 20% ethyl alcohol and 0.1% HgCl₂; inoculation in a **laminar air flow** cabinet. Temperature 18 to 20 °C, pH 5 to 5.8.\n" +
        "- Steps: prepare and sterilise the medium, prepare the explant, inoculate, incubate (callus in 2 to 3 weeks), **subculture**, organogenesis (roots and shoots), and **hardening** of plantlets in sterile soil.\n\n" +
        "**Micropropagation (clonal propagation)** is used commercially for orchids, *Chrysanthemum*, *Eucalyptus*, banana, grapes and *Citrus* (banana varieties Shrimati, Basarai and G-9 in Maharashtra). Its advantages:\n" +
        "- Rapid multiplication of plants.\n" +
        "- Many plantlets in a short time and a small space.\n" +
        "- Plants all year round, independent of seasons.\n" +
        "- **Genetically identical clones**, so desirable characters and sex stay constant.\n" +
        "- Rare and endangered plants can be multiplied and saved.",
      table: {
        columns: ["Basis", "Callus culture", "Suspension culture"],
        rows: [
          {
            cells: ["Medium", "Solid (with agar)", "Liquid"],
            pyqExampleId: "67f024f7-c5a8-456a-be3c-af08b6f235d0",
          },
          { cells: ["Explant", "Tissue piece", "Single cells or small groups"] },
          { cells: ["Shaker", "Not needed", "Needed for constant mixing"] },
        ],
      },
      pyqExampleId: "6ca1d432-2ce4-43c5-9a50-ff8bd7f65998",
      selfCheckExample: {
        prompt: "Why are plants raised by micropropagation genetically identical?",
        steps: [
          "They all arise by mitosis from cells of one explant.",
          "No meiosis or fertilisation takes place, so no new gene combinations form.",
        ],
        answer: "They are clones, formed by mitotic division of the cells of a single explant.",
      },
      practiceSet: [
        { prompt: "Define explant.", answer: "The part of a plant (cells, tissue or organ) used for growing in tissue culture" },
        { prompt: "Define callus.", answer: "A mass of undifferentiated cells formed by repeated division of the explant's cells on a solid medium" },
        { prompt: "What is totipotency?", answer: "The inherent ability of a living plant cell to grow, divide and give rise to a whole plant" },
        { prompt: "Which medium is most used in plant tissue culture?", answer: "MS (Murashige and Skoog) medium" },
        { prompt: "What is hardening?", answer: "Keeping plantlets in sterile soil in polythene bags at low light and high humidity before they go to the field" },
      ],
      traps: [
        {
          title: "Rhizogenesis is roots, caulogenesis is shoots",
          body: "**Rhizo** means root; **caulo** means stem (shoot). Swapping them is a common slip.",
        },
        {
          title: "Callus is undifferentiated",
          body: "Write callus as an **undifferentiated** mass of cells. Calling it a small plant or a root misses the point of the term.",
        },
      ],
    },
  ],
};
