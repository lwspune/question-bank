import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_TT_TOURISM_NOTE: SubtopicNote = {
  subtopicName: "Types of Tourism",
  title: "Types of Tourism: What Draws Tourists to Brazil and India",
  oneLineDefinition:
    "Brazil draws tourists with its beaches, islands, Amazon forests, wildlife and great cities, and is developing ecotourism fast; India draws them for heritage, adventure, cultural, health and business tourism.",
  whyItMatters:
    "Ten questions, eight of them from board papers: Brazil's famous dance (2020 and 2026) and popular sport (2022), Rio de Janeiro as a tourist place (2022), why ecotourism is being developed more in Brazil (2022), a wrong pair of Indian tourist places (2024), Naldurg fort (2026) and measures to conserve historical places (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssytt-brazil-tourism",
      name: "Tourism in Brazil and ecotourism",
      intuition:
        "Brazil's biggest attraction is its nature: beaches, islands and the Amazon forest. Nature that is easily spoiled has to be shown to tourists carefully, and that careful kind of travel is ecotourism.",
      definition:
        "**What attracts international tourists to Brazil:**\n" +
        "- **Clean, white sand beaches**, an attractive seacoast and **beautiful islands**.\n" +
        "- **Orchards**, the **deep, dense forests of the Amazon**, and various **birds and animals**.\n" +
        "- The new capital city **Brasilia** is also a tourist attraction. **Rio de Janeiro** and **Sao Paulo** are large cities which attract lots of tourists.\n" +
        "- Tourism is an **important economic activity** in several regions of the country.\n\n" +
        "**Ecotourism:** looking at the **sensitivity of the natural resources** in Brazil, ecotourism is developing at a **faster rate** in Brazil.\n\n" +
        "The book's pictures of Brazil include the beach at Rio de Janeiro, marine tourism and the football stadium at Manaus. Brazil is famous for the **Samba** dance, and **football** is a very popular sport there.",
      table: {
        columns: ["Kind of attraction", "Examples in Brazil"],
        rows: [
          { cells: ["Natural", "White sand beaches, seacoast, islands, orchards, Amazon forests, birds and animals"], pyqExampleId: "15c1f4ec-0a55-46a0-bdc6-5183c60958dd", noteAmber: "The book's exercise asks which factors attract tourists to Brazil." },
          { cells: ["Cities", "Brasilia (the new capital), Rio de Janeiro, Sao Paulo"], pyqExampleId: "6dfba297-262f-460c-9795-de93406e3672", noteAmber: "Board 2022 matched Rio de Janeiro with tourist place." },
          { cells: ["Ecotourism", "Developing fast because Brazil's natural resources are sensitive"], pyqExampleId: "d1366ec1-38f4-4b29-9843-5968a5b84a14", noteAmber: "Board 2022 asked why ecotourism is being developed more in Brazil." },
          { cells: ["Dance and sport", "Samba dance; football"], pyqExampleId: "2de444da-87bd-4a05-8990-c4635e48e4a7", noteAmber: "Board 2020 and 2026 asked Brazil's famous dance; board 2022 its popular sport." },
        ],
      },
      pyqExampleId: "d1366ec1-38f4-4b29-9843-5968a5b84a14",
      selfCheckExample: {
        prompt: "Name three cities of Brazil that attract tourists.",
        steps: [
          "The book names the new capital and two large cities.",
          "Brasilia, Rio de Janeiro and Sao Paulo.",
        ],
        answer: "Brasilia, Rio de Janeiro and Sao Paulo.",
      },
      practiceSet: [
        { prompt: "Name two natural attractions of Brazil.", answer: "Any two: white sand beaches, attractive seacoast, beautiful islands, orchards, Amazon forests, birds and animals" },
        { prompt: "Which dance is Brazil famous for?", answer: "Samba" },
        { prompt: "Which sport is very popular in Brazil?", answer: "Football" },
      ],
      traps: [
        {
          title: "Ecotourism: say why it suits Brazil",
          body: "The book's reason is the **sensitivity of Brazil's natural resources**: the Amazon forests, birds, animals, beaches and islands must be enjoyed without being spoiled. Listing attractions without this reason is only half an answer.",
        },
        {
          title: "Samba is Brazil's",
          body: "Samba is Brazil's dance. Bihu, Bhangra, Bharatanatyam and Kathak are Indian dances, so they are the wrong matches for Brazil.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssytt-india-tourism",
      name: "Tourism in India and its heritage",
      intuition:
        "India's past is its great tourist resource: caves, forts and old cities. Looking after them keeps tourists coming.",
      definition:
        "- Foreign tourists visit India for **heritage, adventure, cultural, health and business tourism**. **Ecotourism** is also being given a boost.\n" +
        "- Considering the **heritage of India**, there are plenty of opportunities for tourism in many parts of the country, and many places are being developed for it.\n" +
        "- The book's pictures of India include the **Gateway of India** (Mumbai), the **Ajanta Caves** and Guwahati in Assam.\n\n" +
        "**Forts, the heritage of our State:** the book's field visit (chapter 1) shows three kinds of fort. **Sinhagad** is a **hill fort**, built on a hill. **Naldurg** is a **fort on the land**. **Kolaba (Alibag) fort** is a **sea fort**, built on a wave-cut platform and surrounded by sea water.\n\n" +
        "**Conserving historical places** (an opinion answer): these places are our heritage and the base of heritage tourism. Suggest steps such as keeping them clean, not writing or scratching on walls, careful repair, and spreading awareness among visitors.",
      table: {
        columns: ["Place or fort", "What to remember"],
        rows: [
          { cells: ["Gateway of India", "Mumbai"], pyqExampleId: "871cd2d2-6749-49a6-a850-aaaf9d515f4c", noteAmber: "Board 2024 asked the wrong pair: Taj Mahal with New Delhi (the Taj Mahal is at Agra)." },
          { cells: ["Ajanta Caves", "Caves shown in the book among India's tourist sites"] },
          { cells: ["Sinhagad", "Hill fort"] },
          { cells: ["Naldurg", "Fort on the land, not on a hill"], pyqExampleId: "dfe97cf4-6c6f-4fa2-8fc7-2d6ad4d5ad6d", noteAmber: "Board 2026: \"Naldurg is a hill fort\" is wrong." },
          { cells: ["Kolaba (Alibag) fort", "Sea fort"] },
          { cells: ["Historical places", "Our heritage; conserve them"], pyqExampleId: "1aee7bcf-860d-4554-9554-928d6905d08d", noteAmber: "Board 2026 asked your measures for conserving historical places." },
        ],
      },
      pyqExampleId: "871cd2d2-6749-49a6-a850-aaaf9d515f4c",
      selfCheckExample: {
        prompt: "Name the five kinds of tourism for which foreign tourists visit India.",
        steps: [
          "The book lists the purposes of foreign tourists in India.",
          "Heritage, adventure, cultural, health and business tourism.",
        ],
        answer: "Heritage, adventure, cultural, health and business tourism.",
      },
      practiceSet: [
        { prompt: "What kind of fort is Sinhagad?", answer: "A hill fort" },
        { prompt: "What kind of fort is Kolaba (Alibag) fort?", answer: "A sea fort" },
        { prompt: "Which kind of tourism, besides heritage tourism, is being given a boost in India?", answer: "Ecotourism" },
      ],
      traps: [
        {
          title: "Three kinds of fort",
          body: "Hill fort (Sinhagad), land fort (Naldurg), sea fort (Kolaba). A right or wrong item that calls Naldurg a hill fort is **wrong**: correct it to \"Naldurg is a land fort\".",
        },
        {
          title: "An opinion answer still needs points",
          body: "For measures to conserve historical places, write at least four separate measures, each in its own sentence, and open with why these places matter (they are our heritage).",
        },
      ],
    },
  ],
};
