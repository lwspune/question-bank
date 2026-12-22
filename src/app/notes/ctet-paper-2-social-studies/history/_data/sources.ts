import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_HI_SOURCES_NOTE: SubtopicNote = {
  subtopicName: "Sources: When, Where and How",
  title: "Sources: When, Where and How",
  oneLineDefinition:
    "Historians learn about the past from sources (manuscripts, inscriptions, objects, official records), each studied in its own way, and they divide the past into periods that carry the ideas of whoever made the division.",
  whyItMatters:
    "5 questions, one each from the January 2024, July 2024, 14 December 2024, 7 February 2026 and 8 February 2026 papers. The papers ask what an archaeologist studies and what is not her work, what a map is best used for, what an archive is, and the year and the three periods of James Mill's A History of British India.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xhiso-sources",
      name: "Sources and the people who study them",
      intuition:
        "The past leaves clues. Some are written (a manuscript, an inscription, a file), some are things (a pot, a wall, a bone). Each kind of clue needs its own expert.",
      definition:
        "- A **source** is anything from the past that tells us about it.\n" +
        "- **Manuscripts** are books written by hand, often on **palm leaf** or on the bark of the **birch** tree. **Inscriptions** are writings on hard surfaces such as stone or metal.\n" +
        "- **Archaeologists** study **material remains**: buildings, paintings and sculpture, tools, weapons, pots and pans, ornaments and coins, found by **exploration and excavation**. They also study **bones** of animals, birds and fish to find out what people ate. Reading written records is the work of the **historian**, not the archaeologist.\n" +
        "- An **archive** is a place where documents and manuscripts are stored. National and State governments keep archives for their old official records. The British in India set up **record rooms** and specialised archives and museums to preserve important documents.\n" +
        "- A **map** shows **space**: it is best used to mark the places where people lived or where sites were found at different times. A **timeline** shows **time**: it puts events in order.",
      table: {
        columns: ["Source or tool", "What it is", "Who uses it, and for what"],
        rows: [
          { cells: ["Manuscript", "A book written by hand, on palm leaf or birch bark", "Historians, to read what people wrote"] },
          { cells: ["Inscription", "Writing on stone or metal", "Historians, to learn what rulers ordered or won"] },
          {
            cells: ["Material remains", "Buildings, tools, pots, coins, bones", "Archaeologists, through exploration and excavation"],
            pyqExampleId: "2d025aab-d183-4c77-a61c-fd2ca7978bf5",
            noteAmber: "Paper II, July 2024: examining written records is NOT the archaeologist's work.",
          },
          { cells: ["Archive", "A store of documents and manuscripts", "Governments, to keep old official records"] },
          { cells: ["Map", "A picture of space", "Marking where people lived at different times"] },
          { cells: ["Timeline", "A line of dates", "Putting events in their order"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A team digs at an old village site and finds a broken clay pot, a copper ring and fish bones in a hearth. Which expert is at work, and what can the bones tell her?",
        steps: [
          "Digging up objects is excavation, the work of an archaeologist.",
          "Bones found in a hearth are food remains, so they show what the people ate.",
        ],
        answer: "An archaeologist; the fish bones show that the people ate fish",
      },
      practiceSet: [
        { prompt: "What is a book written by hand called?", answer: "A manuscript" },
        { prompt: "Name two materials on which old manuscripts were written.", answer: "Palm leaf and the bark of the birch tree" },
        { prompt: "Which tool puts events in order of time: a map or a timeline?", answer: "A timeline" },
        { prompt: "What is writing on stone or metal called?", answer: "An inscription" },
      ],
      pyqExampleId: "ef81ef5c-77b9-4cb4-a20f-297e5dc68bec",
      traps: [
        {
          title: "The archaeologist does not read the files",
          body: "When asked what is NOT an archaeologist's work, pick the option about written records. Buildings, tools, pots and bones are all hers.",
        },
        {
          title: "Archive, not library",
          body: "A library keeps books for readers. A place that stores a government's old documents and manuscripts is an archive.",
        },
        {
          title: "Maps show where, not when",
          body: "An option about arranging events in sequence describes a timeline. A map is best for marking places.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhiso-periods",
      name: "James Mill and the periods of Indian history",
      intuition:
        "Cutting the past into periods is not neutral. The labels tell you how the person who made them saw that past.",
      definition:
        "- In **1817**, the Scottish economist and political philosopher **James Mill** published **A History of British India** in **three volumes**.\n" +
        "- He divided Indian history into **three periods: Hindu, Muslim and British**.\n" +
        "- Mill thought all Asian societies were at a lower level of civilisation than Europe, and he believed British rule could civilise India. Historians later criticised this view.\n" +
        "- The division into **ancient, medieval and modern** came from other historians, and it too has problems: it borrows the idea of 'modern' from the West.\n" +
        "- Dividing the past by the religion of rulers ignores the rich variety of people's lives in each period.",
      table: {
        columns: ["Point", "What to remember"],
        rows: [
          { cells: ["Author", "James Mill, a Scottish economist and political philosopher"] },
          {
            cells: ["Book and year", "A History of British India, three volumes, 1817"],
            pyqExampleId: "03305e9d-8105-42fc-abed-41d766f98e48",
            noteAmber: "Paper II, January 2024: the year is right, but ancient, medieval and modern is NOT Mill's division.",
          },
          { cells: ["Mill's three periods", "Hindu, Muslim and British"] },
          { cells: ["Mill's view", "British rule could civilise India"] },
          { cells: ["The other division", "Ancient, medieval and modern, used by later historians"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A student writes: 'James Mill's history divides India's past into the ancient, medieval and modern ages.' Correct the sentence.",
        steps: [
          "Mill's periods were named after the religion he linked with the rulers.",
          "Ancient, medieval and modern is a different division, used by later historians.",
        ],
        answer: "James Mill divided Indian history into Hindu, Muslim and British periods",
      },
      practiceSet: [
        { prompt: "How did Mill rank Asian societies against Europe?", answer: "He thought they were at a lower level of civilisation." },
        { prompt: "Who wrote A History of British India?", answer: "James Mill" },
        { prompt: "Name Mill's three periods of Indian history.", answer: "Hindu, Muslim and British" },
        { prompt: "Did Mill think British rule was good for India?", answer: "Yes. He believed it could civilise India, a view historians later criticised." },
      ],
      pyqExampleId: "75d96acf-6734-478e-bb2c-99e9bc60d634",
      traps: [
        {
          title: "Two different three-part divisions",
          body: "Hindu, Muslim and British is Mill's. Ancient, medieval and modern is not. A statement giving Mill the second division is false even when the year 1817 is right.",
        },
        {
          title: "Close years as options",
          body: "The options 1815, 1816, 1817 and 1818 test recall only. Fix it once: 1817, three volumes.",
        },
      ],
    },
  ],
};
