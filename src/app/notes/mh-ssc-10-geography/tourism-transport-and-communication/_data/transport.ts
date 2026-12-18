import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_TT_TRANSPORT_NOTE: SubtopicNote = {
  subtopicName: "Land, Water and Air Transport",
  title: "Land, Water and Air Transport: Roads, Railways, Waterways and Airways of Brazil and India",
  oneLineDefinition:
    "Roads are the most common transport in Brazil, where railways and airways are weak and the Amazon is a long waterway; India has a denser network, with roads, a railway system dense in the northern plains, and sea routes for its foreign trade.",
  whyItMatters:
    "Thirty-seven questions, twenty of them from board papers. The board reads the map of India's national highways and major ports (2020 and 2024), marks ports and airports (Manaus, Rio Grande, Chennai, Vishakhapatnam, 2020 to 2026), and asks the most common transport in Brazil (2024), the cheapest transport (2025 and 2026), where India's railways are thin or dense (2020 and 2025), Manmad (2026) and why Brazil's waterways are not developed (2025). The book's exercise adds standard time and communication, taught in the last concept.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssytt-brazil-transport",
      name: "Transport in Brazil",
      intuition:
        "Brazil's people and towns crowd the east, so its roads crowd the east too. The forested, swampy Amazon basin stops roads and railways, but its great river carries boats.",
      definition:
        "- **Roadways** are the **most common** means of transport, accounting for **more than half** of the transport system. The road network is dense in the **eastern part**. The **forested lands of the Amazon basin** and the **swampy lands** have limited roads there.\n" +
        "- **Waterways** have been developed on a commercial basis in the **Amazon**: boats ply from **Equitos in Peru to the mouth of the river**, around **3,700 km**, the longest navigable waterway in the world. The south-flowing **Parana** is another important waterway. **Coastal shipping** is also carried out.\n" +
        "- **Railways** have not developed very well. Trains for long-distance passengers run only on a few urban tourist routes, though they are cheaper.\n" +
        "- **Airways** contribute little to the transport system.\n\n" +
        "**The book's transport map (figure 9.9):** the **Trans-Amazonian Highway** is the prominent major road, running east to west across the Amazon basin through Porto Velho to Cruzeiro do Sul in the far west. Railways are in the south-east. **Manaus** is a port on the Amazon in the heart of the basin; most other ports lie on the eastern coast. **Rio Grande**, in the far south, has an airport.",
      table: {
        columns: ["Mode of transport", "In Brazil"],
        rows: [
          { cells: ["Roadways", "Most common, more than half of all transport; dense in the east"], pyqExampleId: "7f2109cd-1298-4eca-82da-958fa7f1ad83", noteAmber: "Board 2024 asked the most common transport in Brazil: roadways." },
          { cells: ["Waterways", "Amazon (Equitos to the mouth, about 3,700 km), Parana, coastal shipping"], pyqExampleId: "57ffeded-447a-4280-a445-c65615cc9b3b", noteAmber: "Board 2025 asked why waterways are not developed in Brazil." },
          { cells: ["Railways", "Not well developed; mainly in the south-east"], pyqExampleId: "a3fef996-eccf-415f-9e9a-d652e9cc782a", noteAmber: "The book's exercise asks the difficulties for railways in Brazil's interior." },
          { cells: ["Airways", "Small contribution"] },
          { cells: ["Manaus", "River port on the Amazon in the heart of the basin, where the Negro joins it"], pyqExampleId: "4862958f-2410-4bfc-825f-34ea9c916a20", noteAmber: "Board 2020 and 2024 asked to mark Manaus port." },
          { cells: ["Rio Grande", "Airport in the far south of Brazil, near the coast"], pyqExampleId: "5adcab2a-fb68-4f54-a078-43a49f2313f2", noteAmber: "Board 2024 asked to mark Rio Grande airport." },
          { cells: ["Trans-Amazonian Highway", "The prominent major road across the Amazon basin"], pyqExampleId: "6fa43e21-5c77-4957-a5fd-6dd2c527d911", noteAmber: "The book's exercise matches it with major highways." },
        ],
      },
      pyqExampleId: "7f2109cd-1298-4eca-82da-958fa7f1ad83",
      selfCheckExample: {
        prompt: "Between which two places do boats ply on the Amazon waterway, and about how long is it?",
        steps: [
          "Waterways are developed on a commercial basis in the Amazon.",
          "Boats ply from Equitos in Peru to the mouth of the river, around 3,700 km.",
        ],
        answer: "From Equitos in Peru to the mouth of the Amazon, about 3,700 km.",
      },
      practiceSet: [
        { prompt: "Name the prominent highway on the transport map of Brazil.", answer: "The Trans-Amazonian Highway" },
        { prompt: "Name a south-flowing river of Brazil important for waterways.", answer: "The Parana" },
        { prompt: "In which part of Brazil is the road network dense?", answer: "The eastern part" },
        { prompt: "What has limited the development of roads in the Amazon basin?", answer: "Its forested lands and swampy lands" },
      ],
      traps: [
        {
          title: "Roads, not railways",
          body: "In Brazil **roadways** are the most common transport, more than half of the system. Railways have not developed well and airways contribute little.",
        },
        {
          title: "Waterways: developed, but only in places",
          body: "For \"waterways are not developed in Brazil\", say that waterways run commercially only on the Amazon and the Parana, and the Amazon flows through forested, swampy, thinly peopled land, so it carries little traffic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssytt-india-transport",
      name: "Transport in India",
      intuition:
        "India is vast and crowded, so it needs every kind of transport: roads for most journeys, railways for long distances, ships for foreign trade and planes for speed.",
      definition:
        "- As compared to Brazil, **India has a denser network of transport**.\n" +
        "- About **85%** of passenger and **70%** of freight traffic are carried by **roads** every year.\n" +
        "- **Railways** carry freight and passengers and are important for the growth of the Indian economy, and very important for a **vast country where distances are large**. The network is **dense in the North Indian Plains** and relatively **less dense in the hill states, north-eastern states, central parts of India and Rajasthan**.\n" +
        "- **Waterways** are a **cheap** means of transport and contribute about **1%** of transport: rivers, canals, backwaters, creeks.\n" +
        "- About **95%** of India's **foreign trade moves through ocean routes**, which also link the islands with the rest of the country.\n" +
        "- **Airways** in India are more developed than in Brazil, and use of internal airways is increasing.\n" +
        "- **Always remember:** the development of means of transport is an **indicator of rapid progress** of a country.",
      table: {
        columns: ["Mode of transport", "In India"],
        rows: [
          { cells: ["Roads", "About 85% of passenger and 70% of freight traffic"] },
          { cells: ["Railways", "Dense in the North Indian Plains; less dense in hill states, the north-east, central India and Rajasthan"], pyqExampleId: "f5c15805-d5a9-47da-9f9e-5578682e60a7", noteAmber: "Board 2020: the network is relatively less dense in Rajasthan; board 2025 asked why it is dense in the northern plains." },
          { cells: ["Waterways", "Cheapest; about 1% of transport"], pyqExampleId: "63474a38-abcc-45ce-8eae-fe55a62ff5de", noteAmber: "Board 2025 and 2026 asked the cheapest means of transport." },
          { cells: ["Ocean routes", "About 95% of foreign trade"], pyqExampleId: "b41e64c2-abba-4cf6-891e-74eab5d292b8", noteAmber: "The book's exercise asks why we rely on the sea route for international trade." },
          { cells: ["Airways", "More developed than in Brazil; internal use increasing"] },
          { cells: ["Manmad", "A railway station in India"], pyqExampleId: "415e8e4b-bc3f-454c-8b84-08b52b1c7a68", noteAmber: "Board 2026 matched Manmad with railway station." },
        ],
      },
      pyqExampleId: "f5c15805-d5a9-47da-9f9e-5578682e60a7",
      selfCheckExample: {
        prompt: "What share of India's passenger traffic and of its freight traffic do roads carry every year?",
        steps: [
          "Roads carry about 85% of passenger traffic.",
          "Roads carry about 70% of freight traffic.",
        ],
        answer: "About 85 per cent of passengers and 70 per cent of freight.",
      },
      practiceSet: [
        { prompt: "What percentage of India's foreign trade moves through ocean routes?", answer: "About 95 per cent" },
        { prompt: "What share of India's transport do waterways carry?", answer: "About 1 per cent" },
        { prompt: "Name the region of India where the railway network is dense.", answer: "The North Indian Plains" },
        { prompt: "What is the development of means of transport an indicator of?", answer: "Rapid progress of a country" },
      ],
      traps: [
        {
          title: "Cheapest, yet only 1%",
          body: "Waterways are the **cheapest** means of transport, but in India they carry only about **1%** of transport. Do not confuse \"cheapest\" with \"most used\" (roads).",
        },
        {
          title: "Where railways are thin",
          body: "India's railway network is relatively less dense in the **hill states, north-eastern states, central India and Rajasthan**. Uttar Pradesh, in the northern plains, has a dense network.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ssytt-india-map",
      name: "Reading the map of India's highways and ports",
      intuition:
        "On a map question, start with the title and index; every answer is then a matter of finding the right line or symbol.",
      definition:
        "Figure 9.10 of the book: **INDIA, National Highways and Major Ports**. Its index shows the **North-South Highway**, the **East-West Highway**, the **Golden Quadrilateral**, other **National Highways** and **Major Ports**.\n\n" +
        "- **North-South Highway:** from **Srinagar** in the north to **Kanyakumari** in the south, through Delhi, Nagpur, Hyderabad and Bengaluru.\n" +
        "- **East-West Highway:** from **Porbandar** in the west (Gujarat) to **Silchar** in the east (Assam).\n" +
        "- **Major ports on the west coast:** Kandla, Porbandar, **Mumbai** (Maharashtra), **Kochin** (the southernmost on this coast).\n" +
        "- **Major ports on the east coast:** **Kolkata** and Haldia, **Vishakhapatnam**, **Chennai**.\n\n" +
        "Figure 9.11 shows India's **important railway routes and airports**.",
      table: {
        columns: ["Map item", "Answer"],
        rows: [
          { cells: ["Title and subtitle", "INDIA: National Highways and Major Ports"], pyqExampleId: "27d6c787-e0f2-4613-ae58-8489585523e7", noteAmber: "Board 2020 and 2024 asked what the map shows." },
          { cells: ["Ends of the North-South Highway", "Srinagar and Kanyakumari"], pyqExampleId: "06048efb-aecc-45bc-a1b1-84bac92f12d1", noteAmber: "Board 2020 asked this." },
          { cells: ["Highway joining Porbandar and Silchar", "East-West Highway"], pyqExampleId: "797f12f8-4acf-47e4-ad05-219150e95f56", noteAmber: "Board 2024 asked this." },
          { cells: ["Southernmost port on the west coast", "Kochin (Kochi)"], pyqExampleId: "3c8b857d-35f9-46e7-b306-4f866f61384d", noteAmber: "Board 2020 asked this." },
          { cells: ["Important port of Maharashtra", "Mumbai"], pyqExampleId: "7d6680bc-180f-420d-9ec1-b49c1b87b2de", noteAmber: "Board 2020 asked this." },
          { cells: ["Ports on the east coast", "Kolkata, Haldia, Vishakhapatnam, Chennai"], pyqExampleId: "7a9b0578-1c17-4c4b-bcfe-d99692f4c1a4", noteAmber: "Board 2020 asked two; board 2022 and 2026 asked to mark Chennai and Vishakhapatnam." },
        ],
      },
      pyqExampleId: "797f12f8-4acf-47e4-ad05-219150e95f56",
      selfCheckExample: {
        prompt: "On the map of India's national highways, which two places does the North-South Highway join?",
        steps: [
          "Follow the North-South Highway line from the top of the map to the bottom.",
          "It starts at Srinagar and ends at Kanyakumari.",
        ],
        answer: "Srinagar and Kanyakumari.",
      },
      practiceSet: [
        { prompt: "Name two major ports on the west coast of India shown on the map.", answer: "Any two: Kandla, Porbandar, Mumbai, Kochin" },
        { prompt: "Which highway in the index joins Delhi, Mumbai, Chennai and Kolkata in a loop?", answer: "The Golden Quadrilateral" },
        { prompt: "On which coast are Chennai and Vishakhapatnam?", answer: "The east coast (Bay of Bengal)" },
      ],
      traps: [
        {
          title: "Title first",
          body: "\"What does the map show?\" wants the title and subtitle: INDIA, National Highways and Major Ports. Writing \"roads\" alone loses the mark.",
        },
        {
          title: "East-West is Porbandar to Silchar",
          body: "Srinagar to Kanyakumari is the North-South Highway; Porbandar to Silchar is the East-West Highway. Read the line style in the index before naming it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssytt-standard-time",
      name: "Standard time and communication in Brazil and India",
      intuition:
        "The sun rises earlier in the east, so a place to the east has a later clock. India lies east of Greenwich and Brazil west of it, so India's clock is far ahead of Brazil's.",
      definition:
        "**Brazil:** because of its vast longitudinal extent, its two extreme points differ by about **168 minutes** (2 hours 48 minutes). Brazil has **four time zones**, **behind GMT** by 2, 3, 4 or 5 hours. The **GMT-03** zone is the official Brazilian time, **BRT**, **3 hours behind GMT**.\n\n" +
        "**India:** its two extreme points differ by **2 hours (120 minutes)**. India has **only one** standard time zone. The **82.5° E** longitude gives **Indian Standard Time (IST)**; it passes through **Allahabad**, and IST is **5 hours 30 minutes ahead** of GMT.\n\n" +
        "So **India's time is ahead of Brazil's (BRT) by 8 hours 30 minutes**.\n\n" +
        "**Communication (taught on the Communication and Media page too):** in Brazil, telecommunication is well developed and efficient: landlines, mobile services, TV, radio and internet; more than **45%** of people have internet access; services are modern in central-south Brazil but much less developed in the north and north-west; **mobile telephones** have led the rapid expansion. In India, **mobile phones, the Internet and satellites** are widening the reach of communication.",
      formula: {
        label: "Converting between GMT, IST and BRT",
        latex: "\\text{IST} = \\text{GMT} + 5\\text{ h }30\\text{ min}, \\qquad \\text{BRT} = \\text{GMT} - 3\\text{ h}",
      },
      authoredExample: {
        prompt: "It is 12 noon at Delhi (IST). What is the local time in Brasilia (BRT)?",
        steps: [
          "GMT \\(=\\) IST \\(-\\) 5 h 30 min \\(=\\) 12:00 \\(-\\) 5:30 \\(=\\) 6:30 a.m.",
          "BRT \\(=\\) GMT \\(-\\) 3 h \\(=\\) 6:30 a.m. \\(-\\) 3 h \\(=\\) 3:30 a.m.",
        ],
        answer: "3:30 a.m. in Brasilia, the same day.",
      },
      selfCheckExample: {
        prompt: "An office in Rio de Janeiro works from 10 a.m. to 5 p.m. BRT. What are these hours in IST?",
        steps: [
          "IST is 8 h 30 min ahead of BRT (3 h to reach GMT, then 5 h 30 min more).",
          "10 a.m. \\(+\\) 8 h 30 min \\(=\\) 6:30 p.m.",
          "5 p.m. \\(+\\) 8 h 30 min \\(=\\) 1:30 a.m. the next day.",
        ],
        answer: "6:30 p.m. to 1:30 a.m. (next day) IST.",
      },
      practiceSet: [
        { prompt: "How many time zones does Brazil have?", answer: "Four" },
        { prompt: "Through which town does the 82.5° E longitude pass?", answer: "Allahabad" },
        { prompt: "By how much is IST ahead of GMT?", answer: "5 hours 30 minutes" },
        { prompt: "Which means of communication has led the rapid expansion of telecommunication in Brazil?", answer: "Mobile telephones" },
      ],
      pyqExampleId: "24be0c3f-b51a-4863-b684-c026182c3b9f",
      traps: [
        {
          title: "India is ahead, Brazil behind",
          body: "\"Brazil's time is ahead of India's\" is **wrong**. BRT is 3 hours behind GMT and IST is 5 hours 30 minutes ahead, so India is 8 hours 30 minutes ahead of Brazil.",
        },
        {
          title: "Cross midnight carefully",
          body: "Adding 8 hours 30 minutes to an evening time in Brazil can pass midnight in India. Write the **next day** (and date) when the hours pass 12 midnight.",
        },
        {
          title: "One zone against four",
          body: "India keeps **one** standard time for 2 hours of longitudinal extent; Brazil uses **four** time zones. Mention both counts in a difference between IST and BRT.",
        },
      ],
    },
  ],
};
