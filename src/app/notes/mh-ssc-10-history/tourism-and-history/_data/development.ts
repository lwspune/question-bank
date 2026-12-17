import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_TO_DEVELOPMENT_NOTE: SubtopicNote = {
  subtopicName: "Development of Tourism",
  title: "Development of Tourism: What Tourists Need, MTDC and the Village of Books",
  oneLineDefinition:
    "The crucial issues in developing tourism, the tourist centres of Maharashtra with the MTDC, and Bhilar, the Village of Books.",
  whyItMatters:
    "Ten questions, seven of them from board papers: Bhilar, the Village of Books, in 2020, 2024 and as a passage set in 2025, and the wrong pair with Tadoba in 2024 and 2026. The textbook adds two long answers on what tourism needs to grow.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshto-crucial-issues",
      name: "Crucial issues in the development of tourism",
      intuition:
        "A tourist is a guest in a strange place. If he is guided, safe, comfortable and understood in his own language, he comes back and tells others to come too.",
      definition:
        "**The crucial issue** in the development of tourism is providing **proper guidance** to national and international tourists about:\n" +
        "- the various aspects of the **actual travel**,\n" +
        "- **proper social conduct** during the tour, and\n" +
        "- their **stay** at the destination places.\n\n" +
        "**Of great significance in promoting tourism:**\n" +
        "- priority to **safe transport and security** for tourists;\n" +
        "- **amenities** of a reasonably good standard, **good accommodation** and **good washroom facilities** on the travel routes;\n" +
        "- special attention to the **special needs of handicapped tourists**;\n" +
        "- **pamphlets, guides and history books** about a site in the tourists' **own language**;\n" +
        "- **taxi drivers** trained to speak more than one language, and trained as **tourist guides**.\n\n" +
        "Heritage sites must also be kept from **vandalism**: no writing on walls, no carving on trees, no painting of ancient monuments in garish colours, and good amenities so that the precincts do not become filthy. The **Swachh Bharat** drive is part of this effort.",
      table: {
        columns: ["Need of the tourist", "What should be done"],
        rows: [
          { cells: ["Guidance", "About the travel, social conduct on the tour and the stay"] },
          { cells: ["Safety", "Safe transport and security facilities"] },
          { cells: ["Comfort", "Good amenities, accommodation and washrooms on the routes"] },
          { cells: ["Handicapped tourists", "Special attention to their special needs"] },
          { cells: ["Language", "Pamphlets and books in many languages; taxi drivers who speak more than one"] },
        ],
      },
      pyqExampleId: "c160d913-979c-4922-b296-d3d15e8c3fc7",
      selfCheckExample: {
        prompt: "A foreign tourist cannot read the Marathi board at a fort. Give two steps from the book that would help him.",
        steps: [
          "Pamphlets, guides and history books about the site should be available in his own language.",
          "Taxi drivers can be trained to speak more than one language and to work as guides.",
        ],
        answer: "Provide pamphlets and history books in many languages, and train taxi drivers to speak more than one language and to act as guides.",
      },
      practiceSet: [
        { prompt: "What is the crucial issue in the development of tourism?", answer: "Providing proper guidance to national and international tourists about the travel, social conduct during the tour and their stay" },
        { prompt: "Whose special needs need special attention in tourism?", answer: "Handicapped tourists" },
        { prompt: "Name two facilities needed on travel routes.", answer: "Any two: good accommodation, good washroom facilities, amenities of good standard, safe transport" },
      ],
      traps: [
        {
          title: "Guidance comes first",
          body: "The book calls **proper guidance** to tourists the crucial issue. Start with it, then add safety, amenities, the handicapped and language.",
        },
        {
          title: "Your own village answer still needs the book's points",
          body: "For \"what would you do for tourism in your village or town\", use the book's needs as your plan: guides and pamphlets, safe transport, washrooms, care of monuments, and help for handicapped visitors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshto-maharashtra",
      name: "Tourism in Maharashtra and the MTDC",
      intuition:
        "Maharashtra has caves, temples, hills, dams and forests within a day's journey of each other. A state corporation was set up to give tourists somewhere to stay.",
      definition:
        "**Maharashtra is a state blessed with rich heritage.** Its important tourist centres: the rock-cut caves, paintings and sculptures of **Ajanta, Verul and Gharapuri**; pilgrim centres like **Pandharpur, Shirdi and Kolhapur**; hill stations like **Mahabaleshwar and Matheran**; dams at Koyananagar and Jayakwadi; and **sanctuaries at Dajipur, Sagareshwar and Tadoba**.\n\n" +
        "**The Maharashtra Tourism Development Corporation (MTDC)** was set up in **1975**. It has provided **tourist hotels at 47 places**, which together can accommodate **more than 4000 tourists**. Many private entrepreneurs also provide hospitality services.",
      table: {
        columns: ["Place", "What it is"],
        rows: [
          { cells: ["Matheran", "Hill station"] },
          { cells: ["Tadoba", "Sanctuary"] },
          { cells: ["Kolhapur", "Pilgrim centre"] },
          { cells: ["Ajanta", "Rock-cut caves; World Heritage"] },
          { cells: ["MTDC", "Set up in 1975; tourist hotels at 47 places"] },
        ],
      },
      pyqExampleId: "317bf247-fc0b-4d2f-ae04-c0d96b651182",
      selfCheckExample: {
        prompt: "When was the Maharashtra Tourism Development Corporation set up, and how many tourists can its hotels hold?",
        steps: [
          "The book says the MTDC was set up in 1975.",
          "Its hotels at 47 places together hold more than 4000 tourists.",
        ],
        answer: "In 1975; more than 4000 tourists.",
      },
      practiceSet: [
        { prompt: "Name the sanctuaries of Maharashtra given in the book.", answer: "Dajipur, Sagareshwar and Tadoba" },
        { prompt: "At how many places has the MTDC provided tourist hotels?", answer: "47 places" },
        { prompt: "Is Kolhapur a hill station or a pilgrim centre?", answer: "A pilgrim centre" },
      ],
      traps: [
        {
          title: "Tadoba is a sanctuary",
          body: "**Tadoba** is a **sanctuary**, with Dajipur and Sagareshwar. It has no rock-cut caves. When rewriting the pair, write **Tadoba: Sanctuary**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshto-bhilar",
      name: "Bhilar, the Village of Books",
      intuition:
        "A tourist goes to Mahabaleshwar for the hills and the strawberries. Close by, in Bhilar, every house keeps a library of Marathi books for him. Tourism and reading go together there.",
      definition:
        "**Bhilar** is a village **near Mahabaleshwar**, known for its **natural beauty and sweet strawberries**. It is also known as the **'Village of Books'**.\n" +
        "- **Every household** in the village maintains a **library of its own** for tourists.\n" +
        "- The **Maharashtra State Government** implemented this scheme to accelerate the **'Reading Culture' movement**, so that reader-tourists can enjoy **Marathi literature** by old and new authors and saints.\n" +
        "- The books include **biographies, autobiographies, fiction, poetry, literature by women, literature on sports and literature for kids**.",
      table: {
        columns: ["Point", "Bhilar"],
        rows: [
          { cells: ["Where", "Near Mahabaleshwar"] },
          { cells: ["Known as", "The Village of Books"], pyqExampleId: "70445ab2-6420-4cf9-b1bb-d4ea17dea67e" },
          { cells: ["Who started the scheme", "The Maharashtra State Government"] },
          { cells: ["Aim", "To accelerate the Reading Culture movement"] },
          { cells: ["Books", "Biographies, autobiographies, fiction, poetry, women's, sports and children's literature"] },
        ],
      },
      pyqExampleId: "2d4a5319-6542-419a-94a1-28f974b2eed1",
      selfCheckExample: {
        prompt: "What is the aim of the scheme that made every household of a village keep a library for tourists?",
        steps: [
          "The scheme is the Village of Books at Bhilar, started by the Maharashtra State Government.",
          "Its aim is to accelerate the Reading Culture movement, so tourists enjoy Marathi literature.",
        ],
        answer: "To accelerate the Reading Culture movement, so that reader-tourists enjoy Marathi literature.",
      },
      practiceSet: [
        { prompt: "Bhilar is near which hill station?", answer: "Mahabaleshwar" },
        { prompt: "Which fruit is Bhilar's area known for?", answer: "Strawberry" },
        { prompt: "Name four kinds of books kept in Bhilar's libraries.", answer: "Any four: biographies, autobiographies, fiction, poetry, literature by women, literature on sports, literature for kids" },
      ],
      traps: [
        {
          title: "An opinion needs reasons",
          body: "In \"write your opinion about the village of books\", state your view and back it with the book's points: libraries in every house, Marathi literature of every kind, and the Reading Culture movement joined with tourism.",
        },
      ],
    },
  ],
};
