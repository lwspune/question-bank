import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_PE_FUELS_NOTE: SubtopicNote = {
  subtopicName: "Coal, Petroleum and Natural Gas",
  title: "Coal, Petroleum and Natural Gas",
  oneLineDefinition:
    "Coal, petroleum and natural gas are fossil fuels formed over millions of years from dead living things; coal gives coke, coal tar and coal gas, and petroleum is refined into LPG, petrol, kerosene, diesel and bitumen.",
  whyItMatters:
    "All eight questions of the chapter are on this page: 6 EASY and 2 MODERATE. Four are on fossil fuels and coal (how coal forms, naphthalene from coal tar, the products of coal matched, and why fossil fuels cannot be made in a laboratory), and four on petroleum and natural gas (the gas in LPG, the gas in CNG, bitumen for roads, and petroleum as a mixture).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9pefu-coal",
      name: "Fossil fuels and coal",
      intuition:
        "About 300 million years ago thick forests grew in low, wet places. Floods buried them under soil, and over millions of years heat and pressure slowly turned the buried wood into coal. Nature took that long to make it, so once used, it is gone.",
      definition:
        "- **Fossil fuels** (coal, petroleum and natural gas) were formed from the **dead remains of living things** over **millions of years**.\n" +
        "- They are **exhaustible**: their stock is limited and they **cannot be made in a laboratory**. Sunlight and air are **inexhaustible**.\n" +
        "- **Carbonisation:** the slow change of buried dead plants into coal under high heat and pressure.\n" +
        "- Heating coal in the absence of air (processing it) gives three useful products: **coke**, **coal tar** and **coal gas**.\n" +
        "- **Coke** is an almost **pure form of carbon**, used to make **steel**.\n" +
        "- **Coal tar** is a black, thick liquid used to make **naphthalene balls** (to repel moths), dyes, paints and plastics.\n" +
        "- **Coal gas** is obtained while processing coal to get coke. It was once used for street lights.",
      table: {
        columns: ["Product of coal", "What it is", "Used for"],
        rows: [
          { cells: ["Coke", "almost pure carbon", "making steel, as a fuel"] },
          { cells: ["Coal tar", "black, thick liquid", "naphthalene balls, dyes, paints"] },
          { cells: ["Coal gas", "gas given off while making coke", "fuel in factories, once street lights"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which product of coal is an almost pure form of carbon?",
        steps: ["Of coke, coal tar and coal gas, the solid that is nearly all carbon is coke."],
        answer: "Coke",
      },
      practiceSet: [
        { prompt: "What is the slow change of dead plants into coal called?", answer: "Carbonisation" },
        { prompt: "From which product of coal are naphthalene balls made?", answer: "Coal tar" },
        { prompt: "Name the three fossil fuels.", answer: "Coal, petroleum and natural gas" },
        { prompt: "Which product of coal is used to make steel?", answer: "Coke" },
      ],
      pyqExampleId: "4108e155-be88-46e2-ab27-f50e6bbe7def",
      traps: [
        {
          title: "Carbonisation, not carbonification",
          body: "The process that turns dead plants into coal is carbonisation. Decomposition is the rotting of dead matter by microbes, and it does not make coal.",
        },
        {
          title: "Naphthalene comes from coal tar",
          body: "Naphthalene balls are made from coal tar, a product of coal, not from petroleum or LPG.",
        },
        {
          title: "Fossil fuels cannot be made",
          body: "Fossil fuels took millions of years to form in nature. They cannot be made in a laboratory, which is why they are exhaustible.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9pefu-petroleum",
      name: "Petroleum and natural gas",
      intuition:
        "Crude petroleum comes out of the ground as a dark, oily liquid that is no use as it is. In a refinery it is heated and split into parts that boil at different temperatures. Out of one mixture come cooking gas, petrol, kerosene, diesel, wax and the tar for roads.",
      definition:
        "- **Petroleum** formed from tiny plants and animals buried under the sea. It is a **mixture** of many carbon compounds.\n" +
        "- A **refinery** separates petroleum into its parts (**fractions**) by **fractional distillation**. This is **refining**.\n" +
        "- Petroleum is called **black gold** because so many useful products come from it. Synthetic polymers such as plastics are made from **petrochemicals**.\n" +
        "- **LPG** (liquefied petroleum gas, cooking gas) is mainly **butane**.\n" +
        "- **Natural gas** is mainly **methane**. Stored under high pressure it is **CNG** (compressed natural gas), a cleaner fuel for vehicles.\n" +
        "- **Bitumen**, a petroleum product, is used for surfacing (**metalling**) **roads** and in paints.",
      table: {
        columns: ["Fraction of petroleum", "Use"],
        rows: [
          { cells: ["LPG (mainly butane)", "cooking gas at home"] },
          { cells: ["Petrol", "fuel for cars and motorcycles"] },
          { cells: ["Kerosene", "stoves, lamps, jet aircraft fuel"] },
          { cells: ["Diesel", "trucks, buses, generators"] },
          { cells: ["Paraffin wax", "candles, ointments"] },
          { cells: ["Bitumen", "surfacing roads, paints"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the process of separating petroleum into petrol, diesel, kerosene and other fractions called?",
        steps: ["Separating the parts by their different boiling points is fractional distillation, done in a refinery."],
        answer: "Refining (fractional distillation)",
      },
      practiceSet: [
        { prompt: "Which gas is the main part of LPG?", answer: "Butane" },
        { prompt: "Which petroleum product is used to surface roads?", answer: "Bitumen" },
        { prompt: "Why is petroleum called black gold?", answer: "Many useful products come from it" },
        { prompt: "Which fraction of petroleum is used to make candles?", answer: "Paraffin wax" },
      ],
      pyqExampleId: "66048b3b-6496-4a6e-8ab6-ff8129b9cf53",
      traps: [
        {
          title: "Butane in LPG, methane in CNG",
          body: "LPG is mainly butane. CNG and natural gas are mainly methane. Do not swap the two.",
        },
        {
          title: "Bitumen is from petroleum",
          body: "Coke and coal tar come from coal. Bitumen, used for roads today, comes from petroleum.",
        },
        {
          title: "Petroleum is the mixture",
          body: "Petrol, diesel and kerosene are parts of petroleum. Petroleum itself is the mixture they are separated from.",
        },
      ],
    },
  ],
};
