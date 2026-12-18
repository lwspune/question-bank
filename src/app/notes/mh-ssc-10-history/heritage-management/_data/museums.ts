import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_HM_MUSEUMS_NOTE: SubtopicNote = {
  subtopicName: "Museums",
  title: "Museums: The Louvre, the British Museum and the Museums of India",
  oneLineDefinition:
    "The famous museums of the world and of India, when and by whom they were set up, and the universities that teach museology.",
  whyItMatters:
    "Eleven questions, eight of them from board papers: the first museum in India in 2022, 2024 and 2026, the Louvre in 2022 and 2025, a table of world museums and their countries, a wrong pair of universities and the earliest museum at Ur, all in 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshhm-world-museums",
      name: "Famous museums of the world",
      intuition:
        "Kings and rich families of Europe collected treasures, and museums were made to organise them. Each famous museum is remembered by its city, its century and its star collection.",
      definition:
        "Museums were created to organise and manage the **antiquities collected by royal and elite families of medieval Europe**.\n" +
        "- **Louvre Museum, France:** in **Paris**, established in the **18th century C.E.** It showed antiquities collected by the **royal family**, including the much acclaimed painting **'Monalisa' by Leonardo da Vinci**, who worked under the patronage of **Francis I**, king of France, in the 16th century. **Napoleon Bonaparte** greatly increased its collection with antiquities from his conquests. It has more than **3 lakh 80 thousand** artefacts.\n" +
        "- **British Museum, England:** in **London**, established in the **18th century C.E.** **Sir Hans Sloan**, a natural scientist, handed over about **71 thousand objects** to **King George II**: books, pictures and a herbarium. It grew with art objects and artefacts collected from the **British colonies** and now has about **80 lakh** objects.\n" +
        "- **National Museum of Natural History, USA:** managed by the **Smithsonian Institution**, established in **1846 C.E.**, with more than **12 crore** specimens of fossils, plants, animals, minerals, rocks and artefacts.\n" +
        "- **The earliest museum in the world** (6th century B.C.E.) was found in the excavations at the city of **Ur** in **Mesopotamia**, conducted by **Sir Leonard Woolley**. It was built by the princess **Ennigaldi**, who was its curator (Applied History chapter).",
      table: {
        columns: ["Museum", "Country and city", "Remember"],
        rows: [
          { cells: ["Louvre Museum", "France, Paris", "Monalisa by Leonardo da Vinci; Napoleon's additions"], pyqExampleId: "a3c7ed63-bb7c-4c0f-81ed-aed201cbd7d3" },
          { cells: ["British Museum", "England, London", "Sir Hans Sloan's collection given to George II"] },
          { cells: ["National Museum of Natural History", "United States of America", "Smithsonian Institution; set up in 1846"] },
          { cells: ["Salarjang Museum", "India, Hyderabad", "One of India's famous museums"] },
          { cells: ["Earliest museum", "Ur, Mesopotamia", "Built by princess Ennigaldi"] },
        ],
      },
      pyqExampleId: "6c9b1b43-2336-465a-a026-f99310cb6ac0",
      selfCheckExample: {
        prompt: "Whose collection formed the start of the British Museum, and to whom did he hand it over?",
        steps: [
          "Sir Hans Sloan, a natural scientist, gave about 71 thousand objects from his collection.",
          "He handed them over to the king of England, George II.",
        ],
        answer: "Sir Hans Sloan's collection, handed over to King George II.",
      },
      practiceSet: [
        { prompt: "Under whose patronage did Leonardo da Vinci work?", answer: "Francis I, the king of France" },
        { prompt: "Who greatly increased the collection of the Louvre?", answer: "Napoleon Bonaparte, with antiquities from his conquests" },
        { prompt: "Which institution manages the National Museum of Natural History in the USA?", answer: "The Smithsonian Institution" },
        { prompt: "In which city was the earliest museum in the world found?", answer: "Ur, in Mesopotamia" },
      ],
      traps: [
        {
          title: "Match each name to the right museum",
          body: "**Napoleon** and **Francis I** belong to the **Louvre**; **Sir Hans Sloan** and **George II** belong to the **British Museum**. In the board's option sets they appear as wrong answers to each other.",
        },
        {
          title: "The USA museum in the book is the natural history one",
          body: "For the United States of America, write the **National Museum of Natural History** (Smithsonian Institution), the museum the book describes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhm-indian-museums",
      name: "Museums in India",
      intuition:
        "India's first museum came out of a society of scholars in Kolkata. The order of the first three, Kolkata, Chennai, Delhi, is the order the board asks about.",
      definition:
        "- The **first museum in India**, the **'Indian Museum'**, was established by the **Asiatic Society of Bengal** in **Kolkata** in **1814 C.E.**\n" +
        "- The **second**, the **'Government Museum'**, was established in **Chennai** in **1851 C.E.**\n" +
        "- The **'National Museum'** was established in **Delhi** in **1949**.\n" +
        "- Big museums have their own **archives and libraries**; some are affiliated to universities and offer courses in **museology**.\n\n" +
        "**Famous museums in India:** Indian Museum, Kolkata; National Museum, Delhi; Chhatrapati Shivaji Maharaj Vastusangrahalay, Mumbai; **Salarjang Museum, Hyderabad**; the **Calico Museum of Textiles, Ahmedabad**.\n\n" +
        "**Chhatrapati Shivaji Maharaj Vastusangrahalay, Mumbai:** in 1904 residents of Mumbai decided to build a museum to mark the visit of the **Prince of Wales**; the foundation was laid in November 1905 and it was named the **'Prince of Wales Museum of Western India'**. It was **renamed in 1998**. The building is in **Indo-Gothic style**, a **Grade I Heritage Building**, with about **50 thousand antiquities** in three categories: **Arts, Archaeology and Natural History**.",
      table: {
        columns: ["Museum", "Place", "Fact"],
        rows: [
          { cells: ["Indian Museum", "Kolkata", "First museum in India; Asiatic Society of Bengal"] },
          { cells: ["Government Museum", "Chennai", "Second museum in India"] },
          { cells: ["National Museum", "Delhi", "Set up in 1949"] },
          { cells: ["Chhatrapati Shivaji Maharaj Vastusangrahalay", "Mumbai", "Formerly Prince of Wales Museum; Indo-Gothic"] },
          { cells: ["Calico Museum of Textiles", "Ahmedabad", "A famous museum of textiles"] },
        ],
      },
      pyqExampleId: "74e56bc3-7eca-481a-a937-3eeb7f318988",
      selfCheckExample: {
        prompt: "What was the old name of Chhatrapati Shivaji Maharaj Vastusangrahalay, and in which style is its building built?",
        steps: [
          "It was first named the Prince of Wales Museum of Western India.",
          "Its building is in the Indo-Gothic style.",
        ],
        answer: "The Prince of Wales Museum of Western India; Indo-Gothic style.",
      },
      practiceSet: [
        { prompt: "Which was the second museum in India, and where?", answer: "The Government Museum, Chennai" },
        { prompt: "Into which three categories are the antiquities of Chhatrapati Shivaji Maharaj Vastusangrahalay divided?", answer: "Arts, Archaeology and Natural History" },
        { prompt: "Where is the Calico Museum of Textiles?", answer: "Ahmedabad" },
      ],
      traps: [
        {
          title: "First is Kolkata, second is Chennai",
          body: "The **Indian Museum** at Kolkata is the **first**; the **Government Museum** at Chennai is the **second**. The National Museum is at **Delhi**, and the Vastusangrahalay at **Mumbai**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhm-museology",
      name: "Where museology is taught",
      intuition:
        "Running a museum is a profession, and some museums and universities train people for it. The board turns this list into a wrong pair of universities and cities.",
      definition:
        "Some museums are affiliated to universities and offer courses in **museology**. Well-known institutes and universities that offer **degree and diploma courses in museology**:\n" +
        "- National Museum, **Delhi**\n" +
        "- **Maharaj Sayajirao University, Vadodara**\n" +
        "- Kolkata University, **Kolkata**\n" +
        "- **Banaras Hindu University, Varanasi**\n" +
        "- **Aligarh Muslim University, Aligarh**\n" +
        "- **Jivaji University, Gwalior**",
      table: {
        columns: ["Institute or university", "City"],
        rows: [
          { cells: ["National Museum", "Delhi"] },
          { cells: ["Maharaj Sayajirao University", "Vadodara"], noteAmber: "Board 2026 paired it with Delhi: that was the wrong pair." },
          { cells: ["Kolkata University", "Kolkata"] },
          { cells: ["Banaras Hindu University", "Varanasi"] },
          { cells: ["Aligarh Muslim University", "Aligarh"] },
          { cells: ["Jivaji University", "Gwalior"] },
        ],
      },
      pyqExampleId: "5adc8f2f-687b-44ca-82f2-b5960f28d89e",
      selfCheckExample: {
        prompt: "Find the odd one out: Kolkata University, Jivaji University, Calico Museum of Textiles, Banaras Hindu University.",
        steps: [
          "Kolkata, Jivaji and Banaras Hindu universities are in the book's list of places teaching museology.",
          "The Calico Museum of Textiles is a famous museum, not on that list.",
        ],
        answer: "Calico Museum of Textiles.",
      },
      practiceSet: [
        { prompt: "In which city is Jivaji University?", answer: "Gwalior" },
        { prompt: "What do these universities offer courses in?", answer: "Museology (degree and diploma courses)" },
        { prompt: "Which museum on the list also offers museology courses?", answer: "The National Museum, Delhi" },
      ],
      traps: [
        {
          title: "Sayajirao University is in Vadodara",
          body: "**Maharaj Sayajirao University** is at **Vadodara**. The Delhi entry on the book's list is the **National Museum**.",
        },
      ],
    },
  ],
};
