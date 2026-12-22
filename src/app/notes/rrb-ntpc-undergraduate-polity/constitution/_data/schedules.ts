import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PCO_SCHEDULES_NOTE: SubtopicNote = {
  subtopicName: "Parts and Schedules of the Constitution",
  title: "Parts and Schedules of the Constitution",
  oneLineDefinition:
    "Which Part of the Constitution holds which subject, with its Articles, and what each of the twelve Schedules lists.",
  whyItMatters:
    "Eight questions in the bank, six of them EASY. Each names a subject and asks for its Part or Schedule, so two tables, learned with their numbers, answer all of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrupcosc-parts",
      name: "The Parts and Their Articles",
      intuition:
        "The Articles are grouped into Parts by subject. If you know the order of the Parts, a question on where Parliament or the States sit becomes a quick lookup.",
      definition:
        "Learn the Parts in order, with the first Article of each.\n" +
        "- **Part VII** (States of the old Part B) was **repealed** by the 7th Amendment, 1956, so no subject sits there now.\n" +
        "- **Part IX-B**, added by the **97th Amendment (2011)**, covers co-operative societies. **Article 243ZI** lets a State Legislature make laws on them on four principles: voluntary formation, democratic member control, member economic participation and autonomous functioning.\n" +
        "- **Official language (Article 343, Part XVII)**: Hindi in Devanagari script is the official language of the Union, and English continues for official work under the Official Languages Act, 1963.",
      table: {
        columns: ["Part", "Subject", "Articles"],
        rows: [
          { cells: ["I", "The Union and its territory", "1 to 4"] },
          { cells: ["II", "Citizenship", "5 to 11"] },
          { cells: ["III", "Fundamental Rights", "12 to 35"] },
          { cells: ["IV", "Directive Principles of State Policy", "36 to 51"] },
          { cells: ["IV-A", "Fundamental Duties", "51A"] },
          { cells: ["V", "The Union: President, Parliament, Supreme Court", "52 to 151"] },
          { cells: ["VI", "The States", "152 to 237"] },
          { cells: ["VIII", "Union Territories", "239 to 242"] },
          { cells: ["IX", "Panchayats", "243 to 243-O"] },
          { cells: ["IX-A", "Municipalities", "243P to 243ZG"] },
          { cells: ["IX-B", "Co-operative societies", "243ZH to 243ZT"] },
          { cells: ["XI", "Relations between the Union and the States", "245 to 263"] },
          { cells: ["XVII", "Official language", "343 to 351"] },
          { cells: ["XVIII", "Emergency provisions", "352 to 360"] },
          { cells: ["XX", "Amendment of the Constitution", "368"] },
        ],
      },
      pyqExampleId: "3aca857f-9355-4dd2-b830-58d6475e02a8",
      selfCheckExample: {
        prompt: "Which Part of the Constitution holds the Fundamental Rights, and which holds the Directive Principles?",
        steps: [
          "Part III runs from Article 12 to 35: the Fundamental Rights.",
          "Part IV runs from Article 36 to 51: the Directive Principles.",
        ],
        answer: "Part III; Part IV.",
      },
      practiceSet: [
        { prompt: "Which Part of the Constitution deals with the governments of the States?", answer: "Part VI" },
        { prompt: "Which Amendment added Part IX-B on co-operative societies?", answer: "The 97th Amendment (2011)" },
        { prompt: "In which script is Hindi the official language of the Union under Article 343?", answer: "Devanagari" },
        { prompt: "Which Part of the Constitution contains the emergency provisions?", answer: "Part XVIII" },
      ],
      traps: [
        {
          title: "Part V is the Union, Part VI the States",
          body: "The **President, Parliament and Supreme Court** are in **Part V**; the State governments are in **Part VI**. **Part VIII** is Union Territories, and **Part VII** no longer exists.",
        },
        {
          title: "Official language, not national language",
          body: "Article 343 makes **Hindi the official language of the Union**, with **English** continuing. The Constitution names **no national language**, and Urdu and Marathi are Eighth Schedule languages, not official languages of the Union.",
        },
        {
          title: "Article 243ZI protects autonomy",
          body: "The co-operative principles include **autonomous functioning**. **Compulsory State supervision** is not one of them; it would go against that autonomy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupcosc-schedules",
      name: "The Twelve Schedules",
      intuition:
        "The Schedules are lists attached to the Constitution. Twelve is a short enough list to learn whole, and the last four were added by amendments, each with its own year.",
      definition:
        "- **Fifth and Sixth** are both about tribal areas. The **Sixth** covers four north-eastern States (**Assam, Meghalaya, Tripura, Mizoram**) through autonomous district councils; the **Fifth** covers Scheduled Areas everywhere else, and its definition of State leaves out those four.\n" +
        "- **The last four came later**: Ninth (1951), Tenth (1985), Eleventh and Twelfth (both 1992).\n" +
        "- **Eleventh 29, Twelfth 18**: Panchayats get 29 subjects, Municipalities 18.",
      table: {
        columns: ["Schedule", "What it holds"],
        rows: [
          { cells: ["First", "Names of the States and Union Territories, with their territories"] },
          { cells: ["Second", "Pay and allowances of the President, Governors, judges and others"] },
          { cells: ["Third", "Forms of oaths and affirmations"] },
          { cells: ["Fourth", "Seats of each State and Union Territory in the Rajya Sabha"] },
          { cells: ["Fifth", "Scheduled Areas and Scheduled Tribes, outside Assam, Meghalaya, Tripura and Mizoram"] },
          { cells: ["Sixth", "Tribal areas of Assam, Meghalaya, Tripura and Mizoram"] },
          { cells: ["Seventh", "The Union, State and Concurrent Lists"] },
          { cells: ["Eighth", "The 22 recognised languages"] },
          { cells: ["Ninth", "Laws, mostly on land reform, shielded from challenge; added by the 1st Amendment, 1951"] },
          { cells: ["Tenth", "The anti-defection law; added by the 52nd Amendment, 1985"] },
          { cells: ["Eleventh", "29 subjects for Panchayats; added by the 73rd Amendment, 1992"] },
          { cells: ["Twelfth", "18 subjects for Municipalities; added by the 74th Amendment, 1992"] },
        ],
      },
      pyqExampleId: "907690ab-3fb7-4b7a-ad8b-ba355e1c5d59",
      selfCheckExample: {
        prompt: "Which Schedule gives each State its seats in the Rajya Sabha, and which Schedule holds the forms of oaths?",
        steps: [
          "Rajya Sabha seats are allotted in the Fourth Schedule.",
          "Oaths and affirmations are in the Third Schedule.",
        ],
        answer: "The Fourth Schedule; the Third Schedule.",
      },
      practiceSet: [
        { prompt: "Which Schedule contains the Union, State and Concurrent Lists?", answer: "The Seventh Schedule" },
        { prompt: "How many subjects does the Twelfth Schedule give to Municipalities?", answer: "18" },
        { prompt: "Which Schedule lists the languages recognised by the Constitution?", answer: "The Eighth Schedule" },
        { prompt: "Which Amendment added the Ninth Schedule to the Constitution?", answer: "The 1st Amendment (1951)" },
      ],
      traps: [
        {
          title: "The Sixth Schedule is for four north-eastern States only",
          body: "Autonomous district councils of the **Sixth Schedule** exist only in **Assam, Meghalaya, Tripura and Mizoram**. Those four are the States the **Fifth Schedule** leaves out. Manipur, Nagaland, Sikkim and Arunachal Pradesh are not among them.",
        },
        {
          title: "Fundamental Duties are not a Schedule",
          body: "The Fundamental Duties are in **Article 51A (Part IV-A)**. An option that puts them in a Schedule is wrong.",
        },
        {
          title: "Tenth is defection, Ninth is land reform",
          body: "The **Tenth Schedule (1985)** is the anti-defection law. The **Ninth Schedule (1951)** shields land reform laws. Their numbers sit side by side, so a paper offers one as the wrong answer for the other.",
        },
      ],
    },
  ],
};
