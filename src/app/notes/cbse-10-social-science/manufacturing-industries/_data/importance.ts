import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_MI_IMPORTANCE_NOTE: SubtopicNote = {
  subtopicName: "Importance of Manufacturing",
  title: "Importance of Manufacturing",
  oneLineDefinition:
    "Manufacturing turns raw materials into goods of higher value and is called the backbone of economic development.",
  whyItMatters:
    "23 questions. Board papers of 2023 to 2026 asked the backbone role and the measure of economic strength many times, the link between agriculture and industry, an assertion-reason item and factors of location.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxmi-backbone",
      name: "Why manufacturing is the backbone",
      intuition:
        "Cotton sold as it is earns little. Spun, woven and stitched, the same cotton earns many times more and gives work to many more hands.",
      definition:
        "- **Manufacturing:** making goods in large quantity by processing raw materials into more valuable products. It is a **secondary** activity (paper from wood, sugar from cane).\n" +
        "- **Farming:** helps to modernise it and cuts heavy dependence on farm income by giving jobs in secondary and tertiary sectors.\n" +
        "- **Jobs:** industrial development is a precondition for removing unemployment and poverty.\n" +
        "- **Balance:** industries in tribal and backward areas reduce regional disparities.\n" +
        "- **Trade:** exports of manufactured goods bring foreign exchange.\n" +
        "- **Prosperity:** countries that turn raw materials into many finished goods of higher value grow rich.\n" +
        "- Goods must match international quality to compete.",
      formula: {
        label: "Five point answer",
        latex: "\\text{farming} + \\text{jobs} + \\text{balance} + \\text{exports} + \\text{value added}",
      },
      authoredExample: {
        prompt: "How did public sector industries try to reduce poverty and regional imbalance? Answer in three points. (3 marks)",
        steps: [
          "Industrial development was seen as necessary to remove unemployment and poverty.",
          "Public sector and joint sector units were set up with this aim.",
          "Placing industries in tribal and backward areas was meant to bring down the gap between regions.",
        ],
        answer: "They created work and took industry to places that lagged behind.",
      },
      selfCheckExample: {
        prompt: "In which sector do workers in a bakery or a textile mill fall?",
        steps: ["They turn primary materials into finished goods."],
        answer: "The secondary sector",
      },
      practiceSet: [
        { prompt: "Why is self-sufficiency alone not enough for Indian industry today?", answer: "Goods must also match international quality to compete in world markets." },
        { prompt: "Name one raw material and the manufactured product made from it.", answer: "Bauxite is made into aluminium." },
      ],
      pyqExampleId: "2cc111f9-18ca-46ba-b35a-8d646f455c21",
      traps: [
        {
          title: "Saying manufacturing is farming",
          body: "Farming is primary. Manufacturing is secondary, because it changes a raw material into a new product.",
        },
        {
          title: "Five points that are one point",
          body: "Jobs, employment and work are the same idea. Cover farming, jobs, regions, exports and value addition.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmi-economic-strength",
      name: "Industry as the measure of economic strength",
      intuition:
        "Two countries dig the same ore. One ships it out raw, the other makes engines from it. The second one keeps the bigger share of the money.",
      definition:
        "- The economic strength of a country is measured by the development of its manufacturing industries.\n" +
        "- **Value addition** is the key: a wider variety of finished goods of higher value means more earnings.\n" +
        "- India's prosperity lies in **increasing and diversifying** its manufacturing as fast as possible.\n" +
        "- Support the claim with farm inputs, jobs, balanced regions and exports.",
      formula: {
        label: "Measure",
        latex: "\\text{raw material} \\rightarrow \\text{varied, higher value goods} \\rightarrow \\text{prosperity}",
      },
      authoredExample: {
        prompt: "A country exports all its iron ore and imports its machines. What is it losing? (3 marks)",
        steps: [
          "It gets only the low price of a raw material.",
          "The higher value added by steel and machine making goes abroad, with the jobs.",
          "It spends foreign exchange on imported machines when it could earn some by exporting them.",
        ],
        answer: "Value addition, jobs and foreign exchange.",
      },
      selfCheckExample: {
        prompt: "What two things should India do with its manufacturing industries to prosper?",
        steps: ["One is about size and one about variety."],
        answer: "Increase them and diversify them, as quickly as possible",
      },
      practiceSet: [
        { prompt: "Give one way exports of manufactured goods help the economy.", answer: "They bring in foreign exchange and widen trade." },
        { prompt: "Is a finished garment or raw fibre worth more?", answer: "The garment, because value is added at every stage." },
      ],
      pyqExampleId: "f91331f5-0adf-46a6-bd76-c3db9594f791",
      traps: [
        {
          title: "No example",
          body: "When the question says with examples, name goods such as textiles or machine tools, and farm inputs such as pumps and fertilisers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmi-agri-industry",
      name: "Agriculture and industry move hand in hand",
      intuition:
        "The sugar mill waits for the farmer's cane, and the farmer waits for the fertiliser and pump the factory made. Neither does well alone.",
      definition:
        "- **Farm to factory:** agro-industries take cotton, jute, sugarcane and oilseeds as raw material.\n" +
        "- **Factory to farm:** pumps, fertilisers, insecticides, pesticides, plastic and PVC pipes, machines and tools.\n" +
        "- Agro-industries have boosted farming by raising productivity.\n" +
        "- A competitive manufacturing industry helps farmers produce more and makes production efficient.\n" +
        "- Assertion-reason items use (B) when both statements are true but R does not explain A.",
      formula: {
        label: "Two way flow",
        latex: "\\text{farm} \\xrightarrow{\\text{raw material}} \\text{industry} \\qquad \\text{industry} \\xrightarrow{\\text{inputs}} \\text{farm}",
      },
      authoredExample: {
        prompt: "Trace how a drought can hurt a sugar mill and how a good mill can help the growers. (3 marks)",
        steps: [
          "A drought cuts the cane crop, so the mill gets less raw material and crushes for fewer days.",
          "A working mill gives growers a sure buyer for their cane.",
          "The mill can also help growers with better inputs, raising yield.",
        ],
        answer: "Each depends on the other for supply and demand.",
      },
      selfCheckExample: {
        prompt: "Name three industrial products that reach the farm.",
        steps: ["Think of irrigation, soil feeding and pest control."],
        answer: "Irrigation pumps, fertilisers and pesticides",
      },
      practiceSet: [
        { prompt: "Name a plantation or farm product that feeds a factory other than cotton, jute and cane.", answer: "Oilseeds, for the edible oil industry" },
        { prompt: "What has manufacturing done to the methods of production on farms?", answer: "Made them more efficient" },
      ],
      pyqExampleId: "548ec120-6b30-428b-8d6b-6f33126f1b44",
      traps: [
        {
          title: "Only one direction",
          body: "Show both flows: the farm supplies industry, and industry supplies the farm.",
        },
        {
          title: "True reason taken as the explanation",
          body: "In assertion-reason, ask whether R is why A happens. Poverty removal is true but does not explain the farm and factory link.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmi-location-factors",
      name: "Factors of location and the growth of cities",
      intuition:
        "A factory goes where it can get its inputs cheaply and sell its output easily. Many factories in one place pull in people, shops and banks, and a city grows.",
      definition:
        "- **Factors:** raw material, labour, capital, power and market, plus services such as transport, banking and insurance.\n" +
        "- Heavy or weight losing raw material keeps a plant near its source.\n" +
        "- **Industry and city:** a city offers market and services; industries cluster to share them and draw workers, so the city grows.\n" +
        "- The present NCERT book does not have a separate section on this. It was asked in 2023, so give it less time.",
      formula: {
        label: "Choosing a site",
        latex: "\\text{raw material} + \\text{labour} + \\text{capital} + \\text{power} + \\text{market}",
      },
      authoredExample: {
        prompt: "Why would a garment maker prefer a large city to a remote hill village? (3 marks)",
        steps: [
          "The city has many buyers close by.",
          "Workers are easy to find.",
          "Banks, transport and insurance are all available.",
        ],
        answer: "Market, labour and services.",
      },
      selfCheckExample: {
        prompt: "Why is a sugar mill built close to cane fields?",
        steps: ["Cane is bulky and loses sucrose while being carried."],
        answer: "To save transport cost and keep the sugar content",
      },
      practiceSet: [
        { prompt: "Name two services that draw industries to cities.", answer: "Banking and transport (insurance also counts)" },
        { prompt: "Which factor covers money for land and machines?", answer: "Capital" },
      ],
      pyqExampleId: "40163b0b-7ef0-44c8-b427-b7628b316740",
      traps: [
        {
          title: "Factors listed with no link",
          body: "For each factor add how it affects cost or sales, not just its name.",
        },
      ],
    },
  ],
};
