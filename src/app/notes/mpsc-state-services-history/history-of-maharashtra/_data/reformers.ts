import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_MH_REFORMERS_NOTE: SubtopicNote = {
  subtopicName: "Saints and Social Reformers",
  title: "Saints and Social Reformers",
  oneLineDefinition:
    "Eknath's bharud, the Nath saint Kanifnath, Gadge Maharaj's kirtan, Vitthal Ramji Shinde, and Ambedkar's early life.",
  whyItMatters:
    "Twelve questions in the bank. Four describe a reformer in four clues and ask you to name him, and two are about Vitthal Ramji Shinde. Learn each reformer by the clues MPSC uses: his schooling, his travels, his medium and his paper.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsmhre-saints",
      name: "Saints, bharud and kirtan",
      intuition:
        "Maharashtra's saints taught through popular forms: Eknath's bharud (भारूड), a dramatic song, and later Gadge Maharaj's kirtan (कीर्तन).",
      definition:
        "- The bharud with the refrain **Vinchu chawla** (the scorpion has stung) is **Sant Eknath's**.\n" +
        "- **Gadge Maharaj** used the **kirtan**, a traditional medium of mass communication, to attack harmful social customs.\n" +
        "- The Nath saint (नाथ पंथ) **Kanifnath** is venerated at the dargah of **Shah Ramzan Mahi Savar**; **Setu Madhavrao Pagadi** wrote that he took the name **Shah Ramzan**.",
      table: {
        columns: ["Saint", "Fact"],
        rows: [
          { cells: ["Eknath", "Bharud: Vinchu chawla"], pyqExampleId: "c57cd701-f46b-4375-82f0-9bd088696472" },
          { cells: ["Gadge Maharaj", "Kirtan"], pyqExampleId: "31fee60a-bf94-4eb5-a102-6cfc453fa318" },
          { cells: ["Kanifnath", "Shah Ramzan, in Pagadi's account"], pyqExampleId: "b7511337-6959-48ab-a44f-d5de07cbd62b" },
        ],
      },
      pyqExampleId: "c57cd701-f46b-4375-82f0-9bd088696472",
      selfCheckExample: {
        prompt: "Which medium did Gadge Maharaj use to campaign against harmful customs?",
        steps: [
          "Gadge Maharaj travelled from village to village, cleaning and teaching.",
          "He taught through the kirtan, a sung sermon that drew whole villages.",
        ],
        answer: "The kirtan.",
      },
      practiceSet: [
        { prompt: "Which saint composed the bharud with the refrain Vinchu chawla?", answer: "Sant Eknath" },
        { prompt: "Which Nath saint is linked with the name Shah Ramzan?", answer: "Kanifnath" },
        { prompt: "What kind of song is a bharud?", answer: "A dramatic, allegorical song of the Marathi saints" },
      ],
      traps: [
        {
          title: "The bharud is Eknath's, not Tukaram's",
          body: "**Tukaram** wrote abhangas and **Dnyaneshwar** the Dnyaneshwari. The great composer of **bharud**, including **Vinchu chawla**, is **Eknath**.",
        },
        {
          title: "Kirtan, not katha or aakhyan",
          body: "Options list other old forms: **aakhyan**, **aarti**, **katha**. **Gadge Maharaj** preached through the **kirtan**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsmhre-shinde",
      name: "Vitthal Ramji Shinde",
      intuition:
        "Vitthal Ramji Shinde studied religion abroad, came back a liberal reformer, and spent his life on the depressed classes.",
      definition:
        "- Shinde won the **American Unitarian Association** scholarship and spent **two years in England** studying comparative religion.\n" +
        "- He attended the conference on religions at **Amsterdam**, and wrote for the **Subodh Patrika** of the Prarthana Samaj.\n" +
        "- He founded the **Depressed Classes Mission** in **1906**.",
      table: {
        columns: ["Clue", "Fact"],
        rows: [
          { cells: ["Scholarship", "American Unitarian Association"], pyqExampleId: "4f74a3ce-5a11-412e-a019-67026a89d2c0" },
          { cells: ["Conference on religions", "Amsterdam"], pyqExampleId: "4f74a3ce-5a11-412e-a019-67026a89d2c0" },
          { cells: ["Wrote for", "Subodh Patrika"], pyqExampleId: "4f74a3ce-5a11-412e-a019-67026a89d2c0" },
          { cells: ["Founded, 1906", "Depressed Classes Mission"] },
        ],
      },
      pyqExampleId: "4f74a3ce-5a11-412e-a019-67026a89d2c0",
      selfCheckExample: {
        prompt: "Which reformer attended the conference on religions at Amsterdam after studying comparative religion in England?",
        steps: [
          "The scholarship came from the American Unitarian Association.",
          "Its holder from Maharashtra was Vitthal Ramji Shinde, who then went to Amsterdam.",
        ],
        answer: "Vitthal Ramji Shinde.",
      },
      practiceSet: [
        { prompt: "Which organisation's scholarship took Vitthal Ramji Shinde to England?", answer: "The American Unitarian Association" },
        { prompt: "For which paper did Vitthal Ramji Shinde write?", answer: "The Subodh Patrika" },
        { prompt: "Which mission did Vitthal Ramji Shinde found in 1906?", answer: "The Depressed Classes Mission" },
      ],
      traps: [
        {
          title: "Shinde, not Ambedkar or Bhaurao Patil",
          body: "**Ambedkar** studied in America and London, but the **Unitarian** scholarship and the **Amsterdam** conference are **Vitthal Ramji Shinde's**.",
        },
        {
          title: "Amsterdam, not Chicago",
          body: "**Chicago (1893)** is Vivekananda's Parliament of Religions. The religions conference **Shinde** attended was at **Amsterdam**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsmhre-ambedkar",
      name: "Ambedkar's early life",
      intuition:
        "MPSC identifies Ambedkar by his childhood: the family's faith, his father's army rank, and the untouchability he met at school.",
      definition:
        "- His family followed the teachings of **Kabir**, who condemned caste.\n" +
        "- His father served in the army and retired as a **Subedar-Major**.\n" +
        "- At school his satchel was treated as untouchable, and he was **not allowed to study Sanskrit**.",
      table: {
        columns: ["Clue", "Fact"],
        rows: [
          { cells: ["Family faith", "Teachings of Kabir"], pyqExampleId: "e891efcc-f98e-4f37-97b0-74b41ea628e5" },
          { cells: ["Father", "Retired as Subedar-Major"], pyqExampleId: "e891efcc-f98e-4f37-97b0-74b41ea628e5" },
          { cells: ["At school", "Kept from studying Sanskrit"], pyqExampleId: "e891efcc-f98e-4f37-97b0-74b41ea628e5" },
        ],
      },
      pyqExampleId: "e891efcc-f98e-4f37-97b0-74b41ea628e5",
      selfCheckExample: {
        prompt: "Which reformer's father retired from the army as a Subedar-Major?",
        steps: [
          "Ramji Sakpal served in the army and retired as a Subedar-Major.",
          "His son was Bhimrao, later Dr. Babasaheb Ambedkar.",
        ],
        answer: "Dr. Babasaheb Ambedkar.",
      },
      practiceSet: [
        { prompt: "Whose teachings did Ambedkar's family follow?", answer: "Kabir's" },
        { prompt: "Which subject was Ambedkar kept from studying at school?", answer: "Sanskrit" },
        { prompt: "What rank did Ambedkar's father hold when he retired?", answer: "Subedar-Major" },
      ],
      traps: [
        {
          title: "Kabir clue points to Ambedkar, not Phule",
          body: "**Phule** fought caste too, but the **army father**, the **Kabir** faith and the **Sanskrit** refusal are all **Ambedkar's** childhood.",
        },
        {
          title: "A Subedar-Major's son",
          body: "The army clue is exact: Ambedkar's father **retired as a Subedar-Major**. A clue about a father in the army points to **Ambedkar**, not Javalkar or Gholap.",
        },
      ],
    },
  ],
};
