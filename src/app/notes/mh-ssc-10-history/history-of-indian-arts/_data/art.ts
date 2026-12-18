import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_IA_ART_NOTE: SubtopicNote = {
  subtopicName: "What is Art",
  title: "What is Art: Visual and Performing Arts, Folk and Classical Traditions",
  oneLineDefinition:
    "Art is the beautiful creation that comes from the urge to share experience, wisdom and emotions; it is visual or performing, and folk or classical.",
  whyItMatters:
    "Three questions: a short note on Art from the 2024 board paper, and from the exercise the same short note and the type of art that painting and sculpting belong to. Learn the definition with its two pairs: visual and performing, folk and classical.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshia-art-and-types",
      name: "What art is and its two types",
      intuition:
        "Everyone wants to share what they have seen and felt. When that wish turns into something beautiful, a painting on a wall or a dance at a festival, we call it art.",
      definition:
        "It is a natural human instinct to want to share one's **experience, wisdom and emotions**. When that instinct results in a **beautiful creation**, it is acknowledged as **Art**.\n\n" +
        "The **crucial factors** at the root of artistic creation are the artist's **power of imagination, sensibility, state of emotion and skills**.\n\n" +
        "**Two types of artistic creation:**\n" +
        "- **Visual Arts**, in Sanskrit **Drik Kala**: painting and sculpting.\n" +
        "- **Performing Arts**, in Sanskrit **Lalit** or **Aangik Kala**: music, dance and theatre.\n\n" +
        "Many examples of **prehistoric rock art** have been discovered at many sites in the world. This proves that visual arts are **as old as the stone-age man**.",
      table: {
        columns: ["Type", "Sanskrit term", "Examples"],
        rows: [
          { cells: ["Visual Arts", "Drik Kala", "Painting, sculpting"], pyqExampleId: "9c901916-2e11-45cc-b597-906af55cfb7b" },
          { cells: ["Performing Arts", "Lalit or Aangik Kala", "Music, dance, theatre"] },
        ],
      },
      pyqExampleId: "2aa907ac-0acd-4de4-a071-6734515053a7",
      selfCheckExample: {
        prompt: "A Kathakali dancer performs on stage. To which type of art does this belong, and what is its Sanskrit name?",
        steps: [
          "Dance is presented by a performer before an audience.",
          "Such arts are performing arts.",
          "The Sanskrit term for performing arts is Lalit or Aangik Kala.",
        ],
        answer: "Performing arts, called Lalit or Aangik Kala.",
      },
      practiceSet: [
        { prompt: "What is the Sanskrit term for visual arts?", answer: "Drik Kala" },
        { prompt: "Name the four crucial factors at the root of artistic creation.", answer: "The artist's power of imagination, sensibility, state of emotion and skills" },
        { prompt: "What does prehistoric rock art prove about visual arts?", answer: "That visual arts are as old as the stone-age man" },
      ],
      traps: [
        {
          title: "Types and traditions are different pairs",
          body: "The two **types** of art are **visual and performing**. The two **traditions** are **folk and classical**. Painting and sculpting are visual arts; do not answer folk art or classical art for them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshia-folk-classical",
      name: "Folk and classical art, and art style",
      intuition:
        "A village song at harvest time is sung by everyone without lessons; a raga in a concert needs years of training. That is the difference between folk and classical art.",
      definition:
        "There are **two distinct traditions** of art.\n" +
        "- **Folk Art** has continued from **prehistoric times**. It is a natural part of people's way of living, so its expression is **spontaneous**. It is created by the **collective participation** of the members of a social group.\n" +
        "- **Classical Art** is expressed within an **established frame of consistent rules**. It needs **prolonged training** to master.\n\n" +
        "**Style in art:** an artist's own method of working is his **style**. When a style is adopted by many artists over a long period, it may become a tradition and get established as an **art style**. Art styles are characteristic of a certain **period and region**, so they are **helpful in studying art history**.",
      table: {
        columns: ["Point", "Folk art", "Classical art"],
        rows: [
          { cells: ["Expression", "Spontaneous, part of everyday life", "Within an established frame of consistent rules"] },
          { cells: ["Created by", "Collective participation of a social group", "Artists after prolonged training"] },
        ],
      },
      pyqExampleId: "3bcdb83c-3145-4344-af1a-67ff877faa38",
      selfCheckExample: {
        prompt: "Why are art styles helpful in studying art history?",
        steps: [
          "A style adopted by many artists over a long time becomes an art style.",
          "Each art style is characteristic of a certain period and region.",
          "So an art style tells the historian when and where a work belongs.",
        ],
        answer: "Because each art style is characteristic of a certain period and region.",
      },
      practiceSet: [
        { prompt: "Why is the expression of folk art spontaneous?", answer: "It is a natural part of people's way of living" },
        { prompt: "What does it take to master a classical art form?", answer: "Prolonged training" },
        { prompt: "What is an artist's own method of working called?", answer: "The style of the artist" },
      ],
      traps: [
        {
          title: "Folk art is collective, classical art follows rules",
          body: "Writing only 'folk art is old' is not enough. Folk art is **spontaneous** and made by the **collective participation** of a group; classical art follows **consistent rules** and needs **prolonged training**.",
        },
      ],
    },
  ],
};
