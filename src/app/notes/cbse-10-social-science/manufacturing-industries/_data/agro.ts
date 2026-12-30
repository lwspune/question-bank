import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_MI_AGRO_NOTE: SubtopicNote = {
  subtopicName: "Agro-based Industries",
  title: "Agro-based Industries: Textiles, Jute and Sugar",
  oneLineDefinition:
    "Cotton, jute, woollen and silk textiles, sugar and edible oil use raw materials grown or reared on farms.",
  whyItMatters:
    "12 questions, all from board papers of 2022 to 2026. Asked: the textile value chain from a flow chart, the textile industry's place, cotton location, the Hugli jute belt, a jute passage and the sugar industry's problems.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxmi-textile-chain",
      name: "Textile industry and its value chain",
      intuition:
        "Each step makes the material more useful: fibre, then yarn, then cloth, then a dyed cloth, then a shirt. Each step adds money.",
      definition:
        "- Textiles hold a **unique place**: large share of industrial production, jobs and foreign exchange.\n" +
        "- It is the **only industry self-reliant and complete in the value chain**, from raw material to highest value added product.\n" +
        "- **Chain:** fibre production, spinning into yarn, weaving or knitting into fabric, dyeing and finishing, garment making.",
      formula: {
        label: "Value chain",
        latex: "\\text{fibre} \\rightarrow \\text{yarn} \\rightarrow \\text{fabric} \\rightarrow \\text{finished fabric} \\rightarrow \\text{garment}",
      },
      authoredExample: {
        prompt: "Why is it an advantage that the textile industry is complete from raw material to the finished product inside the country? (2 marks)",
        steps: [
          "The extra value of each stage is earned in India.",
          "Each stage gives its own jobs, from growing fibre to stitching.",
        ],
        answer: "Value and employment stay in the country.",
      },
      selfCheckExample: {
        prompt: "Which single industry in India is complete from raw material to highest value product?",
        steps: ["The book says so about one industry."],
        answer: "The textile industry",
      },
      practiceSet: [
        { prompt: "What comes after spinning in the value chain?", answer: "Weaving or knitting into fabric" },
        { prompt: "Name two ways the textile industry matters to the economy.", answer: "It gives many jobs and earns foreign exchange." },
      ],
      pyqExampleId: "484420b4-73f6-4a75-a93e-6d48890466a4",
      traps: [
        {
          title: "Listing stages without value",
          body: "When a chart asks about value added, say how each stage makes the product more useful or costlier.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmi-cotton",
      name: "Cotton textiles: where and why",
      intuition:
        "The mills first grew where cotton grew, where ships could come and where the damp air kept the thread from snapping.",
      definition:
        "- First successful textile mill: **Mumbai, 1854**. The two world wars raised demand from Britain.\n" +
        "- Early concentration: **Maharashtra and Gujarat** for raw cotton, market, transport and ports, labour and moist climate.\n" +
        "- Spinning is centralised in Maharashtra, Gujarat and Tamil Nadu; **weaving is decentralised** (handloom, powerloom, mills).\n" +
        "- India spins world class yarn but weaving gives low quality fabric, because it cannot use much of the good yarn.\n" +
        "- **Khadi** gives home work to many weavers.",
      formula: {
        label: "Why western India",
        latex: "\\text{cotton} + \\text{market} + \\text{port} + \\text{labour} + \\text{moist air}",
      },
      authoredExample: {
        prompt: "Why is weaving in India spread over so many places while spinning is more centralised? (3 marks)",
        steps: [
          "Spinning is mainly in Maharashtra, Gujarat and Tamil Nadu.",
          "Weaving is spread so that local skills and designs in cotton, silk, zari and embroidery can be used.",
          "Handlooms, powerlooms and mills all weave.",
        ],
        answer: "To keep traditional skills and designs and give work widely.",
      },
      selfCheckExample: {
        prompt: "Where and when was the first successful textile mill set up?",
        steps: ["It was in a port city in the middle of the nineteenth century."],
        answer: "Mumbai, 1854",
      },
      practiceSet: [
        { prompt: "Name three jobs linked to cotton, apart from growing it.", answer: "Ginning, spinning and weaving (dyeing, tailoring also count)" },
        { prompt: "Which industries does cotton textile demand support?", answer: "Chemicals and dyes, packaging materials and engineering works" },
      ],
      pyqExampleId: "0d0c51b9-b056-421e-bcf3-bc3f4fe7dfc7",
      traps: [
        {
          title: "Climate left out",
          body: "Moist climate is one of the named factors, along with cotton, market, transport, ports and labour.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmi-jute",
      name: "Jute mills along the Hugli",
      intuition:
        "Put the mill where the fibre is near, the river carries it cheaply and washes it, and the port ships the sacks out.",
      definition:
        "- India is the **largest producer** of raw jute and jute goods and **second exporter after Bangladesh**.\n" +
        "- First mill: **Rishra near Kolkata, 1855**. After 1947 the mills stayed in India but three fourths of the jute area went to Bangladesh.\n" +
        "- **Hugli belt factors:** nearby jute areas, cheap water transport with rail and road, plenty of water for processing, cheap labour from West Bengal, Bihar, Odisha and Uttar Pradesh, Kolkata's banking, insurance and port.",
      formula: {
        label: "Five location points",
        latex: "\\text{jute nearby} + \\text{river transport} + \\text{water} + \\text{labour} + \\text{Kolkata}",
      },
      authoredExample: {
        prompt: "How did the Partition of 1947 affect the Indian jute industry? (2 marks)",
        steps: [
          "The mills remained in India.",
          "Three fourths of the jute growing area went to East Pakistan, now Bangladesh, so mills lost much of their raw material.",
        ],
        answer: "Mills stayed here but most of the jute land went across the border.",
      },
      selfCheckExample: {
        prompt: "Which country is ahead of India in exporting jute goods?",
        steps: ["India stands second."],
        answer: "Bangladesh",
      },
      practiceSet: [
        { prompt: "Where was the first jute mill set up?", answer: "At Rishra, near Kolkata" },
        { prompt: "Why does a jute mill need a lot of water?", answer: "For processing the raw jute" },
      ],
      pyqExampleId: "77d7da27-cba8-4a2a-b144-e6eb380de07e",
      traps: [
        {
          title: "Export rank given as the cause",
          body: "India being second in exports is true but does not explain why mills sit on the Hugli. Location comes from raw material, water, transport, labour and Kolkata.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmi-jute-challenges",
      name: "Jute: challenges, policy and new openings",
      intuition:
        "Plastic sacks are cheap and rivals sell jute too. But the same buyers now worry about waste that never rots, and that is jute's chance.",
      definition:
        "- **Challenges:** competition from synthetic substitutes and from Bangladesh, Brazil, the Philippines, Egypt and Thailand.\n" +
        "- Home demand has grown because government requires jute packaging.\n" +
        "- Products need to be **diversified**.\n" +
        "- **National Jute Policy, 2005:** raise productivity, improve quality, give farmers good prices, raise yield per hectare.\n" +
        "- World concern for the environment favours **biodegradable** jute.",
      formula: {
        label: "Problem and remedy",
        latex: "\\text{competition} \\rightarrow \\text{diversify, improve quality} + \\text{eco friendly demand}",
      },
      authoredExample: {
        prompt: "Suggest three steps that could help jute mills compete with plastic. (3 marks)",
        steps: [
          "Make new products such as bags and furnishings, not only sacks.",
          "Improve quality and lower the cost of production.",
          "Advertise jute as a material that rots safely.",
        ],
        answer: "Diversify, improve and market the green advantage.",
      },
      selfCheckExample: {
        prompt: "What does biodegradable mean, and why does it help jute?",
        steps: ["It means it breaks down naturally.", "Buyers worried about pollution prefer it."],
        answer: "It rots naturally, so it suits buyers who want less pollution.",
      },
      practiceSet: [
        { prompt: "Name two rival countries in the jute market.", answer: "Bangladesh and Brazil" },
        { prompt: "In which year was the National Jute Policy made?", answer: "2005" },
      ],
      pyqExampleId: "85827216-808e-4f60-8047-2d63b4b4abd5",
      traps: [
        {
          title: "Policy aims forgotten",
          body: "State all the aims if marks allow: productivity, quality, fair price to farmers and higher yield.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmi-sugar",
      name: "Sugar industry",
      intuition:
        "Cut cane starts losing sweetness at once, and the crop comes only in one season. So the mill must be near and must work fast.",
      definition:
        "- India is **second in sugar** and **first in gur and khandsari**.\n" +
        "- Cane is bulky and loses sucrose while carried. Sixty per cent of mills are in **Uttar Pradesh and Bihar**.\n" +
        "- The industry is **seasonal**, so it suits the **cooperative** sector.\n" +
        "- Mills are shifting south and west, especially to Maharashtra: higher sucrose, cooler climate and longer crushing season, stronger cooperatives.\n" +
        "- **Other problems** (asked in 2022; the present NCERT book does not list them): old, inefficient methods and delay in carrying cane to the mill.",
      formula: {
        label: "Pull to the south",
        latex: "\\text{more sucrose} + \\text{longer season} + \\text{cooperatives}",
      },
      authoredExample: {
        prompt: "Why are many new sugar mills coming up in Maharashtra rather than north India? (3 marks)",
        steps: [
          "Cane grown there has more sucrose.",
          "The cooler climate allows a longer crushing season.",
          "Cooperatives are more successful there.",
        ],
        answer: "Sweeter cane, longer season and stronger cooperatives.",
      },
      selfCheckExample: {
        prompt: "Why does a seasonal industry suit cooperatives?",
        steps: ["The growers share costs and returns in a unit that runs part of the year."],
        answer: "Growers own it together and share the risk and profit of a short season.",
      },
      practiceSet: [
        { prompt: "In which products does India stand first?", answer: "Gur and khandsari" },
        { prompt: "What share of sugar mills are in Uttar Pradesh and Bihar?", answer: "About sixty per cent" },
      ],
      pyqExampleId: "7fa2e466-ba1d-4119-b8c8-2df31180e4aa",
      traps: [
        {
          title: "Sugar and gur ranks swapped",
          body: "Second in sugar, first in gur and khandsari.",
        },
      ],
    },
  ],
};
