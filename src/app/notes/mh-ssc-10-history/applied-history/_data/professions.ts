import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_AH_PROFESSIONS_NOTE: SubtopicNote = {
  subtopicName: "Affiliated Professional Fields",
  title: "Affiliated Professional Fields: Museums, Archives and the Experts They Need",
  oneLineDefinition:
    "The four professional fields where knowledge of history guides decisions, the experts they need, and the museums and archives the book describes.",
  whyItMatters:
    "Three questions, all from the textbook exercise: the city of the earliest museum, the city of the National Archives of India and a short note on archives. The board has not asked this page yet, but the boxed facts on museums and archives make ready one-mark items.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshah-professional-fields",
      name: "Professional fields and museums",
      intuition:
        "Running a museum, guarding a fort or guiding tourists needs people who know history well. Applied history opens careers for many kinds of experts, not only historians.",
      definition:
        "Knowledge of history supports decision making on **legal provisions and public policies** in these fields:\n" +
        "- (1) **Museums and Archives**\n" +
        "- (2) **Preservation and conservation of historical sites**\n" +
        "- (3) **Tourism and Hospitality**\n" +
        "- (4) **Entertainment and Mass Media**\n\n" +
        "Every field needs **expert personnel with specialised skills**: architects, engineers, historians, archaeologists, museum curators, sociologists, archive management professionals, legal experts, skilled photographers, etc. They need adequate knowledge of the ancient sites and the historical background of the remains and artefacts.\n\n" +
        "**The earliest museum:** the earliest museum in the world (6th century B.C.E.) was discovered in the excavations at the city of **Ur** in **Mesopotamia**, conducted by **Sir Leonard Woolley** (1922 to 1934). It was built by the princess **Ennigaldi**, who was herself its curator. Its noteworthy feature is **clay tablets** describing the exhibited artefacts.\n\n" +
        "**The Indian Museum, Kolkata:** founded by the **Asiatic Society in 1814 C.E.**; **Nathaniel Wallich**, a Danish botanist, was its founder and first curator. Its three main departments are **Arts, Archaeology and Anthropology**.",
      table: {
        columns: ["Museum", "Key facts"],
        rows: [
          { cells: ["Earliest museum, Ur (Mesopotamia)", "6th century B.C.E.; built by princess Ennigaldi, its curator; clay tablets"] },
          { cells: ["Excavations at Ur", "Sir Leonard Woolley, 1922 to 1934"] },
          { cells: ["Indian Museum, Kolkata", "Founded by the Asiatic Society, 1814 C.E."] },
          { cells: ["Founder of the Indian Museum", "Nathaniel Wallich, a Danish botanist, its first curator"] },
          { cells: ["Main departments of the Indian Museum", "Arts, Archaeology, Anthropology"] },
        ],
      },
      pyqExampleId: "71b9dbd0-1b25-414b-9e53-c430498404c8",
      selfCheckExample: {
        prompt: "Who founded the Indian Museum at Kolkata, and who was its first curator?",
        steps: [
          "The book says the Indian Museum was founded by the Asiatic Society.",
          "Nathaniel Wallich, a Danish botanist, was its founder and first curator.",
        ],
        answer: "The Asiatic Society founded it; Nathaniel Wallich was its first curator.",
      },
      practiceSet: [
        { prompt: "Name the four professional fields where knowledge of history helps decision making.", answer: "Museums and archives; preservation and conservation of historical sites; tourism and hospitality; entertainment and mass media" },
        { prompt: "Who built the earliest museum of the world, and who was its curator?", answer: "Princess Ennigaldi of Mesopotamia, who was herself its curator" },
        { prompt: "Name the three main departments of the Indian Museum, Kolkata.", answer: "Arts, Archaeology and Anthropology" },
        { prompt: "Name any four experts needed in the fields of applied history.", answer: "Any four of architects, engineers, historians, archaeologists, museum curators, sociologists, archive management professionals, legal experts, skilled photographers" },
      ],
      traps: [
        {
          title: "Ur was discovered; Kolkata was founded",
          body: "The museum at **Ur** in Mesopotamia was **discovered** in excavations by Sir Leonard Woolley. The **Indian Museum at Kolkata** was **founded** by the Asiatic Society much later. Do not swap the two.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshah-archives",
      name: "Archives and the National Film Archives",
      intuition:
        "A museum keeps objects; an archive keeps papers, records and films. Without archives, old government records and rare films would be lost.",
      definition:
        "**Archives** preserve and store old documents, official records, old films, etc.\n" +
        "- The **National Archives of India** is in **New Delhi**. Every state in India maintains its archives independently.\n" +
        "- Some archives have a **distinct purpose**. The main office of the **National Film Archives of India** is in **Pune, Maharashtra**. It was established in **1964** as the Media Unit of the **Ministry of Information and Broadcasting** of the Indian Government.\n\n" +
        "**Its three objectives:**\n" +
        "- To search for and obtain **rare Indian films** and preserve this heritage for future generations.\n" +
        "- To categorise the important aspects of films, create **documentation and catalogues** and carry out research.\n" +
        "- To establish a centre for the dissemination of **'films culture'**.",
      table: {
        columns: ["Archive", "Place", "Key fact"],
        rows: [
          { cells: ["National Archives of India", "New Delhi", "Stores old documents and official records"], pyqExampleId: "36cf3d68-d282-4585-b16a-11f97136a7b1" },
          { cells: ["State archives", "Each state", "Every state maintains its archives independently"] },
          { cells: ["National Film Archives of India", "Pune, Maharashtra", "Set up in 1964 as a Media Unit of the Ministry of Information and Broadcasting"] },
        ],
      },
      pyqExampleId: "f7956a82-ef57-4a64-be7f-b9e0ea430b25",
      selfCheckExample: {
        prompt: "In which year was the National Film Archives of India established, and under which ministry?",
        steps: [
          "The book says it was established in 1964.",
          "It was set up as the Media Unit of the Ministry of Information and Broadcasting.",
        ],
        answer: "In 1964, as the Media Unit of the Ministry of Information and Broadcasting.",
      },
      practiceSet: [
        { prompt: "Where is the main office of the National Film Archives of India?", answer: "Pune, Maharashtra" },
        { prompt: "Name three kinds of material that archives preserve.", answer: "Old documents, official records and old films" },
        { prompt: "State one objective of the National Film Archives of India.", answer: "Any one: to obtain and preserve rare Indian films; to document and catalogue films and carry out research; to set up a centre for spreading films culture" },
      ],
      traps: [
        {
          title: "National Archives in New Delhi, Film Archives in Pune",
          body: "The **National Archives of India** is in **New Delhi**. The **National Film Archives of India** has its main office in **Pune**. Kolkata is the city of the **Indian Museum**, not of an archive.",
        },
      ],
    },
  ],
};
