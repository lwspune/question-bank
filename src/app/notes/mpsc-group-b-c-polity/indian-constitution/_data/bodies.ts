import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IC_BODIES_NOTE: SubtopicNote = {
  subtopicName: "Constitutional Bodies and Elections",
  title: "Constitutional Bodies and Elections",
  oneLineDefinition:
    "The State Public Service Commission and how its members are removed, the Election Commission and the election articles, the CAG, the Lokpal, the NCBC and the NCRWC.",
  whyItMatters:
    "Fourteen questions in the bank: four on Public Service Commissions, five on elections, five on other bodies. Removal of a commission member is the classic trap.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgicbo-psc",
      name: "Public Service Commissions",
      intuition: "The Governor appoints a State Public Service Commission (लोकसेवा आयोग), but only the President can remove its members.",
      definition:
        "- **Article 315**: a **Union** Public Service Commission and a commission for **each state**. Articles 315 to 323 cover them.\n" +
        "- A State Commission's chairman and members are **appointed by the Governor**; it recruits for the **state government**, which then appoints the people selected.\n" +
        "- **Removal**: only by the **President**, for misbehaviour **after an inquiry by the Supreme Court**. The Governor can **suspend** a member meanwhile.\n" +
        "- Their conditions of service cannot be changed to their disadvantage. The **41st Amendment** raised their retirement age from 60 to **62**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not correct about State PSC independence", "Removal after inquiry by a High Court judge"], pyqExampleId: "d04c2ff5-30a2-435e-a543-f0887db48996" },
          { cells: ["Article setting up the Union and State PSCs", "Article 315"], pyqExampleId: "5327c962-6582-4a5f-bb4a-5010a51dfd40" },
          { cells: ["Not correct: works for the Centre too; officers appointed by the Centre", "Both of those"], pyqExampleId: "bdf55c6a-1da6-4220-a429-f4387328120d" },
          { cells: ["A State PSC member is removed by", "The President, after a Supreme Court inquiry"], pyqExampleId: "4a1a0a5b-b66e-4702-b005-25b394359737" },
        ],
      },
      pyqExampleId: "4a1a0a5b-b66e-4702-b005-25b394359737",
      selfCheckExample: {
        prompt: "Who can suspend a member of a State Public Service Commission while the inquiry goes on?",
        steps: ["Removal is the President's.", "Suspension pending inquiry is left to the officer who appoints the member."],
        answer: "The Governor.",
      },
      practiceSet: [{ prompt: "Which court inquires before a PSC member is removed for misbehaviour?", answer: "The Supreme Court" }],
      traps: [
        {
          title: "Supreme Court, not High Court",
          body: "The inquiry is by the **Supreme Court**, even for a **state** commission.",
        },
        {
          title: "Appointed by the Governor, removed by the President",
          body: "The two ends of the office are held by different people. Neither the Governor nor the Assembly can remove a member.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgicbo-elections",
      name: "Elections",
      intuition: "One article creates the Election Commission (निवडणूक आयोग); the next few set the rules for voters.",
      definition:
        "- **Article 324**: the **Election Commission of India** directs and controls elections to **Parliament, the state legislatures**, the President and the Vice-President. It is in **Part XV** (Elections).\n" +
        "- **Article 325**: no one is left off the roll for **religion, race, caste or sex**.\n" +
        "- **Article 326**: **adult suffrage**.\n" +
        "- **Article 327**: Parliament provides for elections, including **electoral rolls**. **Article 329**: courts cannot question laws on **delimitation**.\n" +
        "- **V. S. Ramadevi** was the **first woman** Chief Election Commissioner. Local body elections are run by the State Election Commission.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Elections to Parliament and state legislatures are conducted by", "Election Commission of India"], pyqExampleId: "fb306383-b115-4e43-80e4-4b96f4692bf5" },
          { cells: ["Article providing for the Election Commission", "Article 324"], pyqExampleId: "4555d498-0e36-4459-8366-e652322398e1" },
          { cells: ["First woman Chief Election Commissioner", "V. S. Ramadevi"], pyqExampleId: "ea3ec66a-1148-4acf-b266-2ea2385e57fa" },
          { cells: ["Article and Part amended on the Commission's duties", "Article 324, Part XV"], pyqExampleId: "ed532ddc-c1fb-4e0c-8109-921d0609bb5c" },
          { cells: ["Articles 325, 326, 327, 329", "No bar by religion, adult suffrage, electoral roll, delimitation"], pyqExampleId: "21dd964f-54bc-4f85-b6d9-47a85c0f1557" },
        ],
      },
      pyqExampleId: "4555d498-0e36-4459-8366-e652322398e1",
      selfCheckExample: {
        prompt: "Which article gives every adult the right to vote?",
        steps: ["Article 325 bars leaving people off the roll.", "The next article sets adult suffrage."],
        answer: "Article 326.",
      },
      practiceSet: [{ prompt: "Who conducts elections to panchayats and municipalities?", answer: "The State Election Commission" }],
      traps: [
        {
          title: "Not the State Election Commission",
          body: "Parliament and Assembly elections are run by the **Election Commission of India**. The state body runs only local elections.",
        },
        {
          title: "Part XV",
          body: "Elections are **Part XV**. Part X is Scheduled and Tribal Areas.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgicbo-others",
      name: "CAG, Lokpal and commissions",
      intuition: "A few bodies are asked one fact each: who headed it, when it was set up, what it audits.",
      definition:
        "- **Comptroller and Auditor General**: the **highest audit authority**. Under the Companies Act, 2013 it can order a **supplementary audit** and comment on the auditor's report within **60 days**.\n" +
        "- **Lokpal**: the first was **Justice Pinaki Chandra Ghose** (2019).\n" +
        "- **National Commission for Backward Classes**: set up in **1993** under an Act, under the **Ministry of Social Justice**; made constitutional by the **102nd Amendment (2018)**.\n" +
        "- **NCRWC**: set up in **February 2000**, headed by **M. N. Venkatachaliah**, 11 members, reported on **31 March 2002** with **249 recommendations**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Days the CAG has to order a supplementary audit and comment", "60"], pyqExampleId: "2130efe8-d97b-4725-8778-1344908ce898" },
          { cells: ["Highest institution for accounts and auditing", "Comptroller and Auditor General"], pyqExampleId: "e689f8b5-bf00-4824-8b0b-a5fbcf9f1838" },
          { cells: ["First Lokpal of India", "Justice Pinaki Chandra Ghose"], pyqExampleId: "50f84ae0-bdf6-4bff-9a9a-025991d0f15c" },
          { cells: ["NCBC in 2018: statutory; Home Ministry; no grievances; 1990: incorrect", "Home Ministry and 1990"], pyqExampleId: "dbbdd922-6b9b-49d2-afc5-493335538804" },
          { cells: ["NCRWC: 2000; Venkatachaliah with 11; report 2002; 249 recommendations", "All four"], pyqExampleId: "a9f4e221-2677-4126-a203-cc5f7dcd72de" },
        ],
      },
      pyqExampleId: "e689f8b5-bf00-4824-8b0b-a5fbcf9f1838",
      selfCheckExample: {
        prompt: "Under which article does the CAG submit the Union's audit reports to the President?",
        steps: ["The CAG's office is created by Article 148.", "The reports are laid before Parliament under a later article."],
        answer: "Article 151.",
      },
      practiceSet: [{ prompt: "Who headed the National Commission to Review the Working of the Constitution?", answer: "M. N. Venkatachaliah" }],
      traps: [
        {
          title: "Social Justice, not Home",
          body: "The NCBC works under the **Ministry of Social Justice and Empowerment**, and it began in **1993**, not 1990.",
        },
        {
          title: "Statutory in 2018, constitutional now",
          body: "The 2018 paper called the NCBC statutory, which it then was. The **102nd Amendment** (2018) gave it constitutional status.",
        },
      ],
    },
  ],
};
