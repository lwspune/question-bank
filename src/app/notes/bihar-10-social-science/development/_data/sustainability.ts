import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_DV_SUSTAINABILITY_NOTE: SubtopicNote = {
  subtopicName: "Sustainability of Development",
  title: "Sustainability of Development",
  oneLineDefinition:
    "Development is sustainable when it meets today's needs without using up the resources and spoiling the environment that future generations will need.",
  whyItMatters:
    "1 question. The 2024 paper asked why sustainable development is necessary. Define it, then give the reasons with an example such as groundwater.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxdv-sustainable",
      name: "Why development must be sustainable",
      intuition:
        "Think of a well shared by a village. If everyone draws more water than the rain puts back, the well is full today and dry for their children. Sustainable development means drawing no faster than nature refills.",
      definition:
        "- **Sustainable development:** development that meets present needs without harming the ability of future generations to meet theirs.\n" +
        "- Since the second half of the twentieth century, scientists have warned that the present type and level of development are not sustainable.\n" +
        "- \"We have not inherited the world from our forefathers; we have borrowed it from our children.\"\n" +
        "**Why it is necessary:**\n" +
        "- Many resources are limited. Renewable ones such as groundwater are used faster than nature refills them; non-renewable ones such as crude oil and minerals will run out.\n" +
        "- Over-use and pollution damage the environment, and the damage crosses state and national borders.\n" +
        "- Development must go on, so it must be planned to leave enough for the future.",
      formula: {
        label: "Sustainable use of a renewable resource",
        latex: "\\text{rate of use} \\leq \\text{rate of replenishment}",
      },
      authoredExample: {
        prompt: "Using the example of groundwater, show why present development may not be sustainable.",
        steps: [
          "Groundwater is a renewable resource, refilled by rain.",
          "In many parts of India it is drawn faster than rain refills it, so water levels are falling.",
          "Overuse is found in prosperous farm regions such as Punjab and western Uttar Pradesh.",
          "If this goes on, future generations will not have enough water.",
        ],
        answer:
          "Groundwater is being used faster than it is replenished, so the present pattern of use cannot last for future generations.",
      },
      selfCheckExample: {
        prompt: "Why is crude oil a bigger worry for the future than groundwater?",
        steps: [
          "Groundwater is renewable: it can be refilled if we use it carefully.",
          "Crude oil is non-renewable: once used, it is gone for ever.",
        ],
        answer: "Because crude oil is non-renewable and will be exhausted, while groundwater can be replenished.",
      },
      practiceSet: [
        { prompt: "Is groundwater a renewable or a non-renewable resource?", answer: "Renewable, but it can be overused" },
        { prompt: "Name two regions of India where groundwater is overused.", answer: "Punjab and western Uttar Pradesh" },
      ],
      pyqExampleId: "8d510cfb-7590-47da-9c8b-4a8369040fcc",
      traps: [
        {
          title: "Renewable means it can never run short",
          body: "A renewable resource such as groundwater is overused when we draw it faster than nature puts it back. Renewable resources need care too.",
        },
        {
          title: "Sustainable means stopping development",
          body: "Sustainable development keeps development going. It only asks that we do not use up what future generations will need.",
        },
      ],
    },
  ],
};
