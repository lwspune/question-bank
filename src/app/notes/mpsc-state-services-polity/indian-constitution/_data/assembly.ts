import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_IC_ASSEMBLY_NOTE: SubtopicNote = {
  subtopicName: "Constituent Assembly and Drafting",
  title: "Constituent Assembly and Drafting",
  oneLineDefinition:
    "How the Constituent Assembly changed in 1947, B. N. Rau's draft, the dates from the Objective Resolution to the signing, the committees and their chairmen, and the national symbols.",
  whyItMatters:
    "Eleven questions in the bank, the most on any page of this chapter, and almost every one turns on a date or a chairman's name.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsicas-assembly",
      name: "The Assembly and the draft",
      intuition: "The Constituent Assembly (संविधान सभा) was both a drafting body and, after 1947, India's first Parliament.",
      definition:
        "- The **Indian Independence Act, 1947** made the Assembly **fully sovereign** and also the **Dominion Legislature**, the first Parliament of free India. After Partition its strength fell from **389 to 299**.\n" +
        "- As the Assembly it was chaired by **Dr. Rajendra Prasad**; as the legislature, by **G. V. Mavalankar**. From 26 January 1950 it became the **Provisional Parliament**.\n" +
        "- **B. N. Rau**, the constitutional adviser, prepared a draft in **October 1947** with **243 Articles and 13 Schedules**.\n" +
        "- On **26 November 1949** the provisions on **citizenship**, **elections** (Article 324) and the **Provisional Parliament** came into force; the Fundamental Rights waited for 26 January 1950.\n" +
        "- The **Fundamental Duties** were not framed by the Assembly; they came with the **42nd Amendment** (1976). Article 368, Article 352 and ordinances (Article 123) were all original.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Assembly became Legislative Assembly then Provisional Parliament; drizzle at signing", "Neither is incorrect"], pyqExampleId: "df7a5468-a394-4f8f-b01f-1471ed329670" },
          { cells: ["After 1947: sovereign; first Parliament; chaired by Prasad as legislature; 389 to 299", "All but the third"], pyqExampleId: "47310575-0ee4-468c-8834-b1c4ed0046e0" },
          { cells: ["Not included by the Constituent Assembly", "Fundamental Duties, Article 51A"], pyqExampleId: "1b96ecf7-99e0-4bbd-9480-a3318c94bf0c" },
          { cells: ["In force on 26 November 1949", "Citizenship, elections, Provisional Parliament"], pyqExampleId: "5d707714-e6df-4fbf-aee5-db2c15a62427" },
          { cells: ["Incorrect about B. N. Rau's draft", "310 Articles and 8 Schedules"], pyqExampleId: "fd9b0152-0f72-41f5-884d-766a7e7ab181" },
        ],
      },
      pyqExampleId: "47310575-0ee4-468c-8834-b1c4ed0046e0",
      selfCheckExample: {
        prompt: "Who chaired the Constituent Assembly when it sat as the legislature?",
        steps: ["Dr. Rajendra Prasad chaired its constitution-making sittings.", "The legislative sittings had a separate Speaker, later the first Lok Sabha Speaker."],
        answer: "G. V. Mavalankar.",
      },
      practiceSet: [{ prompt: "How many members did the Constituent Assembly have after Partition?", answer: "299" }],
      traps: [
        {
          title: "Two chairmen",
          body: "Prasad chaired the **Assembly**; **Mavalankar** chaired it as the **legislature**.",
        },
        {
          title: "243 and 13",
          body: "Rau's draft had **243 Articles and 13 Schedules**. The adopted Constitution had 395 Articles and 8 Schedules.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsicas-dates",
      name: "Dates, committees and symbols",
      intuition: "Learn the dates in order: 13 December 1946, 29 August 1947, 26 November 1949, 24 January 1950, 26 January 1950.",
      definition:
        "- **13 December 1946**: **Nehru** moved the **Objective Resolution** (उद्दिष्टांचा ठराव). **29 August 1947**: the **Drafting Committee** (मसुदा समिती). **26 November 1949**: adopted. **24 January 1950**: signed.\n" +
        "- **24 January 1950**: the Assembly adopted the **National Anthem** and the **National Song** and elected **Dr. Rajendra Prasad** the first President.\n" +
        "- **National Flag**: 22 July 1947. **National Emblem**: 26 January 1950. **National Calendar** (Saka): **22 March 1957**.\n" +
        "- Committees: **Steering**, Rajendra Prasad; **Advisory**, Vallabhbhai Patel; **Union Powers**, Nehru; **Fundamental Rights Sub-Committee**, J. B. Kripalani. **B. Pattabhi Sitaramayya** chaired the **House Committee** and the **Committee on Chief Commissioners' Provinces**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Wrongly matched date", "11 December 1946, Objective Resolution"], pyqExampleId: "77ed9a11-6144-4478-81c5-741bb3a1182b" },
          { cells: ["Moved the Objective Resolution on 13 December 1946", "Jawaharlal Nehru"], pyqExampleId: "baec8d95-7aea-4311-b907-2e92518a9354" },
          { cells: ["Done by the Assembly on 24 January 1950", "Anthem, Song, President elected"], pyqExampleId: "02cb70a8-d569-4c00-a314-5e5bc39152e2" },
          { cells: ["Committees chaired by Pattabhi Sitaramayya", "House Committee and Chief Commissioners' Provinces"], pyqExampleId: "356d138b-2afd-414b-9761-e5e157449797" },
          { cells: ["Incorrect pair of national symbol and date", "National Calendar, 25 January 1950"], pyqExampleId: "eb4e3084-bbb4-41e9-a291-295b2fa5c801" },
        ],
      },
      pyqExampleId: "77ed9a11-6144-4478-81c5-741bb3a1182b",
      selfCheckExample: {
        prompt: "When was the National Flag adopted?",
        steps: ["It came before Independence.", "The Assembly adopted it in July 1947."],
        answer: "22 July 1947.",
      },
      practiceSet: [{ prompt: "Who chaired the Advisory Committee of the Constituent Assembly?", answer: "Vallabhbhai Patel" }],
      traps: [
        {
          title: "13, not 11 December",
          body: "The Assembly first met on **9 December 1946**; the Objective Resolution came on **13 December**.",
        },
        {
          title: "Kripalani, not Nehru",
          body: "The Fundamental Rights **Sub-Committee** was chaired by **J. B. Kripalani**. Nehru chaired the Union Powers Committee.",
        },
      ],
    },
  ],
};
