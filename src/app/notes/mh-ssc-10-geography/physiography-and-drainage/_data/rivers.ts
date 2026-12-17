import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_PD_RIVERS_NOTE: SubtopicNote = {
  subtopicName: "River Systems and Drainage Basins",
  title: "River Systems and Drainage Basins: The Amazon, Brazil's Rivers and India's Two River Families",
  oneLineDefinition:
    "Brazil drains through the Amazon, the Paraguay and Parana system and the Sao Francisco, all flowing north, east or south; India's rivers are perennial Himalayan rivers and seasonal, rain-fed Peninsular rivers divided by the Western Ghats.",
  whyItMatters:
    "Twenty-nine questions, twenty-one of them from board papers: what is missing at the Amazon's mouth (2020); marking the Sao Francisco (2024), the Parana and the Paraguay (2025), and the Paraguay and the Narmada (2026); river pairs and odd ones out (2024, 2025); Manaus and the Yamuna (2025); why Himalayan rivers are perennial (2025, 2026); no west-flowing rivers in Brazil (2025); the Godavari's catchment (2026); and a 2026 drainage map of India with Brazil's Caatinga river. This page carries the most board questions in the chapter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssypd-amazon",
      name: "The Amazon basin",
      intuition:
        "The Amazon carries so much water that it simply pushes its mud out to sea. A river that cannot drop its load at the mouth builds no delta.",
      definition:
        "- The Amazon collects its **headwaters from the eastern slopes of the Andes Mountains in Peru**.\n" +
        "- It receives a **huge discharge, about 2 lakh m³/s**. So it **washes off the load** supplied from its catchment, and **sediments are not deposited even at the mouth**.\n" +
        "- The **dense network of distributaries** typical of a river mouth is **by and large absent**. Instead, a **series of islands** has developed along the mouth, beyond the coastline into the Atlantic.\n" +
        "- At the mouth the Amazon channel is **150 km wide**. **Most of its course is suitable for navigation**.\n" +
        "- The Amazon plains are mostly **forested and largely inaccessible** because of frequent flooding and dense undergrowth; most of them are covered by **tropical rainforests**.\n\n" +
        "**Tributaries on figure 3.4:** from the north (Guyana Highlands) the **Negro, Branco and Paru** flow south; from the west the **Japura, Jurua and Purus** flow east; from the south (Brazilian Highlands) the **Juruaka, Xingu, Aragua and Tocantins** flow north. **Manaus is a port on the confluence of the Negro and the Amazon** (the book's chapter on human settlements).\n\n" +
        "**Ganga and Amazon compared:** the Ganga flows through the flat, low-lying North Indian Plains, where people can easily settle and farm, so very many people use its water; the Amazon flows through forest that is largely inaccessible. So **pollution in the Ganga affects human life far more**.",
      table: {
        columns: ["Point (book's table)", "Ganga", "Amazon"],
        rows: [
          { cells: ["Total catchment area", "10,16,124 sq km", "70,50,000 sq km"], pyqExampleId: "f938a025-a52d-4a10-ac15-1093f9f5fed8" },
          { cells: ["Total length", "2,525 km", "6,400 km"] },
          { cells: ["Water discharge", "16,648 m³/s", "2,09,000 m³/s"] },
          { cells: ["At the mouth", "A large delta (the Sunderbans)", "No delta, no network of distributaries; a series of islands"], pyqExampleId: "e5380457-53e6-4a00-94f1-787923cb2461", noteAmber: "Board 2020 asked what is found near the Amazon's mouth (no distributaries)." },
          { cells: ["Its basin", "Flat, low-lying plains, easy to settle", "Dense tropical rainforest, largely inaccessible"], pyqExampleId: "695ac58f-be33-445f-a6c9-3986ea64b7f9" },
          { cells: ["Headwaters", "The Gangotri glacier", "Eastern slopes of the Andes in Peru"] },
        ],
      },
      pyqExampleId: "e1d8a2f1-64a9-44fe-a849-7da2248735b5",
      selfCheckExample: {
        prompt: "Why will pollution in the Ganga affect human life more than pollution in the Amazon?",
        steps: [
          "The Ganga flows through the flat, low-lying North Indian Plains, where people can easily settle and farm, so a very large number of people depend on it.",
          "The Amazon plains are mostly forest, largely inaccessible because of flooding and dense undergrowth, so far fewer people use that river.",
        ],
        answer: "Because far more people live along and depend on the Ganga than on the Amazon.",
      },
      practiceSet: [
        { prompt: "From where does the Amazon collect its headwaters?", answer: "The eastern slopes of the Andes Mountains in Peru" },
        { prompt: "How wide is the Amazon channel at its mouth?", answer: "About 150 km" },
        { prompt: "Name three north-flowing tributaries of the Amazon.", answer: "Any three: Juruaka, Xingu, Aragua, Tocantins" },
        { prompt: "What covers most of the Amazon plains?", answer: "Tropical rainforests" },
      ],
      traps: [
        {
          title: "The reason is the discharge",
          body: "No delta forms at the Amazon's mouth because its **huge discharge washes the load away**. Give that reason from the book, with the figure of about 2 lakh m³/s.",
        },
        {
          title: "Which way the tributaries flow",
          body: "Tributaries from the **north** (Negro, Branco, Paru) flow **south**; those from the **south** (Juruaka, Xingu, Aragua) flow **north**. A 'north-flowing' group comes from the Brazilian Highlands.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssypd-brazil-rivers",
      name: "Brazil's other rivers, and why none flows west",
      intuition:
        "Water runs downhill. Brazil's land slopes north, east and south, and its only coast is on the north and east, so no river in Brazil has a reason to flow west.",
      definition:
        "Brazil has **three major river basins**:\n" +
        "- the **Amazon Basin** (north)\n" +
        "- the **Paraguay-Parana system** (south-west)\n" +
        "- the **Sao Francisco** (east of the highlands), and other rivers at the coasts\n\n" +
        "**Paraguay-Parana system:** both rivers are in the **south-western** part of Brazil and form the catchment of the **River Plata in Argentina**. These two and the **Uruguay**, in the extreme south, collect their headwaters from the **southern portion of the highlands**.\n\n" +
        "**Sao Francisco:** the **third important river** of Brazil; its **entire basin is within Brazil**, in the **eastern portion of the highlands**. It flows **north for about 1000 km** over the plateau, then takes a **sharp eastward turn** to the Atlantic, and is **navigable for about 250 km** downstream. On figure 3.2 it flows through the **Caatinga** region of the north-east.\n\n" +
        "**Coastal rivers:** short, but important because the coast is densely populated. The **Paraniba and Itapecuru** flow north to the North Atlantic; rivers entering the South Atlantic collect their headwaters along the escarpment; the **Puraguaco** enters the Atlantic near **Salvador**.\n\n" +
        "**No west-flowing rivers:** the highlands slope north, the Amazon plains slope east, and the southern slopes send rivers south into Argentina; Brazil's coast lies only on the north and east, on the Atlantic.",
      table: {
        columns: ["River or basin", "Part of Brazil", "Key fact"],
        rows: [
          { cells: ["Amazon", "North", "The largest basin; flows east"] },
          { cells: ["Paraguay and Parana", "South-west", "Catchment of the River Plata in Argentina"], pyqExampleId: "437e1c54-87c2-4323-9545-d956c260d5b2", noteAmber: "Board 2025 asked to mark the Parana and the Paraguay; 2026 the Paraguay again." },
          { cells: ["Uruguay", "Extreme south", "Rises on the southern highlands"] },
          { cells: ["Sao Francisco", "East", "Whole basin in Brazil; north for 1000 km, then east; through the Caatinga"], pyqExampleId: "29b80751-6f62-475f-8cb0-2049566a87f8", noteAmber: "Board 2024 asked to mark it; 2026 asked the river through the Caatinga." },
          { cells: ["Puraguaco", "East coast", "A coastal river entering the Atlantic near Salvador"], pyqExampleId: "8ebbd85d-9e1a-413d-be1e-1ca7f4551f2c", noteAmber: "Board 2024: 'Puraguaco basin, west of Brazil' was the wrong pair." },
          { cells: ["West-flowing rivers", "None", "The land slopes north, east and south"], pyqExampleId: "53f31ab5-c2a8-4ca9-8460-cee20789d848", noteAmber: "Board 2025 asked the reason." },
        ],
      },
      pyqExampleId: "8ebbd85d-9e1a-413d-be1e-1ca7f4551f2c",
      selfCheckExample: {
        prompt: "Describe the course of the Sao Francisco in two sentences.",
        steps: [
          "It flows north for about 1000 km over the plateau, in the eastern portion of the highlands.",
          "It then takes a sharp eastward turn to enter the Atlantic Ocean.",
        ],
        answer: "North for about 1000 km over the plateau, then a sharp turn east to the Atlantic.",
      },
      practiceSet: [
        { prompt: "Which river of Brazil has its entire basin within Brazil?", answer: "The Sao Francisco" },
        { prompt: "Of which river in Argentina do the Paraguay and the Parana form the catchment?", answer: "The River Plata" },
        { prompt: "Identify the odd one out: Amazon, Paraguay, Uruguay, Godavari.", answer: "Godavari, a river of India" },
      ],
      traps: [
        {
          title: "Basins by direction",
          body: "Amazon: **north**. Paraguay and Parana: **south-west**. Sao Francisco and the coastal rivers such as the Puraguaco: **east**. A pair putting any of these in the west is the wrong one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssypd-himalayan",
      name: "Himalayan rivers",
      intuition:
        "A Himalayan river has two taps: melting glaciers in summer and rain in the monsoon. When one tap runs low, the other is running, so the river never dries.",
      definition:
        "Rivers in India are classified by their source region into **Himalayan** and **Peninsular** rivers.\n\n" +
        "**Himalayan rivers:**\n" +
        "- Most originate from **glaciers**. When glaciers melt in **summer**, their **discharge increases**. They **flood during the monsoons** too. They are **perennial** rivers.\n" +
        "- **Indus system:** the Indus and its tributaries (**Jhelum, Chenab, Ravi and Satluj**) drain the **Western Himalayas**, through Jammu and Kashmir and Ladakh, almost parallel to each other. The **Satluj** originates near **Man Sarovar** and flows west; the Punjab Plains are its work. The Indus flows through **Pakistan** into the **Arabian Sea**.\n" +
        "- **Ganga system:** the **Ganga originates from the Gangotri glacier**. The **Yamuna, originating at Yamunotri, is a major tributary** of the Ganga.\n" +
        "- The river called **Tsang Po** in the Himalayas becomes the **Dihang** as it crosses them and the **Brahmaputra** as it flows east. The Ganga receives the Brahmaputra in **Bangladesh**, and the huge water and deposition form a large delta.\n" +
        "- Peninsular tributaries such as the **Chambal, Ken, Betawa, Shon and Damodar** drain into the Ganga basin.\n\n" +
        "**Figure 3.5, main rivers and lakes of India:** the **Wular** lake is the farthest north; the **Manas** joins the **Brahmaputra** in the north-east.",
      table: {
        columns: ["River", "Source or system", "Fact"],
        rows: [
          { cells: ["Ganga", "Gangotri glacier", "Receives the Brahmaputra in Bangladesh; large delta"], pyqExampleId: "8474ddca-5a0b-4e62-8927-dd12f51a84da", noteAmber: "Board 2025 and 2026 asked why Himalayan rivers are perennial." },
          { cells: ["Yamuna", "Yamunotri", "A major tributary of the Ganga"], pyqExampleId: "375644f5-c1b2-4a6f-b9fa-65c78ffd820b", noteAmber: "Board 2025 asked the major tributary of the Ganga." },
          { cells: ["Satluj", "Near Man Sarovar", "Flows west; built the Punjab Plains"] },
          { cells: ["Tsang Po, Dihang, Brahmaputra", "Beyond the Greater Himalayas", "One river with three names along its course"] },
          { cells: ["Manas", "The Himalayas of the north-east", "A tributary of the Brahmaputra"], pyqExampleId: "01c96578-5efa-4079-a070-67ab14e9a078", noteAmber: "Board 2026, on a drainage map of India." },
          { cells: ["Wular", "Lake", "The lake farthest north on the map of India"], pyqExampleId: "04647d9f-cb4b-452a-8c41-555b99dbb581", noteAmber: "Board 2026, on the same map." },
        ],
      },
      pyqExampleId: "8474ddca-5a0b-4e62-8927-dd12f51a84da",
      selfCheckExample: {
        prompt: "When the Tsang Po crosses the Himalayas, what is it called, and what is its eastward flow after that called?",
        steps: ["In the Himalayas the river is the Tsang Po.", "Crossing the Himalayas it is the Dihang; flowing east after that it is the Brahmaputra."],
        answer: "Dihang, then Brahmaputra.",
      },
      practiceSet: [
        { prompt: "Name the four tributaries of the Indus that drain the Western Himalayas.", answer: "Jhelum, Chenab, Ravi and Satluj" },
        { prompt: "Where does the Ganga receive the Brahmaputra?", answer: "In Bangladesh, in its lower reaches" },
        { prompt: "Name three Peninsular tributaries that drain into the Ganga basin.", answer: "Any three: Chambal, Ken, Betawa, Shon, Damodar" },
      ],
      traps: [
        {
          title: "Two sources, both named",
          body: "\"Perennial because of glaciers\" earns half. Give both: **melting glaciers raise the discharge in summer**, and the rivers **flood in the monsoon**, so they flow all year.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssypd-peninsular",
      name: "Peninsular rivers and water divides",
      intuition:
        "The Western Ghats stand like a roof ridge near India's west coast. Rain on the short western side rushes to the Arabian Sea; rain on the long eastern side makes the long journey to the Bay of Bengal.",
      definition:
        "- The Peninsular rivers are **east-flowing** (to the Bay of Bengal) and **west-flowing** (to the Arabian Sea). The **Western Ghats form a major water divide** in the Peninsula.\n" +
        "- Being **rain fed**, they **seldom face floods** and are **seasonal**.\n\n" +
        "**West-flowing rivers:**\n" +
        "- Between the Western Ghats and the Arabian Sea they are **short but swift**, in **Kerala, Karnataka, Maharashtra and southern Gujarat**. Coastal rivers of Kerala have backwaters called **'Kayals'**.\n" +
        "- Into the **Gulf of Khambhat** flow the **Tapi, Narmada, Mahi and Sabarmati**. The **Tapi and Narmada flow slowly through rift valleys**. The Mahi flows north-east to south-west; the Sabarmati, from the southern Aravalis, flows roughly north to south.\n" +
        "- The **Luni**, from the western Aravalis, flows north-east to south-west into the **Gulf of Kutch**.\n\n" +
        "**East-flowing rivers** drain most of the Peninsula: the **Mahanadi** (north-east of the Peninsula), and the **Godavari, Krishna and Kaveri**, which rise on the **eastern slopes of the Western Ghats**.\n" +
        "- The **Godavari is the second largest river system of India by catchment area**.\n" +
        "- The **Krishna** lies south of it; its major tributaries are the **Bhima and Tungbhadra**.\n" +
        "- The **Kaveri** flows through **Karnataka and Tamil Nadu** and has been used for **irrigation since a long time**: a Chola king built a dam on it near **Tiruchirapalli in the 2nd century A.D.**, still working.\n\n" +
        "**Sources on figure 3.5:** Narmada at **Amarkantak**, Tapi at **Multai**, Godavari at **Trimbakeshwar**, Krishna at **Mahabaleshwar**, Kaveri at **Brahmagiri**, Bhima at **Bhimashankar**.\n\n" +
        "**Other water divides** the book points to: the **Aravalis** in the north-west and the **Vindhyas** in central India.",
      table: {
        columns: ["River", "Source (figure 3.5)", "Flows to"],
        rows: [
          { cells: ["Narmada", "Amarkantak", "Arabian Sea, through a rift valley to the Gulf of Khambhat"], pyqExampleId: "3cc30749-6959-4ef9-b5f8-98078fb2133a", noteAmber: "Board 2026 asked to mark the Narmada." },
          { cells: ["Tapi", "Multai", "Arabian Sea, through a rift valley to the Gulf of Khambhat"], pyqExampleId: "68aee821-ec61-41e9-9cbf-a6e70a06ce33", noteAmber: "Board 2026 asked the west-flowing rivers of central India." },
          { cells: ["Godavari", "Trimbakeshwar", "Bay of Bengal; second largest catchment in India"], pyqExampleId: "708c5056-b445-432e-9cbc-f01282be412e", noteAmber: "Board 2026 asked this as a fill in the blank." },
          { cells: ["Krishna", "Mahabaleshwar", "Bay of Bengal; tributaries Bhima and Tungbhadra"] },
          { cells: ["Kaveri", "Brahmagiri", "Bay of Bengal, through Karnataka and Tamil Nadu"], pyqExampleId: "603c87e7-1187-43a7-84e9-144f451e70be", noteAmber: "Board 2026 asked where the Kaveri originates." },
          { cells: ["Western Ghats", "Water divide", "Separate the east-flowing and west-flowing rivers"], pyqExampleId: "42591c1f-5b1e-492f-b25d-73b73a29882e" },
        ],
      },
      pyqExampleId: "708c5056-b445-432e-9cbc-f01282be412e",
      selfCheckExample: {
        prompt: "Why do Peninsular rivers seldom face floods, unlike Himalayan rivers?",
        steps: ["Peninsular rivers are rain fed, with no glaciers to feed them.", "So they are seasonal and seldom face the problem of floods."],
        answer: "Because they are rain fed and seasonal.",
      },
      practiceSet: [
        { prompt: "Name the two major tributaries of the Krishna.", answer: "The Bhima and the Tungbhadra" },
        { prompt: "What are the backwaters near the mouths of Kerala's coastal rivers called?", answer: "Kayals" },
        { prompt: "Which two west-flowing rivers flow through rift valleys?", answer: "The Tapi and the Narmada" },
        { prompt: "Into which gulf does the Luni flow?", answer: "The Gulf of Kutch" },
      ],
      traps: [
        {
          title: "Narmada and Tapi flow west",
          body: "Most big Peninsular rivers flow east, but the **Narmada and Tapi flow west** to the Arabian Sea, through rift valleys. Do not list them with the Godavari and Krishna.",
        },
        {
          title: "Godavari, Krishna and Kaveri rise on the Western Ghats",
          body: "These east-flowing rivers rise on the **eastern slopes of the Western Ghats**, near the west coast, and cross the whole Peninsula to the Bay of Bengal.",
        },
      ],
    },
  ],
};
