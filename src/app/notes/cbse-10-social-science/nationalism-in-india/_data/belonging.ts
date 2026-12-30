import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_NI_BELONGING_NOTE: SubtopicNote = {
  subtopicName: "The Sense of Collective Belonging",
  title: "The Sense of Collective Belonging",
  oneLineDefinition:
    "Struggle together, and also songs, folklore, pictures, flags and a new reading of history, helped people of many communities feel they were one nation.",
  whyItMatters:
    "This page has 26 questions, 25 from board papers of 2022 to 2026, many from source passages. The long answers ask how people developed a sense of belonging, and shorter ones ask about Bharat Mata, folklore, flags and history.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxni-belonging-ways",
      name: "How a nation became real in people's minds",
      intuition:
        "A nation feels real when people share struggles and also stories. A common enemy brings them together, and common songs and symbols keep them there.",
      definition:
        "- Nationalism spreads when people believe they belong to one nation and find a unity that binds them.\n" +
        "- **United struggles** against colonial rule helped.\n" +
        "- **Cultural processes:** history and fiction, folklore and songs, popular prints and symbols.\n" +
        "- A nation's identity is often shown by a **figure or image**.\n" +
        "- **Limit:** when the glorified past was Hindu and the images came from Hindu iconography, people of other communities felt left out.",
      formula: {
        label: "A five-mark answer on belonging",
        latex: "\\text{struggle} + \\text{image} + \\text{folklore} + \\text{flags} + \\text{history}",
      },
      authoredExample: {
        prompt: "Why did the efforts to unify people through culture not include everyone?",
        steps: [
          "The past being glorified was often a Hindu past.",
          "Many images were taken from Hindu iconography.",
          "People of other communities therefore felt left out.",
          "So the same symbols that united some groups could distance others.",
        ],
        answer: "Much of the culture used was Hindu, so other communities felt excluded.",
      },
      selfCheckExample: {
        prompt: "What binds people first, according to the chapter's idea of belonging?",
        steps: ["The experience of united struggles partly builds it.", "Cultural processes add to it."],
        answer: "Shared struggle, supported by cultural processes",
      },
      practiceSet: [
        { prompt: "Name two cultural processes that carried nationalism to people.", answer: "Any two of history and fiction, folklore and songs, popular prints and symbols" },
        { prompt: "How is the identity of a nation most often symbolised?", answer: "In a figure or image" },
      ],
      pyqExampleId: "d67ae8da-92d2-49aa-9c6c-0a334ff85e28",
      traps: [
        {
          title: "Only struggles written",
          body: "The question wants the cultural side too: songs, stories, images, flags and history.",
        },
        {
          title: "Unity described as complete",
          body: "Mention that Hindu images and a Hindu past left some communities feeling excluded.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxni-bharat-mata",
      name: "Bharat Mata and Vande Mataram",
      intuition:
        "People could love a mother more easily than a map. So the nation was pictured as a mother, and songs were sung to her.",
      definition:
        "- The image of **Bharat Mata** was first created by **Bankim Chandra Chattopadhyay**.\n" +
        "- In the **1870s** he wrote **Vande Mataram**, a hymn to the motherland; later put in his novel **Anandamath** and sung widely in the Swadeshi movement.\n" +
        "- **Abanindranath Tagore** painted Bharat Mata in **1905** as an ascetic, calm, composed, divine and spiritual figure, giving learning, food and clothing; the mala shows her ascetic nature.\n" +
        "- Devotion to the mother figure came to be seen as proof of nationalism.",
      table: {
        columns: ["Compare", "Bharat Mata", "Germania"],
        rows: [
          {
            cells: ["Nation", "India", "Germany"],
            pyqExampleId: "bfbe6466-03c7-4c02-9dad-d9ea6eaa4c8a",
            noteAmber: "Board 2025 asked how symbols and icons built nationalism.",
          },
          { cells: ["Source of image", "Bankim Chandra's idea; painted by Abanindranath Tagore", "German artists, such as Philip Veit"] },
          { cells: ["Look", "Ascetic, calm and spiritual; also shown with a trishul beside a lion and elephant", "Crown of oak leaves and a sword"] },
        ],
      },
      practiceSet: [
        { prompt: "Which novel contains Vande Mataram?", answer: "Anandamath" },
        { prompt: "What did the lion and elephant beside Bharat Mata stand for in one painting?", answer: "Power and authority" },
        { prompt: "Which movement moved Abanindranath Tagore to paint Bharat Mata?", answer: "The Swadeshi movement" },
      ],
      pyqExampleId: "bfbe6466-03c7-4c02-9dad-d9ea6eaa4c8a",
      traps: [
        {
          title: "Rabindranath given as the painter",
          body: "Abanindranath Tagore painted the famous Bharat Mata. Rabindranath Tagore collected folk songs.",
        },
        {
          title: "Who created the image mixed up",
          body: "Bankim Chandra Chattopadhyay created the image and wrote Vande Mataram; Abanindranath painted it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxni-folklore-flags",
      name: "Folklore and flags",
      intuition:
        "Village tales and a flag held high both tell people: this is ours. One revives the past, the other shows the unity of today.",
      definition:
        "- In the late nineteenth century nationalists recorded **folk tales sung by bards** and toured villages for songs and legends.\n" +
        "- They believed these showed a true traditional culture damaged by outside forces, and would restore pride and identity.",
      table: {
        columns: ["Person or symbol", "Contribution or feature"],
        rows: [
          {
            cells: ["Rabindranath Tagore, Bengal", "Collected ballads, nursery rhymes and myths; led the folk revival"],
            pyqExampleId: "f132b7f2-a3f7-4286-98f3-7b0e7bcb1b71",
            noteAmber: "Board 2025 asked how folklore revival spread nationalism.",
          },
          { cells: ["Natesa Sastri, Madras", "Four volumes of Tamil folk tales, The Folklore of Southern India; called folklore national literature"] },
          { cells: ["Swadeshi flag, Bengal", "Red, green and yellow; eight lotuses for eight provinces and a crescent for Hindus and Muslims"] },
          { cells: ["Swaraj flag, by 1921", "Red, green and white with a spinning wheel for self-help, designed by Gandhiji; carrying it was defiance"] },
        ],
      },
      practiceSet: [
        { prompt: "What did the eight lotuses on the Swadeshi flag stand for?", answer: "Eight provinces of British India" },
        { prompt: "What did the spinning wheel on the Swaraj flag represent?", answer: "The Gandhian ideal of self-help" },
        { prompt: "Which language were Natesa Sastri's folk tales in?", answer: "Tamil" },
      ],
      pyqExampleId: "f132b7f2-a3f7-4286-98f3-7b0e7bcb1b71",
      traps: [
        {
          title: "The two flags mixed",
          body: "The lotus and crescent flag is Swadeshi Bengal. The spinning wheel flag is Gandhiji's Swaraj flag.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxni-history",
      name: "Rewriting history",
      intuition:
        "If others say your people could never rule, you look back and show what your people once did.",
      definition:
        "- The British saw Indians as **backward, primitive** and unable to govern themselves.\n" +
        "- By the end of the nineteenth century many felt history had to be thought about differently.\n" +
        "- Writers recalled a glorious ancient past in art, architecture, science, mathematics, religion, law, philosophy, crafts and trade.\n" +
        "- That age was said to be followed by decline under colonial rule, urging readers to take pride and to struggle.",
      formula: {
        label: "The argument of nationalist histories",
        latex: "\\text{British claim} \\rightarrow \\text{glorious past} \\rightarrow \\text{decline under rule} \\rightarrow \\text{call to struggle}",
      },
      authoredExample: {
        prompt: "What did Tarinicharan Chattopadhyay's history of 1858 say about earlier and present times?",
        steps: [
          "Earlier, foreign travellers marvelled at the courage, truthfulness and modesty of the Arya people.",
          "Later they mostly noticed that these were missing.",
          "Once Hindus had set out on conquest and raised flags abroad.",
          "Now a few soldiers from a small island ruled India.",
        ],
        answer: "A glorious past of courage and conquest had given way to rule by a few soldiers from a small island.",
      },
      selfCheckExample: {
        prompt: "What two feelings did nationalist histories ask readers to have?",
        steps: ["Pride in past achievements.", "A wish to struggle and change their miserable condition."],
        answer: "Pride and the will to struggle",
      },
      practiceSet: [
        { prompt: "Why were Indians called unfit to rule by the British?", answer: "The British saw them as backward and primitive" },
        { prompt: "Name three fields of ancient achievement recalled.", answer: "Any three of art, architecture, science, mathematics, law, philosophy, crafts and trade" },
      ],
      pyqExampleId: "3437341a-329e-46ec-ae39-5aded446fd8b",
      traps: [
        {
          title: "Only glory written",
          body: "Add that the histories showed decline under colonial rule and called for struggle.",
        },
      ],
    },
  ],
};
