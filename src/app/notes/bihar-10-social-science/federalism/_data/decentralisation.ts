import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_FE_DECENTRALISATION_NOTE: SubtopicNote = {
  subtopicName: "Decentralisation in India",
  title: "Decentralisation in India: The 73rd and 74th Amendments, Panchayati Raj in Bihar and Urban Bodies",
  oneLineDefinition:
    "Democratic decentralisation means moving power and money from the Central and State governments to elected local bodies: panchayats in villages and municipal bodies in towns and cities.",
  whyItMatters:
    "15 questions, the most of any page in this chapter, five in each year from 2024 to 2026. Written answers asked the jurisdiction of the village court (2024), the work of the State Finance Commission (2025), the meaning of democratic decentralisation and the role of Panchayati Raj in rural development (both 2026). The MCQs asked the Article and Schedules behind local government, the 73rd Amendment, the six-month rule for fresh elections, and who heads or appoints whom in Bihar's panchayats and town bodies.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxfe-democratic-decentralisation",
      name: "Democratic decentralisation and the amendments of 1992",
      intuition:
        "A minister in Patna cannot know which village well has dried up or which lane in a town floods every monsoon. The people who live there know. Decentralisation hands such decisions, and the money for them, to a government the local people elect themselves.",
      definition:
        "- **Democratic decentralisation:** power and resources are taken from the Central and State governments and given to **local governments elected by the people**.\n" +
        "- **Why it is needed:** India's States are as large as many countries, so power must be shared inside each State too. Local people know local problems best, and they learn democracy by taking part in decisions.\n" +
        "- **Article 40** (a Directive Principle) asks the State to organise village panchayats as units of self-government.\n" +
        "- Before 1992 local bodies were weak: they were under State control, elections were not regular and they had no money or powers of their own.\n" +
        "- In **1992** the Constitution was amended: the **73rd Amendment** for **Panchayati Raj** and the **74th Amendment** for **municipalities**. Regular elections became compulsory, seats were reserved for SC, ST and OBC, and at least **one-third** of seats for women.\n" +
        "- If a local body is dissolved early, fresh elections must be held **within six months**.\n" +
        "- A **State Election Commission** holds local elections, and a **State Finance Commission**, set up every five years, recommends how the State shares its taxes and funds with local bodies.\n" +
        "- The **Eleventh Schedule** lists the subjects of panchayats; the **Twelfth Schedule** lists the subjects (powers) of municipalities, such as town planning, water supply and roads.",
      authoredExample: {
        prompt: "What changes did the amendments of 1992 bring to local government in India?",
        steps: [
          "Elections: it became compulsory under the Constitution to hold regular elections to local bodies.",
          "Reservation: seats were reserved for Scheduled Castes, Scheduled Tribes and Other Backward Classes, and at least one-third of all seats for women.",
          "Election body: a State Election Commission was set up in every State to hold panchayat and municipal elections.",
          "Money: State governments must share some powers and revenue with local bodies, guided by a State Finance Commission.",
        ],
        answer: "Regular elections, reserved seats for weaker sections and women, a State Election Commission, and a share of State powers and money",
      },
      selfCheckExample: {
        prompt: "Why could India not be run through the Union and the State governments alone?",
        steps: [
          "India's States are very large; many are as big as whole countries of Europe.",
          "Each State is also very diverse within itself.",
          "So power had to be shared below the State as well, with a third tier: local government.",
        ],
        answer: "The States are too big and too diverse, so a third tier of local government was needed",
      },
      practiceSet: [
        { prompt: "Which amendment of the Constitution deals with municipalities?", answer: "The 74th Amendment" },
        { prompt: "Which body holds panchayat and municipal elections in a State?", answer: "The State Election Commission" },
        { prompt: "Which Schedule lists the subjects of the panchayats?", answer: "The Eleventh Schedule" },
        { prompt: "What part of the seats in local bodies does the Constitution reserve for women, at the least?", answer: "One-third" },
      ],
      pyqExampleId: "00f943eb-6190-46a4-a8d1-4d5d0ab2eeea",
      traps: [
        {
          title: "73rd and 74th swapped",
          body: "The 73rd Amendment is about Panchayati Raj (villages). The 74th is about municipalities (towns). The Twelfth Schedule, added by the 74th, lists the powers of municipalities.",
        },
        {
          title: "Article 40 as a Fundamental Right",
          body: "Article 40 is a Directive Principle of State Policy. It asks the State to organise village panchayats; it is not a Fundamental Right.",
        },
        {
          title: "Election Commission of India for panchayats",
          body: "Panchayat and municipal elections are held by the State Election Commission of each State, not by the Election Commission of India.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxfe-bihar-panchayati-raj",
      name: "Panchayati Raj in Bihar: the three tiers, the village court and the village guard",
      intuition:
        "Bihar's villages run their own affairs through a set of bodies, each with its own job: one to plan and spend, one to settle small quarrels, and one to keep watch at night. Learn each body with its head, because that is how the paper asks.",
      definition:
        "- **Three tiers:** the **Gram Panchayat** in the village, the **Panchayat Samiti** at the block, and the **Zila Parishad** at the district.\n" +
        "- In Bihar **half of the seats** in panchayats are reserved for **women**, besides the seats for SC, ST and backward classes.\n" +
        "- The **Panchayat Secretary** is a government employee **appointed by the State Government**. The Secretary keeps the panchayat's records and accounts; the Mukhiya is elected.\n" +
        "- **Role in rural development:** planning for local needs through the Gram Sabha, building and keeping village roads, drains, wells, schools and health centres, carrying out schemes such as MGNREGA and pensions, helping farming and cottage industries, and giving weaker sections a share in power.",
      table: {
        columns: ["Body", "Level and members", "Head and work"],
        rows: [
          {
            cells: [
              "Gram Sabha",
              "All the adult voters living in the panchayat area",
              "Supervises the Gram Panchayat and approves its plans",
            ],
            noteAmber: "Board 2026 asked the name of the committee of all the villagers of a panchayat: the Gram Sabha.",
            pyqExampleId: "8406ab27-2fda-4c9d-b495-d7fa0aa32880",
          },
          {
            cells: ["Gram Panchayat", "The elected council of the village", "Headed by the **Mukhiya**; runs village development"],
          },
          {
            cells: ["Panchayat Samiti", "The block: members from the panchayats of that area", "Headed by the **Pramukh**"],
          },
          {
            cells: ["Zila Parishad", "The district: mostly elected members", "Headed by its chairperson"],
          },
          {
            cells: [
              "Gram Kachahari (village court)",
              "The panchayat area",
              "Headed by the **Sarpanch**. Hears small civil disputes and minor criminal cases, tries to settle them by compromise, and can fine but cannot send anyone to prison",
            ],
            noteAmber: "Board 2024 asked the jurisdiction of the village court in a written answer.",
            pyqExampleId: "5d647142-a41f-469e-b76d-a4f5102da33e",
          },
          {
            cells: [
              "Gram Raksha Dal",
              "Formed at the **gram panchayat** level from the young men of the village",
              "A village defence force that keeps watch and helps keep order",
            ],
          },
        ],
        caption: "Mukhiya heads the Gram Panchayat; Sarpanch heads the Gram Kachahari. The paper sets one as the trap for the other.",
      },
      selfCheckExample: {
        prompt: "Name the head of the Panchayat Samiti and say at which level the Panchayat Samiti works.",
        steps: [
          "The Panchayat Samiti is the middle tier of Panchayati Raj.",
          "It works at the block level, between the Gram Panchayat and the Zila Parishad.",
          "It is headed by the Pramukh.",
        ],
        answer: "The Pramukh; at the block level",
      },
      practiceSet: [
        { prompt: "Who heads the Gram Panchayat in Bihar?", answer: "The Mukhiya" },
        { prompt: "Who heads the Gram Kachahari?", answer: "The Sarpanch" },
        { prompt: "At which level is the Gram Raksha Dal formed?", answer: "At the gram panchayat level" },
        { prompt: "What share of panchayat seats is reserved for women in Bihar?", answer: "Half" },
      ],
      pyqExampleId: "20cfe471-0267-4f8d-a259-b9cadd6c9ccb",
      traps: [
        {
          title: "Mukhiya as head of the village court",
          body: "The Mukhiya heads the Gram Panchayat. The village court, the Gram Kachahari, is headed by the Sarpanch.",
        },
        {
          title: "Gram Sabha and Gram Panchayat mixed up",
          body: "The Gram Sabha is all the adult voters of the panchayat. The Gram Panchayat is the smaller elected body that works under its watch.",
        },
        {
          title: "The Mukhiya appoints the Secretary",
          body: "The Panchayat Secretary is appointed by the State Government. The Mukhiya is elected and does not appoint the Secretary.",
        },
        {
          title: "The village court sends people to jail",
          body: "The Gram Kachahari settles small cases, mostly by compromise, and can impose a fine. It cannot send anyone to prison.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxfe-urban-bodies",
      name: "Town and city government: Nagar Panchayat, Nagar Parishad and Nagar Nigam",
      intuition:
        "A small town, a middle-sized town and a big city need different sizes of government. Each has elected members to decide, and an officer sent by the State Government to carry out the work.",
      definition:
        "- **Nagar Panchayat:** for an area changing from village to town.\n" +
        "- **Nagar Parishad** (municipal council): for a smaller town. An **executive officer** appointed by the State Government carries out its work.\n" +
        "- **Nagar Nigam** (municipal corporation): for a big city, such as **Patna, Gaya, Bhagalpur and Muzaffarpur**. Its elected head is the **Mayor**; its chief officer is the **Municipal Commissioner** (City Commissioner), appointed by the State Government.\n" +
        "- All of them are run by elected bodies of the people's representatives.",
      table: {
        columns: ["Post", "Elected or appointed", "Body"],
        rows: [
          { cells: ["Mayor", "Elected", "Nagar Nigam (municipal corporation)"] },
          {
            cells: ["Municipal (City) Commissioner", "Appointed by the State Government", "Nagar Nigam"],
            noteAmber: "Board 2024 asked who among the Mayor, the Mukhiya and the City Commissioner is appointed by the State Government.",
            pyqExampleId: "d618b3b3-b951-4c05-a8e2-017f0f3ec056",
          },
          { cells: ["Executive officer", "Appointed by the State Government", "Nagar Parishad and Nagar Panchayat"] },
          { cells: ["Mukhiya", "Elected", "Gram Panchayat (village, not town)"] },
        ],
        caption: "Elected heads lead; appointed officers carry out the work. Mayor and Mukhiya are elected.",
      },
      selfCheckExample: {
        prompt: "What kind of urban body does a big city such as Patna have, and who is its elected head?",
        steps: [
          "A big city has a Nagar Nigam, that is, a municipal corporation.",
          "Its elected head is the Mayor.",
        ],
        answer: "A Nagar Nigam (municipal corporation), headed by the Mayor",
      },
      practiceSet: [
        { prompt: "Which urban body is set up for an area changing from village to town?", answer: "The Nagar Panchayat" },
        { prompt: "Who carries out the work of a Nagar Parishad?", answer: "An executive officer appointed by the State Government" },
        { prompt: "Name two cities of Bihar with a municipal corporation.", answer: "Any two of Patna, Gaya, Bhagalpur and Muzaffarpur" },
      ],
      pyqExampleId: "d618b3b3-b951-4c05-a8e2-017f0f3ec056",
      traps: [
        {
          title: "The Mayor is appointed",
          body: "The Mayor is elected. The Municipal Commissioner is the officer appointed by the State Government.",
        },
        {
          title: "A district name as a city",
          body: "Rohtas is a district, not a city. Read the options for a city that has a Nagar Nigam, such as Bhagalpur.",
        },
      ],
    },
  ],
};
