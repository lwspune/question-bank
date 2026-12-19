import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_HS_URBAN_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Urban Settlements and Their Functions",
  title: "Urban Settlements: Size Classes and Functions",
  oneLineDefinition:
    "Ranking settlements by size from suburb to megacity, classifying towns by their main function with examples, and why growing cities become multi-functional.",
  whyItMatters:
    "Twenty-three questions, sixteen from board papers: a note on functional classification (2024), chains and map items on administrative and commercial cities (2025, 2026), size ordering (2025, 2026) and a 2026 passage on Greek cities.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscghs-size-classes",
      name: "Settlements by size",
      intuition:
        "As a place grows from a village to a town, a city, a metro city and a megacity, its work changes from farming to industry and services.",
      definition:
        "Settlements range from a **hamlet** to **metropolitan cities**. As size grows, the **economic character, social structure, ecology and technology** change.\n\n" +
        "India's census classifies towns by population into **Class I to Class VI** (Class I has 1,00,000 or more people). Above these are **metropolitan cities** (10 lakh or more) and **mega cities** (1 crore or more).\n\n" +
        "Size order, small to large: **suburb, city, metropolitan city, megacity**.\n\n" +
        "Not every rural settlement becomes urban: it becomes urban only when **non-agricultural work**, transport and services grow there.",
      table: {
        columns: ["Settlement", "Population (census)", "Example"],
        rows: [
          { cells: ["Class I town or city", "1,00,000 or more", "Satara"] },
          { cells: ["Metropolitan city", "10 lakh or more", "Pune"] },
          { cells: ["Mega city", "1 crore or more", "Mumbai"], pyqExampleId: "e54180c3-2671-45f9-a4ac-06cccef9908d" },
        ],
      },
      pyqExampleId: "41167bc8-ebf6-4712-963e-03dde9a465be",
      selfCheckExample: {
        prompt: "Arrange from large to small: city, megacity, suburb, metropolitan city.",
        steps: ["A megacity is the largest, then a metropolitan city, then a city.", "A suburb is a smaller town on a city's edge."],
        answer: "Megacity, metropolitan city, city, suburb.",
      },
      practiceSet: [
        { prompt: "Name a megacity on the west coast of India.", answer: "Mumbai" },
        { prompt: "Why do not all rural settlements change into urban ones?", answer: "They become urban only when non-agricultural work, transport and services grow there" },
      ],
      traps: [
        {
          title: "Ascending means small first",
          body: "Read the question's order word. **Ascending** starts with the smallest (suburb); **descending** or 'large to small' starts with the megacity.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscghs-functions",
      name: "Functional classification of towns",
      intuition:
        "Some towns are known for one thing: a capital governs, a port ships, a pilgrim town worships. But as a town grows, it picks up more and more work.",
      definition:
        "Towns and cities are classified by their **dominant or specialised function**: administrative, industrial, transport, commercial, mining, cantonment (defence), educational, religious and tourism.\n\n" +
        "Cities **do not carry out only one function**. As they grow they take on more functions, one of which may be the major one. As towns become cities and metro cities, their **complexity** increases, with changes in **land use, structure and skyline**.",
      table: {
        columns: ["Function", "Example in Maharashtra", "Example outside Maharashtra"],
        rows: [
          { cells: ["Administrative", "Mumbai (state capital)", "Delhi, Tokyo, Moscow"], pyqExampleId: "8a2120c0-a61b-4004-858f-ca6473ca9814", noteAmber: "Board 2025 chain: Administrative city, capital of the country, Tokyo." },
          { cells: ["Commercial", "Mumbai", "New York"], pyqExampleId: "9ede9838-7406-41e8-81e2-c94c71426a7a" },
          { cells: ["Industrial", "Pimpri-Chinchwad", "Jamshedpur"] },
          { cells: ["Educational", "Pune", "Oxford"] },
          { cells: ["Religious", "Pandharpur", "Varanasi"] },
          { cells: ["Tourism", "Mahabaleshwar", "Shimla"] },
        ],
      },
      pyqExampleId: "12b49ecd-00b9-496b-91bd-68beddb8abab",
      selfCheckExample: {
        prompt: "Why does a growing city become multi-functional?",
        steps: ["A growing population needs administration, trade, transport, schools and jobs.", "The city takes on each of these alongside its first function."],
        answer: "Because its growing population needs many services at once.",
      },
      practiceSet: [
        { prompt: "True or false: settlements cannot be classified according to functions.", answer: "False" },
        { prompt: "Give an example of an administrative city in Russia.", answer: "Moscow" },
      ],
      traps: [
        {
          title: "Cities have more than one function",
          body: "'When cities grow, their functions grow' is true; 'cities have only one function' is false. So **only A is correct**.",
        },
        {
          title: "Capital means administrative",
          body: "A national or state **capital** is an **administrative** city (Delhi, Tokyo, Moscow, Mumbai for Maharashtra). New York is the USA's great **commercial** city, not its capital.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscghs-settlement-passages",
      name: "Passages on settlements",
      intuition:
        "Passage questions test reading. The answer is in the passage: find the line and give it in your own short sentence.",
      definition:
        "Board and textbook passages on settlements test these ideas:\n\n" +
        "- Types of settlement: **hamlets, villages, small and large towns, isolated places, cities, conurbations**.\n" +
        "- Urban and rural areas are classified by **precise definitions** laid down by the authority (such as a census bureau).\n" +
        "- **Small settlements** have low populations and **restricted access to services** (low-order); **larger settlements** have higher populations, densities and **greater access to services** (high-order).\n" +
        "- Rural settlements may be classified by function: **farming, fishing, mining**. A settlement focused on one activity is **single functional**.\n" +
        "- Settlements can be **permanent** (a city) or **temporary** (a refugee camp).\n" +
        "- Ancient cities, such as those of **Greece**, were centres of **religion, power, trade and learning**; **Athens** may have been the largest city of its time.",
      table: {
        columns: ["Order of service", "Settlement", "Services"],
        rows: [
          { cells: ["Low-order", "Hamlet, village", "Few, everyday services"], pyqExampleId: "962ddcdc-5f5a-47ef-8126-1ab13fde879e" },
          { cells: ["High-order", "City", "Many and specialised services"] },
        ],
      },
      pyqExampleId: "cfd6c212-65ec-4d20-a1f8-06499d3e026b",
      selfCheckExample: {
        prompt: "Is a refugee camp a permanent or a temporary settlement?",
        steps: ["A refugee camp exists only while people need shelter."],
        answer: "Temporary.",
      },
      practiceSet: [
        { prompt: "What is a settlement focused on one economic activity called?", answer: "A single functional settlement" },
        { prompt: "Which have greater access to services, villages or cities?", answer: "Cities" },
      ],
      traps: [
        {
          title: "Quote the passage's figure",
          body: "If a passage gives a population or a date, write **that** figure. A different number from memory is marked wrong.",
        },
      ],
    },
  ],
};
