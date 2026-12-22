import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_SR_SAMAJ_NOTE: SubtopicNote = {
  subtopicName: "Brahmo, Arya and Prarthana Samaj",
  title: "Brahmo Samaj, Prarthana Samaj and Arya Samaj",
  oneLineDefinition:
    "Three nineteenth-century reform societies that preached belief in one God and fought idol worship, caste, child marriage and the ill-treatment of women: the Brahmo Samaj of Raja Ram Mohan Roy, the Prarthana Samaj of Bombay and the Arya Samaj of Swami Dayananda Saraswati.",
  whyItMatters:
    "3 questions, all written answers. The aims of the Prarthana Samaj were asked in 2023 (3 marks). Swami Dayananda Saraswati came twice: his social reforms in 2025 (3 marks) and his contributions in 2026 (4 marks, an OR choice).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxsr-brahmo-prarthana",
      name: "Brahmo Samaj and Prarthana Samaj",
      intuition:
        "In the early 1800s a widow could be burnt on her husband's funeral pyre and a girl could be married as a child. Educated Indians who read both the Upanishads and modern ideas asked: does our religion really demand this? Their answer was no, and they formed societies to change society.",
      definition:
        "- **Brahmo Samaj:** founded by **Raja Ram Mohan Roy** in **1828** at Calcutta. It preached the worship of one God and opposed idol worship, the caste system, polygamy and the practice of sati.\n" +
        "- Ram Mohan Roy's campaign helped **Lord William Bentinck** ban sati in **1829**. He supported English education and the rights of women. Later leaders were **Debendranath Tagore** and **Keshab Chandra Sen**.\n" +
        "- **Prarthana Samaj:** founded in **1867** at Bombay by **Atmaram Pandurang**. **M. G. Ranade** and **R. G. Bhandarkar** were its leading members.\n" +
        "- **Aims of the Prarthana Samaj:** belief in one God and opposition to idol worship; opposition to caste and untouchability; widow remarriage and an end to child marriage; education of women; uplift of the poor and the depressed classes.",
      table: {
        columns: ["Society", "Founder", "Year and place", "Main work"],
        rows: [
          { cells: ["Brahmo Samaj", "Raja Ram Mohan Roy", "1828, Calcutta", "One God; against idol worship, sati, polygamy and caste"] },
          {
            cells: ["Prarthana Samaj", "Atmaram Pandurang (with M. G. Ranade)", "1867, Bombay", "One God; widow remarriage, women's education, against caste and child marriage"],
            noteAmber: "Board 2023 asked the aims of the Prarthana Samaj (3 marks).",
          },
          { cells: ["Arya Samaj", "Swami Dayananda Saraswati", "1875, Bombay", "Go back to the Vedas; against idol worship, caste and child marriage"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which reformer's campaign helped the Governor-General ban sati, and who was that Governor-General?",
        steps: [
          "Raja Ram Mohan Roy, founder of the Brahmo Samaj, campaigned against sati.",
          "Lord William Bentinck banned it in 1829.",
        ],
        answer: "Raja Ram Mohan Roy; Lord William Bentinck",
      },
      practiceSet: [
        { prompt: "Who founded the Brahmo Samaj, and in which year?", answer: "Raja Ram Mohan Roy, in 1828" },
        { prompt: "Name two leading members of the Prarthana Samaj.", answer: "M. G. Ranade and R. G. Bhandarkar" },
        { prompt: "Name two later leaders of the Brahmo Samaj.", answer: "Debendranath Tagore and Keshab Chandra Sen" },
      ],
      pyqExampleId: "3d0e37f8-703f-4ee9-aca6-5f14e56c183c",
      traps: [
        {
          title: "Prarthana Samaj placed in Calcutta",
          body: "The Brahmo Samaj began in Calcutta. The Prarthana Samaj began in Bombay, in 1867.",
        },
        {
          title: "Ram Mohan Roy banned sati himself",
          body: "He campaigned against it. The law banning sati was passed by Lord William Bentinck in 1829.",
        },
        {
          title: "Writing the leader as an aim",
          body: "\"What were the aims?\" wants what the society worked for. Naming its founder or leaders does not count as an aim; give three separate aims for 3 marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxsr-arya",
      name: "Swami Dayananda Saraswati and the Arya Samaj",
      intuition:
        "Dayananda believed Hindus had buried the pure teaching of the Vedas under rituals and caste rules added later. Strip those away, he said, and go back to the Vedas, and a strong, self-respecting society would follow.",
      definition:
        "- **Swami Dayananda Saraswati** was born in Gujarat. He founded the **Arya Samaj** in **1875** at Bombay.\n" +
        "- His call was **\"Go back to the Vedas\"**: he held the Vedas to be the source of all true knowledge.\n" +
        "- He opposed **idol worship**, the **caste system**, **untouchability**, **child marriage** and superstitions.\n" +
        "- He supported **widow remarriage** and the **education of women**.\n" +
        "- **Shuddhi movement:** brought back into Hinduism those who had converted to other religions.\n" +
        "- His book **Satyartha Prakash** spread his ideas and built national pride and self-confidence.\n" +
        "- After his death his followers set up the **D.A.V. (Dayananda Anglo-Vedic) schools and colleges**, the first at Lahore.\n" +
        "- **How to write a 3 or 4 mark answer:** one point a line: the society he founded, his call, what he opposed, what he supported, Shuddhi, his book, education.",
      authoredExample: {
        prompt: "What did Swami Dayananda Saraswati mean by \"Go back to the Vedas\"? (2 marks)",
        steps: [
          "Point 1: he held the Vedas to be the source of all true knowledge.",
          "Point 2: so practices not found in the Vedas, such as idol worship, caste rules and child marriage, should be given up.",
        ],
        answer: "Return to the pure teaching of the Vedas and drop the later evils such as idol worship and caste",
      },
      selfCheckExample: {
        prompt: "What was the Shuddhi movement, and which society ran it?",
        steps: [
          "Shuddhi brought back into Hinduism people who had converted to other religions.",
          "It was started by Swami Dayananda Saraswati of the Arya Samaj.",
        ],
        answer: "A movement to bring converts back into Hinduism, run by the Arya Samaj",
      },
      practiceSet: [
        { prompt: "Name the book written by Swami Dayananda Saraswati.", answer: "Satyartha Prakash" },
        { prompt: "What is the full form of D.A.V.?", answer: "Dayananda Anglo-Vedic" },
        { prompt: "In which part of India was Swami Dayananda Saraswati born?", answer: "Gujarat" },
      ],
      pyqExampleId: "040a15ca-7177-48b4-9176-0cc7366429c1",
      traps: [
        {
          title: "Arya Samaj credited to Ram Mohan Roy",
          body: "Ram Mohan Roy founded the Brahmo Samaj. The Arya Samaj was founded by Swami Dayananda Saraswati.",
        },
        {
          title: "Dayananda opened the D.A.V. schools himself",
          body: "The D.A.V. schools and colleges were set up by his followers after his death, in his memory.",
        },
        {
          title: "Missing the Shuddhi movement",
          body: "A \"contributions\" answer is thin without the Shuddhi movement and Satyartha Prakash. Add both as separate points.",
        },
      ],
    },
  ],
};
