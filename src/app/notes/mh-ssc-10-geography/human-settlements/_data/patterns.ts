import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_HS_PATTERNS_NOTE: SubtopicNote = {
  subtopicName: "Settlement Patterns",
  title: "Settlement Patterns: Nucleated and Dispersed Settlements in India and Brazil",
  oneLineDefinition:
    "A settlement pattern is the way houses are spread over the land: close together in a nucleated settlement, scattered in a dispersed one.",
  whyItMatters:
    "Seven questions, three of them from board papers: the type of settlement in the North Indian plains (2020), matching Sao Paulo with a nucleated settlement (2025) and the geographical reason why Sao Paulo has a nucleated settlement (2026). The other four come from the book's exercise on where nucleated and dispersed settlements are found.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssyhs-india-patterns",
      name: "Nucleated and dispersed settlements in India",
      intuition:
        "Where the land is level, cultivated and has water, families build their houses close together and farm the fields around the village. Where the land is cut up, sloping or forested, houses stand far apart.",
      definition:
        "In India we see a **variety of settlement patterns** because of the variety of **climatic factors**, **availability of water**, **slope of the land** and **level of development**.\n\n" +
        "- **Nucleated (concentrated) settlements:** houses close together. They are found throughout the **plateau region of the Narmada Valley**, the **paddy lands of Bihar and U.P.**, the **Vindhyan Plateau** and several other **cultivated parts** of India.\n" +
        "- **Dispersed settlements:** houses scattered. They are found in the **tribal parts of central India**, **eastern and southern Rajasthan**, the **Himalayan slopes** and land with **dissected and uneven topography**.\n\n" +
        "The book's photographs of India (figure 7.1) show one village of each kind: identify the type from how close the houses stand.",
      table: {
        columns: ["Region of India", "Settlement pattern"],
        rows: [
          { cells: ["Plateau region of the Narmada Valley", "Nucleated"], pyqExampleId: "9f0d890f-0f65-40b8-aae7-bf814bb71a15", noteAmber: "The book's exercise asks what gathers settlements here: cultivable land." },
          { cells: ["Paddy lands of Bihar and U.P.", "Nucleated"], pyqExampleId: "05ba2782-ff77-40a1-a26b-1b40bd04b5b4", noteAmber: "Board 2020 asked the type of settlement in the North Indian plains: nucleated." },
          { cells: ["Vindhyan Plateau", "Nucleated"] },
          { cells: ["Tribal parts of central India", "Dispersed"] },
          { cells: ["Eastern and southern Rajasthan", "Dispersed"] },
          { cells: ["Himalayan slopes", "Dispersed"], pyqExampleId: "57a65e26-9d0a-470d-9666-a14d88103dc3", noteAmber: "The book's exercise asks where dispersed settlements are found: hilly areas." },
          { cells: ["Land with dissected and uneven topography", "Dispersed"] },
        ],
      },
      pyqExampleId: "05ba2782-ff77-40a1-a26b-1b40bd04b5b4",
      selfCheckExample: {
        prompt: "Houses on the Himalayan slopes stand far apart from one another. Name this settlement pattern and give the reason.",
        steps: [
          "Scattered houses make a dispersed settlement.",
          "The book places dispersed settlements on the Himalayan slopes and on land with dissected and uneven topography, where the slope of the land does not let houses gather.",
        ],
        answer: "Dispersed settlement, because of the sloping, uneven land.",
      },
      practiceSet: [
        { prompt: "Name the settlement pattern found on the Vindhyan Plateau.", answer: "Nucleated" },
        { prompt: "Name the settlement pattern found in eastern and southern Rajasthan.", answer: "Dispersed" },
        { prompt: "Write the four factors that give India a variety of settlement patterns.", answer: "Climatic factors, availability of water, slope of the land and level of development" },
      ],
      traps: [
        {
          title: "Concentrated means nucleated",
          body: "The exercise uses the word concentrated. It means the same as nucleated: houses close together. In the Narmada Valley it is the **cultivable land** that gathers them, not forest or industries.",
        },
        {
          title: "Rivers gather, slopes scatter",
          body: "Dispersed settlements are found in **hilly areas**: the Himalayan slopes and dissected, uneven land. Do not pick rivers or transport routes; those draw houses together.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssyhs-brazil-patterns",
      name: "Settlement patterns in Brazil",
      intuition:
        "The first Europeans landed on Brazil's coast and stayed there. The coast had water and resources, so towns grew dense. Far inland, drought and forest kept people away.",
      definition:
        "The earlier settlements in Brazil were formed by **settlers from Europe**, mainly in the **coastal areas**. These settlements have developed and are now **densely populated**.\n\n" +
        "The coastal climate is **hot and humid** and flat land is **limited** by rugged topography. Even so, the region has a **good water supply** and a **large range of natural resources**.\n\n" +
        "**Why the Sao Paulo area is a nucleated settlement:**\n" +
        "- An extensive area under **rich soil**, ideal for growing **coffee**.\n" +
        "- A large supply of **natural minerals** close by, such as **iron ore**.\n" +
        "- A **steady energy supply**.\n" +
        "- A **good transport system** in the South Eastern area.\n\n" +
        "**Where settlements are sparse:** rural areas such as the **north-east Highlands**, which suffer from **extreme droughts**, and the **central part** of Brazil, covered by dense equatorial rainforest.",
      table: {
        columns: ["Part of Brazil", "Settlement pattern", "Main reason in the book"],
        rows: [
          { cells: ["Sao Paulo (south-east)", "Nucleated", "Rich soil for coffee, iron ore close by, steady energy supply, good transport"], pyqExampleId: "7f24d0ab-081a-43a8-91f9-be932d03946a", noteAmber: "Board 2025 matched Sao Paulo with nucleated settlement; board 2026 asked the reason." },
          { cells: ["Eastern coastal areas", "Dense", "Good water supply and a large range of natural resources"] },
          { cells: ["North-east Highlands", "Sparse (dispersed)", "Extreme droughts make agriculture difficult"], pyqExampleId: "c2900e50-6854-4bbc-8305-6ae491c4265c", noteAmber: "The book's exercise asks the type found here: dispersed." },
          { cells: ["Central part (Amazon basin)", "Sparse", "Thick, dense equatorial rainforest and an unhealthy climate"] },
        ],
      },
      pyqExampleId: "69037096-6431-472c-b362-ff15903549c3",
      selfCheckExample: {
        prompt: "Brazil's coastal climate is hot and humid and its flat land is limited. Why is the coast still densely settled?",
        steps: [
          "A hot, humid climate and limited flat land would keep people away.",
          "But the coastal region has a good water supply and a large range of natural resources, and the first European settlers lived there.",
        ],
        answer: "Because it has a good water supply and a large range of natural resources.",
      },
      practiceSet: [
        { prompt: "Who formed the earlier settlements in Brazil, and in which areas?", answer: "Settlers from Europe, mainly in the coastal areas" },
        { prompt: "Which crop is the rich soil of the Sao Paulo area ideal for?", answer: "Coffee" },
        { prompt: "Name the type of settlement found in the north-east Highlands of Brazil.", answer: "Dispersed (sparse) settlement" },
      ],
      traps: [
        {
          title: "Give all four reasons for Sao Paulo",
          body: "Rich soil for coffee, iron ore close by, a steady energy supply and a good transport system. An answer that names only the soil is incomplete for a reason question.",
        },
        {
          title: "Hot and humid does not mean empty",
          body: "The coast is densely settled **in spite of** its hot, humid climate and limited flat land. The book's reason is its good water supply and large range of natural resources.",
        },
      ],
    },
  ],
};
