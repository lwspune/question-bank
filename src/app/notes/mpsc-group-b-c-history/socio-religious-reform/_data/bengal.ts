import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_SR_BENGAL_NOTE: SubtopicNote = {
  subtopicName: "Brahmo Samaj, Arya Samaj and Reform in Bengal",
  title: "Brahmo Samaj, Arya Samaj and Reform in Bengal",
  oneLineDefinition:
    "Raja Rammohan Roy and the Brahmo Samaj with its later splits, the campaign against sati, Swami Dayanand Saraswati and the Arya Samaj, Derozio, and the Wahabi movement.",
  whyItMatters:
    "Nine questions in the bank. Four are about the Brahmo Samaj and sati, two ask Dayanand Saraswati's birthplace and original name, and the rest test one fact each: Derozio's title, the Wahabi centre, the Native Marriage Act. Learn the founder, the year and the one line MPSC hangs on each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgsrbe-brahmo",
      name: "Rammohan Roy and the Brahmo Samaj",
      intuition:
        "The Brahmo Samaj began with one man and then split twice, each time over how far reform should go. MPSC asks who led it at each stage and what the 1872 marriage law did.",
      definition:
        "- **Raja Rammohan Roy** founded the **Atmiya Sabha (1815)** and the **Brahmo Sabha (1828)**, later the **Brahmo Samaj** (ब्राह्मो समाज): worship of one God, no idols, no caste. He fought **sati** (सती) and showed that the scriptures did not demand it. **Lord William Bentinck** banned sati in **1829**.\n" +
        "- After Roy died in **1833**, **Ramchandra Vidyabagish** kept up the weekly service. **Debendranath Tagore** revived the Samaj from **1843**.\n" +
        "- **Keshab Chandra Sen** joined in 1857. In **1866** he left to form the **Brahmo Samaj of India**; Debendranath's group became the **Adi Brahmo Samaj**.\n" +
        "- Keshab's campaign won the **Native Marriage Act, 1872**: a civil marriage for anyone who declared he was not a Hindu, Muslim or Christian, with **monogamy** made compulsory.\n" +
        "- In **1878** Keshab married his young daughter to the prince of Cooch Behar, against this very law; his followers broke away as the **Sadharan Brahmo Samaj**.",
      table: {
        columns: ["Stage", "Year", "Leader"],
        rows: [
          { cells: ["Brahmo Sabha founded", "1828", "Raja Rammohan Roy"], pyqExampleId: "2cf85e14-e53e-4b04-8f97-c5a3a7150f13" },
          { cells: ["Sati banned", "1829", "Lord William Bentinck"], pyqExampleId: "22ff2023-c2b6-4480-8467-8be23ff62fc3" },
          { cells: ["Weekly service after Roy's death", "1833", "Ramchandra Vidyabagish"] },
          { cells: ["Brahmo Samaj of India", "1866", "Keshab Chandra Sen"] },
          { cells: ["Native Marriage Act", "1872", "Keshab Chandra Sen's campaign"], pyqExampleId: "23982060-1088-416a-bb34-02195e15370d" },
          { cells: ["Sadharan Brahmo Samaj", "1878", "Keshab's former followers"] },
        ],
      },
      pyqExampleId: "7757a6c5-5dc7-4e8d-a04b-7af8622dbff8",
      selfCheckExample: {
        prompt: "The Brahmo Samaj split in 1866 into two groups. Name each group and its leader.",
        steps: [
          "Keshab Chandra Sen wanted faster reform and left to form the Brahmo Samaj of India.",
          "Debendranath Tagore's original group then came to be called the Adi Brahmo Samaj.",
        ],
        answer: "Brahmo Samaj of India (Keshab Chandra Sen) and Adi Brahmo Samaj (Debendranath Tagore).",
      },
      practiceSet: [
        { prompt: "Which Governor-General banned sati in 1829?", answer: "Lord William Bentinck" },
        { prompt: "Which society did Raja Rammohan Roy found in 1815?", answer: "The Atmiya Sabha" },
        { prompt: "Which Act of 1872 made monogamy compulsory for a civil marriage between people who declared they were not Hindu, Muslim or Christian?", answer: "The Native Marriage Act, 1872" },
        { prompt: "Which group broke away from Keshab Chandra Sen in 1878?", answer: "The Sadharan Brahmo Samaj" },
      ],
      traps: [
        {
          title: "Vidyabagish kept the service; Debendranath revived the Samaj",
          body: "Right after Roy's death the weekly service was held by **Ramchandra Vidyabagish**. **Debendranath Tagore** came in from **1843** and **Keshab Chandra Sen** only in 1857.",
        },
        {
          title: "Roy campaigned; Bentinck banned",
          body: "**Rammohan Roy** argued against sati. The law that banned it (1829) was made by Governor-General **William Bentinck**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgsrbe-arya",
      name: "Dayanand Saraswati and the Arya Samaj",
      intuition:
        "Dayanand wanted Hindus to go back to the Vedas and drop what came later: idols, caste by birth, child marriage. MPSC asks his early life as an identify-the-person question, so learn the birth details as well as the Samaj.",
      definition:
        "- **Swami Dayanand Saraswati** was born **Mul Shankar** in **1824** at **Tankara** in the **Morvi** state of Kathiawar (Gujarat), to a strictly orthodox father.\n" +
        "- He founded the **Arya Samaj** (आर्य समाज) at **Bombay** in **1875**; its strongest base became Punjab.\n" +
        "- His book is the **Satyarth Prakash**. His call was **back to the Vedas**: he held the Vedas to be divine and rejected idol worship, caste by birth and child marriage.\n" +
        "- The Samaj ran **Shuddhi**, a ceremony to bring converts back to Hinduism, and the **D. A. V.** schools.",
      table: {
        columns: ["Fact", "Detail"],
        rows: [
          { cells: ["Original name", "Mul Shankar"], pyqExampleId: "b17d4029-b719-493f-864e-d5f66b45cc2e" },
          { cells: ["Born", "1824, Tankara in Morvi (Kathiawar)"], pyqExampleId: "a643f46c-8b83-4cb8-86f0-454f1dad3366" },
          { cells: ["Arya Samaj founded", "1875, Bombay"] },
          { cells: ["Main book", "Satyarth Prakash"] },
          { cells: ["Call", "Back to the Vedas"] },
        ],
      },
      pyqExampleId: "b17d4029-b719-493f-864e-d5f66b45cc2e",
      selfCheckExample: {
        prompt: "In which city and year was the Arya Samaj founded, and what was its founder's main book?",
        steps: [
          "Swami Dayanand Saraswati founded the Arya Samaj at Bombay in 1875.",
          "He set out his teaching in the Satyarth Prakash.",
        ],
        answer: "Bombay, 1875; the Satyarth Prakash.",
      },
      practiceSet: [
        { prompt: "What was the call of the Arya Samaj, in three words?", answer: "Back to the Vedas" },
        { prompt: "What was the Arya Samaj ceremony to bring converts back to Hinduism called?", answer: "Shuddhi" },
        { prompt: "In which place was Swami Dayanand Saraswati born?", answer: "Tankara, in the Morvi state of Kathiawar" },
      ],
      traps: [
        {
          title: "Arya Samaj was founded in Bombay, not Lahore",
          body: "The **Arya Samaj** was founded at **Bombay** in **1875**. Lahore and Punjab became its strongest base later, which is why Lahore is set as the wrong option.",
        },
        {
          title: "Mul Shankar is Dayanand, Narendranath is Vivekananda",
          body: "**Mul Shankar** became **Dayanand Saraswati**. Vivekananda's birth name was **Narendranath Datta**, and Ramakrishna's was Gadadhar.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgsrbe-others",
      name: "Derozio and the Wahabi movement",
      intuition:
        "Two short facts close the page: a young teacher whose students shook Calcutta, and a Muslim revival with its base in Bihar. Each is asked as a one-line question.",
      definition:
        "- **Henry Louis Vivian Derozio** (1809 to 1831) taught at **Hindu College, Calcutta**. His students formed the **Young Bengal** movement, which questioned old customs. His patriotic poems make him the **first national poet of modern India**.\n" +
        "- The **Wahabi movement** in India was led by **Syed Ahmad of Rae Bareli**. It began as a religious revival and turned against the Sikhs and then the British. Its centre in North India was **Patna**.\n" +
        "- The **Aligarh movement** was different: **Sir Syed Ahmad Khan** started the **Muhammadan Anglo-Oriental College** at Aligarh in **1875** to bring modern education to Muslims.",
      table: {
        columns: ["Person or movement", "Remember for"],
        rows: [
          { cells: ["H. L. V. Derozio", "Young Bengal; first national poet of modern India"], pyqExampleId: "934a74d0-b630-4e4b-b6a0-dab7b731497e" },
          { cells: ["Wahabi movement", "Syed Ahmad of Rae Bareli; centre at Patna"], pyqExampleId: "2cd0b654-b296-4847-a30d-7c594f772927" },
          { cells: ["Aligarh movement", "Sir Syed Ahmad Khan; college at Aligarh, 1875"] },
        ],
      },
      pyqExampleId: "2cd0b654-b296-4847-a30d-7c594f772927",
      selfCheckExample: {
        prompt: "Which movement did the students of Henry Derozio form, and where did he teach?",
        steps: [
          "Derozio taught at Hindu College in Calcutta.",
          "His students, who questioned old customs, were called Young Bengal.",
        ],
        answer: "The Young Bengal movement; Hindu College, Calcutta.",
      },
      practiceSet: [
        { prompt: "Who led the Wahabi movement in India?", answer: "Syed Ahmad of Rae Bareli" },
        { prompt: "Who started the Muhammadan Anglo-Oriental College at Aligarh in 1875?", answer: "Sir Syed Ahmad Khan" },
        { prompt: "At which college in Calcutta did Henry Derozio teach?", answer: "Hindu College" },
      ],
      traps: [
        {
          title: "Two Syed Ahmads",
          body: "**Syed Ahmad of Rae Bareli** led the **Wahabi** movement (centre Patna). **Sir Syed Ahmad Khan** led the **Aligarh** movement. Aligarh is the wrong option for the Wahabi centre.",
        },
      ],
    },
  ],
};
