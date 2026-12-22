import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_SAC_MUSIC_NOTE: SubtopicNote = {
  subtopicName: "Hindustani and Carnatic Music",
  title: "Hindustani and Carnatic Music",
  oneLineDefinition:
    "The forms and basic terms of north and south Indian classical music, the gharanas SSC names, and the singers and music schools it asks about.",
  whyItMatters:
    "Nine questions in the bank, seven of them from the 2024 shifts. Three ask about a form or a basic term, three ask about a gharana and three about a singer or a music school. The first step is always the same: is the name north Indian or south Indian?",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslsacmu-forms",
      name: "Forms and terms: north or south",
      intuition:
        "Indian classical music has two streams: Hindustani in the north and Carnatic in the south. Each form belongs to one stream, so a question asking which one is NOT Carnatic is settled by spotting the single north Indian name.",
      definition:
        "Basic terms both streams share:\n" +
        "- **Raga:** the melodic framework, a set of notes with rules for how to move between them.\n" +
        "- **Tala:** the rhythmic cycle of a fixed number of beats (matras) that repeats through a piece. Teental has 16 beats.\n" +
        "- **Sruti:** the smallest step in pitch the ear can tell apart within a scale.\n" +
        "- **Alap:** the slow opening of a raga, sung without a beat.\n\n" +
        "A Carnatic **kriti** has three parts: **pallavi**, **anupallavi** and **charanam**. A student learns the **varnam** and the **svarajati** on the way to the kriti.\n" +
        "- **Speed move:** in a \"NOT Carnatic\" question, look for Dhrupad, Dhamar, Khayal, Thumri or Tarana. In a \"which is Carnatic\" question, look for Varnam, Kriti, Svarajati or Pallavi.",
      table: {
        columns: ["Form or term", "Stream", "What it is"],
        rows: [
          { cells: ["Dhrupad", "Hindustani", "The oldest surviving vocal form"], pyqExampleId: "4305466c-8341-4ef3-ad09-bab233d24bb2" },
          { cells: ["Dhamar", "Hindustani", "Dhrupad-style songs, often of Holi, set to the 14-beat Dhamar tala"] },
          { cells: ["Khayal", "Hindustani", "The main vocal form sung today"] },
          { cells: ["Thumri", "Hindustani", "Light classical song of love and devotion"] },
          { cells: ["Chaturang", "Hindustani", "A song joining four parts: words, sargam, tarana and tabla syllables"] },
          { cells: ["Varnam", "Carnatic", "A study piece that also opens concerts"] },
          { cells: ["Svarajati", "Carnatic", "A composition learnt between the varnam and the kriti"], pyqExampleId: "e3317792-1818-431e-bc9c-b8c363350dcc" },
          { cells: ["Kriti", "Carnatic", "The main composition: pallavi, anupallavi, charanam"] },
          { cells: ["Tala", "Both", "The repeating cycle of beats"], pyqExampleId: "d968cc5c-4e5a-41d4-826a-24007b571a4a" },
        ],
      },
      pyqExampleId: "e3317792-1818-431e-bc9c-b8c363350dcc",
      selfCheckExample: {
        prompt: "Which of these is a Hindustani form: Varnam, Thumri, Kriti or Svarajati?",
        steps: [
          "Varnam, Kriti and Svarajati are all Carnatic compositions.",
          "Thumri is the light classical song of the north.",
        ],
        answer: "Thumri",
      },
      practiceSet: [
        { prompt: "What are the three parts of a Carnatic kriti?", answer: "Pallavi, anupallavi and charanam" },
        { prompt: "How many beats does Teental have?", answer: "16" },
        { prompt: "What is the slow opening of a raga, sung without a beat, called?", answer: "Alap" },
        { prompt: "Which is the oldest surviving form of Hindustani vocal music?", answer: "Dhrupad" },
        { prompt: "What is the smallest step in pitch within a scale called?", answer: "Sruti" },
      ],
      traps: [
        {
          title: "Raga is melody, tala is rhythm",
          body: "The repeating cycle of beats is the tala. The raga is the set of notes and how they move. A question about time units or beats always wants tala.",
        },
        {
          title: "Pallavi and charanam are Carnatic",
          body: "Pallavi and charanam are parts of a Carnatic kriti. They are not Hindustani forms, so in a NOT Carnatic question they are never the answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsacmu-gharanas",
      name: "Gharanas of Dhrupad and Khayal",
      intuition:
        "A gharana is a family or school that keeps one style of singing alive. SSC asks a gharana's state, its family or the style it is known for.",
      definition:
        "- **Dhrupad** is sung in four styles called **vanis**: Gauhar, Khandar, Dagar and Nauhar.\n" +
        "- Two dhrupad gharanas are from **Bihar**: **Darbhanga** (the Mallick family, known for the Gauhar and Khandar vanis) and **Bettiah** (the Mishra family, from West Champaran).\n" +
        "- The **Dagar** family keeps the Dagar vani.\n" +
        "- **Patiala** gharana, from Punjab, was founded by Ali Baksh and Fateh Ali Khan and made famous by **Bade Ghulam Ali Khan**. It is known for both khayal and thumri.\n" +
        "- **Gwalior** is called the oldest khayal gharana; **Kirana** is the gharana of Abdul Karim Khan and Bhimsen Joshi.",
      table: {
        columns: ["Gharana", "Style", "Remember for"],
        rows: [
          { cells: ["Darbhanga", "Dhrupad", "Bihar; Mallick family; Gauhar and Khandar vanis"], pyqExampleId: "9ef8103f-a54b-4096-baf3-277f7d7edce4" },
          { cells: ["Bettiah", "Dhrupad", "Bihar; Mishra family"], pyqExampleId: "26f11061-cb7a-4b1b-bb8d-aeba45ab837a" },
          { cells: ["Dagar", "Dhrupad", "Keeps the Dagar vani"] },
          { cells: ["Patiala", "Khayal and thumri", "Punjab; Bade Ghulam Ali Khan"], pyqExampleId: "7d68bd79-b479-45ba-8724-f03890415730" },
          { cells: ["Gwalior", "Khayal", "The oldest khayal gharana"] },
          { cells: ["Kirana", "Khayal", "Abdul Karim Khan, Bhimsen Joshi"] },
        ],
      },
      pyqExampleId: "26f11061-cb7a-4b1b-bb8d-aeba45ab837a",
      selfCheckExample: {
        prompt: "Which gharana is known as the oldest gharana of khayal?",
        steps: [
          "Patiala and Kirana are khayal gharanas, but neither is the oldest.",
          "The oldest khayal gharana is Gwalior.",
        ],
        answer: "Gwalior",
      },
      practiceSet: [
        { prompt: "Name the four vanis of Dhrupad.", answer: "Gauhar, Khandar, Dagar and Nauhar" },
        { prompt: "Bhimsen Joshi belonged to which gharana?", answer: "Kirana" },
        { prompt: "Which singer made the Patiala gharana famous?", answer: "Bade Ghulam Ali Khan" },
        { prompt: "Which family carries the Darbhanga gharana of Dhrupad?", answer: "The Mallick family" },
      ],
      traps: [
        {
          title: "Darbhanga and Bettiah are both Bihar",
          body: "Both dhrupad gharanas are named after towns of Bihar. Darbhanga is the Mallick family and Bettiah the Mishra family; do not swap the families.",
        },
        {
          title: "Patiala sings more than one form",
          body: "Patiala gharana is known for khayal and for thumri. A two-statement question naming both is true on both counts.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsacmu-singers",
      name: "Singers and music schools",
      intuition:
        "A singer question gives four names and asks the one from the other stream. A school question asks its city or the year it began. Fix each name to its stream and each school to one city and one year.",
      definition:
        "- **Hindustani** singers: Shubha Mudgal, Bhimsen Joshi, Kishori Amonkar.\n" +
        "- **Carnatic** singers: M S Subbulakshmi, Aruna Sairam, Sudha Ragunathan, S Sowmya.\n" +
        "- **Bhatkhande** music school, **Lucknow**: began in **1926** as the **Marris College of Music**, named after the Governor Sir William Marris. Pandit Vishnu Narayan Bhatkhande helped found it, and it now bears his name.\n" +
        "- **Gandharva Mahavidyalaya**: founded by Vishnu Digambar Paluskar in **Lahore** in **1901**.",
      table: {
        columns: ["Name", "Stream or city", "Remember for"],
        rows: [
          { cells: ["Shubha Mudgal", "Hindustani", "Khayal and thumri singer"], pyqExampleId: "3fcb47f7-00fb-4bac-9c00-08a113c39945" },
          { cells: ["Kishori Amonkar", "Hindustani", "Jaipur-Atrauli gharana singer"] },
          { cells: ["M S Subbulakshmi", "Carnatic", "Bharat Ratna in 1998"] },
          { cells: ["Aruna Sairam", "Carnatic", "Carnatic vocalist"] },
          { cells: ["Sudha Ragunathan", "Carnatic", "Carnatic vocalist"] },
          { cells: ["Bhatkhande music school", "Lucknow", "Began in 1926 as the Marris College"], pyqExampleId: "83820931-408c-4486-be86-548a63572378" },
          { cells: ["Marris College of Music", "Lucknow", "Founded in 1926"], pyqExampleId: "98bb1e43-6109-43b3-970c-dfdd0d95f30a" },
          { cells: ["Gandharva Mahavidyalaya", "Lahore", "Founded by Paluskar in 1901"] },
        ],
      },
      pyqExampleId: "3fcb47f7-00fb-4bac-9c00-08a113c39945",
      selfCheckExample: {
        prompt: "In which city did Vishnu Digambar Paluskar found the Gandharva Mahavidyalaya in 1901?",
        steps: [
          "Paluskar's school is the Gandharva Mahavidyalaya, not the Lucknow college.",
          "He founded it in Lahore.",
        ],
        answer: "Lahore",
      },
      practiceSet: [
        { prompt: "Is M S Subbulakshmi a Hindustani or a Carnatic singer?", answer: "Carnatic" },
        { prompt: "What was the Bhatkhande music school first called?", answer: "The Marris College of Music" },
        { prompt: "In which city is the Bhatkhande music school?", answer: "Lucknow" },
        { prompt: "In which year did M S Subbulakshmi receive the Bharat Ratna?", answer: "1998" },
      ],
      traps: [
        {
          title: "1901 is Paluskar, 1926 is Marris",
          body: "Paluskar's Gandharva Mahavidyalaya opened in Lahore in 1901. The Marris College in Lucknow opened in 1926. Both years can sit in the same options.",
        },
        {
          title: "Three Carnatic names hide one Hindustani",
          body: "Aruna Sairam, Sudha Ragunathan and S Sowmya are Carnatic. When a question asks for a Hindustani singer among them, the one name left after you strike all three is the answer.",
        },
      ],
    },
  ],
};
