import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EF_TISSUE_CULTURE_NOTE: SubtopicNote = {
  subtopicName: "Tissue Culture",
  title: "Tissue Culture: Aseptic Technique, Callus and Suspension Culture",
  oneLineDefinition:
    "Growing plant cells, tissues or organs in a flask on a sterile nutrient medium, and the exact way each object is kept free of microbes.",
  whyItMatters:
    "3 questions: one from 2025 (9 April, Shift II) and two from 2026 (24 April, Shift I). All three test numbers and pairings from one paragraph of the book: what sterilises the medium, the glassware and the explant, the autoclave pressure and time, the room temperature, and which culture needs a shaker. Learn the table exactly as printed.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbef-aseptic-culture",
      name: "Aseptic conditions, callus and suspension culture",
      intuition:
        "A flask of sugary medium is a feast for every stray bacterium and fungus. If one spore gets in, it outgrows the plant cells within days. So everything that touches the culture is sterilised first, each by its own method.",
      definition:
        "**Tissue culture** grows isolated cells, tissues or organs **in vitro** on a solid or liquid nutrient medium, under aseptic and controlled conditions of light, humidity and temperature. The plant part used is the **explant**.\n" +
        "- It rests on **totipotency**: a living plant cell can divide and give rise to a whole plant. **Haberlandt (1902)** first conceived the idea.\n" +
        "- The medium holds minerals, a carbon source, vitamins, growth hormones, water and **agar** (for callus). The usual medium is **MS (Murashige and Skoog)**.\n" +
        "- Conditions in the book: temperature **18 °C to 20 °C**, medium **pH 5 to 5.8**, and aeration, especially for suspension culture.\n\n" +
        "Two cultures by the way the cells grow:\n" +
        "- **Callus culture:** on a **solid** medium. Cells of the explant divide into an unorganised mass, the **callus**, which can form roots (rhizogenesis) and shoots (caulogenesis). **No shaker** is needed.\n" +
        "- **Suspension culture:** single cells or small groups in a **liquid** medium, kept **constantly agitated** on a shaker so medium and cells stay mixed.\n" +
        "- Both die in time, so they are **subcultured** onto fresh medium. Plantlets are **hardened** in polythene bags of sterile soil, in low light and high humidity, before going to the field.",
      table: {
        columns: ["What is sterilised", "How (as the book gives it)"],
        rows: [
          { cells: ["Glassware", "Detergent, then a hot air oven"] },
          { cells: ["Nutrient medium", "Autoclave at 15 lb per square inch for 20 minutes"] },
          { cells: ["Explant", "20% ethyl alcohol and 0.1% HgCl₂, then rinsed in water"] },
          { cells: ["Inoculation chamber (laminar air flow)", "UV tube switched on for 1 hour before use"] },
        ],
      },
      pyqExampleId: "51c9bfda-3762-4edd-9194-a304f6369ca3",
      selfCheckExample: {
        prompt: "A lab grows carrot cells in a liquid medium in flasks kept on a shaker. After some weeks the cells begin to die. Name the type of culture, give the reason for the shaker, and say what the lab should do.",
        steps: [
          "Single cells in a liquid medium make a suspension culture.",
          "The shaker keeps the medium and the cells mixed and aerated.",
          "Any culture dies in time, so the cells are moved to fresh medium.",
        ],
        answer: "Suspension culture; the shaker mixes and aerates it; subculture the cells onto fresh medium.",
      },
      practiceSet: [
        { prompt: "On which ability of plant cells does tissue culture rest?", answer: "Totipotency" },
        { prompt: "Name the nutrient medium most often used for plant tissue culture.", answer: "MS (Murashige and Skoog) medium" },
        { prompt: "What is the mass of undifferentiated cells formed on a solid medium called?", answer: "Callus" },
        { prompt: "Plantlets are kept in polythene bags of sterile soil, in low light and high humidity, before planting out. What is this step called?", answer: "Hardening" },
      ],
      traps: [
        {
          title: "Oven for glass, autoclave for medium",
          body: "The swapped option pairs glassware with the autoclave. In the book the **hot air oven** sterilises **glassware**, the **autoclave** sterilises the **medium**, and **ethyl alcohol** treats the **explant**.",
        },
        {
          title: "Only suspension culture is shaken",
          body: "Callus grows on a **solid** medium and needs **no** agitation. A **liquid** suspension culture must be kept agitated. A statement saying callus needs a shaker is false.",
        },
        {
          title: "Read the numbers as Balbharati prints them",
          body: "Balbharati gives **15 lb per square inch for 20 minutes** in the autoclave and **18 °C to 20 °C** for the culture. Other guides quote 15 minutes or about 25 °C, so read the options against the book's figures.",
        },
      ],
    },
  ],
};
