import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_HS_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Factors Affecting Settlement",
  title: "Factors Affecting Settlement: Why Settlements Gather or Thin Out",
  oneLineDefinition:
    "Settlements gather where water, cultivable land, resources and transport are available, and thin out where drought, dense forest, an unhealthy climate or poor transport make life hard.",
  whyItMatters:
    "Ten questions, five of them from board papers: the odd man out among favourable factors (2025), why availability of water is a major factor (2026), and why settlements are sparse in north-eastern Brazil (2024 and 2025) and towards the Amazon basin (2024). The rest are the book's exercise, which asks the same reasons.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssyhs-four-factors",
      name: "Favourable and unfavourable factors",
      intuition:
        "People settle where living is easy: water close by, land that can be farmed, and a way to earn and move. Take those away and houses thin out.",
      definition:
        "The book names four factors behind the variety of settlement patterns: **climatic factors**, **availability of water**, **slope of the land** and **level of development**.\n\n" +
        "- **Favourable (settlements concentrate):** a good water supply, cultivable land with rich soil, natural resources such as minerals, a steady energy supply and a good transport system.\n" +
        "- **Unfavourable (settlements become sparse):** extreme droughts, thick dense forests, an unhealthy climate, dissected and uneven land, limits on using natural resources and poor transport links.",
      table: {
        columns: ["Factor", "Effect on settlement", "Example in the book"],
        rows: [
          { cells: ["Availability of water", "A good supply concentrates settlements", "Brazil's coast, densely settled for its good water supply"], pyqExampleId: "e95fceb7-2cb2-4e09-a7cb-a59df03a6180", noteAmber: "The book's exercise asks the major factor behind concentration: availability of water." },
          { cells: ["Cultivable land", "Concentrates settlements", "Nucleated settlements in the Narmada Valley and the paddy lands of Bihar and U.P."] },
          { cells: ["Slope of the land", "Dissected, uneven land scatters settlements", "Dispersed settlements on the Himalayan slopes"] },
          { cells: ["Climate", "An unfavourable climate makes settlements sparse", "The unhealthy climate of the Amazon basin; extreme droughts of north-east Brazil"], pyqExampleId: "3b583e35-9151-440b-bdae-01cd0657ce38", noteAmber: "Board 2025: unfavourable climate was the odd man out among favourable factors." },
          { cells: ["Level of development", "Resources, energy and transport concentrate settlements", "The Sao Paulo area"] },
        ],
      },
      pyqExampleId: "3b583e35-9151-440b-bdae-01cd0657ce38",
      selfCheckExample: {
        prompt: "Classify as favourable or unfavourable for settlement: extreme droughts, a good transport system, thick dense forest, iron ore close by.",
        steps: [
          "Things that make living and earning easier draw people: a good transport system, iron ore close by.",
          "Things that make living hard keep people away: extreme droughts, thick dense forest.",
        ],
        answer: "Favourable: good transport system, iron ore close by. Unfavourable: extreme droughts, thick dense forest.",
      },
      practiceSet: [
        { prompt: "Name the four factors that give India its variety of settlement patterns.", answer: "Climatic factors, availability of water, slope of the land and level of development" },
        { prompt: "Which factor scatters settlements on the Himalayan slopes?", answer: "The slope of the land (dissected, uneven topography)" },
        { prompt: "Name two things that made the Sao Paulo area a nucleated settlement.", answer: "Any two: rich soil for coffee, iron ore close by, a steady energy supply, a good transport system" },
      ],
      traps: [
        {
          title: "One factor is not an answer",
          body: "For \"Why do human settlements grow in specific locations only?\", give several factors (water, cultivable land, climate, slope, resources, transport), each with an example from India or Brazil.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyhs-water",
      name: "Availability of water",
      intuition:
        "Every family needs water each day, and every field needs it to grow a crop. A place without dependable water cannot hold many people.",
      definition:
        "**Give geographical reasons: Availability of water is a major factor affecting settlements.**\n" +
        "- **Fact:** availability of water is one of the four factors behind settlement patterns.\n" +
        "- **Principle:** people need water to live and to practise agriculture. Where water is dependable, agriculture is possible and people settle close together.\n" +
        "- **Examples:** Brazil's coast is densely settled, in spite of its hot, humid climate and limited flat land, because it has a **good water supply**. The **north-east Highlands** suffer from **extreme droughts**, agriculture is difficult there, and settlements are **sparse**.\n" +
        "- **Conclusion:** so availability of water decides whether settlements are dense or sparse.",
      table: {
        columns: ["Place", "Condition", "Settlements"],
        rows: [
          { cells: ["Eastern coast of Brazil", "Good water supply", "Dense, nucleated"], pyqExampleId: "93d6d861-fecc-4b63-83a9-bc2da336ba67", noteAmber: "Board 2026 asked this reason." },
          { cells: ["North-east Highlands of Brazil", "Extreme droughts", "Sparse"] },
          { cells: ["Narmada Valley, paddy lands of Bihar and U.P.", "Cultivated land", "Nucleated"] },
        ],
      },
      pyqExampleId: "93d6d861-fecc-4b63-83a9-bc2da336ba67",
      selfCheckExample: {
        prompt: "A region has few wells and frequent droughts. Will its settlements be dense or sparse? Give the reason.",
        steps: [
          "Without dependable water, people cannot practise agriculture.",
          "So few people can live there, as in the drought-hit north-east Highlands of Brazil.",
        ],
        answer: "Sparse, because without water agriculture is difficult and few people can settle.",
      },
      practiceSet: [
        { prompt: "Which region of Brazil suffers from extreme droughts?", answer: "The north-east Highlands" },
        { prompt: "What does the coastal region of Brazil have that makes up for its hot, humid climate?", answer: "A good water supply and a large range of natural resources" },
      ],
      traps: [
        {
          title: "State the principle, not only the fact",
          body: "\"People live near water\" is only a fact. Add why (water is needed for daily life and for agriculture) and a book example, such as the drought-hit north-east Highlands of Brazil.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyhs-brazil-density",
      name: "Dense coast, sparse north-east and interior of Brazil",
      intuition:
        "Draw a line from Brazil's crowded south-east coast into the country. The rain fails in the north-east, and the forest closes in towards the centre, so houses grow fewer as you go.",
      definition:
        "**The coast (dense):** the earliest settlers from Europe settled here. It has a **good water supply** and a **large range of natural resources**, and the Sao Paulo area has rich soil, minerals, energy and transport.\n\n" +
        "**The north-east (sparse):** rural areas such as the **north-east Highlands** suffer from **extreme droughts**, which make it difficult to practise agriculture. Hence settlements are sparse here.\n\n" +
        "**Towards the centre, the Amazon basin (sparse):** settlements become sparse as we move in towards the central part of Brazil, because:\n" +
        "- the area is covered by **thick, dense equatorial rainforests**;\n" +
        "- the climate is **unhealthy and unfit for settlement**;\n" +
        "- there are **limitations on use and exploitation of natural resources**;\n" +
        "- **transport links are poor** in the region.",
      table: {
        columns: ["Region of Brazil", "Settlements", "Reasons in the book"],
        rows: [
          { cells: ["Eastern coastal areas", "Dense", "Early European settlers, good water supply, large range of natural resources"], pyqExampleId: "7e6109d8-a26c-45c3-998e-9496c45655b0", noteAmber: "The book's exercise asks why most of Brazil's people live in the eastern coastal areas." },
          { cells: ["North-east Highlands", "Sparse", "Extreme droughts make agriculture difficult"], pyqExampleId: "0771cccb-7d85-4c8c-a6bc-94831bc73f23", noteAmber: "Board 2024 and 2025 asked this reason." },
          { cells: ["Central part, the Amazon basin", "Sparse", "Dense equatorial rainforest, unhealthy climate, limits on using resources, poor transport"], pyqExampleId: "56427c30-53bc-484f-a760-91c01effda32", noteAmber: "Board 2024 asked why settlements become sparse towards the Amazon basin." },
        ],
      },
      pyqExampleId: "0771cccb-7d85-4c8c-a6bc-94831bc73f23",
      selfCheckExample: {
        prompt: "Give two reasons why settlements become sparse as we move towards the central part of Brazil.",
        steps: [
          "The central part is the Amazon basin.",
          "The book gives four reasons: dense equatorial rainforest, an unhealthy climate, limits on using natural resources and poor transport links.",
        ],
        answer: "Any two: it is covered by thick, dense equatorial rainforest; the climate is unhealthy and unfit for settlement; use of natural resources is limited; transport links are poor.",
      },
      practiceSet: [
        { prompt: "What kind of forest covers the central part of Brazil?", answer: "Thick, dense equatorial rainforest" },
        { prompt: "Name the river basin in the interior of Brazil where settlements are sparse.", answer: "The Amazon basin" },
        { prompt: "Why are the eastern coastal areas of Brazil densely settled? Give one reason.", answer: "Any one: early European settlers settled there; good water supply; large range of natural resources" },
      ],
      traps: [
        {
          title: "Drought for the north-east, forest for the interior",
          body: "The north-east Highlands are sparse because of **extreme droughts**. Dense rainforest is the reason for the **Amazon basin**. Giving the forest reason for the north-east loses the marks.",
        },
        {
          title: "Four reasons for the Amazon basin",
          body: "Give all four: dense equatorial rainforest, an unhealthy climate, limits on using natural resources and poor transport links. Learn all four so a three-mark answer is complete.",
        },
      ],
    },
  ],
};
