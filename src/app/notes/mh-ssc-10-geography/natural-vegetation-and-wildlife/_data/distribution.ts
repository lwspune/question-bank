import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_NV_DISTRIBUTION_NOTE: SubtopicNote = {
  subtopicName: "Distribution of Forests",
  title: "Distribution of Forests: Where India's Forest Types Grow",
  oneLineDefinition:
    "On the book's map of India's major forest types, deciduous forests cover the largest area, evergreen forests run along the Western Ghats and the north-east, and thorny shrubs fill the dry north-west.",
  whyItMatters:
    "Two questions, both from board papers: why deciduous trees are found on a large scale in India (2025) and marking the evergreen forests of the Western Ghats on an outline map of India (2026). Both rest on the book's map of India's major forest types.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssynv-forest-map",
      name: "The map of India's major forest types",
      intuition:
        "Lay the rainfall map over the forest map and they match: wet strips grow evergreen forest, the broad middle with a dry season grows deciduous forest, and the dry west grows thorny shrubs.",
      definition:
        "The book's map **'India: Major Forest Types'** has five forest types in its index: **Evergreen Forests, Deciduous Forests, Thorny Shrubs, Himalayan Forests** and **Coastal Forests**, and it also marks the **Hot Desert** and the **Cold Desert**.\n" +
        "- **Evergreen forests:** a narrow strip along the **Western Ghats**, beside the Arabian Sea coast; also in the **north-east** and on the **Andaman and Nicobar Islands**.\n" +
        "- **Deciduous forests:** the **largest area**, across most of the country.\n" +
        "- **Thorny shrubs:** the dry **north-west**, beside the hot desert, and parts of the interior Peninsula.\n" +
        "- **Himalayan forests:** along the Himalayas in the north.\n" +
        "- **Coastal forests:** mainly on the **eastern coast**, at the Bay of Bengal.\n" +
        "- **Cold desert:** the snow-capped far north-west. **Hot desert:** the far west.\n\n" +
        "**Marking:** shade the strip, write its name and copy the shading into the index. Describe it in words: the Western Ghats run parallel to the west coast, with the Arabian Sea on their west.",
      table: {
        columns: ["Forest type on the map", "Where in India"],
        rows: [
          { cells: ["Evergreen", "Western Ghats along the west coast; north-east; Andaman and Nicobar Islands"], pyqExampleId: "03f6534e-8b7a-4272-a618-b7bb58725948", noteAmber: "Board 2026 asked to mark the evergreen forests of the Western Ghats." },
          { cells: ["Deciduous", "Most of the country: the largest area"] },
          { cells: ["Thorny shrubs", "Dry north-west and parts of the interior Peninsula"] },
          { cells: ["Himalayan", "Along the Himalayas"] },
          { cells: ["Coastal", "Mainly the eastern coast, on the Bay of Bengal"] },
        ],
      },
      pyqExampleId: "03f6534e-8b7a-4272-a618-b7bb58725948",
      selfCheckExample: {
        prompt: "On which coast of India is coastal vegetation mainly found, according to the book's forest map?",
        steps: [
          "Coastal forests grow in swampy areas, estuaries and lagoons with saline soil.",
          "On the map they lie mainly along the eastern coast, on the Bay of Bengal.",
        ],
        answer: "Mainly on the eastern coast, along the Bay of Bengal.",
      },
      practiceSet: [
        { prompt: "Which forests are shown in the snow-capped regions of the north?", answer: "Himalayan forests, with the cold desert in the far north-west" },
        { prompt: "Where in India are thorny shrubs mainly found?", answer: "In the dry north-west, beside the hot desert" },
        { prompt: "Name the five forest types in the index of the book's forest map of India.", answer: "Evergreen, deciduous, thorny shrubs, Himalayan and coastal forests" },
      ],
      traps: [
        {
          title: "Evergreen on the west, coastal on the east",
          body: "The **evergreen** strip runs along the **Western Ghats** on the west; the **coastal** (mangrove) forests lie mainly on the **eastern** coast. Shading the wrong coast loses the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssynv-deciduous-spread",
      name: "Why deciduous forests cover most of India",
      intuition:
        "Most of India gets a middling amount of rain, and it all comes in one season. A tree that drops its leaves in the dry months fits that pattern best, so it wins most of the land.",
      definition:
        "Give this reason in three steps:\n" +
        "- **Rainfall:** deciduous forests are found in regions receiving rainfall **between 1000 mm and 2000 mm**, and most of India falls in this range.\n" +
        "- **Dry season:** in dry seasons the trees **shed their leaves** so that **water is not lost due to evaporation**.\n" +
        "- **Result:** so deciduous trees such as **teak, bamboo, banyan and peepal** are found on a large scale, and deciduous forests occupy the maximum area on the forest map.\n\n" +
        "Compare: evergreen forests need **more than 2000 mm** with abundant sunlight, and thorny vegetation grows where rain is **less than 500 mm**. Both conditions cover smaller parts of India.",
      table: {
        columns: ["Step", "In the book's words"],
        rows: [
          { cells: ["Rainfall", "1000 mm to 2000 mm, the range most of India receives"] },
          { cells: ["Adaptation", "Leaves shed in dry seasons so water is not lost due to evaporation"] },
          { cells: ["Trees", "Teak, bamboo, banyan, peepal"] },
          { cells: ["Result", "Deciduous trees found on a large scale in India"], pyqExampleId: "3f8caea2-7e0f-43f3-895c-7d5126b7c647", noteAmber: "Board 2025 asked this as a geographical reason." },
        ],
      },
      pyqExampleId: "3f8caea2-7e0f-43f3-895c-7d5126b7c647",
      selfCheckExample: {
        prompt: "Why are evergreen forests limited to small parts of India?",
        steps: [
          "Evergreen forests need more than 2000 mm of rainfall on average along with abundant sunlight.",
          "Only some regions of India get so much rain, so their area is small.",
        ],
        answer: "Because they need more than 2000 mm of rain with abundant sunlight, which only a few regions of India receive.",
      },
      practiceSet: [
        { prompt: "Name four trees of India's deciduous forests.", answer: "Teak, bamboo, banyan and peepal" },
        { prompt: "Which forest type occupies the maximum area in India?", answer: "Deciduous forests" },
        { prompt: "Why do deciduous trees shed their leaves?", answer: "So that water is not lost due to evaporation in dry seasons" },
      ],
      traps: [
        {
          title: "State the range, then the leaf-shedding",
          body: "\"Deciduous trees shed leaves\" is only the fact. Add the principle: they grow in the **1000 to 2000 mm** rainfall most of India gets, and shed leaves so **water is not lost by evaporation**.",
        },
      ],
    },
  ],
};
