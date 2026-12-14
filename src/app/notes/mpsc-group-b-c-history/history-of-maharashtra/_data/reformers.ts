import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_MH_REFORMERS_NOTE: SubtopicNote = {
  subtopicName: "Reformers of Maharashtra",
  title: "Reformers of Maharashtra",
  oneLineDefinition:
    "Phule's girls' school and the friends who ran it, the reformers' birthplaces and causes, Vitthal Ramji Shinde's fight against untouchability, and Bhaurao Patil's Earn and Learn.",
  whyItMatters:
    "Nine questions in the bank. Two ask who helped Phule run his girls' school, and both list pairs of names, so knowing three or four of his helpers is enough to strike out the wrong pair. Learn each reformer with one place and one cause.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgmhrf-phule",
      name: "Phule's girls' school and his helpers",
      intuition:
        "Jotirao Phule opened a girls' school in Pune in 1848, and a group of friends, Brahmin and non-Brahmin, kept it running against fierce opposition.",
      definition:
        "Phule's friends who helped run his girls' school:\n" +
        "- **Sadashiv Govind Hate** and **Sakharam Yashwant Paranjpe**.\n" +
        "- **Sadashivrao Ballal Govande** and **Moro Vitthal Walvekar**.\n" +
        "- **Vishnupant Thatte** and **Keshav Shivram Bhawalkar**.\n" +
        "- Also named: **Devrao Thosar** and **Mrs. E. C. Jones**.\n\n" +
        "Phule also opened an **orphanage** (अनाथ बालकाश्रम) for the children of widows.",
      table: {
        columns: ["Helper pair", "Helped Phule?"],
        rows: [
          { cells: ["Sadashiv Govind Hate, Sakharam Paranjpe", "Yes"], pyqExampleId: "f2e41123-f703-4acc-b9b0-842fac85c288" },
          { cells: ["Sadashivrao Govande, Moro Walvekar", "Yes"] },
          { cells: ["Vishnupant Thatte, Keshav Bhawalkar", "Yes"] },
          { cells: ["Devrao Thosar, Mrs. E. C. Jones", "Yes"], pyqExampleId: "352df9ff-0344-46ee-b595-712122cbfaa0" },
          { cells: ["Kashirao Deshmukh, Haribhau Chavan", "No"] },
        ],
      },
      pyqExampleId: "f2e41123-f703-4acc-b9b0-842fac85c288",
      selfCheckExample: {
        prompt: "Name two of the friends who helped Jotirao Phule run his girls' school in Pune.",
        steps: [
          "Phule's school was run with the help of a circle of friends.",
          "Among them were Sadashivrao Govande and Moro Vitthal Walvekar.",
        ],
        answer: "Any two of: Hate, Paranjpe, Govande, Walvekar, Thatte, Bhawalkar, Thosar, Mrs. E. C. Jones.",
      },
      practiceSet: [
        { prompt: "In which city did Phule open his girls' school?", answer: "Pune" },
        { prompt: "Which institution for children did Phule open, besides schools?", answer: "An orphanage" },
        { prompt: "Were Kashirao Deshmukh and Haribhau Chavan among Phule's school helpers?", answer: "No" },
      ],
      traps: [
        {
          title: "Not every pair in the list helped",
          body: "**Kashirao Deshmukh and Haribhau Chavan** are the outsiders in one set. Hate, Paranjpe, Govande, Walvekar, Thatte and Bhawalkar all helped.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgmhrf-places",
      name: "Reformers: birthplaces and causes",
      intuition:
        "A match of four reformers to four villages, or four reformers to four causes, is MPSC's favourite form here.",
      definition:
        "Birthplaces:\n" +
        "- **M. G. Ranade**: **Niphad**.\n" +
        "- **G. G. Agarkar**: **Tembhu**.\n" +
        "- **V. R. Shinde**: **Jamkhandi**.\n" +
        "- **Gopal Hari Deshmukh (Lokhitwadi)**: **Pune**.\n\n" +
        "Causes:\n" +
        "- **Balshastri Jambhekar**: the **first supporter of female education**.\n" +
        "- **Lokhitwadi**: a society for **widow remarriage** (पुनर्विवाहोत्तेजक मंडळी).\n" +
        "- **Jotirao Phule**: an **orphanage**.\n" +
        "- **Maharshi Karve**: a **home for widows**.\n" +
        "- **Karmaveer Bhaurao Patil**: the **Earn and Learn** scheme (कमवा आणि शिका) of his **Rayat Shikshan Sanstha**, so that poor students could work to pay for school.",
      table: {
        columns: ["Reformer", "Birthplace", "Cause"],
        rows: [
          { cells: ["M. G. Ranade", "Niphad", "Social Conference, Prarthana Samaj"], pyqExampleId: "89e1d615-0e40-4d6f-9e87-4bb3a9930d2c" },
          { cells: ["G. G. Agarkar", "Tembhu", "Sudharak"] },
          { cells: ["Gopal Hari Deshmukh", "Pune", "Widow remarriage"], pyqExampleId: "ccfc029e-543f-42ac-8561-ec549f0ff447" },
          { cells: ["Bhaurao Patil", "Kumbhoj", "Earn and Learn; Rayat Shikshan Sanstha"], pyqExampleId: "dd64f70b-c79c-4ee4-a833-5583e96d3108" },
        ],
      },
      pyqExampleId: "89e1d615-0e40-4d6f-9e87-4bb3a9930d2c",
      selfCheckExample: {
        prompt: "Who started the Earn and Learn scheme for poor students?",
        steps: [
          "The scheme let poor students work to pay for their schooling.",
          "Karmaveer Bhaurao Patil ran it in his Rayat Shikshan Sanstha.",
        ],
        answer: "Karmaveer Bhaurao Patil.",
      },
      practiceSet: [
        { prompt: "Which reformer was born at Tembhu?", answer: "G. G. Agarkar" },
        { prompt: "Which reformer was born at Niphad?", answer: "M. G. Ranade" },
        { prompt: "Who is called the first supporter of female education in this match?", answer: "Balshastri Jambhekar" },
      ],
      traps: [
        {
          title: "Earn and Learn is Bhaurao Patil's alone",
          body: "Options pair Phule, Ambedkar, Shinde or Agarkar with **Earn and Learn**. It was **Karmaveer Bhaurao Patil's** scheme only.",
        },
        {
          title: "Shinde's birthplace is Jamkhandi",
          body: "**Jamkhandi** in the birthplace match belongs to **V. R. Shinde**, not to Agarkar (**Tembhu**) or Ranade (**Niphad**).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgmhrf-shinde",
      name: "Vitthal Ramji Shinde and untouchability",
      intuition:
        "Maharshi Vitthal Ramji Shinde founded the Depressed Classes Mission (1906) and fought untouchability through conferences and temple-entry satyagrahas.",
      definition:
        "- **V. R. Shinde** took part in the **Parvati**, **Wai Ganapati temple** and **Vaikom temple** satyagrahas.\n" +
        "- His Depressed Classes Mission held an all-India conference against untouchability (**Asprushyata Nivarak Parishad**) in **Mumbai in 1918**. It was presided over by **Maharaja Sayajirao Gaikwad** of Baroda.\n" +
        "- **Devidas Kamble** of **Pathri** in Marathwada led the **Matang Samaj**.",
      table: {
        columns: ["Fact", "Detail"],
        rows: [
          { cells: ["Satyagrahas Shinde joined", "Parvati, Wai Ganapati temple, Vaikom"], pyqExampleId: "09fdac39-f090-4a49-a29f-9dd789e387f0" },
          { cells: ["President, Asprushyata Nivarak Parishad, Mumbai, 1918", "Sayajirao Gaikwad"], pyqExampleId: "5171672b-014e-4835-a4a4-c6dd5fddbeea" },
          { cells: ["Devidas Kamble, Pathri", "Leader of the Matang Samaj"], pyqExampleId: "e98051e4-aa0a-47a1-8c17-3134174f4dfc" },
        ],
      },
      pyqExampleId: "5171672b-014e-4835-a4a4-c6dd5fddbeea",
      selfCheckExample: {
        prompt: "Who presided over the conference against untouchability held in Mumbai in 1918?",
        steps: [
          "The conference was held by V. R. Shinde's Depressed Classes Mission.",
          "Maharaja Sayajirao Gaikwad of Baroda presided over it.",
        ],
        answer: "Maharaja Sayajirao Gaikwad.",
      },
      practiceSet: [
        { prompt: "Name the temple satyagraha in Kerala in which V. R. Shinde took part.", answer: "The Vaikom satyagraha" },
        { prompt: "Which community did Devidas Kamble of Pathri lead?", answer: "The Matang Samaj" },
        { prompt: "Which organisation did V. R. Shinde found in 1906?", answer: "The Depressed Classes Mission" },
      ],
      traps: [
        {
          title: "Sayajirao, not Shahu, presided in 1918",
          body: "The **1918 Mumbai** conference against untouchability was presided over by **Sayajirao Gaikwad**. **Shahu Maharaj** and **Ambedkar** are the wrong options.",
        },
      ],
    },
  ],
};
