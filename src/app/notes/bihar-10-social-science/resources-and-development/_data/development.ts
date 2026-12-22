import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_RD_DEVELOPMENT_NOTE: SubtopicNote = {
  subtopicName: "Development of Resources",
  title: "Development of Resources",
  oneLineDefinition:
    "Using resources without thought has caused shortages, a gap between rich and poor and ecological crises, so resources must be conserved and developed in a sustainable way.",
  whyItMatters:
    "1 question. The 2024 paper asked for a short note on the use of resource conservation. Give the problem, the ways to conserve and why it matters for the future, with Gandhiji's line.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxrd-conserve-resources",
      name: "Sustainable development and resource conservation",
      intuition:
        "Resources are like a family's stored grain. If a few people take too much now, the rest go hungry and the next year's seed is gone. Conservation means taking what we need, wasting nothing, and leaving enough for those who come after us.",
      definition:
        "**Problems from careless use of resources:**\n" +
        "- Resources run out to satisfy the greed of a few people.\n" +
        "- Resources pile up in a few hands, which splits society into haves and have-nots.\n" +
        "- Global ecological crises: global warming, ozone layer depletion, pollution and land degradation.\n" +
        "**Sustainable development:** development that does not damage the environment, and present development that does not compromise the needs of future generations.\n" +
        "**Milestones of resource conservation:**\n" +
        "- Gandhiji: \"There is enough for everybody's need and not for anybody's greed.\" He wanted production by the masses, not mass production.\n" +
        "- Club of Rome (1968) first argued for conservation in a systematic way; Schumacher's book Small is Beautiful (1974) restated Gandhian ideas.\n" +
        "- The Brundtland Commission Report (1987) brought in the idea of sustainable development; it was published as Our Common Future.",
      formula: {
        label: "Writing a short note on conservation",
        latex: "\\text{problem of overuse} + \\text{ways to conserve} + \\text{benefit for the future}",
      },
      authoredExample: {
        prompt: "What is sustainable development?",
        steps: [
          "It is development that takes place without damaging the environment.",
          "Development in the present should not compromise the needs of future generations.",
        ],
        answer:
          "Development that does not harm the environment and does not take away what future generations will need.",
      },
      selfCheckExample: {
        prompt: "Name three problems caused by the indiscriminate use of resources.",
        steps: [
          "Depletion of resources to satisfy the greed of a few.",
          "Accumulation of resources in a few hands, dividing society into rich and poor.",
          "Global ecological crises such as global warming and ozone layer depletion.",
        ],
        answer: "Depletion, unequal sharing (haves and have-nots) and ecological crises like global warming.",
      },
      practiceSet: [
        { prompt: "Who wrote the book Small is Beautiful?", answer: "Schumacher" },
        { prompt: "Which report introduced the idea of sustainable development?", answer: "The Brundtland Commission Report, 1987" },
        { prompt: "What did Gandhiji want in place of mass production?", answer: "Production by the masses" },
      ],
      pyqExampleId: "8e96aee3-6dae-4928-b18b-8b37d5f4a797",
      traps: [
        {
          title: "Conservation means not using resources",
          body: "Conservation is careful, planned use with less waste and more recycling. It is not a ban on use.",
        },
        {
          title: "Quoting Gandhiji wrongly",
          body: "The line is \"enough for everybody's need and not for anybody's greed\". Need is met; greed is not.",
        },
      ],
    },
  ],
};
