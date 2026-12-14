import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_RL_LAWS_NOTE: SubtopicNote = {
  subtopicName: "Maharashtra Laws, Corruption and Real Estate",
  title: "Maharashtra Laws, Corruption and Real Estate",
  oneLineDefinition:
    "Maharashtra's liquor permits and its animal preservation law, the 2018 amendment to the Prevention of Corruption Act, the 2016 Lokpal amendment, and the Real Estate Act.",
  whyItMatters:
    "Six questions in the bank: three on Maharashtra's own laws, three on central Acts amended or passed since 2016.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsrlla-maharashtra",
      name: "Maharashtra's laws",
      intuition: "Maharashtra regulates liquor through permits, and protects cattle but not buffaloes.",
      definition:
        "- Under the **Bombay Prohibition Act, 1949**, a **permit** is needed to **buy**, **possess**, **consume** or **carry** liquor; drinking and driving is illegal.\n" +
        "- In most of India, **home brewing** without a permit from the State Excise Department is illegal; there is no general exemption for self-use.\n" +
        "- The **Maharashtra Animal Preservation (Amendment) Act, 1995**, which received assent in 2015, extended the slaughter ban to **bulls and bullocks**; **buffaloes** remain outside it.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Incorrect: permit to buy, consume in a bar, possess at home, carry", "None of them"], pyqExampleId: "8c385238-6aa2-4f30-ba29-29b03bfcd4c3" },
          { cells: ["Home brewing needs a permit; home brewing free for self-use", "Only the first"], pyqExampleId: "02f28341-4b52-4966-b5cd-cdc70c88d22f" },
          { cells: ["Animals the 1995 amendment leaves open to slaughter", "Female buffaloes and their calves"], pyqExampleId: "f4e49f65-d57f-4d69-b6ff-98bf6d992cd3" },
        ],
      },
      pyqExampleId: "8c385238-6aa2-4f30-ba29-29b03bfcd4c3",
      selfCheckExample: {
        prompt: "Does Maharashtra's 1995 amendment ban the slaughter of bullocks?",
        steps: ["Cows were already protected.", "The amendment widened the ban to male cattle."],
        answer: "Yes.",
      },
      practiceSet: [{ prompt: "Is a permit needed to keep liquor at home in Maharashtra?", answer: "Yes" }],
      traps: [
        {
          title: "All four need a permit",
          body: "Buying, consuming, keeping and carrying liquor each need a permit, so **none** of the four lines is incorrect.",
        },
        {
          title: "Buffaloes are outside",
          body: "The ban covers **cows, bulls and bullocks**; buffaloes are the excluded animals.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsrlla-central",
      name: "Corruption, Lokpal and real estate",
      intuition: "Three central laws, each asked for what it changed.",
      definition:
        "- **Prevention of Corruption (Amendment), 2018** (भ्रष्टाचार प्रतिबंधक): made **giving a bribe** a specific offence, in line with the **UN Convention against Corruption**. The Law Commission report it drew on came from the **20th** Commission under **Justice A. P. Shah**, not the 21st under Justice Chauhan.\n" +
        "- **Lokpal and Lokayuktas (Amendment) Act, 2016**: amended the 2013 Act (in force from **16 January 2014**), changed **Section 44** on public servants' assets and liabilities, and **removed the 30-day** period for declaring them. The one-year deadline for state Lokayuktas was in the 2013 Act.\n" +
        "- **Real Estate (Regulation and Development) Act, 2016**: protects **home buyers**; as passed it did not apply to **Jammu and Kashmir**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["False about the 2018 corruption amendment", "It drew on the 21st Law Commission under Justice Chauhan"], pyqExampleId: "239e7839-d07c-4dad-8422-e8073593266f" },
          { cells: ["Real Estate Act: 2016; protects home buyers; not in J&K", "All three"], pyqExampleId: "faac8d58-aeec-404e-87e4-4448a0125869" },
          { cells: ["Provisions of the 2016 Lokpal amendment", "Amended 2013 Act, Section 44, removed 30 days"], pyqExampleId: "eb4e8195-6cbf-4ee8-aacf-4e3c37a5e09d" },
        ],
      },
      pyqExampleId: "eb4e8195-6cbf-4ee8-aacf-4e3c37a5e09d",
      selfCheckExample: {
        prompt: "Which section of the Lokpal Act did the 2016 amendment change?",
        steps: ["It concerned declarations by public servants.", "That is the section on assets and liabilities."],
        answer: "Section 44.",
      },
      practiceSet: [{ prompt: "In which year was the Real Estate Act passed?", answer: "2016" }],
      traps: [
        {
          title: "The deadline was older",
          body: "Setting up Lokayuktas within a year was in the **2013** Act, not added in 2016.",
        },
        {
          title: "Giver now liable",
          body: "The 2018 amendment's key change was punishing the **bribe giver**, which the UN Convention asks for.",
        },
      ],
    },
  ],
};
