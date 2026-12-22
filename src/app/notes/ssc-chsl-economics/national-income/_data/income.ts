import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_XNI_INCOME_NOTE: SubtopicNote = {
  subtopicName: "National Income Accounting",
  title: "National Income Accounting",
  oneLineDefinition:
    "How a country adds up what it produces: gross and net, market price and factor cost, domestic and national, and which goods count at all.",
  whyItMatters:
    "Seven questions in the bank, six of them from the 2025 shifts. Three ask how GDP, NDP, NNP, market price and factor cost link up, two ask what counts as a final good, an intermediate good or personal income, one asks which sector turns raw materials into products, and one asks what a tax cut paid for by borrowing does to spending. Each is settled by one rule, so learn the four adjustments below and the questions become a check against a list.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslxniin-aggregates",
      name: "Four adjustments from GDP to national income",
      intuition:
        "Start from everything produced inside the country at the prices buyers pay. Then make up to three changes: take out the wear on machines, add what Indians earn abroad less what foreigners earn here, and take out the taxes the government adds to prices. Each change has its own name, and SSC swaps them.",
      definition:
        "Three pairs of words, one adjustment each:\n" +
        "- **Gross to net**: subtract **depreciation** (consumption of fixed capital, the wear and tear on machines and buildings). Net value added = gross value added minus depreciation.\n" +
        "- **Domestic to national**: add **net factor income from abroad** (NFIA), the factor income Indians earn abroad minus the factor income foreigners earn in India. NFIA can be negative.\n" +
        "- **Market price to factor cost**: subtract **net indirect taxes** (indirect taxes minus subsidies). **Factor cost** is only the payment to the factors of production: rent, wages, interest and profit, with no tax in it.\n\n" +
        "**National income** is **NNP at factor cost**. **Domestic income** is **NDP at factor cost**.\n\n" +
        "India's newer series (base year 2011-12, from January 2015) splits the taxes in two. **GVA at basic prices** = GVA at factor cost plus net **production** taxes (taxes on the act of producing, such as land revenue). **GDP at market prices** = GVA at basic prices plus net **product** taxes (taxes per unit sold, such as GST).\n\n" +
        "**Nominal GDP** uses this year's prices, **real GDP** a base year's prices. The **GDP deflator** = nominal GDP ÷ real GDP × 100.\n\n" +
        "Who measures it: Dadabhai Naoroji made the first estimate of India's income, for 1867-68. The National Income Committee of 1949 was chaired by P. C. Mahalanobis. Today the National Statistics Office (NSO) under the Ministry of Statistics and Programme Implementation releases the figures.",
      formula: {
        label: "The four adjustments",
        latex:
          "\\text{NDP} = \\text{GDP}-\\text{Dep},\\quad \\text{NNP} = \\text{NDP} + \\text{NFIA},\\quad \\text{FC} = \\text{MP}-\\text{NIT},\\quad \\text{Deflator} = \\frac{\\text{Nominal GDP}}{\\text{Real GDP}} \\times 100",
        symbols: [
          { symbol: "Dep", meaning: "Depreciation, the consumption of fixed capital" },
          { symbol: "NFIA", meaning: "Net factor income from abroad" },
          { symbol: "NIT", meaning: "Net indirect taxes, indirect taxes minus subsidies" },
          { symbol: "MP, FC", meaning: "At market price, at factor cost" },
        ],
      },
      authoredExample: {
        prompt:
          "A country's GDP at market prices is ₹800 crore. Depreciation is ₹60 crore, net factor income from abroad is minus ₹10 crore and net indirect taxes are ₹50 crore. Find its domestic income and its national income.",
        steps: [
          "Gross to net: NDP at market prices = 800 minus 60 = ₹740 crore.",
          "Market price to factor cost: NDP at factor cost = 740 minus 50 = ₹690 crore. This is domestic income.",
          "Domestic to national: NNP at factor cost = 690 plus (minus 10) = ₹680 crore. This is national income.",
        ],
        answer: "Domestic income ₹690 crore, national income ₹680 crore",
      },
      pyqExampleId: "b83f74e8-7afc-413b-875b-540aad758734",
      selfCheckExample: {
        prompt:
          "GVA at basic prices is ₹500 crore, net product taxes are ₹40 crore and net production taxes are ₹15 crore. Find GDP at market prices and GVA at factor cost.",
        steps: [
          "GDP at market prices = GVA at basic prices plus net product taxes = 500 plus 40 = ₹540 crore.",
          "GVA at factor cost = GVA at basic prices minus net production taxes = 500 minus 15 = ₹485 crore.",
        ],
        answer: "GDP at market prices ₹540 crore, GVA at factor cost ₹485 crore",
      },
      practiceSet: [
        { prompt: "NDP at factor cost is ₹900 crore and net factor income from abroad is minus ₹20 crore. What is national income?", answer: "₹880 crore" },
        { prompt: "Which aggregate is called national income in India?", answer: "NNP at factor cost" },
        { prompt: "Indirect taxes are ₹70 crore and subsidies ₹25 crore. By how much does NNP at market prices exceed NNP at factor cost?", answer: "₹45 crore" },
        { prompt: "Nominal GDP is ₹1,200 crore and real GDP is ₹1,000 crore. What is the GDP deflator?", answer: "120" },
        { prompt: "Which item separates a domestic aggregate from a national one?", answer: "Net factor income from abroad" },
        { prompt: "Who chaired India's National Income Committee of 1949?", answer: "P. C. Mahalanobis" },
      ],
      traps: [
        {
          title: "Net indirect taxes come off, never on",
          body: "Going from market price to factor cost you **subtract** net indirect taxes. A statement that adds them to NDP at market price to get domestic income is wrong.",
        },
        {
          title: "Depreciation is the gross to net step",
          body: "Depreciation turns **gross** into **net**. Net indirect taxes turn **market price** into **factor cost**. Mixing the two pairs is the commonest decoy.",
        },
        {
          title: "Factor cost carries no tax at all",
          body: "Factor cost is rent, wages, interest and profit only. Adding net production taxes gives **basic prices**; adding net product taxes on top gives **market prices**.",
        },
        {
          title: "GDP is price times quantity, not price plus quantity",
          body: "The value of output is each final good's **price multiplied by its quantity**, summed over all goods. An option that adds price to quantity is a printed decoy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslxniin-goods",
      name: "Final and intermediate goods, and kinds of income",
      intuition:
        "If the flour a bakery buys were counted and then the bread it bakes were counted too, the flour would be counted twice. So only goods that reach their final user count in GDP. Incomes have their own ladder, from all private income down to what a family can actually spend.",
      definition:
        "**Goods**: the buyer's use decides the kind, not the good's name.\n" +
        "- A **final good** is bought for final consumption or for investment. Only final goods enter GDP.\n" +
        "- An **intermediate good** is used up in producing another good, or bought for resale, within the year. Counting it again would be **double counting**; the **value added method** avoids this by adding only what each firm adds.\n" +
        "- A **capital good** (a machine, a building) is used again and again in production. It is a **final** good, counted as investment.\n\n" +
        "**Incomes**:\n" +
        "- **National income** has two parts: **private income** (income accruing to the private sector) and **public income** (income of the government from its property and enterprises).\n" +
        "- **Personal income** is the part of private income that finally reaches households: private income minus **corporate saving** (profits firms keep) minus **corporation tax**.\n" +
        "- **Personal disposable income** is personal income minus direct taxes paid by persons (income tax) and fees and fines.",
      table: {
        columns: ["Term", "What it is", "Example"],
        rows: [
          { cells: ["Final good", "Bought for consumption or investment", "A school bag bought by a family"] },
          { cells: ["Intermediate good", "Used up in making another good", "Flour bought by a bakery"], pyqExampleId: "2650e3fa-a0f5-4249-907a-bc1f828dca15" },
          { cells: ["Capital good", "Used again and again; counted as final", "A lathe bought by a workshop"] },
          { cells: ["Personal income", "Private income less corporate saving and corporation tax", "Wages and dividends reaching a household"] },
          { cells: ["Personal disposable income", "Personal income less direct personal taxes", "What a household can spend or save"] },
        ],
      },
      pyqExampleId: "6b962acd-bf3c-4abb-aebb-7990ee512fc1",
      selfCheckExample: {
        prompt: "A tea stall buys milk to make tea, and a family buys milk to drink at home. Which purchase is an intermediate good?",
        steps: [
          "The tea stall uses the milk up in making tea, which it then sells.",
          "The family is the final user of its milk.",
        ],
        answer: "The tea stall's milk",
      },
      practiceSet: [
        { prompt: "Why are intermediate goods left out when GDP is added up?", answer: "To avoid counting the same value twice" },
        { prompt: "Is a machine bought by a factory a final good or an intermediate good?", answer: "A final good (a capital good, counted as investment)" },
        { prompt: "What is personal income minus direct personal taxes called?", answer: "Personal disposable income" },
        { prompt: "Which two parts of private income do not reach households?", answer: "Corporate saving and corporation tax" },
        { prompt: "National income is made of private income and which other part?", answer: "Public income" },
      ],
      traps: [
        {
          title: "The use decides, not the good",
          body: "Milk, steel or copper can be final or intermediate. It is intermediate only when a producer uses it up to make something else.",
        },
        {
          title: "A machine is a final good",
          body: "A capital good is not used up in one round of production, so it counts in GDP as investment. Do not mark it intermediate because a firm bought it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslxniin-sectors",
      name: "Sectors of the economy",
      intuition:
        "Follow a cotton shirt back to the field. Growing cotton is the first stage, weaving and stitching the second, and selling and transporting the shirt the third. Two more groups sit on top: the people who create knowledge and the people who take the biggest decisions.",
      definition:
        "- **Primary sector**: uses nature directly. Agriculture, dairy, forestry, fishing. In geography mining is a primary activity too; India's national accounts put mining under industry.\n" +
        "- **Secondary sector** (industry): **processes raw materials** from the primary sector into products. Manufacturing, construction, and electricity, gas and water supply.\n" +
        "- **Tertiary sector** (services): trade, transport, banking, insurance, communication. It gives more than half of India's output, while agriculture still employs the largest share of its workers.\n" +
        "- **Quaternary**: knowledge-based services, such as research, information technology and consulting.\n" +
        "- **Quinary**: the highest level of decision making (senior executives, top government officials). These are called gold collar jobs.\n\n" +
        "Speed move: ask what the worker does with the thing. Takes it from nature: primary. Changes its form: secondary. Serves people with it: tertiary.",
      table: {
        columns: ["Sector", "What it does", "Example"],
        rows: [
          { cells: ["Primary", "Takes from nature", "A fisherman, a cotton grower"] },
          { cells: ["Secondary", "Turns raw materials into products", "A cement plant, a sugar mill"] },
          { cells: ["Tertiary", "Provides services", "A bank, a bus company"] },
          { cells: ["Quaternary", "Creates and handles knowledge", "A research laboratory"] },
          { cells: ["Quinary", "Takes top level decisions", "A company's chief executive"] },
        ],
      },
      pyqExampleId: "a34950c8-6ea7-45d0-9d37-522276cdce44",
      selfCheckExample: {
        prompt: "In the five-sector scheme, to which sector does a laboratory that designs new medicines belong?",
        steps: ["It creates new knowledge rather than making or selling the medicine.", "Knowledge-based services are quaternary."],
        answer: "Quaternary",
      },
      practiceSet: [
        { prompt: "To which sector does a power station belong?", answer: "The secondary sector" },
        { prompt: "To which sector does a bank's lending belong?", answer: "The tertiary sector" },
        { prompt: "Which sector's jobs are called gold collar jobs?", answer: "The quinary sector" },
        { prompt: "Which sector gives more than half of India's output?", answer: "The tertiary (services) sector" },
      ],
      traps: [
        {
          title: "Construction and electricity are secondary",
          body: "Building houses and supplying electricity change raw materials into a product, so they sit in the **secondary** sector, not with services.",
        },
        {
          title: "Quaternary is knowledge, quinary is decisions",
          body: "Research and information work are **quaternary**. Only the top decision makers are **quinary**.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslxniin-multiplier",
      name: "Spending, the multiplier and a borrowed tax cut",
      intuition:
        "When a household gets an extra rupee, it spends part of it and saves the rest. The part it spends becomes someone else's income, who spends part again. So one rupee of new spending grows into several rupees of income, and a tax cut that leaves people more to spend starts the same chain.",
      definition:
        "- The **marginal propensity to consume** (MPC) is the share of an extra rupee of income that is spent; the **marginal propensity to save** (MPS) is the share saved. **MPC + MPS = 1**.\n" +
        "- The **investment multiplier** is \\(k = \\frac{1}{1-MPC} = \\frac{1}{MPS}\\). A rise in investment raises income by k times as much.\n" +
        "- A **tax cut** raises income by \\(\\frac{MPC}{1-MPC}\\) times the cut, a little less than the investment multiplier, because part of the tax saved is saved again.\n\n" +
        "**A tax cut paid for by borrowing (a budget deficit)**:\n" +
        "- The **traditional view**: households have more disposable income, so they **spend more**. Demand and output rise in the short run, and national saving falls.\n" +
        "- The **Ricardian view** (named after David Ricardo, argued in modern form by Robert Barro): households expect higher taxes later to repay the debt, so they **save** the tax cut and spending does not change.",
      formula: {
        label: "Multiplier",
        latex: "MPC + MPS = 1,\\quad k = \\frac{1}{1-MPC} = \\frac{1}{MPS},\\quad \\Delta Y = k \\times \\Delta I",
        symbols: [
          { symbol: "MPC", meaning: "Marginal propensity to consume" },
          { symbol: "MPS", meaning: "Marginal propensity to save" },
          { symbol: "\\(\\Delta Y\\), \\(\\Delta I\\)", meaning: "Change in income, change in investment" },
        ],
      },
      authoredExample: {
        prompt: "In an economy the MPC is 0.75. Investment rises by ₹40 crore. By how much does income rise?",
        steps: [
          "\\(k = \\frac{1}{1-0.75} = \\frac{1}{0.25} = 4\\).",
          "\\(\\Delta Y = 4 \\times 40 = 160\\).",
        ],
        answer: "₹160 crore",
      },
      pyqExampleId: "3b497d13-9368-4065-8343-7c6cc72d504c",
      selfCheckExample: {
        prompt: "The MPS of an economy is 0.2. What is the investment multiplier, and how much does income rise if investment grows by ₹30 crore?",
        steps: ["\\(k = \\frac{1}{MPS} = \\frac{1}{0.2} = 5\\).", "\\(\\Delta Y = 5 \\times 30 = 150\\)."],
        answer: "Multiplier 5, income rises by ₹150 crore",
      },
      practiceSet: [
        { prompt: "If the MPC is 0.9, what is the investment multiplier?", answer: "10" },
        { prompt: "The MPC is 0.6. What is the MPS?", answer: "0.4" },
        { prompt: "The investment multiplier is 4 and investment rises by ₹25 crore. By how much does income rise?", answer: "₹100 crore" },
        { prompt: "Under the Ricardian view, what do households do with a tax cut paid for by government borrowing?", answer: "They save it, so spending does not change" },
        { prompt: "Under the traditional view, what happens to national saving when the government cuts taxes and borrows?", answer: "It falls" },
      ],
      traps: [
        {
          title: "The multiplier divides by MPS",
          body: "\\(k = \\frac{1}{MPS}\\), not \\(\\frac{1}{MPC}\\). With an MPC of 0.8 the multiplier is 5, not 1.25.",
        },
        {
          title: "Only the Ricardian view says spending stays the same",
          body: "The **traditional** view says a borrowed tax cut makes consumers **spend more**. The claim that they save it all is the **Ricardian** view.",
        },
      ],
    },
  ],
};
