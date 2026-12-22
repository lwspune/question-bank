import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PCO_CITIZENSHIP_NOTE: SubtopicNote = {
  subtopicName: "Citizenship",
  title: "Citizenship",
  oneLineDefinition:
    "Articles 5 to 11 of Part II, single citizenship, and the Citizenship Act, 1955: the ways to gain and lose citizenship, the CAA of 2019 and the OCI card.",
  whyItMatters:
    "Eight questions in the bank, four from the May shifts and four from the June shifts, five of them EASY. Three ask about Part II and single citizenship; the other five ask a rule of the Citizenship Act or its later changes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrupcoci-articles",
      name: "Articles 5 to 11 and Single Citizenship",
      intuition:
        "Part II is short because it only settled who was a citizen on the day the Constitution began. Every later rule was left to Parliament, and the last Article of the Part says so.",
      definition:
        "- **Part II (Articles 5 to 11)** decided who was a citizen on **26 January 1950**.\n" +
        "- **Single citizenship**: an Indian is a citizen of **India only**, with no separate citizenship of a State. The United States, by contrast, has both.\n" +
        "- **Article 9** is the Article that rules out dual citizenship: taking another country's citizenship by choice ends Indian citizenship.\n" +
        "- **Article 11** let Parliament make the law on citizenship, and Parliament passed the **Citizenship Act, 1955**.",
      table: {
        columns: ["Article", "Subject"],
        rows: [
          { cells: ["5", "Citizenship at the commencement of the Constitution"] },
          { cells: ["6", "Rights of some persons who migrated to India from Pakistan"] },
          { cells: ["7", "Rights of some persons who migrated to Pakistan"] },
          { cells: ["8", "Persons of Indian origin living outside India"] },
          { cells: ["9", "A person who voluntarily takes a foreign citizenship is not an Indian citizen"] },
          { cells: ["10", "Continuance of the rights of citizenship"] },
          { cells: ["11", "Parliament may regulate citizenship by law"] },
        ],
      },
      pyqExampleId: "5c91993c-b6bf-4810-8285-d70c290151c9",
      selfCheckExample: {
        prompt: "Which Article lets Parliament make laws on citizenship, and which law did Parliament pass under it?",
        steps: [
          "The last Article of Part II, Article 11, leaves citizenship to Parliament.",
          "Under it, Parliament passed the Citizenship Act in 1955.",
        ],
        answer: "Article 11; the Citizenship Act, 1955.",
      },
      practiceSet: [
        { prompt: "Which Article says that a person who voluntarily takes another country's citizenship stops being an Indian citizen?", answer: "Article 9" },
        { prompt: "Which Article of the Constitution covers persons who migrated to Pakistan?", answer: "Article 7" },
        { prompt: "Does the Indian Constitution give a person a separate citizenship of their State?", answer: "No; India has single citizenship" },
      ],
      traps: [
        {
          title: "Article 3 is not about citizenship",
          body: "**Article 3** is about forming new States. Citizenship runs from **Article 5 to Article 11**.",
        },
        {
          title: "Birth and registration come from the Act",
          body: "Articles 5 to 11 do not list citizenship **by birth** or **by registration**. Those ways come from the **Citizenship Act, 1955**, so an option pairing Article 9 or 11 with one of them is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupcoci-act",
      name: "The Citizenship Act, 1955 and Its Changes",
      intuition:
        "The Act is where the working rules live: five ways in, three ways out. Two later additions, the CAA and the OCI card, each come with one exact detail that decides the answer.",
      definition:
        "The **Citizenship Act, 1955** gives five ways to become a citizen (the table) and three ways to lose it:\n" +
        "- **Renunciation**: the citizen gives it up.\n" +
        "- **Termination**: it ends on taking another country's citizenship.\n" +
        "- **Deprivation**: the Government takes it away.\n\n" +
        "**Citizenship (Amendment) Act, 2019 (CAA)**: Hindus, Sikhs, Buddhists, Jains, Parsis and Christians from **Afghanistan, Bangladesh and Pakistan** who entered India on or before **31 December 2014** can get citizenship.\n\n" +
        "**Overseas Citizenship of India (OCI)**: a lifelong visa for foreign citizens of Indian origin. An OCI cardholder is **not a citizen**: no vote, no election, no government job and no farm land. The holder may study, work privately, pay taxes and own other property.",
      table: {
        columns: ["Way to become a citizen", "How it works"],
        rows: [
          { cells: ["Birth", "Born in India, on the conditions the Act sets for the year of birth"] },
          { cells: ["Descent", "Born abroad to an Indian citizen; the birth is registered at an Indian consulate within one year"] },
          { cells: ["Registration", "Some persons of Indian origin and spouses of Indian citizens apply"] },
          { cells: ["Naturalisation", "A foreigner who has lived in India for the required period applies"] },
          { cells: ["Incorporation of territory", "A foreign territory becomes part of India, and the Government names who become citizens (as with Goa and Puducherry)"] },
        ],
      },
      pyqExampleId: "d94bd08f-acf5-427c-be09-fa601519f031",
      selfCheckExample: {
        prompt: "Name the three ways a person can lose Indian citizenship under the Citizenship Act, 1955.",
        steps: [
          "Giving it up by choice is renunciation; taking a foreign citizenship ends it by termination.",
          "The Government taking it away is deprivation.",
        ],
        answer: "Renunciation, termination and deprivation.",
      },
      practiceSet: [
        { prompt: "Which way of gaining citizenship applied to the people of Goa when it became part of India?", answer: "Incorporation of territory" },
        { prompt: "Can an Overseas Citizen of India cardholder vote in Indian elections?", answer: "No" },
        { prompt: "What is the last entry date for the communities covered by the CAA, 2019?", answer: "31 December 2014" },
        { prompt: "What is it called when the Government takes away a person's Indian citizenship?", answer: "Deprivation" },
      ],
      traps: [
        {
          title: "An OCI card is not dual citizenship",
          body: "An **OCI card** is a lifelong visa, **not citizenship**. The holder cannot vote, contest an election or hold a government job, but may study, pay taxes and own property other than farm land.",
        },
        {
          title: "The CAA names only three countries",
          body: "The CAA covers **Afghanistan, Bangladesh and Pakistan**. Sri Lanka, Myanmar, Nepal, Bhutan and the Maldives are **not** in it.",
        },
      ],
    },
  ],
};
