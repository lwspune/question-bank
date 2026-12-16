import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_IA_CAREERS_NOTE: SubtopicNote = {
  subtopicName: "Art, Applied Art and Professional Opportunities",
  title: "Art, Applied Art and Professional Opportunities: Careers from Art History to Design",
  oneLineDefinition:
    "The careers open to a student of art history, the meaning and fields of applied art, and the training it needs.",
  whyItMatters:
    "Seven questions, five of them from board papers: the long answer on professional opportunities in the field of arts (2020, 2024, 2025) and the reason why the art market needs an expert in art history (2020, 2026). Learn the book's two lists, arts and applied art, in order.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshia-art-history-careers",
      name: "Careers in art history and the art market",
      intuition:
        "An old painting can be worth a fortune, or it can be a fake. Telling the two apart, and fixing a fair price, needs someone who knows how art changed through the ages.",
      definition:
        "**Art history is an independent branch of knowledge**, with various opportunities of research.\n" +
        "- (1) Art historians can work in **journalism**.\n" +
        "- (2) The **art market** is an independent field. It calls for special expertise to **assess the exact value** of an art object or to **ensure that it is genuine**. An **expert with deep understanding of art history** is required for this task.\n" +
        "- (3) **Heritage Management** and **Cultural Tourism** are recently developed fields with many opportunities for students of art. Important fields here: **Museums and Archives Management, Library Science and Information Technology, Archaeological Research, Indology**.",
      table: {
        columns: ["Field", "Work for a student of art"],
        rows: [
          { cells: ["Research in art history", "An independent branch of knowledge"] },
          { cells: ["Journalism", "Art historians can work as journalists"] },
          { cells: ["Art market", "Assess the exact value of an art object and ensure it is genuine"], pyqExampleId: "2282a150-4b6c-49df-85da-3ecf112b1f27", noteAmber: "Board 2020 and 2026 asked why the art market needs an expert in art history." },
          { cells: ["Heritage Management, Cultural Tourism", "Museums and Archives Management, Library Science and IT, Archaeological Research, Indology"] },
        ],
      },
      pyqExampleId: "0c09492f-e2a0-4e74-b3c1-7f487bb13923",
      selfCheckExample: {
        prompt: "Name the two recently developed fields in which students of art find many professional opportunities, and two fields of work under them.",
        steps: [
          "The book names Heritage Management and Cultural Tourism as recently developed fields.",
          "Important fields in this regard include Museums and Archives Management, Library Science and Information Technology, Archaeological Research and Indology.",
        ],
        answer: "Heritage Management and Cultural Tourism; for example Museums and Archives Management and Indology.",
      },
      practiceSet: [
        { prompt: "Apart from research, in which field can art historians work?", answer: "Journalism" },
        { prompt: "According to the book, is the art market a part of another field or an independent field?", answer: "An independent field" },
        { prompt: "Name any two important fields under heritage management for students of art.", answer: "Any two of Museums and Archives Management, Library Science and Information Technology, Archaeological Research, Indology" },
      ],
      traps: [
        {
          title: "The art market reason has two tasks",
          body: "The book's reason names two tasks: **assess the exact value** and **ensure the object is genuine**. Both need **deep understanding of art history**. Write both tasks, then conclude.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshia-applied-art",
      name: "Applied art and its fields",
      intuition:
        "A painting on a wall is for enjoyment. The same skill used to design a wedding card, a book cover or a film set also earns money. Art with a use is applied art.",
      definition:
        "Visual and performing arts are mainly seen as **entertainment**. But an artistic creation can be combined with **utility value** to make it **economically viable**. **An artistic creation with a utilitarian purpose is called applied art.**\n\n" +
        "**Fields of applied art:**\n" +
        "- Industry and advertisement; interior design and production of ornamental objects.\n" +
        "- Art design of stage backdrops (**Nepathya**); art direction for films and television.\n" +
        "- Attractive layouts of books and magazines; **calligraphy**.\n" +
        "- Greeting cards, invitation cards, customised stationery, gift objects.\n" +
        "- **Architecture** and **photography**; still and animated **computer graphics**.\n" +
        "- Ornaments, metal creations, earthen pots with colourful designs, cane and bamboo objects, glass objects, textiles and clothing.\n\n" +
        "Every field needs **detailed planning and meticulous management** at each stage of production, with **trained and skilled** people. Each production process has its own history, so art design courses include the **history of industrial and cultural traditions**.\n\n" +
        "The **National Institute of Design, Ahmedabad (Gujarat)** is a world renowned institute for such training; it has offered an online course since 2015.",
      table: {
        columns: ["Group", "Fields of applied art"],
        rows: [
          { cells: ["Industry and design", "Industry and advertisement; interior design; ornamental objects"] },
          { cells: ["Stage, film and print", "Stage backdrops (Nepathya); art direction for films and TV; book and magazine layouts; calligraphy"] },
          { cells: ["Stationery and gifts", "Greeting and invitation cards; customised stationery; gift objects"] },
          { cells: ["Building, camera, computer", "Architecture; photography; still and animated computer graphics"] },
          { cells: ["Crafts", "Ornaments, metal work, painted earthen pots, cane and bamboo, glass, textiles and clothing"] },
        ],
      },
      pyqExampleId: "0c36a981-53bc-4771-8391-57f2ce5ac1b6",
      selfCheckExample: {
        prompt: "What is applied art? Give two of its fields linked with films or the stage.",
        steps: [
          "An artistic creation combined with utility value, to make it economically viable, is applied art.",
          "The stage needs art design of backdrops, called Nepathya.",
          "Films and television need art direction.",
        ],
        answer: "An artistic creation with a utilitarian purpose; for example, stage backdrop design (Nepathya) and art direction for films and television.",
      },
      practiceSet: [
        { prompt: "What is the art design of stage backdrops called?", answer: "Nepathya" },
        { prompt: "Which world renowned institute in Ahmedabad trains people in design?", answer: "The National Institute of Design" },
        { prompt: "Why do art design courses include the history of industrial and cultural traditions?", answer: "Each production process of artistic objects has its own history and traditions" },
        { prompt: "Are photography and architecture part of applied art?", answer: "Yes, both are fields of applied art" },
      ],
      traps: [
        {
          title: "Answer in the book's two parts",
          body: "For 'professional opportunities in the field of arts', write the **arts** part (research, journalism, art market, heritage management) and then the **applied art** part (its fields and the National Institute of Design). A list of job titles with no structure misses the book's points.",
        },
      ],
    },
  ],
};
