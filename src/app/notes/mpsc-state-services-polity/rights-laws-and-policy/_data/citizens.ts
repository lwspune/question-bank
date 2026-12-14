import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_RL_CITIZENS_NOTE: SubtopicNote = {
  subtopicName: "Citizens, Minorities and Other Provisions",
  title: "Citizens, Minorities and Other Provisions",
  oneLineDefinition:
    "Ways of acquiring citizenship, citizens and aliens, the six notified minorities, the Anglo-Indian provisions, the Contingency Fund, national parties' founding years, the Flag Code and Section 377.",
  whyItMatters:
    "Eight questions in the bank: four on citizens, minorities and the Anglo-Indian community, four on single provisions asked once each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsrlci-citizens",
      name: "Citizens and minorities",
      intuition: "Citizenship (नागरिकत्व) brings political rights; an alien gets civil rights only.",
      definition:
        "- **Citizenship Act, 1955**: citizenship by **birth**, **descent**, **registration**, **naturalisation** and **incorporation of territory**. 'Nationalisation' is not one.\n" +
        "- A **citizen** enjoys all **civil and political** rights; an **alien** enjoys **civil** rights but not political ones.\n" +
        "- **Six** notified minorities (अल्पसंख्यांक): Muslims, Christians, Sikhs, Buddhists, Parsis and **Jains**. A community is added by a **Central Government notification** under the National Commission for Minorities Act, 1992, with no constitutional amendment. The **Ministry of Minority Affairs** dates from **2006**.\n" +
        "- **Anglo-Indians**: **Article 333** gave them nominated seats in the Assemblies (Article 335 is SC and ST claims in services). **Article 337**: education grants of the year ending **31 March 1948** continued for the first three years, then up to **10 per cent less** in each following three years.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Ways to become a citizen under the 1955 Act", "Territory, descent, birth, registration"], pyqExampleId: "ecc22cdc-ad28-4d75-b072-f1324789d789" },
          { cells: ["Citizens and aliens: civil and political rights", "Citizens both; aliens civil only"], pyqExampleId: "12a6e786-5c24-4ca7-8c4b-6783efacd570" },
          { cells: ["Six minorities; amendment needed to add one; Ministry set up 2009", "Only the first"], pyqExampleId: "774674a6-48cc-4079-b07d-ffba8268012f" },
          { cells: ["Incorrect about Anglo-Indian provisions", "Article 335 gives Assembly representation"], pyqExampleId: "c8c2c10b-74fe-4c79-a1fd-920705b96f39" },
        ],
      },
      pyqExampleId: "774674a6-48cc-4079-b07d-ffba8268012f",
      selfCheckExample: {
        prompt: "Which community became the sixth notified minority?",
        steps: ["Five were notified in 1993.", "The sixth was added later by notification."],
        answer: "The Jains.",
      },
      practiceSet: [{ prompt: "Does an alien in India enjoy political rights?", answer: "No" }],
      traps: [
        {
          title: "Naturalisation, not nationalisation",
          body: "The Act's mode is **naturalisation**; 'nationalisation' is the decoy.",
        },
        {
          title: "No amendment needed",
          body: "Adding a minority takes a **notification**, not a constitutional amendment.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsrlci-provisions",
      name: "Funds, parties, the flag and the penal code",
      intuition: "Four one-off facts, each asked once.",
      definition:
        "- The **Contingency Fund of India** (आकस्मिक निधी) is at the disposal of the **President**.\n" +
        "- Founding years of national parties: **CPI 1925**, **CPI(M) 1964**, **BSP 1984**, **Trinamool Congress 1998**.\n" +
        "- **National Flag** (राष्ट्रध्वज): private persons were at first allowed to fly it only on **national days**; the **Flag Code of India, 2002** opened it to citizens on all days.\n" +
        "- **Section 377** of the Indian Penal Code was read as criminalising **homosexuality**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Authority the Contingency Fund is placed with", "The President"], pyqExampleId: "2d37b196-d5ce-4b5b-b57d-7cc1d26c273b" },
          { cells: ["Wrong pair of party and founding year", "CPI, 1926"], pyqExampleId: "1758fc4b-f05d-4587-9b7f-ffe148cf3fe4" },
          { cells: ["Private use of the flag first barred except national days; Code amended in 2007", "Only the first"], pyqExampleId: "5728006a-0b76-463c-b06b-073d5ed73ec2" },
          { cells: ["Subject of IPC Section 377", "Homosexuality"], pyqExampleId: "67c43963-f6c4-4a36-ada8-2e74c248b66f" },
        ],
      },
      pyqExampleId: "2d37b196-d5ce-4b5b-b57d-7cc1d26c273b",
      selfCheckExample: {
        prompt: "In which year was the Communist Party of India founded?",
        steps: ["CPI(M) split from it in 1964.", "The parent party is four decades older."],
        answer: "1925.",
      },
      practiceSet: [{ prompt: "Who can make advances from the Contingency Fund of India?", answer: "The President" }],
      traps: [
        {
          title: "1925, not 1926",
          body: "The CPI pair with **1926** is the wrong one; the other three years are correct.",
        },
        {
          title: "President, not Parliament",
          body: "Parliament votes money from the Consolidated Fund; the Contingency Fund sits with the **President**.",
        },
      ],
    },
  ],
};
