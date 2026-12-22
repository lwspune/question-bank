import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_GIP_FORESTS_NOTE: SubtopicNote = {
  subtopicName: "Forests and Natural Vegetation of India",
  title: "Forests and Natural Vegetation of India",
  oneLineDefinition:
    "India's forest types sorted by how much rain they get, the trees that mark each one, and the state that tops the forest-cover figures.",
  whyItMatters:
    "Eight questions in the bank: six from the June shifts and two from the May shifts, with six EASY and two MODERATE. Half of them ask which forest fits a rainfall, a region or a habit; the other half name a tree, or a record, and ask where it belongs. One rainfall ladder answers most of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrugipfo-types",
      name: "The rainfall ladder of forest types",
      intuition:
        "Rain decides the forest. With rain all year the trees never need to drop their leaves, so the forest stays green. With a long dry season the trees shed their leaves to save water. " +
        "Where it hardly rains, only thorny shrubs survive, and they stay bare for most of the year.",
      definition:
        "Climb the ladder by yearly rainfall:\n" +
        "- **Tropical evergreen (rain) forest**: **over 200 cm**, with high heat and humidity. The **Western Ghats**, the **north-east** and the **Andaman and Nicobar** Islands. Trees: ebony, mahogany, rosewood.\n" +
        "- **Tropical deciduous (monsoon) forest**: about **70 to 200 cm**. The **most widespread** vegetation of India. The trees shed their leaves in the dry season.\n" +
        "- **Tropical thorn forest and scrub**: **under 70 cm** (the driest parts under 50 cm). Mainly **western Rajasthan**, with parts of Gujarat, Punjab and Haryana. Acacia, babool, cactus and euphorbia; the plants stay **leafless for most of the year**.\n" +
        "- **Montane forest**: changes with height in the Himalaya, from broad-leaved trees to conifers and then alpine grass.\n" +
        "- **Mangrove (tidal) forest**: on the river deltas of the east coast, the largest being the **Sundarbans** of the Ganga and Brahmaputra delta.",
      table: {
        columns: ["Forest type", "Yearly rainfall", "Where"],
        rows: [
          { cells: ["Tropical evergreen", "Over 200 cm", "Western Ghats, north-east, Andaman and Nicobar"], pyqExampleId: "7d4b0503-10da-4dbe-9f80-1fd81b96b52e" },
          { cells: ["Tropical deciduous", "70 to 200 cm", "Most of India, the widest spread"], pyqExampleId: "25e205bd-3505-40c8-8e2b-356bddbf3d62" },
          { cells: ["Thorn and scrub", "Under 70 cm", "Western Rajasthan and the dry north-west"], pyqExampleId: "0a56ef3a-0772-4b92-8350-05b392a43c8c" },
          { cells: ["Mangrove", "Tidal coast", "Sundarbans and other deltas"] },
        ],
      },
      pyqExampleId: "7d4b0503-10da-4dbe-9f80-1fd81b96b52e",
      selfCheckExample: {
        prompt: "A district gets about 120 cm of rain a year, nearly all of it in the monsoon months. Which type of forest grows there naturally?",
        steps: [
          "120 cm lies between 70 and 200 cm.",
          "That band belongs to the tropical deciduous (monsoon) forest, whose trees shed their leaves in the dry season.",
        ],
        answer: "Tropical deciduous (monsoon) forest.",
      },
      practiceSet: [
        { prompt: "Which forest type grows where rainfall is over 200 cm a year?", answer: "Tropical evergreen forest" },
        { prompt: "Which forest type covers the largest area of India?", answer: "Tropical deciduous (monsoon) forest" },
        { prompt: "In which forest type do the plants stay leafless for most of the year?", answer: "Tropical thorn forest and scrub" },
        { prompt: "Which is the largest mangrove forest of India?", answer: "The Sundarbans" },
        { prompt: "Which region of India is mainly covered by thorn and scrub vegetation?", answer: "Western Rajasthan" },
      ],
      traps: [
        {
          title: "Widest spread is deciduous, not evergreen",
          body: "Evergreen forests are the richest, but the **largest area** of India is under **tropical deciduous** (monsoon) forest, because most of the country gets 70 to 200 cm of rain.",
        },
        {
          title: "Leafless most of the year means thorn forest",
          body: "Deciduous trees drop their leaves for a **season**; **thorn forest** plants stay bare for **most of the year** to save water. Evergreen, montane and mangrove forests are not leafless.",
        },
        {
          title: "Thorn scrub is the desert edge, not a coast",
          body: "Thorn and scrub vegetation belongs to **western Rajasthan** and the dry north-west. The **Malabar coast** is evergreen, the **Sundarbans** are mangrove and the **eastern Himalaya** are montane.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugipfo-trees",
      name: "Trees of each forest and the forest-cover leaders",
      intuition:
        "A tree's name tells you its forest. Teak and sal mean the monsoon forest of the plains and plateaus; deodar, pine and fir mean the cold slopes of the Himalaya. " +
        "One Himalayan tree, the walnut, also gives the wood for Kashmir's carving craft.",
      definition:
        "Trees by forest:\n" +
        "- **Tropical deciduous**: **teak** and **sal**, with sandalwood, shisham, bamboo and khair.\n" +
        "- **Tropical evergreen**: ebony, mahogany, rosewood.\n" +
        "- **Thorn**: acacia, babool, khejri, cactus.\n" +
        "- **Himalayan (montane)**: **deodar**, chir pine, fir, spruce, oak and **walnut**. **Walnut** wood is the material of **Kashmir's wood carving**.\n" +
        "- **Mangrove**: **sundari**, which gives the Sundarbans their name.\n" +
        "Forest cover, from the **India State of Forest Report 2021** of the Forest Survey of India:\n" +
        "- Highest forest cover **as a share of its area**: **Mizoram** (about 84.5%) among the states. Among the Union Territories, **Lakshadweep** is higher still.\n" +
        "- Largest forest cover **by area**: **Madhya Pradesh**.",
      table: {
        columns: ["Tree", "Forest type"],
        rows: [
          { cells: ["Teak", "Tropical deciduous"], pyqExampleId: "8a15e621-2f76-431b-8c6f-138d61637bb7" },
          { cells: ["Sal", "Tropical deciduous"], pyqExampleId: "d57a8882-a997-4e86-93fb-6f70d7825694" },
          { cells: ["Walnut", "Himalayan temperate, Kashmir carving"], pyqExampleId: "340a7995-077b-4841-bb5a-2c5bd1f4aaa4" },
          { cells: ["Deodar", "Himalayan coniferous"] },
          { cells: ["Ebony", "Tropical evergreen"] },
          { cells: ["Sundari", "Mangrove"] },
        ],
      },
      pyqExampleId: "340a7995-077b-4841-bb5a-2c5bd1f4aaa4",
      selfCheckExample: {
        prompt: "In the India State of Forest Report 2021, which state had the largest forest cover by area, and which had the highest share of its area under forest?",
        steps: [
          "By area, the largest forest cover was in Madhya Pradesh.",
          "By share of its own area, Mizoram came first among the states, with about 84.5%.",
        ],
        answer: "Madhya Pradesh by area; Mizoram by share.",
      },
      practiceSet: [
        { prompt: "Which tree gives its name to the Sundarbans mangrove forest?", answer: "Sundari" },
        { prompt: "To which forest type does ebony belong?", answer: "Tropical evergreen forest" },
        { prompt: "Which Himalayan tree is the wood of Kashmir's famous carving craft?", answer: "Walnut" },
        { prompt: "Name two trees typical of India's tropical deciduous forests.", answer: "Teak and sal" },
        { prompt: "Name two coniferous trees of the Himalayan forests.", answer: "Deodar and fir (also chir pine and spruce)" },
      ],
      traps: [
        {
          title: "Teak is the plains, pine is the mountains",
          body: "**Teak** and **sal** are trees of the **tropical deciduous** forest. **Pine, fir, oak and deodar** grow in the cold **Himalayan** forests, and the mangrove is a tidal tree.",
        },
        {
          title: "Kashmir's craft wood is walnut",
          body: "**Deodar** and **chir pine** are Himalayan timber trees, but the carved boxes and furniture of Kashmir are made of **walnut**.",
        },
        {
          title: "Share of area and total area are two records",
          body: "In the 2021 report **Mizoram** led by the **share** of its area under forest, while **Madhya Pradesh** led by total forest **area**. Read which one the question asks before you pick.",
        },
      ],
    },
  ],
};
