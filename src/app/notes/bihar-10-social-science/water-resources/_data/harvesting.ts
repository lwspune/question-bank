import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_WR_HARVESTING_NOTE: SubtopicNote = {
  subtopicName: "Rainwater Harvesting",
  title: "Rainwater Harvesting and Saving Groundwater",
  oneLineDefinition:
    "Rainwater harvesting catches rain where it falls, on roofs, fields and hill streams, and stores it or sends it into the ground, so that the groundwater level stops falling.",
  whyItMatters:
    "1 question so far: a 2024 MCQ asking which scheme helps stop the fall of the groundwater level, with rainwater harvesting, watershed management and drip irrigation all correct. Learn the traditional systems with their regions too.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxwr-recharge",
      name: "Ways to stop the groundwater level from falling",
      intuition:
        "Groundwater is like a savings account. Tube-wells keep withdrawing from it. To keep it from emptying, we must both spend less and deposit more: save water in the field, and send rain back into the ground.",
      definition:
        "- **Rainwater harvesting** stores rain or lets it soak into the ground, which **recharges groundwater**.\n" +
        "- **Watershed management** keeps the rain that falls on an area within that area, through bunds, ponds and tree planting, so more of it seeps in.\n" +
        "- **Drip irrigation** gives water drop by drop at the roots, so far **less water** is drawn out for farming.\n" +
        "- Together these both **add** water to the ground and **save** water, so all of them help.\n" +
        "- **Tamil Nadu** is the **first state** to make **rooftop rainwater harvesting compulsory** for all houses, with legal provisions to punish defaulters.",
      table: {
        columns: ["Method", "How it helps groundwater"],
        rows: [
          { cells: ["Rainwater harvesting", "Stores rain or sends it into the ground to recharge it"], noteAmber: "Board 2024 asked which scheme stops the fall in groundwater: all three listed.", pyqExampleId: "7a7ec4c8-f02b-459b-aa24-f37eb8efb110" },
          { cells: ["Watershed management", "Holds rain within the area so it seeps in"] },
          { cells: ["Drip irrigation", "Uses much less water, so less is pumped out"] },
          { cells: ["Rooftop harvesting", "Collects roof rain through a pipe into a tank or well"] },
        ],
        caption: "When every option is a water-saving method, the answer is \"all of these\".",
      },
      selfCheckExample: {
        prompt: "Which was the first state in India to make rooftop rainwater harvesting compulsory for all houses?",
        steps: [
          "Recall the state that made a law for it, with penalties for those who do not build one.",
          "That state is Tamil Nadu.",
        ],
        answer: "Tamil Nadu",
      },
      practiceSet: [
        { prompt: "How does drip irrigation help to save groundwater?", answer: "It gives water drop by drop at the roots, so less water is pumped out" },
        { prompt: "What does rainwater harvesting do to the groundwater level?", answer: "It recharges it and helps it rise" },
      ],
      pyqExampleId: "7a7ec4c8-f02b-459b-aa24-f37eb8efb110",
      traps: [
        {
          title: "Choosing only one method",
          body: "Rainwater harvesting, watershed management and drip irrigation all help groundwater. If all are listed, the answer is all of these.",
        },
        {
          title: "Drip irrigation adds water",
          body: "Drip irrigation does not add water to the ground. It helps by saving water, so less is drawn out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxwr-old-systems",
      name: "Traditional water harvesting systems",
      intuition:
        "Long before pipes and pumps, people in every region knew their rain and their soil, and built their own ways to catch water: channels on hills, tanks under houses in the desert, and bamboo pipes in the wet north-east.",
      definition:
        "- **Western Himalayas:** diversion channels called **guls or kuls** carry water for farming.\n" +
        "- **Rajasthan:** **rooftop rainwater harvesting** stored drinking water; in Bikaner, Phalodi and Barmer houses had underground **tankas**, fed by pipes from sloping roofs. This rainwater is called **palar pani**.\n" +
        "- **Jaisalmer and other parts of Rajasthan:** fields turned into rain-fed storage, called **khadins** and **johads**.\n" +
        "- **Flood plains of Bengal:** **inundation channels** to irrigate fields.\n" +
        "- **Meghalaya:** a 200-year-old **bamboo drip irrigation** system carries stream and spring water through bamboo pipes.\n" +
        "- **Shillong:** nearly every house has rooftop harvesting, though nearby **Cherrapunji and Mawsynram** get the highest rainfall in the world.",
      authoredExample: {
        prompt: "How is rooftop rainwater harvesting done in the dry regions of Rajasthan?",
        steps: [
          "Houses have an underground tanka, built in the main house or the courtyard.",
          "Pipes take rain from the sloping roof into the tanka; the first spell of rain is let go to clean the roof.",
          "The stored water, palar pani, is used for drinking till the next rain, and keeps the room above cool.",
        ],
        answer: "Roof rain is piped into underground tankas and stored as drinking water till the next rain",
      },
      selfCheckExample: {
        prompt: "Why does Shillong need rooftop harvesting though it is close to the wettest places in the world?",
        steps: [
          "Cherrapunji and Mawsynram near Shillong get very heavy rain.",
          "Yet the city itself faces an acute shortage of water, so homes collect their own roof rain.",
        ],
        answer: "Because Shillong itself is short of water despite heavy rain nearby",
      },
      practiceSet: [
        { prompt: "What are guls or kuls?", answer: "Diversion channels of the Western Himalayas for farming" },
        { prompt: "In which state is the bamboo drip irrigation system found?", answer: "Meghalaya" },
        { prompt: "What is rainwater called in the dry parts of Rajasthan?", answer: "Palar pani" },
      ],
      traps: [
        {
          title: "Bamboo drip irrigation placed in Rajasthan",
          body: "Bamboo drip irrigation belongs to Meghalaya. Rajasthan's systems are tankas, khadins and johads.",
        },
        {
          title: "Khadins and kuls mixed up",
          body: "Khadins are rain-fed fields of Jaisalmer. Kuls (guls) are hill channels of the Western Himalayas.",
        },
      ],
    },
  ],
};
