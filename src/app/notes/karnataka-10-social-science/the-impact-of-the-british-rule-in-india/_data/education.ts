import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_IB_EDUCATION_NOTE: SubtopicNote = {
  subtopicName: "Modern Education",
  title: "English Education and Its Effects on India",
  oneLineDefinition:
    "The British brought in English education to train clerks for their offices, but it also spread modern ideas that woke Indians up to reform and freedom.",
  whyItMatters:
    "2 questions, both asking the same thing: the impact of British education in India, as a 4-mark answer in 2024 and a 3-mark answer in 2026. Learn the effects as a list of points.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxib-english-education",
      name: "Effects of English education",
      intuition:
        "The British wanted Indians who could read English and copy files. But a person who can read English can also read about liberty, equality and revolutions in other lands. The education meant to make clerks also made leaders.",
      definition:
        "- **Why it began:** the British needed English-knowing Indians to work as clerks in their offices. **Macaulay's Minute of 1835** pushed for English education.\n" +
        "- **Wood's Despatch of 1854** planned education from primary school to university, and universities opened at **Calcutta, Bombay and Madras in 1857**.\n" +
        "Effects to write as points:\n" +
        "- Modern, **rational and scientific** thinking spread.\n" +
        "- Western ideas of **liberty, equality, democracy and nationalism** reached Indians and led to a **national awakening**.\n" +
        "- **English became a common language** for educated Indians from every region.\n" +
        "- **Social and religious reform movements** grew against evils like untouchability and child marriage.\n" +
        "- **Newspapers, journals and modern literature** developed.\n" +
        "- An **educated middle class** rose and led the freedom movement.\n" +
        "- On the other side, it produced clerks for British offices and made some Indians look down on their own traditions.",
      formula: {
        label: "From English schools to national awakening",
        latex: "\\text{English education} \\rightarrow \\text{Modern ideas} \\rightarrow \\text{Reform and national awakening}",
      },
      authoredExample: {
        prompt: "How did English education help the Indian freedom movement?",
        steps: [
          "Indians read about liberty, equality and democracy in English books.",
          "They learnt about freedom struggles in other countries.",
          "English gave leaders from different regions a common language to work together.",
          "An educated middle class formed, and many of its members led the national movement.",
        ],
        answer: "It spread ideas of freedom, gave a common language and created the educated leaders of the national movement",
      },
      selfCheckExample: {
        prompt: "Give one harmful effect of English education in India.",
        steps: [
          "Its first aim was to train Indians to work in British offices.",
          "Some educated Indians began to look down on their own culture.",
        ],
        answer: "It made some Indians look down upon their own traditions (and trained clerks for British rule)",
      },
      practiceSet: [
        { prompt: "Whose Minute pushed for English education in India?", answer: "Thomas Babington Macaulay's" },
        { prompt: "Name the three cities where the first universities opened in India.", answer: "Calcutta, Bombay and Madras" },
        { prompt: "Name two social evils that reform movements fought against.", answer: "Untouchability and child marriage" },
      ],
      pyqExampleId: "1ef4b74a-f884-4d8a-8684-adc80785947b",
      traps: [
        {
          title: "Writing only good effects",
          body: "One point on the drawback (clerks for British offices, contempt for Indian traditions) shows a balanced answer and earns credit.",
        },
        {
          title: "Fewer points than marks",
          body: "A 4-mark answer needs at least four separate effects. Joining them in one long sentence makes them hard to count.",
        },
        {
          title: "Mixing up the year of Wood's Despatch",
          body: "Macaulay's Minute came first, in 1835. Wood's Despatch followed in 1854, and the three universities opened in 1857.",
        },
      ],
    },
  ],
};
