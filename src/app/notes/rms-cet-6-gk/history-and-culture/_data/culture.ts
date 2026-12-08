import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_HC_CULTURE_NOTE: SubtopicNote = {
  subtopicName: "Religions, Festivals and Tribes",
  title: "Religions, Festivals and Tribes",
  oneLineDefinition:
    "Each religion has a founder and a holy book, each festival and classical dance belongs to a state, and each big tribe lives mainly in one region.",
  whyItMatters:
    "Ten questions are here: five EASY, three MODERATE and two HARD. Six are about religions, festivals and dance (a founder, a holy book, the religion of a festival, the state of two festivals and of a dance) and four about tribes and village life (the largest tribe, where two tribes live, and farm work).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6hccu-festivals",
      name: "Religions, festivals and dances",
      intuition:
        "Learn religions as founder plus book, and festivals and dances as name plus state. Harvest festivals fall in the same season everywhere but have a different name in each state.",
      definition:
        "- **Buddhism**: Gautama Buddha; holy books the **Tripitakas** (three baskets).\n" +
        "- **Jainism**: Mahavira, the 24th tirthankara. **Sikhism**: Guru Nanak; holy book the **Guru Granth Sahib**.\n" +
        "- Harvest festivals: **Pongal** (Tamil Nadu), **Onam** (Kerala), **Bihu** (Assam), **Baisakhi** (Punjab).\n" +
        "- Other Tamil festivals: **Thaipusam**, a Hindu festival for Lord Murugan; **Aadi Perukku**, thanking rivers in the month of Aadi.",
      table: {
        columns: ["Classical dance", "State"],
        rows: [
          { cells: ["Bharatanatyam", "Tamil Nadu"] },
          { cells: ["Kuchipudi", "Andhra Pradesh"] },
          { cells: ["Kathakali", "Kerala"] },
          { cells: ["Mohiniyattam", "Kerala"] },
          { cells: ["Odissi", "Odisha"] },
          { cells: ["Kathak", "Uttar Pradesh (north India)"] },
          { cells: ["Manipuri", "Manipur"] },
          { cells: ["Sattriya", "Assam"] },
        ],
      },
      selfCheckExample: {
        prompt: "Odissi is the classical dance of which state?",
        steps: ["The name gives the state."],
        answer: "Odisha",
      },
      practiceSet: [
        { prompt: "Onam is the harvest festival of which state?", answer: "Kerala" },
        { prompt: "Bihu is celebrated in which state?", answer: "Assam" },
        { prompt: "What is the holy book of the Sikhs?", answer: "The Guru Granth Sahib" },
        { prompt: "Kathakali comes from which state?", answer: "Kerala" },
      ],
      pyqExampleId: "548beba9-f4f9-49d7-a805-9bc9387b29b2",
      traps: [
        {
          title: "Southern states in the options",
          body: "Options for a dance or festival are usually neighbouring states. Kerala has two classical dances; Tamil Nadu and Andhra Pradesh have one each.",
        },
        {
          title: "Harvest festivals look alike",
          body: "Pongal, Onam, Bihu and Baisakhi all mark the harvest. Tie each name to its own state.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6hccu-tribes",
      name: "Tribes and village life",
      intuition:
        "Learn each big tribe with the state it mostly lives in. The largest two, Bhils and Gonds, live across central and western India.",
      definition:
        "- The **Bhils** are India's **largest** tribe (Census 2011); the **Gonds** are second.\n" +
        "- A farmer's work, in order: **tilling** (ploughing), **sowing**, watering, weeding, **harvesting** (cutting the crop) and **threshing** (separating the grain).\n" +
        "- Making jam, chips or packed foods is **food processing**, an industry done in factories.",
      table: {
        columns: ["Tribe", "Mainly lives in"],
        rows: [
          { cells: ["Bhils", "Madhya Pradesh, Rajasthan, Gujarat, Maharashtra"] },
          { cells: ["Gonds", "Madhya Pradesh, Chhattisgarh"] },
          { cells: ["Santhals", "Jharkhand, West Bengal, Odisha"] },
          { cells: ["Mundas", "Jharkhand"] },
          { cells: ["Sahariya", "Madhya Pradesh, Rajasthan"] },
          { cells: ["Todas", "the Nilgiri hills, Tamil Nadu"] },
          { cells: ["Khasis", "Meghalaya"] },
          { cells: ["Jarawas", "the Andaman Islands"] },
        ],
      },
      selfCheckExample: {
        prompt: "On which islands do the Jarawas live?",
        steps: ["Read the table."],
        answer: "The Andaman Islands",
      },
      practiceSet: [
        { prompt: "In which hills do the Todas live?", answer: "The Nilgiri hills" },
        { prompt: "In which state do most Khasis live?", answer: "Meghalaya" },
        { prompt: "Which is India's second largest tribe?", answer: "The Gonds" },
        { prompt: "What is separating grain from the harvested crop called?", answer: "Threshing" },
      ],
      pyqExampleId: "f2b5fb5e-7374-4bbf-a6ff-19b402dd3461",
      traps: [
        {
          title: "A tribe across several states",
          body: "Many tribes live in more than one state. When the options name several of them, choose the state where most of the tribe lives.",
        },
        {
          title: "Harvesting and threshing",
          body: "Harvesting is cutting the ripe crop; threshing comes after, separating the grain from the stalks.",
        },
      ],
    },
  ],
};
