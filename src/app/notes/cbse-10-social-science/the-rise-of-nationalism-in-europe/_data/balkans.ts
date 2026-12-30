import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_RE_BALKANS_NOTE: SubtopicNote = {
  subtopicName: "Nationalism and Imperialism",
  title: "Nationalism and Imperialism",
  oneLineDefinition:
    "By the last quarter of the nineteenth century nationalism had turned narrow, and the clash of Balkan peoples with great-power rivalry led Europe towards the First World War.",
  whyItMatters:
    "This page has 11 questions, 10 of them from board papers of 2024 to 2026. The Balkans come up again and again: why they were tense after 1871, how that tension led to war, and how nationalism joined with imperialism to bring disaster in 1914.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxre-balkan-tension",
      name: "Why the Balkans became explosive",
      intuition:
        "Imagine many small groups in one region, the old ruler growing weak, and every group wanting its own land, with strong neighbours watching. One spark is enough.",
      definition:
        "- **Balkans:** a region of geographical and ethnic variety (today's Romania, Bulgaria, Albania, Greece, Macedonia, Croatia, Bosnia-Herzegovina, Slovenia, Serbia and Montenegro). Its people were broadly known as **Slavs**.\n" +
        "- A large part was under the **Ottoman Empire**. **Romantic nationalism** and the break-up of the empire made the region very explosive.\n" +
        "- The Ottomans tried to modernise and reform, with little success. One by one its European subject nationalities broke away.\n" +
        "- They used **history** to show they had once been free and saw their struggle as winning back lost independence.\n" +
        "- The Balkan states were fiercely **jealous** of each other, each wanting more territory.",
      formula: {
        label: "Source of tension",
        latex: "\\text{many Slav groups} + \\text{weak Ottoman rule} + \\text{romantic nationalism} + \\text{jealousy} \\rightarrow \\text{conflict}",
      },
      authoredExample: {
        prompt: "How did the Balkan peoples justify their claims to independence?",
        steps: [
          "They based their claims on nationality.",
          "They used history to show that they had once been independent.",
          "They argued that foreign powers had later subjugated them.",
          "So their struggles were seen as attempts to win back lost independence.",
        ],
        answer: "By nationality and history: they had once been free, so their revolts aimed to regain that freedom.",
      },
      selfCheckExample: {
        prompt: "Which people broadly lived in the Balkans, and which empire ruled much of it?",
        steps: ["The inhabitants were broadly known as Slavs.", "A large part was under the Ottoman Empire."],
        answer: "Slavs, under the Ottoman Empire",
      },
      practiceSet: [
        { prompt: "Name four modern countries of the Balkan region.", answer: "Any four of Romania, Bulgaria, Albania, Greece, Macedonia, Croatia, Bosnia-Herzegovina, Slovenia, Serbia, Montenegro" },
        { prompt: "Why was the Ottoman Empire unable to keep its European subjects?", answer: "Its modernisation and reforms had little success while ideas of nationalism spread" },
      ],
      pyqExampleId: "97267cdc-94f9-4eaf-923a-e160dc5ca3dd",
      traps: [
        {
          title: "Balkans placed under the Habsburgs only",
          body: "The chapter says a large part of the Balkans was under the Ottoman Empire.",
        },
        {
          title: "The Balkan states shown as united",
          body: "They were jealous of each other and fought for territory. Do not write that they joined against the great powers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxre-imperialism-war",
      name: "Nationalism joins imperialism: towards war",
      intuition:
        "Early nationalism spoke of liberty. Later it became about winning and expanding. When the strong powers used small nations' hopes for their own gain, the quarrel could not stay small.",
      definition:
        "- By the last quarter of the nineteenth century nationalism lost its **liberal-democratic** ideals and became a **narrow creed**; groups grew intolerant and ready for war.\n" +
        "- The great powers **manipulated** nationalist hopes for their own imperialist aims.\n" +
        "- **Russia, Germany, England and Austria-Hungary** competed over trade, colonies and naval and military might, and each tried to check the others in the Balkans.\n" +
        "- This led to a series of wars in the region and finally the **First World War**.\n" +
        "- Meanwhile colonised peoples elsewhere began anti-imperial national movements, and the idea of nation-states was accepted as natural.",
      formula: {
        label: "Chain to the war",
        latex: "\\text{narrow nationalism} \\rightarrow \\text{Balkan conflict} \\rightarrow \\text{great-power rivalry} \\rightarrow \\text{wars} \\rightarrow \\text{First World War}",
      },
      authoredExample: {
        prompt: "How did nationalism change by the last quarter of the nineteenth century?",
        steps: [
          "It gave up the liberal and democratic feeling of the first half of the century.",
          "It became a narrow creed with limited ends.",
          "Nationalist groups became intolerant of one another and ready to go to war.",
          "The major powers used the hopes of subject peoples for their own imperial aims.",
        ],
        answer: "It turned from a call for liberty into a narrow and warlike creed that great powers could use.",
      },
      selfCheckExample: {
        prompt: "Over what did the great powers compete?",
        steps: ["They competed over trade and colonies.", "They also competed over naval and military might."],
        answer: "Trade, colonies, and naval and military strength",
      },
      practiceSet: [
        { prompt: "Name the four powers that struggled for control of the Balkans.", answer: "Russia, Germany, England and Austria-Hungary" },
        { prompt: "What did the series of wars in the Balkans finally lead to?", answer: "The First World War" },
      ],
      pyqExampleId: "4b4c8f60-70fa-4a7f-8893-6f2c5a496480",
      traps: [
        {
          title: "Only the Balkans written, rivalry left out",
          body: "A question on disaster in 1914 needs both: the Balkan quarrel and the rivalry among the great powers.",
        },
      ],
    },
  ],
};
