import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_FE_DECENTRALISATION_NOTE: SubtopicNote = {
  subtopicName: "Decentralisation in India",
  title: "Decentralisation in India: Local Government and Panchayati Raj",
  oneLineDefinition:
    "Decentralisation means taking power away from the Central and State governments and giving it to local government, the third tier, made of panchayats in villages and municipalities in towns.",
  whyItMatters:
    "2 questions, both 3-mark OR choices. The MP paper asked the major step towards decentralisation taken in 1992 (2023) and three benefits of decentralisation (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxfe-why-decentralise",
      name: "Decentralisation: meaning and why it is needed",
      intuition:
        "Many Indian States are as big as whole countries. A government sitting in the State capital cannot know which village lane needs a drain. People living there know best, so some power must reach them.",
      definition:
        "- **Decentralisation:** when power is taken away from the Central and State governments and given to **local government**.\n" +
        "- **Why India needs a third tier:** States in India are as large as independent countries of Europe. **Uttar Pradesh** is bigger than **Russia** in population, and **Maharashtra** is about as big as **Germany**. Many States are very diverse inside, so power must be shared within them too.\n" +
        "- **Benefits** of decentralisation are the three points below.\n" +
        "- Many problems are **best settled at the local level**: people know their local problems and where to spend money and how to manage things well.\n" +
        "- People can **directly take part in decision making**, which builds a **habit of democratic participation**.\n" +
        "- Local government is the best way to realise **local self-government**, an important principle of democracy.",
      authoredExample: {
        prompt: "Why could India not be run only through the Union and State governments?",
        steps: [
          "India is a vast country, and its States are as large as independent countries of Europe.",
          "For example, Uttar Pradesh is bigger than Russia in population.",
          "Many States are internally very diverse, so power must be shared within each State as well.",
          "So a third tier of government below the State was needed: local government.",
        ],
        answer: "The States are too big and diverse, so power had to be shared further with local government",
      },
      selfCheckExample: {
        prompt: "Define decentralisation and name the two kinds of local government body, one for villages and one for towns.",
        steps: [
          "Decentralisation is taking power from the Central and State governments and giving it to local government.",
          "Villages have panchayats; towns have municipalities.",
        ],
        answer: "Power shifted to local government; panchayats in villages and municipalities in towns",
      },
      practiceSet: [
        { prompt: "Which important principle of democracy does local government realise?", answer: "Local self-government" },
        { prompt: "Which Indian State is about as big as Germany in population?", answer: "Maharashtra" },
        { prompt: "Name the city in Brazil known for letting its people help make the city budget.", answer: "Porto Alegre" },
      ],
      pyqExampleId: "ce0a64e7-e779-4be4-9ae1-a0163fce251b",
      traps: [
        {
          title: "Decentralisation as giving power to the Centre",
          body: "Decentralisation moves power downward, from the Central and State governments to local government. Moving power upward is the opposite.",
        },
        {
          title: "A benefit without its reason",
          body: "\"People participate\" is half a point. Add why it matters: direct participation builds a habit of democratic participation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxfe-local-government",
      name: "The constitutional amendment and the structure of local government",
      intuition:
        "Panchayats and municipalities existed for years, but they were weak: elections were not regular and they had no powers or money of their own. An amendment to the Constitution gave them real strength.",
      definition:
        "- **Before 1992:** panchayats and municipalities were set up in all States, but they were **directly under the control of State governments**, elections were **not held regularly**, and they had **no powers or resources of their own**.\n" +
        "- **The 1992 amendment** of the Constitution was a major step towards decentralisation. It made the third tier more powerful and effective in the five ways below.\n" +
        "- It is **constitutionally mandatory** to hold **regular elections** to local government bodies.\n" +
        "- Seats are **reserved** in the elected bodies and their executive heads for **Scheduled Castes, Scheduled Tribes and Other Backward Classes**.\n" +
        "- At least **one-third** of all positions are reserved for **women**.\n" +
        "- A **State Election Commission** has been created in each State to conduct panchayat and municipal elections.\n" +
        "- State governments must **share some powers and revenue** with local bodies; the sharing varies from State to State.\n" +
        "- There are now about **36 lakh elected representatives** in panchayats and municipalities: the largest experiment in democracy anywhere in the world.",
      table: {
        columns: ["Body", "Where", "Members and head"],
        rows: [
          {
            cells: [
              "Gram panchayat",
              "A village, or a group of villages in some States",
              "Ward members (panch) and a president (**sarpanch**), directly elected by all the adults of the ward or village",
            ],
          },
          {
            cells: [
              "Gram sabha",
              "The village",
              "All the voters of the village. It meets at least twice or thrice a year to approve the panchayat's budget and review its work",
            ],
          },
          {
            cells: [
              "Panchayat samiti (block or mandal)",
              "A few gram panchayats grouped together",
              "Members elected by all the panchayat members of that area",
            ],
          },
          {
            cells: [
              "Zilla parishad",
              "The district",
              "Mostly elected members, plus the district's Lok Sabha members, MLAs and some officials; headed by the **chairperson**",
            ],
          },
          {
            cells: ["Municipality", "A town", "Elected people's representatives, headed by the **municipal chairperson**"],
          },
          {
            cells: ["Municipal corporation", "A big city", "Elected people's representatives, headed by the **mayor**"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Name, in order from village to district, the three levels of rural local government, and the body that supervises the gram panchayat.",
        steps: [
          "Village level: the gram panchayat.",
          "Above it: the panchayat samiti, also called block or mandal.",
          "District level: the zilla parishad.",
          "The gram sabha, made of all the village voters, supervises the gram panchayat.",
        ],
        answer: "Gram panchayat, panchayat samiti, zilla parishad; the gram sabha supervises",
      },
      practiceSet: [
        { prompt: "Who is the political head of a municipal corporation?", answer: "The mayor" },
        { prompt: "What part of all positions in local bodies is reserved for women?", answer: "At least one-third" },
        { prompt: "Which body conducts panchayat and municipal elections in a State?", answer: "The State Election Commission" },
        { prompt: "What is rural local government popularly called?", answer: "Panchayati raj" },
      ],
      pyqExampleId: "a1b595be-9a36-4ac5-81ca-a6357195d1cc",
      traps: [
        {
          title: "Gram sabha and gram panchayat mixed up",
          body: "The gram panchayat is the elected council of panch and sarpanch. The gram sabha is all the voters of the village, and it supervises the panchayat.",
        },
        {
          title: "Half the seats for women",
          body: "The Constitution reserves at least one-third of all positions in local bodies for women, not one-half.",
        },
        {
          title: "The Election Commission of India for panchayats",
          body: "Panchayat and municipal elections are run by the State Election Commission of each State, not by the Election Commission of India.",
        },
      ],
    },
  ],
};
