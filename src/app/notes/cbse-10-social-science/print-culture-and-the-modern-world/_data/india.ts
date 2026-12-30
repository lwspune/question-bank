import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PC_INDIA_NOTE: SubtopicNote = {
  subtopicName: "India and the World of Print",
  title: "India and the World of Print",
  oneLineDefinition:
    "India had a rich manuscript tradition; printing came with Portuguese missionaries to Goa, and Hickey's Bengal Gazette began the English press.",
  whyItMatters:
    "14 questions, all from board papers of 2023 to 2026. Expect source passages on Hickey's Gazette and on the Poona newspaper notice, matching and date order MCQs, pictures to identify, and written answers on how print came and on manuscripts.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxpc-manuscripts",
      name: "Manuscripts before the age of print",
      intuition:
        "A handwritten book was a precious object. It was beautiful but costly, delicate and hard to read for many.",
      definition:
        "- India had old handwritten manuscripts in **Sanskrit, Arabic, Persian** and vernacular languages, on **palm leaves** or handmade paper, sometimes illustrated.\n" +
        "- They were pressed between **wooden covers** or sewn together.\n" +
        "- They were **expensive and fragile**, and written in varied styles, so they were not widely used in daily life.\n" +
        "- Production went on till the late nineteenth century.\n" +
        "- In pre-colonial Bengal many students only learnt to write from dictation and never read a text.",
      table: {
        columns: ["Feature", "Detail"],
        rows: [
          {
            cells: ["Material and storage", "Palm leaves or handmade paper; wooden covers or stitching"],
            noteAmber: "Board 2025 asked for the features of manuscripts.",
            pyqExampleId: "2b645e7c-759f-4aca-87f1-b41c5df50f8b",
          },
          {
            cells: ["Mughal workshops", "Writing and illustrating books by hand"],
            noteAmber: "Board 2026 showed a painting of a book making workshop.",
            pyqExampleId: "b38a6324-9e7e-4df3-8ad3-6655ed8ef209",
          },
          { cells: ["Limits", "Costly, fragile, hard to read"] },
        ],
      },
      practiceSet: [
        { prompt: "In which format was the palm leaf manuscript of the Gita Govinda made?", answer: "In the accordion format" },
        { prompt: "How did many Bengal students become literate without reading a text?", answer: "Teachers dictated from memory and students only wrote" },
      ],
      pyqExampleId: "2b645e7c-759f-4aca-87f1-b41c5df50f8b",
      traps: [
        {
          title: "Manuscripts said to stop when print arrived",
          body: "They were made long after print came, up to the late nineteenth century.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxpc-print-arrives",
      name: "How print came to India",
      intuition:
        "Missionaries printed first, in Indian languages, to spread their faith. English printing came much later.",
      definition:
        "- The press came to **Goa** with **Portuguese missionaries** in the mid sixteenth century. **Jesuit** priests learnt **Konkani**; about **50 books** in Konkani and Kanara by **1674**.\n" +
        "- First **Tamil** book at **Cochin** in **1579**; first **Malayalam** book in **1713**, by Catholic priests.\n" +
        "- **Dutch Protestant** missionaries had printed **32 Tamil** texts by **1710**.\n" +
        "- For a date order MCQ remember: Bengal Gazette 1780, first printed Ramcharitmanas 1810, Sambad Kaumudi 1821, Vernacular Press Act 1878.",
      formula: {
        label: "A stage by stage answer",
        latex: "\\text{Goa missionaries} \\rightarrow \\text{Tamil and Malayalam books} \\rightarrow \\text{English and Indian newspapers} \\rightarrow \\text{public debate}",
      },
      authoredExample: {
        prompt: "Arrange in order and give each date: first Malayalam book, Sambad Kaumudi, first Tamil book, Hickey's Bengal Gazette.",
        steps: [
          "The first Tamil book was printed at Cochin in 1579.",
          "The first Malayalam book followed in 1713.",
          "Hickey began the Bengal Gazette in 1780.",
          "The Sambad Kaumudi appeared from 1821.",
        ],
        answer: "Tamil book, Malayalam book, Bengal Gazette, Sambad Kaumudi",
      },
      practiceSet: [
        { prompt: "Where was the first Tamil book printed?", answer: "At Cochin" },
        { prompt: "Which came first, the first printed Ramcharitmanas or the Sambad Kaumudi?", answer: "The Ramcharitmanas, from Calcutta in 1810" },
      ],
      pyqExampleId: "513bc4ad-1314-4062-9f47-6ec463e9d972",
      traps: [
        {
          title: "Calcutta given as the first home of the press",
          body: "The press first came to Goa.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxpc-hickey",
      name: "Hickey, the English press and Indian newspapers",
      intuition:
        "An English editor printed gossip about officials. The government struck back by backing friendly papers.",
      definition:
        "- The Company imported presses from the late seventeenth century, but the English press grew late.\n" +
        "- **James Augustus Hickey** edited the weekly **Bengal Gazette** from **1780**, a commercial paper open to all and influenced by none.\n" +
        "- He printed advertisements (including about slaves) and gossip about senior officials. **Warren Hastings** persecuted him and encouraged **officially sanctioned** newspapers.\n" +
        "- The first **Indian** newspaper was also a weekly **Bengal Gazette**, by **Gangadhar Bhattacharya**, close to Rammohun Roy.",
      table: {
        columns: ["Paper or writer", "Linked with"],
        rows: [
          {
            cells: ["Hickey's Bengal Gazette", "English weekly from 1780; Hastings acted against him"],
            noteAmber: "Board 2024 asked the language, the reason for persecution and the official papers.",
            pyqExampleId: "3aceceab-0a58-455e-a79f-ffbccf9b46f7",
          },
          {
            cells: ["Indian Bengal Gazette", "Gangadhar Bhattacharya"],
            noteAmber: "Board 2023, MCQ.",
            pyqExampleId: "db054da1-140d-4a1e-b37a-0428bfddaa5f",
          },
          {
            cells: ["Kesari", "Bal Gangadhar Tilak"],
            noteAmber: "Board 2025 asked a matching item with Hickey, Kesari, Ramcharitmanas and Sambad Kaumudi.",
            pyqExampleId: "569c210d-0500-4501-b5a0-2ba08fbf50d8",
          },
          { cells: ["Ramcharitmanas", "Tulsidas"] },
          { cells: ["Sambad Kaumudi", "Rammohun Roy"] },
        ],
      },
      practiceSet: [
        { prompt: "How did Hickey's paper describe itself?", answer: "A commercial paper open to all, but influenced by none" },
        { prompt: "Why did Hastings encourage official newspapers?", answer: "To counter news that harmed the image of the colonial government" },
      ],
      pyqExampleId: "3aceceab-0a58-455e-a79f-ffbccf9b46f7",
      traps: [
        {
          title: "Two Bengal Gazettes treated as one",
          body: "Hickey's was the English weekly of 1780. Gangadhar Bhattacharya's was the first Indian one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxpc-native-opinion",
      name: "Source passage: why newspapers, and a pioneer to recognise",
      intuition:
        "Read the passage and use its own words: what the editor wanted, and what papers were meant to do.",
      definition:
        "- **Krishnaji Trimbuck Ranade** of Poona announced a **Marathi** newspaper (notice in the Bombay Telegraph and Courier, **1849**) to give useful information on local topics, with open discussion, and asked for support.\n" +
        "- **Native Opinion** (**1870**) said native papers and political associations should act like the **Opposition** in the British **House of Commons**: examine policy, suggest improvements and help speed good measures.\n" +
        "- **Lakshminath Bezbaruah** was a leading figure of modern Assamese literature (Burhi Aair Sadhu; the song O Mor Apunar Desh).",
      table: {
        columns: ["Question on the passage", "Point to write"],
        rows: [
          {
            cells: ["Why did Ranade publish?", "Useful information on local topics and free discussion for public welfare"],
            noteAmber: "Board 2023 and 2024 both used this passage.",
            pyqExampleId: "8cd9b14c-d768-4715-bb46-e40e00443914",
          },
          {
            cells: ["Role like the Opposition", "Criticise policy to improve it and push for quick action"],
            pyqExampleId: "14ecc49f-b5ee-4538-bbc3-148ecbcdbf40",
          },
          {
            cells: ["Picture of a senior litterateur", "Lakshminath Bezbaruah"],
            noteAmber: "Board 2023, picture MCQ.",
            pyqExampleId: "ed0a05e6-9ab2-46b0-9a54-a8e129d9c072",
          },
        ],
      },
      practiceSet: [
        { prompt: "In which language did Ranade plan his newspaper?", answer: "Marathi" },
        { prompt: "Name a tale collection by Lakshminath Bezbaruah.", answer: "Burhi Aair Sadhu" },
      ],
      pyqExampleId: "14ecc49f-b5ee-4538-bbc3-148ecbcdbf40",
      traps: [
        {
          title: "Opposition read as fighting the government",
          body: "The passage means careful criticism that improves policy, like a parliamentary opposition.",
        },
      ],
    },
  ],
};
