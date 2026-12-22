import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_XNI_SECTORS_NOTE: SubtopicNote = {
  subtopicName: "National Income and Sectoral Composition",
  title: "Sectors and National Income",
  oneLineDefinition:
    "Which sector an activity belongs to, how the value added by every sector adds up to GDP and then to national income, and how the shares of farming, industry and services in India changed.",
  whyItMatters:
    "Nine questions in the bank: five ask which sector an activity belongs to or which sector leads a rich economy, one asks which sector shrank in a quarter's real GVA, and three ask how India's sector shares of output and jobs moved over the decades.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbxnise-activities",
      name: "Sorting an activity into its sector",
      intuition:
        "Ask one question about the activity: does it take something from nature, make or build a thing, or do a job for someone? Those three answers are the primary, secondary and tertiary sectors. The top end of services is sometimes split off again as quaternary and quinary.",
      definition:
        "- **Primary**: takes goods straight from nature. Farming, animal rearing, fishing, forestry and **mining**.\n" +
        "- **Secondary**: turns raw material into a product or builds something. Factories of every kind, **construction**, and the supply of electricity, gas and water.\n" +
        "- **Tertiary** (services): produces no goods, only a service. Trade, transport, banking, insurance, **real estate**, hotels and **tourism**, and personal services such as a barber or a shoe shiner.\n" +
        "- **Quaternary**: knowledge work inside services. Research, information technology, data and consultancy.\n" +
        "- **Quinary**: the highest decision makers. Top officials, senior executives and policy advisers.\n\n" +
        "Quaternary and quinary are slices of the service sector, not separate giants. As a country grows rich, services become its biggest sector by output: in the US they are about four-fifths of GDP.\n\n" +
        "**Speed move:** name the product. If there is no product at all, the answer is tertiary. If a raw material becomes a new thing, it is secondary.",
      table: {
        columns: ["Sector", "Test", "Examples"],
        rows: [
          { cells: ["Primary", "Takes from nature", "Paddy farming, fishing, coal mining, forestry"], pyqExampleId: "18daf799-37c4-4ec9-aad7-c1fcef4afe59" },
          { cells: ["Secondary", "Makes or builds a thing", "Steel mill, soft drink factory, building a bridge, a power plant"] },
          { cells: ["Tertiary", "Gives a service, no product", "Bank, shop, railway, real estate agent, tourist guide"], pyqExampleId: "9aaa0f6d-8925-48fa-8dad-9063d41c94f8" },
          { cells: ["Quaternary", "Knowledge and information", "Research lab, software firm, consultancy"] },
          { cells: ["Quinary", "Top decision making", "Cabinet Secretary, chief executive of a large company"] },
          { cells: ["Largest in rich countries", "Share of output", "Tertiary, about four-fifths of US GDP"], pyqExampleId: "fb47620d-abbd-4ad1-ab48-91b9e5ded5d6" },
        ],
      },
      pyqExampleId: "5cb43561-870e-4d6d-b421-d4cbd25839b5",
      selfCheckExample: {
        prompt: "Place each in its sector: a dairy farmer milking cows, a sugar mill crushing cane, and an insurance agent selling a policy.",
        steps: [
          "The dairy farmer takes milk from animals, a product of nature: primary.",
          "The sugar mill turns cane into sugar, a new product: secondary.",
          "The insurance agent sells a service and makes no product: tertiary.",
        ],
        answer: "Dairy farming is primary, the sugar mill is secondary, the insurance agent is tertiary.",
      },
      practiceSet: [
        { prompt: "In which sector is a cement factory?", answer: "Secondary" },
        { prompt: "In which sector is a bank's lending business?", answer: "Tertiary" },
        { prompt: "In which sector is a scientist running experiments in a research laboratory, in the five-sector scheme?", answer: "Quaternary" },
        { prompt: "In which sector is building a house?", answer: "Secondary (construction)" },
        { prompt: "Which sector produces the largest share of output in developed countries?", answer: "The tertiary (service) sector" },
      ],
      traps: [
        {
          title: "Construction is secondary",
          body: "Building roads, houses and dams makes a physical thing, so **construction is secondary**. Selling or renting that house afterwards is real estate, which is **tertiary**.",
        },
        {
          title: "Mining is primary, metal working is secondary",
          body: "Digging out iron ore takes it from nature: **primary**. Turning the ore into steel or shaping metal parts makes a product: **secondary**.",
        },
        {
          title: "Quaternary is not the biggest sector",
          body: "Quaternary and quinary are small, top layers of services. When a question asks which sector leads a rich economy, the answer is **tertiary**, the whole service sector.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbxnise-measure",
      name: "From GVA to GDP and national income",
      intuition:
        "Each sector adds value: what it sells minus what it bought from other firms. Add that value added over all sectors and you get GVA. Put product taxes in and take product subsidies out, and you have GDP, the figure in the news. National income goes a few steps further.",
      definition:
        "- **GVA** (gross value added): value of output minus the value of inputs used up, summed over all sectors.\n" +
        "- **GDP at market prices** = GVA + taxes on products − subsidies on products.\n" +
        "- **GNP** = GDP + **net factor income from abroad** (what Indians earn abroad minus what foreigners earn in India).\n" +
        "- **NNP** = GNP − **depreciation** (the wear of machines and buildings in the year).\n" +
        "- **National income** = NNP at factor cost = NNP at market prices − (indirect taxes − subsidies).\n" +
        "- **Real** figures use the constant prices of a base year, so they show the change in quantity. **Nominal** figures use the current year's prices.\n\n" +
        "The **National Statistics Office (NSO)** of the **Ministry of Statistics and Programme Implementation (MoSPI)** publishes India's GDP and GVA every quarter, about two months after the quarter ends, sector by sector. A sector with a minus sign in the real column has shrunk.",
      formula: {
        latex: "\\text{GDP} = \\text{GVA} + \\text{taxes on products} - \\text{subsidies on products}",
        label: "GDP from gross value added",
        symbols: [
          { symbol: "GVA", meaning: "Gross value added by all sectors at basic prices" },
          { symbol: "GDP", meaning: "Gross domestic product at market prices" },
        ],
      },
      authoredExample: {
        prompt:
          "An economy's GVA is ₹280 lakh crore. Taxes on products are ₹32 lakh crore and subsidies on products ₹4 lakh crore. Its citizens earn ₹3 lakh crore less abroad than foreigners earn inside it, and depreciation is ₹30 lakh crore. Find GDP, GNP and NNP, all at market prices.",
        steps: [
          "GDP = 280 + 32 − 4 = ₹308 lakh crore.",
          "Net factor income from abroad is −3, so GNP = 308 − 3 = ₹305 lakh crore.",
          "NNP = GNP − depreciation = 305 − 30 = ₹275 lakh crore.",
        ],
        answer: "GDP ₹308 lakh crore, GNP ₹305 lakh crore, NNP ₹275 lakh crore.",
      },
      pyqExampleId: "571d45aa-d625-44c5-a82d-4d023ed6f270",
      selfCheckExample: {
        prompt: "A country's GDP is ₹200 lakh crore, its net factor income from abroad is +₹5 lakh crore and depreciation is ₹15 lakh crore. Find its NNP at market prices.",
        steps: [
          "GNP = 200 + 5 = ₹205 lakh crore.",
          "NNP = 205 − 15 = ₹190 lakh crore.",
        ],
        answer: "₹190 lakh crore",
      },
      practiceSet: [
        { prompt: "GVA is ₹150 lakh crore, taxes on products ₹20 lakh crore and subsidies on products ₹5 lakh crore. Find GDP.", answer: "₹165 lakh crore" },
        { prompt: "What is subtracted from GNP to get NNP?", answer: "Depreciation" },
        { prompt: "A country's citizens earn less abroad than foreigners earn inside it. Which is larger, its GDP or its GNP?", answer: "GDP (net factor income from abroad is negative)" },
        { prompt: "Real GDP is measured at which prices?", answer: "The constant prices of a base year" },
        { prompt: "Which office publishes India's quarterly GDP estimates?", answer: "The National Statistics Office (NSO) of MoSPI" },
      ],
      traps: [
        {
          title: "GDP is about place, GNP about people",
          body: "GDP counts everything produced **inside** the country, by anyone. GNP adds what the country's own people earn abroad and removes what foreigners earn inside. Net factor income from abroad is the only gap between them.",
        },
        {
          title: "A falling share is not a falling output",
          body: "A minus sign in the quarterly **real GVA** table means that sector actually produced less than a year before. A sector whose share of GDP falls can still be growing, only more slowly than the rest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxnise-shares",
      name: "How India's sector shares moved",
      intuition:
        "At independence most of India's output and almost all its jobs were on farms. Output moved to industry and services much faster than workers did, so farming kept most of the workers while giving a shrinking share of GDP.",
      definition:
        "- **Industry** under the plans: by NCERT's account its share of GDP rose from **11.8% in 1950-51 to 24.6% in 1990-91**. Building up industry was the aim of the plans.\n" +
        "- **Services** also grew over the same years, to about two-fifths of GDP by 1990-91.\n" +
        "- **Agriculture**: over half of GDP in 1950-51, under a fifth by 2016-17, a large and steady fall.\n" +
        "- **Jobs did not follow output.** Before 1991 farming still employed about two-thirds of the workforce, even with a falling share of GDP. In the 2023-24 PLFS about 46% of workers were still in agriculture.\n\n" +
        "When output per worker is low in one sector, that sector's share of jobs is much bigger than its share of output. That gap is the point of most questions here.",
      table: {
        columns: ["Measure", "Figure"],
        rows: [
          { cells: ["Industry's share of GDP, 1950-51 (NCERT)", "11.8%"] },
          { cells: ["Industry's share of GDP, 1990-91 (NCERT)", "24.6%"] },
          { cells: ["Agriculture's share of GDP, 1950-51 to 2016-17", "From over half to under a fifth"], pyqExampleId: "b658ea8d-c2f5-4f24-938a-b265af304cde" },
          { cells: ["Share of workers in agriculture before 1991", "About two-thirds"] },
          { cells: ["Share of workers in agriculture, PLFS 2023-24", "About 46%"] },
        ],
      },
      pyqExampleId: "efed2ed7-a171-47cc-b98c-fcce350b95cb",
      selfCheckExample: {
        prompt: "In a country, farming gives 20% of output but employs 50% of workers. How does output per worker outside farming compare with output per worker in farming?",
        steps: [
          "Farming: 20% of output from 50% of workers, so 20 ÷ 50 = 0.4 of the average output per worker.",
          "Outside farming: 80% of output from 50% of workers, so 80 ÷ 50 = 1.6 of the average.",
          "1.6 ÷ 0.4 = 4.",
        ],
        answer: "Output per worker outside farming is four times that in farming.",
      },
      practiceSet: [
        { prompt: "By NCERT's account, what was industry's share of India's GDP in 1950-51?", answer: "11.8%" },
        { prompt: "By NCERT's account, what was industry's share of India's GDP in 1990-91?", answer: "24.6%" },
        { prompt: "Which sector employed the largest share of Indian workers before 1991?", answer: "Agriculture (about two-thirds of workers)" },
        { prompt: "Which way did agriculture's share of India's GDP move between 1950-51 and 2016-17?", answer: "It fell sharply, from over half to under a fifth" },
      ],
      traps: [
        {
          title: "Share of output is not share of jobs",
          body: "Agriculture's share of **GDP** fell fast, but its share of **workers** fell slowly. Before 1991 it gave a shrinking part of output and still held most of the jobs.",
        },
        {
          title: "Industry and services both rose by 1990",
          body: "Between 1950-51 and 1990-91 both industry and services gained share. A question about what the plans built up wants **industry**, the sector NCERT's figures of 11.8% and 24.6% describe.",
        },
      ],
    },
  ],
};
