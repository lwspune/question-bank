import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_PE_FUELS_NOTE: SubtopicNote = {
  subtopicName: "Coal, Petroleum and Natural Gas",
  title: "Coal, Petroleum and Natural Gas",
  oneLineDefinition:
    "Coal, petroleum and natural gas are fossil fuels formed from ancient plants and animals over millions of years; they are exhaustible, and each is processed into useful products such as coke, coal tar, petrol and bitumen.",
  whyItMatters:
    "All seven questions of the chapter are on this page: three on resources (exhaustible and inexhaustible, natural gas, saving petrol), and four on the products of coal and petroleum and their uses.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9pefu-resources",
      name: "Exhaustible and inexhaustible resources",
      intuition:
        "Sunlight, wind and flowing water come back every day; we cannot use them up. Coal, oil and gas took millions of years to form from buried life, and what we burn today is gone for good.",
      definition:
        "- **Inexhaustible**: unlimited, renewed by nature: **sunlight, air, wind, flowing water**.\n" +
        "- **Exhaustible**: limited, can run out: **coal, petroleum, natural gas** (fossil fuels), forests, minerals.\n" +
        "- **Natural gas** is mostly **methane**; stored under high pressure it is **CNG**, a cleaner fuel.\n" +
        "- **PCRA**: the **Petroleum Conservation Research Association**, which tells people how to save fuel (drive at steady speed, switch off at signals, keep tyres pumped).",
      table: {
        columns: ["Resource", "Kind"],
        rows: [
          { cells: ["Sunlight, wind, flowing water", "Inexhaustible"] },
          { cells: ["Coal, petroleum, natural gas", "Exhaustible (fossil fuels)"] },
          { cells: ["Forests, wildlife, minerals", "Exhaustible"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is wind exhaustible or inexhaustible?",
        steps: ["It is renewed by nature every day."],
        answer: "Inexhaustible",
      },
      practiceSet: [
        { prompt: "What is the main gas in natural gas?", answer: "Methane" },
        { prompt: "What does CNG stand for?", answer: "Compressed Natural Gas" },
        { prompt: "Why are coal and petroleum called fossil fuels?", answer: "They formed from the remains of ancient living things" },
        { prompt: "Name one tip PCRA gives to save petrol.", answer: "Switch off the engine at red lights (or drive at steady speed)" },
      ],
      pyqExampleId: "2aedc79a-2182-4860-b34e-345924389836",
      traps: [
        {
          title: "Calling coal renewable because there is a lot",
          body: "A resource is exhaustible if it can run out, however much is left today. Coal took millions of years to form.",
        },
        {
          title: "Forests as inexhaustible",
          body: "Forests can grow back, but cut faster than they grow they run out, so they are counted as exhaustible.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9pefu-coal",
      name: "Products of coal and petroleum",
      intuition:
        "Heat coal strongly without air and it splits into three things: a solid (coke), a thick black liquid (coal tar) and a gas (coal gas). Crude petroleum is a mixture too; a refinery separates it into petrol, kerosene, diesel and the rest, each with its own job.",
      definition:
        "- **Destructive distillation of coal** (strong heating without air) gives **coke** (black porous solid, nearly pure carbon, used to make steel), **coal tar** (thick black liquid) and **coal gas**.\n" +
        "- **Coal tar** is used to make synthetic dyes, drugs, explosives, paints, plastics and **naphthalene balls**.\n" +
        "- **Petroleum refining** separates crude oil into fractions (table below).",
      table: {
        columns: ["Petroleum product", "Use"],
        rows: [
          { cells: ["LPG", "Cooking gas"] },
          { cells: ["Petrol", "Motor fuel, aviation fuel, solvent for dry cleaning"] },
          { cells: ["Kerosene", "Stoves, lamps, fuel for jet aircraft"] },
          { cells: ["Diesel", "Heavy vehicles, generators"] },
          { cells: ["Lubricating oil", "Reducing friction"] },
          { cells: ["Paraffin wax", "Ointments, candles, vaseline"] },
          { cells: ["Bitumen", "Paints, road surfacing"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which product of coal is used to make steel?",
        steps: ["It is the solid left behind."],
        answer: "Coke",
      },
      practiceSet: [
        { prompt: "Which petroleum product is used to make candles?", answer: "Paraffin wax" },
        { prompt: "What is the thick black liquid from heating coal called?", answer: "Coal tar" },
        { prompt: "Which petroleum product runs heavy trucks and generators?", answer: "Diesel" },
        { prompt: "Name two things made from coal tar.", answer: "Dyes and naphthalene balls (also drugs, plastics, paints)" },
      ],
      pyqExampleId: "5f8c73a3-ee2e-4fdf-b82b-9c7ed78fba22",
      traps: [
        {
          title: "Coke and coal tar",
          body: "Coal gas, coal tar and coke are one gas, one liquid and one solid. Pair each with its state before you read the options.",
        },
        {
          title: "Kerosene only for lamps",
          body: "Kerosene also fuels jet aircraft. Learn the whole use column, not one use per product.",
        },
      ],
    },
  ],
};
