import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_ME_CONSERVATION_NOTE: SubtopicNote = {
  subtopicName: "Conservation of Minerals",
  title: "Conservation of Minerals",
  oneLineDefinition:
    "Minerals take millions of years to form and are used up far faster, so they are finite and must be used in a planned way, recycled and replaced by substitutes.",
  whyItMatters:
    "1 question. The 2026 paper asked for two measures to conserve minerals. Give each measure as a separate point with a short reason.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxme-conserve",
      name: "Why and how to conserve minerals",
      intuition:
        "A mineral store is like a savings account that gets almost no interest. Nature adds to it very slowly, but we spend from it fast. The only way to make it last is to spend less and reuse what we already have.",
      definition:
        "**Why conserve:**\n" +
        "- Workable mineral deposits are only about one per cent of the earth's crust.\n" +
        "- Minerals form so slowly that they are replaced far more slowly than we use them. So they are **finite and non-renewable**.\n" +
        "- As mining goes deeper, the cost rises and the quality of the ore falls.\n" +
        "**How to conserve:**\n" +
        "- Use minerals in a planned and sustainable way.\n" +
        "- Develop better technology so that low-grade ores can be used at low cost.\n" +
        "- Recycle metals and use scrap metal.\n" +
        "- Use substitutes in place of scarce minerals.",
      formula: {
        label: "Writing a conservation answer",
        latex: "\\text{one measure} + \\text{one reason or example} = \\text{one point}",
      },
      authoredExample: {
        prompt: "Why do we need to conserve mineral resources? Give two reasons.",
        steps: [
          "Minerals take millions of years to form, and they are replaced far more slowly than we use them, so they are finite and non-renewable.",
          "As we keep mining, ores come from greater depths, so the cost rises and the quality of the ore falls.",
        ],
        answer:
          "Because minerals are finite and non-renewable, and continued mining makes them costlier and poorer in quality.",
      },
      selfCheckExample: {
        prompt: "How does better technology help conserve minerals?",
        steps: [
          "Improved technology lets us use low-grade ores.",
          "These ores can then be used at low cost, so the rich ores last longer.",
        ],
        answer: "It allows low-grade ores to be used at low cost, so rich deposits last longer.",
      },
      practiceSet: [
        { prompt: "About what share of the earth's crust is made of workable mineral deposits?", answer: "About one per cent" },
        { prompt: "Are minerals renewable or non-renewable resources?", answer: "Non-renewable" },
      ],
      pyqExampleId: "a57e5da6-179f-49d6-9d95-41f770ef918b",
      traps: [
        {
          title: "Writing only \"save minerals\"",
          body: "A measure must say how: recycle scrap metal, use substitutes, or use better technology for low-grade ores. A bare \"save minerals\" earns nothing.",
        },
        {
          title: "Calling minerals renewable because they form in nature",
          body: "Minerals do form naturally, but over millions of years. That is far too slow to replace what we use, so they are non-renewable.",
        },
      ],
    },
  ],
};
