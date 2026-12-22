import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_SC_CATALYSIS_NOTE: SubtopicNote = {
  subtopicName: "Catalysis",
  title: "Catalysts, Inhibitors, Promoters and Poisons",
  oneLineDefinition:
    "A catalyst changes the rate of a reaction and is left unchanged at the end; a substance that slows the reaction is an inhibitor, a promoter makes a catalyst work better and a poison makes it work worse.",
  whyItMatters:
    "1 question, a fill-in from the 2023 Rajasthan Board paper: the name for an added substance that lowers the rate. Know the four words (catalyst, inhibitor, promoter, poison) and what each one acts on.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcsc-rate-changers",
      name: "Substances that change a rate",
      intuition:
        "Think of a reaction as traffic on a road. A catalyst opens a shorter road, so more cars get through each minute. An inhibitor puts a barrier on the road. A promoter widens the catalyst's road, and a poison blocks it. In every case the road builder is still there when the traffic has passed.",
      definition:
        "- **Catalyst:** a substance that alters the rate of a chemical reaction and itself remains unchanged in mass and chemical composition at the end.\n" +
        "- **Inhibitor (negative catalyst):** an added substance that reduces the rate of the reaction. A little glycerol is added to hydrogen peroxide so that it decomposes more slowly.\n" +
        "- **Promoter:** a substance that increases the activity of a catalyst. Molybdenum is the promoter for iron in the Haber process for ammonia.\n" +
        "- **Poison:** a substance that lowers the activity of a catalyst, usually by blocking its surface.\n" +
        "- **Homogeneous catalysis:** catalyst and reactants are in one phase, as when dilute acid (H⁺) speeds up the hydrolysis of methyl acetate in water.\n" +
        "- **Heterogeneous catalysis:** the catalyst is in a different phase, as when solid nickel speeds up the hydrogenation of vegetable oils.",
      table: {
        columns: ["Word", "What it does", "Example"],
        rows: [
          { cells: ["Catalyst", "Changes the rate and is unchanged at the end", "Nickel in hydrogenating vegetable oil"] },
          { cells: ["Inhibitor", "Lowers the rate of the reaction itself", "Glycerol slowing the breakdown of H₂O₂"], pyqExampleId: "5d3895e7-de5b-472d-93eb-76e3f1251ed6", noteAmber: "Rajasthan Board 2023 asked this word as a fill in the blank." },
          { cells: ["Promoter", "Makes the catalyst more active", "Molybdenum with iron in the Haber process"] },
          { cells: ["Poison", "Makes the catalyst less active", "Impurities that cover the catalyst's surface"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Nickel powder is used to turn a vegetable oil into vanaspati ghee with hydrogen gas. State the kind of catalysis and give the reason.",
        steps: [
          "The catalyst, nickel, is a solid.",
          "The reactants are a liquid (the oil) and a gas (hydrogen), so they are in phases different from the catalyst.",
          "Catalysis with the catalyst in a different phase from the reactants is heterogeneous.",
        ],
        answer: "Heterogeneous catalysis, because the solid nickel is in a different phase from the liquid oil and hydrogen gas.",
      },
      practiceSet: [
        { prompt: "Name the promoter used with the iron catalyst in the Haber process.", answer: "Molybdenum" },
        { prompt: "Dilute acid speeds up the hydrolysis of methyl acetate in water. Is this homogeneous or heterogeneous catalysis?", answer: "Homogeneous: the H⁺ ions and the reactants are all in one liquid phase" },
        { prompt: "Is a catalyst used up in the reaction it speeds up?", answer: "No. Its mass and chemical composition are the same at the end" },
      ],
      pyqExampleId: "5d3895e7-de5b-472d-93eb-76e3f1251ed6",
      traps: [
        {
          title: "Inhibitor and poison taken as one word",
          body: "An inhibitor slows the reaction itself. A poison acts on a catalyst and lowers its activity. The 2023 blank wanted inhibitor.",
        },
        {
          title: "Calling the promoter the catalyst",
          body: "In the Haber process iron is the catalyst. Molybdenum is only the promoter that makes the iron work better.",
        },
      ],
    },
  ],
};
