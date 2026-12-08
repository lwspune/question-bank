import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_PS_SYMBOLS_NOTE: SubtopicNote = {
  subtopicName: "Constitution and National Symbols",
  title: "Constitution and National Symbols",
  oneLineDefinition:
    "India's Constitution was made by the Constituent Assembly and came into force on 26 January 1950; the national flag, emblem and other symbols each carry a set meaning.",
  whyItMatters:
    "Six questions are here: one EASY, two MODERATE and three HARD. The three HARD ones are about the Constitution's story: who first proposed it, the President during the 1975 Emergency, and which language is not in the Eighth Schedule. The other three ask what a colour, the Ashoka Chakra and the national emblem stand for.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6pssy-constitution",
      name: "The Constitution's story",
      intuition:
        "Learn the Constitution as a short timeline of names and dates: who proposed it, who led the Assembly and the drafting, when it was adopted and when it began.",
      definition:
        "- **M N Roy** first proposed a Constituent Assembly for India, in **1934**.\n" +
        "- The Constituent Assembly first met on **9 December 1946**. **Dr Rajendra Prasad** was its President.\n" +
        "- **Dr B R Ambedkar** chaired the Drafting Committee.\n" +
        "- Adopted on **26 November 1949** (Constitution Day); in force from **26 January 1950** (Republic Day).\n" +
        "- The **Eighth Schedule** lists **22 languages**. Bodo, Dogri, Maithili and Santhali were the last four added, in 2003.\n" +
        "- The national **Emergency** of **June 1975** was declared by President **Fakhruddin Ali Ahmed**, with **Indira Gandhi** as Prime Minister.",
      table: {
        columns: ["Event", "Date"],
        rows: [
          { cells: ["Idea of a Constituent Assembly (M N Roy)", "1934"] },
          { cells: ["First meeting of the Constituent Assembly", "9 December 1946"] },
          { cells: ["Constitution adopted", "26 November 1949"] },
          { cells: ["Constitution comes into force", "26 January 1950"] },
          { cells: ["National Emergency declared", "June 1975"] },
          { cells: ["Bodo, Dogri, Maithili, Santhali added", "2003"] },
        ],
      },
      selfCheckExample: {
        prompt: "Who was the President of the Constituent Assembly?",
        steps: ["He later became India's first President."],
        answer: "Dr Rajendra Prasad",
      },
      practiceSet: [
        { prompt: "On which date did the Constitution come into force?", answer: "26 January 1950" },
        { prompt: "Who chaired the Drafting Committee?", answer: "Dr B R Ambedkar" },
        { prompt: "How many languages are in the Eighth Schedule?", answer: "22" },
        { prompt: "Who was the Prime Minister during the 1975 Emergency?", answer: "Indira Gandhi" },
      ],
      pyqExampleId: "d9d1ea60-f2ff-4dfb-b3d5-ef0b00099ed8",
      traps: [
        {
          title: "Two posts, one person",
          body: "Dr Rajendra Prasad was President of the Constituent Assembly and then India's first President. Keep the two roles apart from the Drafting Committee's chairman.",
        },
        {
          title: "Adopted and came into force are two dates",
          body: "26 November 1949 is when it was adopted; 26 January 1950 is when it began. Republic Day marks the second.",
        },
        {
          title: "Official language and scheduled language",
          body: "Hindi and English are the official languages of the Union. The Eighth Schedule is a separate, longer list of 22 languages.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6pssy-symbols",
      name: "The flag, the emblem and other symbols",
      intuition:
        "Each colour of the flag and each part of the emblem has a meaning. Learn the flag top to bottom, then the wheel, then the lions.",
      definition:
        "- The flag: **saffron** (courage and sacrifice) on top, **white** (peace and truth) in the middle, **green** (faith, growth and the land's fertility) below.\n" +
        "- In the centre is the navy-blue **Ashoka Chakra**, with **24 spokes**. It is also called the **Dharma Chakra**, the wheel of law.\n" +
        "- The **national emblem** comes from the **Lion Capital of Ashoka** at Sarnath. Its lions stand for **power, courage, pride and confidence**.\n" +
        "- Below the emblem is the motto **Satyameva Jayate** (truth alone triumphs).",
      table: {
        columns: ["National symbol", "What it is"],
        rows: [
          { cells: ["Animal", "tiger"] },
          { cells: ["Bird", "peacock"] },
          { cells: ["Flower", "lotus"] },
          { cells: ["Tree", "banyan"] },
          { cells: ["Anthem", "Jana Gana Mana, by Rabindranath Tagore"] },
          { cells: ["Song", "Vande Mataram, by Bankim Chandra Chatterjee"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is India's national bird?",
        steps: ["Read the table."],
        answer: "The peacock",
      },
      practiceSet: [
        { prompt: "How many spokes does the Ashoka Chakra have?", answer: "24" },
        { prompt: "What is the motto written below the national emblem?", answer: "Satyameva Jayate" },
        { prompt: "What does the saffron band of the flag stand for?", answer: "Courage and sacrifice" },
        { prompt: "Who wrote the national anthem?", answer: "Rabindranath Tagore" },
      ],
      pyqExampleId: "f6e95ede-425a-4833-8ef7-f9dfb795223a",
      traps: [
        {
          title: "Anthem and song",
          body: "The anthem is Jana Gana Mana; the national song is Vande Mataram. They have different writers.",
        },
        {
          title: "Four lions, three seen",
          body: "The Lion Capital has four lions back to back, but only three can be seen from the front.",
        },
      ],
    },
  ],
};
