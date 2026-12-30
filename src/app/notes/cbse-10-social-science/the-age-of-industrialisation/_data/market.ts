import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_AI_MARKET_NOTE: SubtopicNote = {
  subtopicName: "Market for Goods",
  title: "Market for Goods",
  oneLineDefinition:
    "Advertisements on cloth labels and calendars created new buyers, using gods, royals and, for Indian makers, the message of Swadeshi.",
  whyItMatters:
    "3 questions, all parts of one board source based question of 2023: how the British marketed goods in India, how advertisements created new consumers and what messages they carried.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxai-advertisements",
      name: "Labels, calendars and the messages they carried",
      intuition:
        "A buyer trusts what he recognises. A familiar god or a king on a label made a foreign cloth feel known and safe.",
      definition:
        "- Advertisements make products appear **desirable and necessary** and create new needs.\n" +
        "- Manchester makers put **labels** on cloth bundles: place of manufacture, company name and a mark of **quality** (MADE IN MANCHESTER).\n" +
        "- By the late nineteenth century firms printed **calendars**. People who could not read saw them daily, in tea shops and poor homes as much as in offices.\n" +
        "- **Gods and goddesses** (Krishna, Saraswati) gave a sense of divine approval; emperors and nawabs stood for royal quality.\n" +
        "- Indian makers spoke of the nation: **buy what Indians produce** (swadeshi).",
      table: {
        columns: ["Tool", "Message it carried"],
        rows: [
          {
            cells: ["Cloth label", "Where it was made, by whom, and that it was good quality"],
            noteAmber: "Board 2023 asked about marketing, new consumers and messages in one source set.",
            pyqExampleId: "c3f2ed99-b617-4505-bd06-d267403a1c37",
          },
          { cells: ["Images of gods", "The product has divine approval and is familiar"] },
          { cells: ["Images of kings and nawabs", "Respect the royal figure, respect the product"] },
          { cells: ["Indian advertisements", "Buy Indian, as a duty to the nation"] },
        ],
      },
      practiceSet: [
        { prompt: "Why were calendars better than newspapers for advertising?", answer: "Even people who could not read saw them, and they hung on walls all year" },
        { prompt: "Which image was most often used for baby products?", answer: "Baby Krishna" },
      ],
      pyqExampleId: "c3f2ed99-b617-4505-bd06-d267403a1c37",
      traps: [
        {
          title: "Advertising said to start in modern times",
          body: "It helped expand markets from the very start of the industrial age.",
        },
      ],
    },
  ],
};
