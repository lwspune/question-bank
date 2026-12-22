import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_FE_LOCAL_NOTE: SubtopicNote = {
  subtopicName: "Decentralisation in India",
  title: "Decentralisation in India",
  oneLineDefinition:
    "Decentralisation means handing power down from the Central and State governments to local bodies; a constitutional amendment made panchayats and municipalities a real third tier.",
  whyItMatters:
    "1 question so far: a 2-mark answer in 2025 asking two provisions of the constitutional amendment that made local bodies powerful. Learn the provisions as a list of four or five, and the panchayat structure from the village up to the district.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxfe-amendment",
      name: "Decentralisation and the constitutional amendment",
      intuition:
        "A broken handpump in a village is best fixed by people who drink from it, not by an office in the state capital. Decentralisation hands such decisions to the people of the village or town.",
      definition:
        "- A country as big as India cannot be run only by two tiers. Its States are as large as European countries: in population **Uttar Pradesh is bigger than Russia**, and **Maharashtra is about as big as Germany**. So power must be shared inside the States too.\n" +
        "- **Decentralisation:** the Central and State governments hand some of their power down to **local government**.\n" +
        "- **Why it helps:** many problems are best settled locally; local people know their problems and where to spend money; and people can take part **directly** in decisions, which builds the habit of democratic participation. Local government realises **local self-government**.\n" +
        "- **Before the amendment** panchayats and municipalities existed, but they were under the State governments, elections to them were held irregularly, and they owned no powers or resources.\n" +
        "- **For 2 marks**, write any two provisions from the table, each as a full sentence.",
      table: {
        columns: ["Provision of the amendment", "What it means"],
        rows: [
          {
            cells: ["Regular elections", "The Constitution now makes it compulsory to elect local bodies at regular intervals"],
            noteAmber: "Board 2025 asked any two provisions of this amendment for 2 marks.",
          },
          { cells: ["Reserved seats", "Seats in the elected bodies and their executive heads are reserved for Scheduled Castes, Scheduled Tribes and Other Backward Classes"] },
          { cells: ["Seats for women", "At least one-third of all positions are reserved for women"] },
          { cells: ["State Election Commission", "An independent body in each State conducts panchayat and municipal elections"] },
          { cells: ["Sharing powers and money", "Each State government has to give local bodies a part of its powers and income; the share differs between States"] },
        ],
      },
      practiceSet: [
        { prompt: "What is decentralisation?", answer: "Moving power down from the Centre and the States to local government" },
        { prompt: "Which body conducts panchayat and municipal elections in a State?", answer: "The State Election Commission" },
        { prompt: "What share of positions in local bodies is reserved for women?", answer: "At least one-third" },
      ],
      pyqExampleId: "d35bb300-31ce-43c5-99cb-b6b2f187f57c",
      traps: [
        {
          title: "Panchayats were created by the amendment",
          body: "Panchayats and municipalities already existed, but they were weak and under State control. The amendment made them powerful and effective.",
        },
        {
          title: "Reservation for women written as half",
          body: "The Constitution reserves at least one-third of all positions for women. Write one-third as the rule.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxfe-panchayat-ladder",
      name: "The ladder of local government",
      intuition:
        "Think of a ladder with the village at the bottom and the district at the top. Each rung is a council chosen by the people below it, and the gram sabha of all village voters keeps watch at the base.",
      definition:
        "- Rural local government is popularly called **panchayati raj**.\n" +
        "- **Gram panchayat:** every village (in some States a group of villages) has one. Its members are the ward members, called **panch**, and its president is the **sarpanch**; the adult population of the ward or village elects them directly. It makes decisions for the whole village.\n" +
        "- **Gram sabha:** all the voters of the village. It supervises the gram panchayat and must meet at least twice or thrice a year to approve its budget and review its work.\n" +
        "- **Panchayat samiti** (also called block or mandal): formed from a few gram panchayats; its members are elected by all the panchayat members of that area.\n" +
        "- **Zilla (district) parishad:** all the panchayat samitis of a district together. Most members are elected; the district's Lok Sabha members and MLAs are also members. Its chairperson is its political head.\n" +
        "- **Towns:** municipalities, headed by a municipal chairperson. **Big cities:** municipal corporations, headed by a **mayor**. Both are run by elected bodies.",
      formula: {
        label: "Rural local government, bottom to top",
        latex: "\\text{gram panchayat (watched by the gram sabha)} \\rightarrow \\text{panchayat samiti} \\rightarrow \\text{zilla parishad}",
      },
      authoredExample: {
        prompt: "Describe the structure of rural local government in India.",
        steps: [
          "At the base, each village or group of villages has a gram panchayat of panch members and a sarpanch, directly elected by the adults there; the gram sabha of all voters supervises it.",
          "A few gram panchayats together form a panchayat samiti (block or mandal), whose members are elected by the panchayat members of the area.",
          "All the panchayat samitis of a district form the zilla parishad, whose chairperson is its political head.",
        ],
        answer: "Gram panchayat (under the gram sabha), then panchayat samiti, then zilla parishad",
      },
      selfCheckExample: {
        prompt: "Who is the political head of a municipal corporation?",
        steps: [
          "Big cities are constituted into municipal corporations, run by elected bodies.",
          "Their political head is called the mayor.",
        ],
        answer: "The mayor",
      },
      practiceSet: [
        { prompt: "What is the president of a gram panchayat called?", answer: "The sarpanch" },
        { prompt: "How often must the gram sabha meet at least?", answer: "Twice or thrice a year" },
        { prompt: "Which local body is made up of all the panchayat samitis of a district?", answer: "The zilla (district) parishad" },
      ],
      traps: [
        {
          title: "Gram sabha and gram panchayat taken as the same",
          body: "The gram sabha is all the voters of the village. The gram panchayat is the elected council that the gram sabha supervises.",
        },
        {
          title: "Mayor named as head of a town municipality",
          body: "A municipality's head is the municipal chairperson. The mayor heads a municipal corporation of a big city.",
        },
      ],
    },
  ],
};
