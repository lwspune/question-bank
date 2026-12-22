import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PCO_CITIZENSHIP_NOTE: SubtopicNote = {
  subtopicName: "Citizenship",
  title: "Citizenship",
  oneLineDefinition:
    "Who became a citizen in 1950 (Articles 5 to 11), the five ways to become one later and the three ways to stop being one under the Citizenship Act, 1955.",
  whyItMatters:
    "Eleven questions in the bank, and the one HARD question of the chapter is here. RRB asks an Article number or a section number of the 1955 Act, and the dates that split citizenship by birth and by descent.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbpcoct-articles",
      name: "Articles 5 to 11",
      intuition:
        "Part II only answers one question: who was a citizen on 26 January 1950? Each Article covers one group of people. Everything after that day is left to Parliament.",
      definition:
        "- India has **single citizenship**: a person is a citizen of India only, not also of a State.\n" +
        "- **Articles 5 to 10** settle citizenship **at the commencement** of the Constitution, group by group.\n" +
        "- **Article 11** gives **Parliament** the power to make law on getting and losing citizenship after that. Parliament used it to pass the **Citizenship Act, 1955**.",
      table: {
        columns: ["Article", "Who it covers"],
        rows: [
          { cells: ["5", "People domiciled in India who were born in India, or had a parent born in India, or had lived here 5 years"], pyqExampleId: "05653a2c-1656-45c5-a0ab-044f7541853e" },
          { cells: ["6", "People who migrated to India from Pakistan"], pyqExampleId: "1059ae2a-c42b-4357-92f6-b8b9631b8b13" },
          { cells: ["7", "People who went to Pakistan after 1 March 1947 (not citizens, unless they came back on a resettlement permit)"] },
          { cells: ["8", "People of Indian origin living abroad, who could register at an Indian embassy or consulate"] },
          { cells: ["9", "Anyone who took a foreign citizenship of their own will is not a citizen"] },
          { cells: ["10", "Citizens under these Articles stay citizens, subject to Parliament's law"] },
          { cells: ["11", "Parliament may make law on citizenship"], pyqExampleId: "3f9c7e21-6a9b-44c7-9853-4cc95616033f" },
        ],
      },
      pyqExampleId: "1059ae2a-c42b-4357-92f6-b8b9631b8b13",
      selfCheckExample: {
        prompt: "In 1950 a man lived in Kenya. His grandfather was born in undivided India. Which Article could make him an Indian citizen, and what did he have to do?",
        steps: [
          "He is a person of Indian origin living outside India.",
          "Article 8 covers that group: he had to register with India's embassy or consulate in his country.",
        ],
        answer: "Article 8, by registering at an Indian embassy or consulate.",
      },
      practiceSet: [
        { prompt: "Which Part of the Constitution deals with citizenship?", answer: "Part II (Articles 5 to 11)" },
        { prompt: "Which Article deals with people who migrated from India to Pakistan after 1 March 1947?", answer: "Article 7" },
        { prompt: "Under Article 5, how many years of living in India could make a domiciled person a citizen?", answer: "Five years" },
        { prompt: "Which Act did Parliament pass using its power under Article 11?", answer: "The Citizenship Act, 1955" },
        { prompt: "Does India give a person citizenship of a State as well as of the country?", answer: "No. India has single citizenship." },
      ],
      traps: [
        {
          title: "Article 11 is a power, not a group",
          body: "Articles 5 to 10 each name a group of people in 1950. **Article 11** names no group: it lets **Parliament** make the law for everything after 1950.",
        },
        {
          title: "Article 6 is from Pakistan, Article 7 is to Pakistan",
          body: "**Article 6** helps people who came **to India from Pakistan**. **Article 7** removes citizenship from people who went **from India to Pakistan** after 1 March 1947.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpcoct-acquire",
      name: "Five ways to become a citizen",
      intuition:
        "After 1950 the Citizenship Act, 1955 gives five routes. Birth and descent depend on the date of birth, so learn the cut-off dates as a timeline, not as separate facts.",
      definition:
        "**By birth** (Section 3), for a person born **in India**:\n" +
        "- On or after **26 January 1950** and before **1 July 1987**: a citizen, whatever the parents' nationality.\n" +
        "- From **1 July 1987** to before **3 December 2004**: a citizen if **either parent** was a citizen.\n" +
        "- On or after **3 December 2004**: both parents citizens, or one a citizen and the other **not an illegal migrant**.\n" +
        "- Children of **foreign diplomats** and of **enemy aliens** never become citizens by birth.\n\n" +
        "**By descent** (Section 4), for a person born **outside India**:\n" +
        "- Before **10 December 1992**: only if the **father** was a citizen.\n" +
        "- On or after **10 December 1992**: if **either parent** was a citizen.\n" +
        "- On or after **3 December 2004**: the birth must also be **registered at an Indian consulate**.\n\n" +
        "**By registration** (Section 5): for example a person of Indian origin, or the spouse of a citizen, after **seven years** of living in India.\n\n" +
        "**By naturalisation** (Section 6): a foreigner who lived in India for the **12 months** just before applying and for **11 of the 14 years** before that.\n\n" +
        "**By incorporation of territory** (Section 7): when a territory joins India, the Government names who become citizens (used for Goa, Puducherry and Sikkim).",
      table: {
        columns: ["Section of the 1955 Act", "Route"],
        rows: [
          { cells: ["3", "Birth in India"], pyqExampleId: "6a0f5453-7bee-4dd2-a3b9-ee2dc7350c5f" },
          { cells: ["4", "Descent, for a birth outside India"] },
          { cells: ["5", "Registration"] },
          { cells: ["6", "Naturalisation"] },
          { cells: ["7", "Incorporation of territory"], pyqExampleId: "8b70de75-0707-41ee-aa6e-947dfd2d5994" },
        ],
      },
      pyqExampleId: "d3b84863-6aec-4b95-a3a4-fcf9cc4fc9f3",
      selfCheckExample: {
        prompt: "A child was born in Pune in March 1995. The father is a citizen of Nepal and the mother is an Indian citizen. Is the child an Indian citizen by birth?",
        steps: [
          "March 1995 falls in the window from 1 July 1987 to before 3 December 2004.",
          "In that window a child born in India is a citizen if either parent is a citizen. The mother is.",
        ],
        answer: "Yes, a citizen by birth.",
      },
      practiceSet: [
        { prompt: "Which section of the Citizenship Act, 1955 covers citizenship by naturalisation?", answer: "Section 6" },
        { prompt: "Which section of the Citizenship Act, 1955 covers citizenship by registration?", answer: "Section 5" },
        { prompt: "From which date could a child born abroad become a citizen by descent through the mother alone?", answer: "10 December 1992" },
        { prompt: "Whose children born in India never become citizens by birth?", answer: "Children of foreign diplomats and of enemy aliens" },
        { prompt: "Under which route did the people of Goa become Indian citizens?", answer: "Incorporation of territory (Section 7)" },
      ],
      traps: [
        {
          title: "Three birth windows, not one",
          body: "Birth in India alone was enough only **up to 30 June 1987**. From **1 July 1987** a parent must be a citizen, and from **3 December 2004** the other parent must not be an illegal migrant.",
        },
        {
          title: "Descent turned on the mother in 1992",
          body: "Before **10 December 1992** only the **father's** citizenship passed by descent. Since then **either parent** is enough; no rule asks for both parents.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpcoct-loss",
      name: "Losing citizenship, and the CAA",
      intuition:
        "Citizenship can end in three ways, and the difference is who acts: the citizen gives it up, the law ends it on its own, or the Government takes it away.",
      definition:
        "- **Renunciation** (Section 8): an adult citizen **declares** that he gives up Indian citizenship.\n" +
        "- **Termination** (Section 9, and Article 9): a citizen who **voluntarily takes another country's citizenship** stops being Indian **automatically**. India allows **no dual citizenship**; an Overseas Citizen of India card is not citizenship.\n" +
        "- **Deprivation** (Section 10): the **Central Government** removes the citizenship of a person who became a citizen by registration or naturalisation, for **fraud**, **disloyalty to the Constitution**, helping an **enemy in war**, or being jailed for two years within five years of becoming a citizen.\n\n" +
        "**Citizenship (Amendment) Act, 2019 (CAA):** **Hindus, Sikhs, Buddhists, Jains, Parsis and Christians** from **Afghanistan, Bangladesh and Pakistan** who entered India **on or before 31 December 2014** can become citizens, and their naturalisation needs **five years** of residence instead of eleven.",
      table: {
        columns: ["Way", "Section", "Who acts"],
        rows: [
          { cells: ["Renunciation", "8", "The citizen, by a declaration"] },
          { cells: ["Termination", "9", "The law, when a foreign citizenship is taken"], pyqExampleId: "0176a383-5016-48d4-93e7-fbdf5bf447ce" },
          { cells: ["Deprivation", "10", "The Central Government, by an order"] },
        ],
      },
      pyqExampleId: "198657d3-d6fe-420d-bba5-01f63bb076ef",
      selfCheckExample: {
        prompt: "An Indian citizen living in Canada signs a declaration giving up Indian citizenship. Which way of losing citizenship is this, and under which section of the 1955 Act?",
        steps: ["The citizen acts himself, by a declaration.", "That is renunciation, under Section 8."],
        answer: "Renunciation, Section 8.",
      },
      practiceSet: [
        { prompt: "Under the CAA, 2019, by which date must the migrant have entered India?", answer: "31 December 2014" },
        { prompt: "From which three countries does the CAA, 2019 cover migrants?", answer: "Afghanistan, Bangladesh and Pakistan" },
        { prompt: "Which way of losing citizenship is carried out by an order of the Central Government?", answer: "Deprivation (Section 10)" },
        { prompt: "Does India allow a citizen to hold the citizenship of another country too?", answer: "No. India has no dual citizenship." },
        { prompt: "Under the CAA, how many years of residence does naturalisation need for the covered communities?", answer: "Five years" },
      ],
      traps: [
        {
          title: "Termination needs no order",
          body: "Taking a foreign citizenship **ends** Indian citizenship **by itself** (termination). **Deprivation** is the one that needs a **Government order**, and it applies to citizens by registration or naturalisation.",
        },
        {
          title: "Six communities, three countries",
          body: "The CAA, 2019 names **six** communities (Hindu, Sikh, Buddhist, Jain, Parsi, Christian) from **three** countries. **Muslims** are not among them, and an option that drops Buddhists or Parsis is incomplete.",
        },
      ],
    },
  ],
};
