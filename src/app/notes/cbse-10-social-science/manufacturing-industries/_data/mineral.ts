import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_MI_MINERAL_NOTE: SubtopicNote = {
  subtopicName: "Mineral-based Industries",
  title: "Mineral-based Industries: Steel, Aluminium, Chemicals and Electronics",
  oneLineDefinition:
    "Mineral based industries use minerals and metals, from iron and steel and aluminium to chemicals and electronics.",
  whyItMatters:
    "9 questions. Board papers of 2022 to 2026 asked steel making from a flow chart and its problems, aluminium smelting, the chemical industry, information technology and electronics twice, and a map question.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxmi-iron-steel",
      name: "Iron and steel: the basic industry",
      intuition:
        "Every other factory buys machines, and machines are steel. So steel is the industry the others stand on.",
      definition:
        "- **Basic industry:** all others depend on it for machinery. Steel use is an index of development.\n" +
        "- **Heavy industry:** raw materials and product are bulky, so transport costs are high.\n" +
        "- Iron ore, coking coal and limestone in about **4 : 2 : 1**, plus manganese to harden steel.\n" +
        "- **Process:** raw material to the plant, blast furnace (limestone as flux, coke as fuel), pig iron, steel making (oxidation, adding manganese, nickel, chromium), shaping by rolling, pressing, casting, forging.\n" +
        "- **Chhotanagpur plateau:** cheap iron ore, high grade raw material nearby, cheap labour, large home market.\n" +
        "- **Why output falls short** (asked in 2022; the present NCERT book does not cover it, so give it less time): costly and scarce coking coal, low labour productivity, irregular power, poor infrastructure.",
      formula: {
        label: "Raw material ratio",
        latex: "\\text{iron ore : coking coal : limestone} = 4 : 2 : 1",
      },
      authoredExample: {
        prompt: "Using 4 : 2 : 1, how much coking coal and limestone go with 800 tonnes of iron ore? (2 marks)",
        steps: [
          "4 parts are 800 tonnes, so one part is 200 tonnes.",
          "Coking coal is 2 parts: 400 tonnes.",
          "Limestone is 1 part: 200 tonnes.",
        ],
        answer: "400 tonnes of coking coal and 200 tonnes of limestone.",
      },
      selfCheckExample: {
        prompt: "What is the job of limestone in the blast furnace?",
        steps: ["It is added as a flux."],
        answer: "It acts as a fluxing material that helps remove impurities.",
      },
      practiceSet: [
        { prompt: "Why is iron and steel called a heavy industry?", answer: "Its raw materials and finished goods are heavy and bulky." },
        { prompt: "Which region has the most iron and steel plants?", answer: "The Chhotanagpur plateau" },
      ],
      pyqExampleId: "38d8c115-4db3-40ca-92ea-81439b8655d3",
      traps: [
        {
          title: "Pig iron called steel",
          body: "Pig iron still has much carbon and impurities. It becomes steel only after oxidation and alloying.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmi-aluminium",
      name: "Aluminium smelting",
      intuition:
        "Turning a dark red rock into a light shiny metal eats electricity, so smelters follow cheap power and ore.",
      definition:
        "- **Second most important metallurgical industry** in India.\n" +
        "- The metal is light, resists corrosion, conducts heat well, is malleable and grows strong when alloyed.\n" +
        "- Used for aircraft, utensils, wires; replaces steel, copper, zinc and lead in many industries.\n" +
        "- Raw material: **bauxite**, a bulky dark reddish rock.\n" +
        "- Smelters: Odisha, West Bengal, Kerala, Uttar Pradesh, Chhattisgarh, Maharashtra, Tamil Nadu.\n" +
        "- Location needs: **regular electricity** and assured raw material at low cost.",
      formula: {
        label: "Two location factors",
        latex: "\\text{smelter} \\leftarrow \\text{power} + \\text{bauxite}",
      },
      authoredExample: {
        prompt: "A state has bauxite but frequent power cuts. Should it expect an aluminium smelter? (2 marks)",
        steps: [
          "Smelting needs a regular supply of electricity.",
          "Ore alone is not enough, so power must first be assured.",
        ],
        answer: "Not until steady power is available.",
      },
      selfCheckExample: {
        prompt: "Name three properties of aluminium.",
        steps: ["Think of why aircraft use it."],
        answer: "Light, corrosion resistant and malleable",
      },
      practiceSet: [
        { prompt: "What is bauxite used for?", answer: "Making aluminium" },
        { prompt: "Name two states with aluminium smelters.", answer: "Odisha and Chhattisgarh" },
      ],
      pyqExampleId: "297e50c5-71d4-49da-b03a-5deb8bb70c33",
      traps: [
        {
          title: "Calling aluminium the most important",
          body: "It is second among metallurgical industries. Iron and steel is first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmi-chemical",
      name: "Chemical industry",
      intuition:
        "Acids and alkalies are the hidden ingredients of glass, soap, paper and fertiliser.",
      definition:
        "- Large and small units; fast growth in both inorganic and organic chemicals.\n" +
        "- **Inorganic:** sulphuric acid (fertilisers, synthetic fibres, plastics, paints, dyes), nitric acid, alkalies, soda ash (glass, soaps, detergents, paper), caustic soda. Widely spread.\n" +
        "- **Organic:** petrochemicals, near refineries or petrochemical plants.\n" +
        "- **Own largest consumer:** basic chemicals are processed into others for industry, farming and homes.\n" +
        "- **Related:** fertiliser (potash wholly imported) and cement (limestone, silica, gypsum).",
      formula: {
        label: "Chemical chain",
        latex: "\\text{basic chemicals} \\rightarrow \\text{further chemicals} \\rightarrow \\text{industry, farm, home}",
      },
      authoredExample: {
        prompt: "Which nutrient does India import entirely for fertilisers, and why? (2 marks)",
        steps: [
          "Fertilisers carry nitrogen, phosphate and potash.",
          "India has no commercially usable reserves of potash, so all of it is imported.",
        ],
        answer: "Potash, because there are no usable reserves.",
      },
      selfCheckExample: {
        prompt: "Name the three raw materials of the cement industry.",
        steps: ["They are bulky and heavy."],
        answer: "Limestone, silica and gypsum",
      },
      practiceSet: [
        { prompt: "Where are organic chemical plants usually located?", answer: "Near oil refineries or petrochemical plants" },
        { prompt: "Name one product made with sulphuric acid.", answer: "Fertilisers (plastics or paints also count)" },
      ],
      pyqExampleId: "2526a2db-4f7a-4b83-96a5-31a0379e51c8",
      traps: [
        {
          title: "Growth claimed without support",
          body: "Back it with both branches, their uses and the point that it uses much of its own output.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmi-it-electronics",
      name: "Electronics and information technology",
      intuition:
        "From a radio to a telephone exchange, one industry makes the boxes and another writes what runs inside them. Both pull in young workers.",
      definition:
        "- **Electronics:** transistor sets, televisions, telephones, cellular and telephone exchange equipment, radars, computers.\n" +
        "- **Bengaluru** is the electronic capital. Other centres: Mumbai, Delhi, Hyderabad, Pune, Chennai, Kolkata, Lucknow, Coimbatore.\n" +
        "- Main concentrations: Bengaluru, Noida, Mumbai, Chennai, Hyderabad, Pune.\n" +
        "- Big effect on **employment**; growth in hardware and software is the key.\n" +
        "- Software technology parks and business process outsourcing add jobs and foreign exchange.",
      formula: {
        label: "Three gains",
        latex: "\\text{new products} + \\text{jobs} + \\text{foreign exchange}",
      },
      authoredExample: {
        prompt: "What does a town gain when a software technology park opens there? Give two points. (2 marks)",
        steps: [
          "Software firms get fast data links and single window service, so they set up there.",
          "Many new jobs are created, including for women.",
        ],
        answer: "Better facilities for firms and more employment.",
      },
      selfCheckExample: {
        prompt: "Which city is called the electronic capital of India?",
        steps: ["It is in Karnataka."],
        answer: "Bengaluru",
      },
      practiceSet: [
        { prompt: "What is the key to the success of India's IT industry?", answer: "Continued growth in hardware and software" },
        { prompt: "Is a radar a product of the electronics industry or the IT services sector?", answer: "Electronics" },
      ],
      pyqExampleId: "a114414e-f614-4ec7-a3f8-2d40abc4a931",
      traps: [
        {
          title: "Information Technology chosen for making equipment",
          body: "Making telephones and computers is the electronics industry.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmi-map",
      name: "Map places from industry and resources",
      intuition:
        "Learn each name with its state and one landmark such as a coast or a nearby big city.",
      definition:
        "- **Noida:** software technology park, western Uttar Pradesh, just east of Delhi.\n" +
        "- **Bailadila:** iron ore mines, southern Chhattisgarh.\n" +
        "- **Tarapur:** nuclear power plant, coast of Maharashtra north of Mumbai.\n" +
        "- **Haldia:** sea port, West Bengal, south of Kolkata near the Hooghly mouth.\n" +
        "- These four were asked together in 2023, any three to be marked.",
      formula: {
        label: "Answer each place",
        latex: "\\text{name} + \\text{state} + \\text{landmark}",
      },
      authoredExample: {
        prompt: "Describe in words where to mark Ramagundam thermal plant and Kandla port. (2 marks)",
        steps: [
          "Ramagundam: in northern Telangana, near the Godavari.",
          "Kandla: in Gujarat, at the head of the Gulf of Kachchh.",
        ],
        answer: "One in the Deccan interior and one on the western coast.",
      },
      selfCheckExample: {
        prompt: "In which state are the Bailadila mines?",
        steps: ["They lie in the Bastar region."],
        answer: "Chhattisgarh",
      },
      practiceSet: [
        { prompt: "Which state holds the Tarapur plant?", answer: "Maharashtra" },
        { prompt: "Is Haldia on the east or west coast side of India?", answer: "East" },
      ],
      pyqExampleId: "4b2b8a48-84c5-4c7f-82ea-c5848d142588",
      traps: [
        {
          title: "Attempting all four but naming none",
          body: "Only three are marked, and each needs its name written beside the symbol.",
        },
      ],
    },
  ],
};
