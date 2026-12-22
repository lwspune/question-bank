import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_GL_IMPACT_NOTE: SubtopicNote = {
  subtopicName: "Impact of Globalisation in India",
  title: "Impact of Globalisation in India",
  oneLineDefinition:
    "Globalisation gave well-off urban consumers more choice at lower prices and helped MNCs and some Indian companies grow, but it hurt many small producers and made workers' jobs less secure.",
  whyItMatters:
    "1 question, and the longest in the chapter: the 2023 paper asked the impacts of globalisation in India for 3 marks. Full marks need both sides, the gains and the losses, each with an example from the book.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxgl-gainers-losers",
      name: "Who gained and who lost",
      intuition:
        "Globalisation did not land the same way on everyone. A family in a big city buying a new phone saw better models at lower prices. A small battery maker in a town saw cheaper rivals arrive and had to shut down. A fair answer shows both pictures.",
      definition:
        "- **Consumers**, mainly the well-off in urban areas, got greater choice, better quality and lower prices, and so a higher standard of living.\n" +
        "- **MNCs** increased their investment in India over the past 20 years, in cell phones, automobiles, electronics, soft drinks, fast food and banking. New jobs were created, and local companies supplying them prospered.\n" +
        "- **Top Indian companies** gained: they used newer technology, raised standards, and some became MNCs themselves: Tata Motors (automobiles), Infosys (IT), Ranbaxy (medicines), Asian Paints (paints), Sundaram Fasteners (nuts and bolts).\n" +
        "- **IT and service companies** got new work, such as call centres, data entry and accounting done in India for developed countries.\n" +
        "- **Small producers** were hit hard by competition: batteries, capacitors, plastics, toys, tyres, dairy products and vegetable oil. Many units shut down and workers lost jobs. Small and medium industries employ about 11 crore workers, next only to agriculture.\n" +
        "- **Workers** now often have **flexible** jobs: hired for short periods, with long hours and night shifts in peak season, so their jobs are no longer secure.",
      table: {
        columns: ["Group", "Effect", "Example from the book"],
        rows: [
          { cells: ["Well-off urban consumers", "More choice, better quality, lower prices", "Many brands of mobile phones and cars"] },
          { cells: ["MNCs and their local suppliers", "More investment, new jobs", "Cell phones, automobiles, fast food, banking"] },
          { cells: ["Large Indian companies", "Grew, some into MNCs", "Tata Motors, Infosys, Ranbaxy"] },
          { cells: ["Small producers", "Lost to competition, many units shut", "Batteries, toys, tyres, dairy products"] },
          { cells: ["Workers", "Jobs flexible and insecure", "Garment export workers on temporary terms"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two Indian companies that became multinationals because of globalisation.", answer: "Any two of Tata Motors, Infosys, Ranbaxy, Asian Paints, Sundaram Fasteners" },
        { prompt: "Name two industries in which small Indian manufacturers were hit hard by competition.", answer: "Any two of batteries, capacitors, plastics, toys, tyres, dairy products, vegetable oil" },
        { prompt: "What does it mean when a company employs workers flexibly?", answer: "It hires them for short periods when work is heavy, so their jobs are not secure" },
      ],
      pyqExampleId: "55b8492b-7475-4463-9882-33623a5c5bb1",
      traps: [
        {
          title: "Writing only the good side",
          body: "An impact answer that lists only gains loses a mark. Add at least one loss: small producers shutting down, or workers losing secure jobs.",
        },
        {
          title: "Saying every consumer gained",
          body: "The book says the gain went mainly to well-off consumers in urban areas. Write that, not \"all Indians\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxgl-impact-answer-method",
      name: "Laying out a 3-mark effect answer",
      intuition:
        "A 3-mark answer is three separate points, not one long paragraph. Each point names a group, says what happened to it, and gives one example. The examiner can then tick each point.",
      definition:
        "- **Step 1:** pick three different groups (consumers, companies, small producers or workers).\n" +
        "- **Step 2:** for each group write one line: who, what happened, and one example from the book.\n" +
        "- **Step 3:** make sure at least one point is a loss, so the answer shows both sides.\n" +
        "- **Step 4:** number the points 1, 2, 3 so each one is easy to mark.",
      authoredExample: {
        prompt: "Explain any three ways in which competition from globalisation has affected people in India.",
        steps: [
          "Point 1 (consumers): well-off consumers in cities now have a greater choice of goods of better quality at lower prices.",
          "Point 2 (large companies): top Indian companies took up newer technology and raised standards; some, such as Infosys and Asian Paints, became multinationals.",
          "Point 3 (small producers and workers): small units making toys or tyres lost out to cheaper rivals, many shut down, and workers were left jobless or on short-term jobs.",
        ],
        answer: "Three numbered points: consumers gained choice, large Indian companies grew, small producers and workers lost out.",
      },
      practiceSet: [
        { prompt: "How many separate points should a 3-mark answer have?", answer: "Three, each on its own line" },
        { prompt: "Why should an effect answer include at least one loss?", answer: "Because globalisation did not affect everyone the same way, and the answer must show both sides" },
      ],
      traps: [
        {
          title: "Three points about one group",
          body: "Three lines all about consumers count as one idea said three times. Spread the points across different groups.",
        },
      ],
    },
  ],
};
