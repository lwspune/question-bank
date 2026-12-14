import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_INM_SWADESHI_NOTE: SubtopicNote = {
  subtopicName: "Moderates, Extremists, Swadeshi and Home Rule",
  title: "Moderates, Extremists, Swadeshi and Home Rule",
  oneLineDefinition:
    "The split between moderates and extremists, the partition of Bengal and the Swadeshi movement, Tilak and the press laws, the Lucknow reunion, and the Home Rule movement.",
  whyItMatters:
    "Fourteen questions in the bank. Four are about Tilak or the papers the press laws closed, and two about Home Rule. Learn the dates of 1905 to 1916 in order, then the leaders and their papers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscginmsw-swadeshi",
      name: "Partition of Bengal and Swadeshi",
      intuition:
        "Curzon's partition of Bengal in 1905 turned petitions into protest: the Swadeshi movement (स्वदेशी चळवळ) boycotted British goods and built Indian schools.",
      definition:
        "- Bengal was partitioned on **16 October 1905**, observed as a **day of mourning** (शोक दिवस).\n" +
        "- The **National Council of Education** was set up on **15 August 1906**.\n" +
        "- The Swadeshi movement's main weakness was that it **failed to win the Muslims**, especially the **Muslim peasantry**.\n" +
        "- Under the **Newspapers (Incitement to Offences) Act, 1908**, **Yugantar**, **Sandhya** and **Bande Mataram** stopped publication.",
      table: {
        columns: ["Event", "Date"],
        rows: [
          { cells: ["Partition of Bengal: day of mourning", "16 October 1905"], pyqExampleId: "2c81139a-740e-4824-8491-3197dbffed73" },
          { cells: ["National Council of Education", "15 August 1906"], pyqExampleId: "89f02a91-f6d4-48aa-b871-29ede67d20ed" },
          { cells: ["Papers closed under the 1908 Act", "Yugantar, Sandhya, Bande Mataram"], pyqExampleId: "5cd73db0-e5e3-48de-8851-3d9b4e18f925" },
        ],
      },
      pyqExampleId: "5cd73db0-e5e3-48de-8851-3d9b4e18f925",
      selfCheckExample: {
        prompt: "What was the main weakness of the Swadeshi movement?",
        steps: [
          "The movement drew its strength from Bengal's Hindu middle class.",
          "It failed to win the support of the Muslims, especially the Muslim peasantry.",
        ],
        answer: "It could not win the Muslims, especially the Muslim peasants.",
      },
      practiceSet: [
        { prompt: "How was 16 October 1905 observed?", answer: "As a day of mourning" },
        { prompt: "When was the National Council of Education set up?", answer: "15 August 1906" },
        { prompt: "Was Darpan closed under the press Act of 1908?", answer: "No: Darpan was a paper of the 1830s" },
      ],
      traps: [
        {
          title: "Darpan was not a 1908 casualty",
          body: "**Darpan** ran in the **1830s and 1840s**. The papers the **1908** Act closed were **Yugantar, Sandhya and Bande Mataram**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscginmsw-extremists",
      name: "Moderates, extremists and Tilak",
      intuition:
        "The extremists (जहाल) wanted swaraj and action, not petitions. They split from the moderates at Surat in 1907 and came back at Lucknow in 1916.",
      definition:
        "- The extremist leaders were **Tilak**, **Bipin Chandra Pal**, **Lala Lajpat Rai** and **Aurobindo Ghosh**; **Gokhale** was a **moderate**.\n" +
        "- The Congress **split at Surat (1907)** and the two groups **reunited at Lucknow (1916)**.\n" +
        "- **Valentine Chirol** called Tilak the **Father of Indian Unrest**.\n" +
        "- Tilak called the **Morley-Minto Reforms (1909)** as useless as **a bull's udder**: no milk of public welfare could be had from them.\n" +
        "- **Lala Lajpat Rai** published the **Punjabi** and wrote **Young India** and **The Political Future of India**. The **theory of passive resistance** in **Bande Mataram** was **Aurobindo's**.",
      table: {
        columns: ["Leader or event", "Fact"],
        rows: [
          { cells: ["Gokhale", "A moderate, not an extremist"], pyqExampleId: "c685b243-881f-4a84-9c1e-84ebd9ffa3a4" },
          { cells: ["Lucknow, 1916", "Moderates and extremists reunited"], pyqExampleId: "a9dc8414-b819-48db-90c6-2d21a94aad40" },
          { cells: ["Tilak", "Morley-Minto reforms like a bull's udder"], pyqExampleId: "0a49d207-b46a-40be-a894-6883df747a15" },
          { cells: ["Lala Lajpat Rai", "Punjabi; Young India; Political Future of India"], pyqExampleId: "ea446dda-a262-48a4-b4d6-d6a95884c4d5" },
        ],
      },
      pyqExampleId: "a9dc8414-b819-48db-90c6-2d21a94aad40",
      selfCheckExample: {
        prompt: "At which session did the Congress split, and at which did its two groups reunite?",
        steps: [
          "Moderates and extremists split at the Surat session of 1907.",
          "They came together again at the Lucknow session of 1916.",
        ],
        answer: "Split at Surat (1907); reunited at Lucknow (1916).",
      },
      practiceSet: [
        { prompt: "Who called Tilak the Father of Indian Unrest?", answer: "Sir Valentine Chirol" },
        { prompt: "Which of these was not an extremist: Aurobindo Ghosh, Gokhale, Tilak, Bipin Chandra Pal?", answer: "Gokhale" },
        { prompt: "Who formulated the theory of passive resistance in Bande Mataram?", answer: "Aurobindo Ghosh" },
      ],
      traps: [
        {
          title: "Passive resistance was Aurobindo's, not Lajpat Rai's",
          body: "Lajpat Rai's works are **Punjabi**, **Young India** and **The Political Future of India**. The **passive resistance** theory in **Bande Mataram** is **Aurobindo's**.",
        },
        {
          title: "Lucknow reunited, Surat split",
          body: "**Surat (1907)** is the split. The session where the two groups **came together again** is **Lucknow (1916)**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscginmsw-homerule",
      name: "Home Rule and the nationalist press",
      intuition:
        "In 1916 Tilak and Annie Besant started Home Rule Leagues (होमरूल लीग) to demand self-government. Besant's paper New India carried the campaign.",
      definition:
        "- **Home Rule** meant **self-government**: the right to govern our own country and to break the British yoke.\n" +
        "- **Moreshwar Vasudeo Abhyankar** of **Nagpur** was a Home Rule worker from **Vidarbha**.\n" +
        "- **Annie Besant** ran the paper **New India**.\n" +
        "- Later papers and their cities: **Free Press Bulletin**, **Bombay**; **Free India**, **Calcutta**; **Dinamani**, **Madras**; **Sakal**, **Pune**.",
      table: {
        columns: ["Fact", "Detail"],
        rows: [
          { cells: ["Home Rule", "Self-government for India"], pyqExampleId: "a8d79c9e-985a-4692-9d4f-a0dff1581c48" },
          { cells: ["M. V. Abhyankar", "Home Rule worker from Vidarbha"], pyqExampleId: "8ffb5792-d29d-4144-afaa-38adad64b272" },
          { cells: ["New India", "Annie Besant"], pyqExampleId: "e6d43b7c-b190-4019-bebb-978989df2f92" },
          { cells: ["Sakal", "Pune"], pyqExampleId: "5e0db7be-5ebf-4298-b3a3-a9274f996ef9" },
        ],
      },
      pyqExampleId: "e6d43b7c-b190-4019-bebb-978989df2f92",
      selfCheckExample: {
        prompt: "From which region of Maharashtra was the Home Rule worker M. V. Abhyankar?",
        steps: [
          "Moreshwar Vasudeo Abhyankar was a Nagpur lawyer and follower of Tilak.",
          "Nagpur is in Vidarbha.",
        ],
        answer: "Vidarbha.",
      },
      practiceSet: [
        { prompt: "Which paper did Annie Besant run?", answer: "New India" },
        { prompt: "In which city was the paper Dinamani published?", answer: "Madras" },
        { prompt: "What did Home Rule mean?", answer: "Self-government for India" },
      ],
      traps: [
        {
          title: "Home Rule never meant resisting self-government",
          body: "Three statements about Home Rule are true; the one about **resisting self-government** is its opposite and false.",
        },
      ],
    },
  ],
};
