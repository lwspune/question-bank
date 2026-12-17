import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_PD_COASTS_NOTE: SubtopicNote = {
  subtopicName: "Coastal Plains and Islands",
  title: "Coastal Plains and Islands: Two Coasts of India, Two Coasts of Brazil",
  oneLineDefinition:
    "India's rocky, narrow western coast and depositional, delta-rich eastern coast differ sharply; Brazil's low northern coast and beach-lined eastern coast run for about 7400 km, with Marajo Island at the Amazon's mouth.",
  whyItMatters:
    "Sixteen questions, twelve of them from board papers: Marajo Island, marked or named on a map (2022, 2024 twice, 2025, 2026), the Cassino beach (2025), the coastal region of Brazil (2024), the Andaman islands as volcanic (2025), Lakshadweep on a map (2022), the island near Kolkata and the parts of the western coast on a printed map (2024), and fewer natural ports on the eastern coast (2020). Marajo Island has been asked in every board year of this bank except 2020.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssypd-india-coasts",
      name: "The western and eastern coasts of India",
      intuition:
        "Short, fast rivers rushing down the Western Ghats carry their load out to sea; long, slow rivers crossing the plateau drop theirs at the coast. That one difference shapes both coasts.",
      definition:
        "India has a long **coastline of approximately 7500 km**, on the western and eastern sides of the Peninsula. The two coasts show **remarkable dissimilarities**.\n\n" +
        "**Western coast:**\n" +
        "- Borders the **Arabian Sea**.\n" +
        "- It is **by and large a rocky coast**; at places **spurs from the Western Ghats extend right up to the coast**.\n" +
        "- Its **width is less**.\n" +
        "- Rivers from the Western Ghats are **short and swift**, so they form **estuaries and not deltas**.\n\n" +
        "**Eastern coast:**\n" +
        "- Borders the **Bay of Bengal**.\n" +
        "- It was formed by the **depositional work of rivers**: many east-flowing rivers from the Western and Eastern Ghats meet it.\n" +
        "- Because of the **gentle slope** of the land, rivers flow at **lower velocities** and **deposit their sediments** at the coast, so **deltas** are found along it.\n\n" +
        "**Fewer natural ports on the eastern coast:** the coast is built of river deposits, with deltas and sediment all along it, so it lacks the rocky, indented shore of the west.\n\n" +
        "**Names on figure 3.1:** the **Malabar Coast** in the south-west, along Kerala, and the **Coromandel Coast** in the south-east. The northern part of the western coast, along Maharashtra, is called the Konkan coast, a name this book does not print.",
      table: {
        columns: ["Point", "Western coast", "Eastern coast"],
        rows: [
          { cells: ["Sea", "Arabian Sea", "Bay of Bengal"] },
          { cells: ["Nature", "Rocky; spurs of the Western Ghats reach the coast", "Formed by the depositional work of rivers"], pyqExampleId: "d176639e-c81c-4871-a249-b8c66699bac5" },
          { cells: ["Width", "Less", "Wider, built of river deposits"] },
          { cells: ["Rivers", "Short and swift", "Long, slow on a gentle slope"] },
          { cells: ["River mouths", "Estuaries, not deltas", "Deltas"], pyqExampleId: "b60f7300-45b3-4828-98c2-c2e205f3361c", noteAmber: "Board 2020 asked why there are fewer natural ports on the eastern coast." },
          { cells: ["Named part on figure 3.1", "Malabar Coast", "Coromandel Coast"], pyqExampleId: "d6e64c06-e5a7-4f4a-8268-d520fea1e35c", noteAmber: "Board 2024 asked two parts of the western coast on a printed map." },
        ],
      },
      pyqExampleId: "d176639e-c81c-4871-a249-b8c66699bac5",
      selfCheckExample: {
        prompt: "Why do the rivers of the western coast of India form estuaries and not deltas?",
        steps: [
          "Rivers rising in the Western Ghats have only a short distance to the Arabian Sea.",
          "They are short and swift, so they do not drop their sediment at the mouth.",
        ],
        answer: "Because they are short and swift, they form estuaries, not deltas.",
      },
      practiceSet: [
        { prompt: "Approximately how long is India's coastline?", answer: "About 7500 km" },
        { prompt: "Why are deltas found along the eastern coast of India?", answer: "The gentle slope makes rivers flow slowly, so they deposit their sediment at the coast" },
        { prompt: "Name the coast labelled along Kerala on figure 3.1.", answer: "The Malabar Coast" },
      ],
      traps: [
        {
          title: "Estuaries west, deltas east",
          body: "West-flowing rivers of the Ghats form **estuaries**; east-flowing rivers form **deltas**. An answer on the dissimilarities must give both sides, point against point.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssypd-india-islands",
      name: "India's island groups",
      intuition:
        "India's two big island groups were made in two very different ways: one built up by tiny coral animals, the other pushed up by volcanoes.",
      definition:
        "India has many small and large islands along the coast of the mainland: the **coastal island group**. Besides, it has **two large groups of islands**:\n" +
        "- **Lakshadweep**, in the **Arabian Sea**: most of its islands are **atoll (coral) islands**, small in extent and not very high.\n" +
        "- **Andaman and Nicobar Islands**, in the **Bay of Bengal**: the **Andaman** islands are mainly **volcanic**, large, with **hills in their interior**. They include **Barren Island, which has the only active volcano in India**. There are **atolls in the Nicobar group** too.\n\n" +
        "**On figure 3.1:** Lakshadweep lies in the Arabian Sea off the Kerala coast; the Andaman and Nicobar Islands stretch north to south in the Bay of Bengal, with Indira Point at the south of Great Nicobar; **New Moore Island** lies in the Bay of Bengal near the mouths of the Ganga, south of Kolkata.",
      table: {
        columns: ["Island group", "Sea", "Type"],
        rows: [
          { cells: ["Lakshadweep", "Arabian Sea", "Mostly atolls (coral islands); small and low"], pyqExampleId: "07536c3d-5077-4290-a9b0-a8475e9f8d89" },
          { cells: ["Andaman Islands", "Bay of Bengal", "Mainly volcanic; large, with hills; Barren Island has India's only active volcano"], pyqExampleId: "58cdc11f-d2f6-4b19-abce-10c4f2aef288", noteAmber: "Board 2025: Andaman islands are mainly volcanic." },
          { cells: ["Nicobar Islands", "Bay of Bengal", "Atolls are found here too"] },
          { cells: ["New Moore Island", "Bay of Bengal, near the mouths of the Ganga", "An island near Kolkata"], pyqExampleId: "bf3081e8-2287-442a-b011-f894678ed272", noteAmber: "Board 2024 asked the island near Kolkata on a printed map." },
        ],
      },
      pyqExampleId: "58cdc11f-d2f6-4b19-abce-10c4f2aef288",
      selfCheckExample: {
        prompt: "Which island in India has the only active volcano, and in which group does it lie?",
        steps: ["The Andaman group is mainly volcanic.", "It includes Barren Island, which has the only active volcano in India."],
        answer: "Barren Island, in the Andaman group.",
      },
      practiceSet: [
        { prompt: "What type of islands are most of the Lakshadweep islands?", answer: "Atoll (coral) islands" },
        { prompt: "In which sea do the Lakshadweep islands lie?", answer: "The Arabian Sea" },
        { prompt: "Right or wrong: There are no atolls in the Nicobar group.", answer: "Wrong. There are atolls in the Nicobar group too." },
      ],
      traps: [
        {
          title: "Coral west, volcanic east",
          body: "**Lakshadweep** (Arabian Sea) is mostly **coral atolls**; the **Andaman** islands (Bay of Bengal) are mainly **volcanic**. Swapping them is a common slip in the fill in the blank.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssypd-brazil-coasts",
      name: "The coasts of Brazil",
      intuition:
        "Brazil's coast turns a corner at Rio Grande do Norte: before the corner it faces north and is full of river mouths; after it, it faces east and is lined with beaches.",
      definition:
        "Brazil has a **coastline of about 7400 km**, in two parts.\n\n" +
        "**Northern coast (North Atlantic coast):**\n" +
        "- Extends from **Amapa** in the north to **Rio Grande do Norte** in the east.\n" +
        "- Has the **mouths of many rivers, including the Amazon**, so it is **low-lying**.\n" +
        "- On it lie **Marajo Island** and the **Marajo and Sao Marcos Bays**.\n\n" +
        "**Eastern coast:**\n" +
        "- Extends south from Rio Grande do Norte.\n" +
        "- Receives a large number of **smaller rivers**; the **only major river** meeting the Atlantic here is the **Sao Francisco**.\n\n" +
        "**The whole coast** has a large number of **beaches and sand dune complexes**, and in some areas it is protected by **coral reefs and atoll islands**.\n\n" +
        "**Praia do Cassino (Casino Beach)** is the **southernmost beach** of the Brazilian coast on the South Atlantic Ocean. It is considered the **longest sandy beach in the world**, continuous for **more than 200 km**. On figure 3.2 it is on the south-east coast, near the border with Uruguay.",
      table: {
        columns: ["Point", "Northern coast", "Eastern coast"],
        rows: [
          { cells: ["Extent", "Amapa to Rio Grande do Norte", "Rio Grande do Norte southwards"], pyqExampleId: "dd107a1a-b22e-4d30-89c0-f07ed3e27e84" },
          { cells: ["Rivers", "Mouths of many rivers, including the Amazon", "Many smaller rivers; the Sao Francisco is the only major one"] },
          { cells: ["Nature", "Low-lying", "Beaches and sand dune complexes"], pyqExampleId: "16ddf218-c1a9-422b-ab11-f258f0595865", noteAmber: "Board 2024 asked information on the coastal region of Brazil." },
          { cells: ["Features", "Marajo Island; Marajo and Sao Marcos Bays", "Cassino beach in the far south, over 200 km long"], pyqExampleId: "e1905195-2ff1-467e-aa82-960104e11225", noteAmber: "Board 2025 asked to mark the Cassino beach." },
        ],
      },
      pyqExampleId: "e1905195-2ff1-467e-aa82-960104e11225",
      selfCheckExample: {
        prompt: "Why is the northern coast of Brazil low-lying?",
        steps: ["The northern coast has the mouths of many rivers, including the Amazon.", "So the region is low-lying."],
        answer: "Because the mouths of many rivers, including the Amazon, lie along it.",
      },
      practiceSet: [
        { prompt: "How long is Brazil's coastline?", answer: "About 7400 km" },
        { prompt: "Which is the only major river that meets the Atlantic on Brazil's eastern coast?", answer: "The Sao Francisco" },
        { prompt: "What protects the Brazilian coast in some areas?", answer: "Coral reefs and atoll islands" },
      ],
      traps: [
        {
          title: "Where the two coasts meet",
          body: "The northern coast ends and the eastern coast begins at **Rio Grande do Norte**. Writing that the northern coast runs to Rio de Janeiro is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssypd-marajo",
      name: "Marajo and Brazil's islands",
      intuition:
        "Where two big rivers reach the sea side by side, the land between their mouths can stand as a large island. That is Marajo.",
      definition:
        "- **Marajo** is a **large coastal island located between the mouths of the River Amazon and the River Tocantins**, on the northern (North Atlantic) coast.\n" +
        "- On figure 3.2 it lies at the mouth of the Amazon, almost on the Equator, beside Marajo Bay.\n" +
        "- At the Amazon's mouth a **series of islands** has developed beyond the coastline, into the Atlantic, instead of a delta (taught with the rivers).\n\n" +
        "**Brazil's islands** are of two kinds:\n" +
        "- **Coastal islands:** most of them formed by **deposition**.\n" +
        "- **Marine islands:** once part of the mainland, now **more than 300 km away** in the Atlantic; mostly **rocky**, the **tops of submerged mountains**.\n" +
        "- The islands near the coast of the **South Atlantic** are **coral islands**, called **atolls**.\n\n" +
        "To mark Marajo, shade the island at the mouth of the Amazon on the northern coast, name it and show it in the index.",
      table: {
        columns: ["Island type", "Fact from the book"],
        rows: [
          { cells: ["Marajo", "Large coastal island between the mouths of the Amazon and the Tocantins"], pyqExampleId: "a586c33d-2c1a-44de-9c55-829a32a7fa21", noteAmber: "Board 2022, 2024 (twice), 2025 and 2026 asked Marajo: marked or named on a map." },
          { cells: ["Coastal islands", "Mostly formed by deposition"] },
          { cells: ["Marine islands", "More than 300 km from the mainland; rocky tops of submerged mountains"] },
          { cells: ["Islands near the South Atlantic coast", "Coral islands (atolls)"] },
          { cells: ["Island in the North Atlantic on a board map", "Marajo"], pyqExampleId: "49de8ace-0ca1-49fe-bb92-afd41c8b5414", noteAmber: "Board 2026." },
        ],
      },
      pyqExampleId: "a586c33d-2c1a-44de-9c55-829a32a7fa21",
      selfCheckExample: {
        prompt: "How do the marine islands of Brazil differ from its coastal islands?",
        steps: [
          "Coastal islands are mostly formed by deposition, near the shore.",
          "Marine islands lie more than 300 km away and are rocky tops of submerged mountains that were once part of the mainland.",
        ],
        answer: "Coastal islands are depositional and near the coast; marine islands are rocky mountain tops far out at sea.",
      },
      practiceSet: [
        { prompt: "Between the mouths of which two rivers does Marajo Island lie?", answer: "The Amazon and the Tocantins" },
        { prompt: "What are the coral islands near Brazil's South Atlantic coast called?", answer: "Atolls" },
      ],
      traps: [
        {
          title: "Marajo is not a delta island",
          body: "The Amazon builds **no delta**. Call Marajo a large **coastal island** between the mouths of the Amazon and the Tocantins, and place it on the **northern** coast.",
        },
      ],
    },
  ],
};
