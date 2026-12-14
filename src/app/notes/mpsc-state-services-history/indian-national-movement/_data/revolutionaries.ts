import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_INM_REVOLUTIONARIES_NOTE: SubtopicNote = {
  subtopicName: "Revolutionaries in India and Abroad",
  title: "Revolutionaries in India and Abroad",
  oneLineDefinition:
    "Rand's killing at Poona, the Bhusawal bomb case, Bhagat Singh and the HSRA, the bombs of 1908 to 1912, and Subhas Bose's Free India Centres in Europe.",
  whyItMatters:
    "Eight questions in the bank. Three are about Maharashtra: Rand's killing at Poona, the Bhusawal bomb case and the prisoners sent to the Andamans. Learn each group with its place and each event with its year.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsinmre-maharashtra",
      name: "Revolutionaries from Maharashtra",
      intuition:
        "Maharashtra's revolutionaries (क्रांतिकारक) began at Poona: in 1897 Rand was shot within ten days of the Shivaji festival.",
      definition:
        "- **Rand**, the Collector of Poona who ran the harsh plague measures, and another officer were shot on **22 June 1897** while returning from the Government House.\n" +
        "- It happened within ten days of the **Shivaji festival** at Poona. The **Chapekar brothers** fired the shots.\n" +
        "- In the **Bhusawal bomb case** (भुसावळ बॉम्ब खटला), **Sadashiv Malkapurkar** was arrested.",
      table: {
        columns: ["Event", "Fact"],
        rows: [
          { cells: ["Rand shot at Poona, 22 June 1897", "Ten days after the Shivaji festival"], pyqExampleId: "3f1f712b-83a2-4d78-9b03-a484b01256e4" },
          { cells: ["Bhusawal bomb case", "Sadashiv Malkapurkar arrested"], pyqExampleId: "1b1e46a6-4d7a-4a2c-a314-71874d212acd" },
        ],
      },
      pyqExampleId: "3f1f712b-83a2-4d78-9b03-a484b01256e4",
      selfCheckExample: {
        prompt: "Which brothers shot Rand at Poona in 1897?",
        steps: [
          "Rand's plague measures at Poona had angered the city.",
          "Damodar and Balkrishna Chapekar shot him on 22 June 1897.",
        ],
        answer: "The Chapekar brothers.",
      },
      practiceSet: [
        { prompt: "Who was arrested in the Bhusawal bomb case?", answer: "Sadashiv Malkapurkar" },
        { prompt: "Which festival had been held at Poona just before Rand was shot?", answer: "The Shivaji festival" },
        { prompt: "In which year was Rand shot at Poona?", answer: "1897" },
      ],
      traps: [
        {
          title: "Shivaji festival, not Ganapati",
          body: "Tilak ran both festivals. The one held at Poona just **before Rand was shot in June 1897** was the **Shivaji** festival.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsinmre-hsra",
      name: "Bhagat Singh and the HSRA",
      intuition:
        "In 1928 Chandrashekhar Azad and Bhagat Singh renamed their group the Hindustan Socialist Republican Association (हिंदुस्थान सोशालिस्ट रिपब्लिकन असोसिएशन), making socialism one of its aims.",
      definition:
        "- The **Hindustan Republican Association** was formed in **1924**. At **Feroz Shah Kotla, Delhi**, in **1928**, it became the **Hindustan Socialist Republican Association**.\n" +
        "- **Bhagat Singh** was an **atheist** and a **socialist** in his approach to revolution.\n" +
        "- Damodar Chapekar, Savarkar and Aurobindo Ghosh were revolutionaries too, but none of them was an atheist socialist.",
      table: {
        columns: ["Fact", "Detail"],
        rows: [
          { cells: ["HSRA founded", "Delhi, 1928"], pyqExampleId: "ddeebdfb-f2c3-495a-ac03-a567dfbebc50" },
          { cells: ["Atheist and socialist", "Bhagat Singh"], pyqExampleId: "c63337ba-ae9d-4b91-9e64-202357cfbe6e" },
        ],
      },
      pyqExampleId: "ddeebdfb-f2c3-495a-ac03-a567dfbebc50",
      selfCheckExample: {
        prompt: "Which word did the revolutionaries add to the name of the Hindustan Republican Association in 1928, and what did it show?",
        steps: [
          "The group became the Hindustan Socialist Republican Association.",
          "The new word showed that it now aimed at a socialist society, not only at ending British rule.",
        ],
        answer: "Socialist; it made socialism one of the group's aims.",
      },
      practiceSet: [
        { prompt: "In which city was the Hindustan Socialist Republican Association founded?", answer: "Delhi (Feroz Shah Kotla)" },
        { prompt: "Which revolutionary was an atheist and a socialist: Bhagat Singh or Savarkar?", answer: "Bhagat Singh" },
        { prompt: "In which year was the Hindustan Socialist Republican Association founded?", answer: "1928" },
      ],
      traps: [
        {
          title: "HRA 1924, HSRA 1928",
          body: "The **Hindustan Republican Association** dates from **1924**. The word **Socialist** was added at **Delhi** in **1928**. An option of Mumbai, Nagpur or Kolkata is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsinmre-abroad",
      name: "The years 1906 to 1912 and the centres abroad",
      intuition:
        "Order questions set the bombs of the Swadeshi years beside other events, so learn 1906 to 1912 as one line. Abroad, Subhas Bose set up Free India Centres during the Second World War.",
      definition:
        "- **1906**: the **Muslim League** was formed at **Dhaka**.\n" +
        "- **1908**: **Khudiram Bose** was executed.\n" +
        "- **1909**: a **Hindu Conference** met at **Lahore**.\n" +
        "- **1912**: a bomb was thrown at **Lord Hardinge** in Delhi.\n" +
        "- **Subhas Chandra Bose** founded the **Free India Centres**, based in **Berlin** with branches in **Rome** and **Paris**.",
      table: {
        columns: ["Year or place", "Event"],
        rows: [
          { cells: ["1906", "Muslim League formed at Dhaka"], pyqExampleId: "e3928e27-82b0-4029-ba8f-3862cc85234e" },
          { cells: ["1908", "Khudiram Bose executed"], pyqExampleId: "e3928e27-82b0-4029-ba8f-3862cc85234e" },
          { cells: ["1909", "Hindu Conference at Lahore"] },
          { cells: ["1912", "Bomb thrown at Lord Hardinge"] },
          { cells: ["Rome and Paris", "Free India Centres of Subhas Bose"], pyqExampleId: "ab68ab32-ff5f-44d0-89b4-9fca1723f10d" },
        ],
      },
      pyqExampleId: "e3928e27-82b0-4029-ba8f-3862cc85234e",
      selfCheckExample: {
        prompt: "Which came first: the bomb thrown at Lord Hardinge or the execution of Khudiram Bose?",
        steps: [
          "Khudiram Bose was executed in 1908.",
          "The bomb was thrown at Lord Hardinge in Delhi in 1912.",
        ],
        answer: "The execution of Khudiram Bose (1908).",
      },
      practiceSet: [
        { prompt: "Who founded the Free India Centres in Rome and Paris?", answer: "Subhas Chandra Bose" },
        { prompt: "In which city was the Muslim League founded in 1906?", answer: "Dhaka" },
        { prompt: "In which year was a bomb thrown at Lord Hardinge?", answer: "1912" },
      ],
      traps: [
        {
          title: "Madam Cama is not the Free India Centres",
          body: "**Madam Cama** is linked with the **Paris Indian Society** of 1905 and **Shyamji Krishna Varma** with **India House**, London. The **Free India Centres** were **Subhas Bose's**.",
        },
      ],
    },
  ],
};
