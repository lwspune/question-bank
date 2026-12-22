import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_HI_KINGDOMS_NOTE: SubtopicNote = {
  subtopicName: "New Kings and Kingdoms",
  title: "New Kings and Kingdoms",
  oneLineDefinition:
    "From the seventh century new dynasties rose across the subcontinent, used rituals and praise poems to claim high status, and in the Chola kingdom ran villages through assemblies whose rules are carved in inscriptions.",
  whyItMatters:
    "6 questions: two from the 14 December 2024 paper, one from 15 December 2024, one from 7 February 2026 and two from 1 March 2026. The papers ask where Kadamba Mayurasharman set up his kingdom, the meaning of hiranyagarbha, prashasti, pishtaq and nastaliq, the sources Kalhana used, who could join a Chola sabha by the Uttaramerur inscription, which local assembly was which in Pallava inscriptions, and which Chola tax was forced labour.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xhiki-dynasties",
      name: "New dynasties, rituals and the people who wrote about kings",
      intuition:
        "A new king needed people to accept him. So he paid for rituals that made him look high-born, and for poets who sang his praise.",
      definition:
        "- From the seventh century **big landlords or warrior chiefs** became powerful. Some were **samantas** of an overlord who later declared themselves kings.\n" +
        "- Some **brahmanas** gave up their traditional work and took up arms: **Kadamba Mayurasharman** set up a kingdom in **Karnataka**, and the **Gurjara-Pratihara Harichandra** in **Rajasthan**.\n" +
        "- The **Rashtrakuta** chief **Dantidurga** performed a ritual called **hiranyagarbha** ('the golden womb'). Done with the help of brahmanas, it was thought to lead to the **rebirth** of the sacrificer as a **kshatriya**, even if he was not one by birth.\n" +
        "- A **prashasti** is a composition in **praise** of a ruler, written by learned brahmanas and often carved as an inscription. Prashastis may not be literally true, but they show how rulers wanted to be seen.\n" +
        "- **Kalhana** wrote the **Rajatarangini**, a long Sanskrit poem on the kings of **Kashmir**, in the twelfth century. Unusually for his time, he used **inscriptions, documents, eyewitness accounts and earlier histories**, and unlike prashasti writers he was often **critical** of rulers.\n" +
        "- Two terms from later Persian and Mughal culture are set in the same matching items: a **pishtaq** is a tall arched **gateway**, and **nastaliq** is a cursive Persian **style of writing**.",
      table: {
        columns: ["Term or person", "Meaning"],
        rows: [
          {
            cells: ["Hiranyagarbha", "A ritual for rebirth as a kshatriya"],
            pyqExampleId: "8c87d4b0-2efd-4199-801c-fe511b62fbc9",
            noteAmber: "Paper II, 15 December 2024: hiranyagarbha is a ritual, prashasti an inscription, pishtaq a gateway, nastaliq a writing style.",
          },
          { cells: ["Prashasti", "A praise composition, often an inscription"] },
          { cells: ["Pishtaq", "A tall arched gateway"] },
          { cells: ["Nastaliq", "A cursive Persian style of writing"] },
          { cells: ["Samanta", "A subordinate chief under an overlord"] },
          { cells: ["Kadamba Mayurasharman", "A brahmana who founded a kingdom in Karnataka"] },
          {
            cells: ["Kalhana", "Author of the Rajatarangini on the kings of Kashmir"],
            pyqExampleId: "9299f412-c6d1-4ae6-882d-20a919d69f24",
            noteAmber: "Paper II, 7 February 2026: his sources were earlier histories, eyewitness accounts, documents and inscriptions.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "One court poet writes that his king has never lost a battle and is loved by all. Another historian of the same king uses old records and visitors' reports and also lists the king's failures. Which one is writing a prashasti?",
        steps: [
          "A prashasti praises the ruler and shows him as he wished to be seen.",
          "Using records and eyewitness reports and noting failures is the method of a critical historian like Kalhana.",
        ],
        answer: "The court poet; the second writer works like Kalhana",
      },
      practiceSet: [
        { prompt: "What does hiranyagarbha mean?", answer: "The golden womb" },
        { prompt: "In which language did Kalhana write the Rajatarangini?", answer: "Sanskrit" },
        { prompt: "What was a samanta?", answer: "A subordinate chief under an overlord" },
        { prompt: "Which Rashtrakuta chief performed the hiranyagarbha ritual?", answer: "Dantidurga" },
      ],
      pyqExampleId: "185356b2-76e2-4cc7-90fc-3ff94a457a27",
      traps: [
        {
          title: "Kalhana used all four",
          body: "When the options grow one source at a time, the full list is the answer: inscriptions, documents, eyewitness accounts and earlier histories.",
        },
        {
          title: "Karnataka, not Rajasthan",
          body: "Mayurasharman's kingdom was in Karnataka; Harichandra's was in Rajasthan. Options pair the two names with the wrong region.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhiki-cholas",
      name: "Chola villages: assemblies and taxes",
      intuition:
        "Chola inscriptions read like a rule book: who may sit on the village council, how they are chosen, and what each family owes.",
      definition:
        "- The Chola kingdom rose from Uraiyur in the Kaveri delta. **Rajaraja I** and his son **Rajendra I** were its strongest rulers; Rajaraja built the great temple at **Thanjavur**.\n" +
        "- **Pallava inscriptions** name three local bodies: the **sabha**, an assembly of **brahmin landowners**; the **ur**, a **village assembly** in areas where the landowners were not brahmins; and the **nagaram**, an **organisation of merchants**.\n" +
        "- The **Uttaramerur inscription** (Tamil Nadu) lays down who could be a member of a sabha: owners of land **from which land revenue is collected**; people with **their own homes**; aged **between 35 and 70**; with **knowledge of the Vedas**; **well-versed in administration** and **honest**. Members were chosen by lot.\n" +
        "- Chola inscriptions mention many taxes. **Vetti** was taken as **forced labour**, and **kadamai** was **land revenue**.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Sabha", "Assembly of brahmin landowners"] },
          {
            cells: ["Ur", "Village assembly where landowners were not brahmins"],
            pyqExampleId: "00d8aae3-e88a-4908-ae02-a1e4d26503a7",
            noteAmber: "Paper II, 1 March 2026: only the sabha pair was right; ur is a village assembly, nagaram a merchants' body.",
          },
          { cells: ["Nagaram", "Organisation of merchants"] },
          { cells: ["Vetti", "Tax taken as forced labour"] },
          { cells: ["Kadamai", "Land revenue"] },
          {
            cells: ["Sabha member (Uttaramerur)", "Revenue-paying landowner, own home, 35 to 70 years, knows the Vedas"],
            pyqExampleId: "f09a67a1-9c26-4833-9438-03f1d06fd96d",
            noteAmber: "Paper II, 14 December 2024: the age limit is 35 to 70, so '25 to 70' is wrong.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "By the Uttaramerur rules, can a landowner aged 72 who knows the Vedas and has his own house join the sabha? Can a 40-year-old who knows the Vedas but owns no land?",
        steps: [
          "The age limit is 35 to 70, so the 72-year-old is too old.",
          "A member must own land from which revenue is collected, so the landless 40-year-old cannot join either.",
        ],
        answer: "Neither: the first is over 70, the second owns no revenue-paying land",
      },
      practiceSet: [
        { prompt: "Which Chola ruler built the great temple at Thanjavur?", answer: "Rajaraja I" },
        { prompt: "In which present-day state is Uttaramerur?", answer: "Tamil Nadu" },
        { prompt: "Which body was an organisation of merchants: sabha, ur or nagaram?", answer: "Nagaram" },
        { prompt: "How were members of the sabha finally chosen?", answer: "By lot" },
      ],
      pyqExampleId: "185e52f6-05b0-4aa5-93eb-da48f7fb22d6",
      traps: [
        {
          title: "Ur and nagaram swap places",
          body: "Pairs often give ur as the merchants' body and nagaram as the village assembly. It is the other way round.",
        },
        {
          title: "Read the age limit digit by digit",
          body: "The Uttaramerur age range is 35 to 70. A statement with 25 is false even though the other conditions are right.",
        },
      ],
    },
  ],
};
