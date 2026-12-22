import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_NI_BELONGING_NOTE: SubtopicNote = {
  subtopicName: "The Sense of Collective Belonging",
  title: "The Sense of Collective Belonging",
  oneLineDefinition:
    "People came to feel part of one nation through shared struggles and through culture: the image of Bharat Mata, folklore collected from villages, songs, flags and a proud new telling of history.",
  whyItMatters:
    "3 questions. A 2023 OR and a 2025 OR both asked how the movement to revive Indian folklore helped nationalism grow, and a 2026 MCQ asked who was known as 'Periyar'.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxni-folk-revival",
      name: "Reviving folklore to build national pride",
      intuition:
        "A grandmother's stories and a village singer's songs belong to everyone, not to any ruler. Nationalists went back to these to find an India that foreign rule had not touched, and to make people proud of it.",
      definition:
        "- In **late-nineteenth-century India**, nationalists began **recording folk tales sung by bards** and **toured villages** to gather folk songs and legends.\n" +
        "- They believed these tales gave a **true picture of traditional culture**, which had been **corrupted and damaged by outside forces**.\n" +
        "- Preserving this tradition was essential to **discover one's national identity** and **restore a sense of pride** in one's past.\n" +
        "- In **Bengal**, **Rabindranath Tagore** began collecting **ballads, nursery rhymes and myths**, and led the folk revival.\n" +
        "- In **Madras**, **Natesa Sastri** published a massive **four-volume** collection of Tamil folk tales, **The Folklore of Southern India**. He held that folklore was **national literature**, 'the most trustworthy manifestation of people's real thoughts and characteristics'.",
      formula: {
        label: "Folklore to nationalism",
        latex: "\\text{Collect folk tales} \\rightarrow \\text{True traditional culture} \\rightarrow \\text{National identity and pride}",
      },
      authoredExample: {
        prompt: "Why did nationalists believe that folk tales were worth collecting?",
        steps: [
          "They felt folk tales gave a true picture of traditional Indian culture.",
          "That culture, in their view, had been corrupted and damaged by outside forces.",
          "So preserving folk tradition would help people discover their national identity and feel proud of their past.",
        ],
        answer: "Because folk tales showed the true traditional culture, and saving them would restore national identity and pride.",
      },
      selfCheckExample: {
        prompt: "Name the collection of Tamil folk tales published in Madras, and its compiler.",
        steps: ["It was a massive collection in four volumes.", "It was published by Natesa Sastri."],
        answer: "The Folklore of Southern India, by Natesa Sastri.",
      },
      practiceSet: [
        { prompt: "Who led the folk revival in Bengal?", answer: "Rabindranath Tagore" },
        {
          prompt: "What three kinds of folk material did Tagore collect?",
          answer: "Ballads, nursery rhymes and myths.",
        },
      ],
      pyqExampleId: "53aa4374-b4f7-4d48-82ac-aaae7e89af8e",
      traps: [
        {
          title: "Abanindranath for Rabindranath",
          body: "Rabindranath Tagore collected folk material; Abanindranath Tagore painted the famous Bharat Mata. Write the right Tagore for the right work.",
        },
        {
          title: "Facts with no link to nationalism",
          body: "Naming Tagore and Natesa Sastri is half the answer. End by saying how folklore built national identity and pride in the past.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxni-icons-and-names",
      name: "Icons, flags and names to remember",
      intuition:
        "A nation needs a face people can picture and a flag they can carry. Learn each symbol with the person behind it and what it stood for.",
      definition:
        "- The identity of India came to be **visually linked with Bharat Mata** in the twentieth century. **Bankim Chandra Chattopadhyay** first created the image and wrote **'Vande Mataram'** in the **1870s**; it was later included in his novel **Anandamath** and sung widely in the **Swadeshi** movement.\n" +
        "- **Abanindranath Tagore** painted Bharat Mata as an **ascetic** figure: calm, composed, divine and spiritual.\n" +
        "- **History** was reinterpreted: Indians wrote of the glorious ancient past in art, science, law and trade, followed by decline under colonial rule.\n" +
        "- **A problem:** when the past and images celebrated were Hindu, people of other communities felt left out.\n" +
        "- **Periyar** is the name by which **E.V. Ramaswamy Naicker**, who led the Self-Respect Movement in the Tamil region, came to be known.",
      table: {
        columns: ["Symbol or name", "Who or when", "What it stood for"],
        rows: [
          { cells: ["Swadeshi tricolour (red, green, yellow)", "Swadeshi movement, Bengal", "Eight lotuses for eight provinces; a crescent moon for Hindus and Muslims"] },
          { cells: ["Swaraj flag (red, green, white)", "Designed by Gandhiji by 1921", "A spinning wheel in the centre, for the ideal of self-help"] },
          { cells: ["Bharat Mata", "Bankim Chandra; painted by Abanindranath Tagore", "The nation as a mother figure"] },
          {
            cells: ["Periyar", "E.V. Ramaswamy Naicker", "Leader of the Self-Respect Movement"],
            noteAmber: "Board 2026 asked who was known as Periyar.",
            pyqExampleId: "8584847d-12c9-45f6-afb3-996204e51997",
          },
        ],
      },
      selfCheckExample: {
        prompt: "What did the spinning wheel on Gandhiji's Swaraj flag represent?",
        steps: ["The flag was a red, green and white tricolour.", "The spinning wheel at its centre stood for the Gandhian ideal of self-help."],
        answer: "The Gandhian ideal of self-help.",
      },
      practiceSet: [
        { prompt: "In which novel was 'Vande Mataram' included?", answer: "Anandamath, by Bankim Chandra Chattopadhyay." },
        { prompt: "What did the eight lotuses on the Swadeshi flag represent?", answer: "The eight provinces of British India." },
        {
          prompt: "Why did some people feel left out of the nationalist images and histories?",
          answer: "Because the past glorified and the images celebrated were often drawn from Hindu iconography.",
        },
      ],
      pyqExampleId: "8584847d-12c9-45f6-afb3-996204e51997",
      traps: [
        {
          title: "Periyar mixed with other reformers",
          body: "Periyar is E.V. Ramaswamy Naicker. Jyotiba Phule and Dr B.R. Ambedkar were other leaders against caste, but neither carried this name.",
        },
        {
          title: "The two flags swapped",
          body: "The Swadeshi flag was red, green and yellow with lotuses and a crescent. Gandhiji's Swaraj flag of 1921 was red, green and white with a spinning wheel.",
        },
      ],
    },
  ],
};
