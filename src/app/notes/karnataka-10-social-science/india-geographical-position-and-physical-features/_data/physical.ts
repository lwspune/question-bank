import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_GP_PHYSICAL_NOTE: SubtopicNote = {
  subtopicName: "Physical Divisions",
  title: "Physical Divisions of India and Its Peaks",
  oneLineDefinition:
    "India's land falls into the northern mountains, the northern great plains, the peninsular plateau, and the coastal plains and islands, each with its own landforms and peaks.",
  whyItMatters:
    "1 question, a one-mark MCQ in 2024 on the highest peak in South India.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxgp-peaks",
      name: "The highest peaks and where they are",
      intuition:
        "A peak question gives four names that sound alike. Sort them by range first: Himalayan peaks are in the north, the Western Ghats peaks are in the south-west, and the Eastern Ghats peaks are lower and in the east.",
      definition:
        "- **Mount Everest** in the Himalayas, in Nepal, is the highest peak in the world (8,848 m).\n" +
        "- **Godwin Austen (K2)**, in the Karakoram, is the highest peak in India (8,611 m).\n" +
        "- **Anaimudi**, in the **Anaimalai hills** of **Kerala**, is the **highest peak in South India** (2,695 m).\n" +
        "- **Doddabetta**, in the **Nilgiri hills** of Tamil Nadu, is the highest peak of the Nilgiris (2,637 m).\n" +
        "- **Mahendragiri** (Odisha) and **Armakonda** (Andhra Pradesh) are peaks of the **Eastern Ghats**, much lower than Anaimudi.",
      table: {
        columns: ["Peak", "Range and place", "Remember it as"],
        rows: [
          { cells: ["Mount Everest", "Himalayas, Nepal", "Highest in the world, 8,848 m"] },
          { cells: ["Godwin Austen (K2)", "Karakoram", "Highest in India, 8,611 m"] },
          {
            cells: ["Anaimudi", "Anaimalai hills, Kerala", "Highest in South India, 2,695 m"],
            noteAmber: "Board 2024 asked the highest peak in South India as an MCQ. The answer is Anaimudi.",
            pyqExampleId: "a3c4e1e1-15fe-407d-b32a-048bc1bf6cb0",
          },
          { cells: ["Doddabetta", "Nilgiri hills, Tamil Nadu", "Highest in the Nilgiris, 2,637 m"] },
          { cells: ["Mahendragiri", "Eastern Ghats, Odisha", "A peak of the Eastern Ghats"] },
          { cells: ["Armakonda", "Eastern Ghats, Andhra Pradesh", "A peak of the Eastern Ghats"] },
        ],
        caption: "Sort a peak by its range before you choose: Himalayas, Western Ghats or Eastern Ghats.",
      },
      practiceSet: [
        { prompt: "Which is the highest peak in India?", answer: "Godwin Austen (K2)" },
        { prompt: "In which hills is Doddabetta?", answer: "The Nilgiri hills" },
        { prompt: "To which range do Mahendragiri and Armakonda belong?", answer: "The Eastern Ghats" },
      ],
      selfCheckExample: {
        prompt: "Which is higher, Doddabetta (2,637 m) or a peak of the Eastern Ghats such as Mahendragiri?",
        steps: [
          "Doddabetta is in the Nilgiris, where the Western and Eastern Ghats meet, and rises to 2,637 m.",
          "The Eastern Ghats are lower and broken hills, so their peaks are much lower.",
        ],
        answer: "Doddabetta",
      },
      pyqExampleId: "a3c4e1e1-15fe-407d-b32a-048bc1bf6cb0",
      traps: [
        {
          title: "Choosing Gourishankar for South India",
          body: "Gourishankar is a Himalayan peak in Nepal. It is nowhere near South India.",
        },
        {
          title: "Choosing an Eastern Ghats peak",
          body: "Mahendragiri and Armakonda are in the Eastern Ghats, which are lower. The highest peak of South India is Anaimudi, in the Western Ghats region of Kerala.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxgp-divisions",
      name: "The physical divisions of India",
      intuition:
        "Travel from north to south and the land changes: high young mountains, then flat river plains, then an old plateau, then narrow coasts with islands out at sea.",
      definition:
        "- **Northern Mountains:** the **Himalayas**, young fold mountains in three parallel ranges: the **Himadri** (Greater Himalayas), the **Himachal** (Lesser Himalayas) and the **Shiwaliks** (outer hills).\n" +
        "- **Northern Great Plains:** flat plains built by the **Indus, Ganga and Brahmaputra** and their tributaries, from fertile **alluvial soil**.\n" +
        "- **Peninsular Plateau:** the oldest part of India, made of old hard rocks. Its edges are the **Western Ghats** and the **Eastern Ghats**; the Western Ghats are higher and continuous, the Eastern Ghats lower and broken.\n" +
        "- **Coastal Plains:** the **western coast** (Konkan, the Karnataka coast and Malabar) is narrow; the **eastern coast** (Northern Circars and Coromandel) is wider.\n" +
        "- **Islands:** **Lakshadweep** in the Arabian Sea and the **Andaman and Nicobar Islands** in the Bay of Bengal.",
      formula: {
        label: "North to south",
        latex: "\\text{Mountains} \\rightarrow \\text{Plains} \\rightarrow \\text{Plateau} \\rightarrow \\text{Coasts and islands}",
      },
      authoredExample: {
        prompt: "Name the three parallel ranges of the Himalayas, from north to south.",
        steps: [
          "The northernmost and highest range is the Himadri, the Greater Himalayas.",
          "South of it is the Himachal, the Lesser Himalayas.",
          "The outermost and lowest range is the Shiwaliks.",
        ],
        answer: "Himadri, Himachal and Shiwaliks",
      },
      selfCheckExample: {
        prompt: "How are the Western Ghats different from the Eastern Ghats?",
        steps: ["The Western Ghats are higher and run without a break along the west coast.", "The Eastern Ghats are lower and broken by rivers flowing to the Bay of Bengal."],
        answer: "The Western Ghats are higher and continuous; the Eastern Ghats are lower and broken",
      },
      practiceSet: [
        { prompt: "Which rivers built the Northern Great Plains?", answer: "The Indus, the Ganga and the Brahmaputra, with their tributaries" },
        { prompt: "Which island group of India lies in the Arabian Sea?", answer: "Lakshadweep" },
        { prompt: "Which is the oldest landmass of India?", answer: "The Peninsular Plateau" },
      ],
      traps: [
        {
          title: "Calling the Himalayas old mountains",
          body: "The Himalayas are young fold mountains. The Peninsular Plateau is the old part of India.",
        },
        {
          title: "Placing the Andaman Islands in the Arabian Sea",
          body: "The Andaman and Nicobar Islands are in the Bay of Bengal. Lakshadweep is the group in the Arabian Sea.",
        },
      ],
    },
  ],
};
