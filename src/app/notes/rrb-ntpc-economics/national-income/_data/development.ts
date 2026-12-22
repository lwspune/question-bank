import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_XNI_DEVELOPMENT_NOTE: SubtopicNote = {
  subtopicName: "Growth, Development and Human Development",
  title: "Growth, Development and the HDI",
  oneLineDefinition:
    "Why the old test of development was a rising income per head, what infrastructure and rural development add, and how the Human Development Index and its four approaches widen the idea.",
  whyItMatters:
    "Seven questions in the bank: three on what development means (income per head, infrastructure, rural development), three on the HDI, who created it and India's value for 2023, and one on the four approaches to human development.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbxnidv-percapita",
      name: "Income per head and the old test of development",
      intuition:
        "A bigger national income means little if the population grew just as fast. So the traditional test of development was income per head after taking out price rises: real per capita income. It rises only when income grows faster than population.",
      definition:
        "- **Per capita income** = national income ÷ population.\n" +
        "- **Traditional view of development**: a sustained rise in **real per capita income**. Total income, jobs and factory output were seen as the means, not the measure.\n" +
        "- **Quick rule**: growth of per capita income ≈ growth of income − growth of population (good when both rates are small).\n" +
        "- **Growth** is a rise in output and income. **Development** is wider: it also asks about health, education, equality and choice.\n" +
        "- **Economic infrastructure**: energy, transport, communication, banking. Its output (power, freight, phone links, credit) is an input for every other sector, so it raises the productivity of all of them directly.\n" +
        "- **Social infrastructure**: schools, hospitals, housing, sanitation. It builds human capital.\n" +
        "- **Rural development** aims at **economic growth with social justice**: better incomes in villages along with less poverty and inequality, and schools, health and roads for rural people.",
      formula: {
        latex: "\\text{Per capita income} = \\frac{\\text{National income}}{\\text{Population}}",
        label: "Per capita income",
        symbols: [
          { symbol: "National income", meaning: "Income of the whole country in a year, in real terms for the development test" },
          { symbol: "Population", meaning: "Number of people in the country that year" },
        ],
      },
      authoredExample: {
        prompt:
          "A country's real national income rises from ₹50 lakh crore to ₹53 lakh crore in a year, while its population rises from 100 crore to 102 crore. Find the per capita income in each year and its growth. Check the answer with the quick rule.",
        steps: [
          "First year: 50 lakh crore ÷ 100 crore = 50,00,000 ÷ 100 = ₹50,000.",
          "Second year: 53 lakh crore ÷ 102 crore = 53,00,000 ÷ 102 ≈ ₹51,961.",
          "Growth: 51,961 ÷ 50,000 ≈ 1.039, so about 3.9%.",
          "Quick rule: income grew 6% and population 2%, so per capita growth ≈ 6 − 2 = 4%. It matches.",
        ],
        answer: "About ₹50,000 and ₹51,961; per capita income grew about 3.9%.",
      },
      pyqExampleId: "7014336b-2be2-4c19-8be2-79ee9dc68d47",
      selfCheckExample: {
        prompt: "A country's real national income grows 5% in a year and its population also grows 5%. By the traditional test, has it developed that year?",
        steps: [
          "Per capita growth ≈ 5 − 5 = 0%.",
          "Real income per head has not risen, and that rise is the traditional test.",
        ],
        answer: "No. Real per capita income stayed about the same.",
      },
      practiceSet: [
        { prompt: "A country's national income is ₹240 lakh crore and its population 150 crore. Find its per capita income.", answer: "₹1,60,000" },
        { prompt: "National income grows 7% and population 1%. Roughly how fast does per capita income grow?", answer: "About 6%" },
        { prompt: "Is a hospital economic infrastructure or social infrastructure?", answer: "Social infrastructure" },
        { prompt: "Is a power grid economic infrastructure or social infrastructure?", answer: "Economic infrastructure" },
        { prompt: "Rural development aims at economic growth together with what?", answer: "Social justice" },
      ],
      traps: [
        {
          title: "Total income is not the test",
          body: "A rise in **total** national income can be eaten up by population growth. The traditional measure is real income **per head**.",
        },
        {
          title: "Infrastructure adds to output, it does not limit it",
          body: "Power, transport and communication are inputs to every sector. Their direct contribution is their own output used in production, which **raises** productivity everywhere.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxnidv-hdi",
      name: "The Human Development Index",
      intuition:
        "Two countries with the same income can differ a lot in how long and how well their people live. The HDI puts health and schooling next to income in one number between 0 and 1.",
      definition:
        "- The concept of human development and the **HDI** were created by the Pakistani economist **Mahbub ul Haq**. The Indian economist **Amartya Sen** worked with him.\n" +
        "- The first **Human Development Report** came out in **1990**, published by the **UNDP** (United Nations Development Programme), which still publishes it.\n" +
        "- Three dimensions: a **long and healthy life** (life expectancy at birth), **knowledge** (expected and mean years of schooling) and a **decent standard of living** (gross national income per head, in purchasing power terms).\n" +
        "- The HDI lies between **0 and 1**; nearer 1 is better.\n" +
        "- The **Human Development Report 2025** put India's HDI for **2023** at **0.685**, rank **130 of 193** countries.",
      table: {
        columns: ["Item", "Fact"],
        rows: [
          { cells: ["Created by", "Mahbub ul Haq"], pyqExampleId: "3283b9f8-f361-4e6d-9bf1-00ea7b28bb20" },
          { cells: ["Worked with him", "Amartya Sen"] },
          { cells: ["First report", "1990, UNDP"] },
          { cells: ["Health", "Life expectancy at birth"] },
          { cells: ["Knowledge", "Expected and mean years of schooling"] },
          { cells: ["Standard of living", "Gross national income per head"] },
          { cells: ["India for 2023 (HDR 2025)", "0.685, rank 130 of 193"], pyqExampleId: "ebea09fb-fc4e-40e5-8709-f5e5e79d5302" },
        ],
      },
      pyqExampleId: "3ce2f710-27f1-4194-b7ec-2c3a36f60cc6",
      selfCheckExample: {
        prompt: "A question lists four measures: years of schooling, life expectancy, income per head and the rate of inflation. Which one is not part of the HDI?",
        steps: [
          "The HDI's three dimensions are health (life expectancy), knowledge (years of schooling) and living standard (income per head).",
          "Inflation is in none of them.",
        ],
        answer: "The rate of inflation",
      },
      practiceSet: [
        { prompt: "Which UN body publishes the Human Development Report?", answer: "UNDP (United Nations Development Programme)" },
        { prompt: "In which year did the first Human Development Report appear?", answer: "1990" },
        { prompt: "Between which two values does the HDI lie?", answer: "0 and 1" },
        { prompt: "Which indicator stands for health in the HDI?", answer: "Life expectancy at birth" },
        { prompt: "Which Indian economist worked with Mahbub ul Haq on human development?", answer: "Amartya Sen" },
      ],
      traps: [
        {
          title: "Haq created it, Sen helped",
          body: "When both names are options for who **introduced** or **pioneered** human development, the answer is **Mahbub ul Haq**. Amartya Sen worked with him and is the name for the capability approach.",
        },
        {
          title: "The HDI is not a poverty index",
          body: "The HDI measures what a country **achieves** in health, schooling and income. Counting the poor by their **deprivations** is the job of the Multidimensional Poverty Index.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxnidv-approaches",
      name: "The four approaches to human development",
      intuition:
        "People have looked at human development in four ways: through income, through what the government spends on people, through basic needs, and through what people are able to do. Each approach is tied to one name or body.",
      definition:
        "NCERT's Class 12 Geography names **four** approaches:\n" +
        "- **Income approach**: the oldest. Human development is linked to income; more income means more freedom.\n" +
        "- **Welfare approach**: people are the **beneficiaries** of development. The government spends on education, health, social security and amenities.\n" +
        "- **Basic needs (minimum needs) approach**: first proposed by the **ILO** (International Labour Organization). It named six basic needs: health, education, food, water supply, sanitation and housing.\n" +
        "- **Capability approach**: linked with **Amartya Sen**. Building people's capabilities in health, education and access to resources is the key to human development.",
      table: {
        columns: ["Approach", "Main idea", "Linked with"],
        rows: [
          { cells: ["Income", "More income, more freedom", "The oldest approach"] },
          { cells: ["Welfare", "People as beneficiaries of state spending", "Spending on education, health, security"] },
          { cells: ["Basic needs", "Six needs such as food, water and housing", "ILO"] },
          { cells: ["Capability", "Build people's capabilities", "Amartya Sen"] },
        ],
      },
      pyqExampleId: "a68be891-6f45-43eb-ad8e-b49acfd5e341",
      selfCheckExample: {
        prompt: "A state judges how far its people have come by how much it spends each year on schools, hospitals and pensions for them. Which approach to human development is this?",
        steps: [
          "The people are treated as receivers of government spending.",
          "That is the welfare approach.",
        ],
        answer: "The welfare approach",
      },
      practiceSet: [
        { prompt: "Which body first proposed the basic needs approach to human development?", answer: "The ILO (International Labour Organization)" },
        { prompt: "Which approach to human development is linked with Amartya Sen?", answer: "The capability approach" },
        { prompt: "Which is the oldest approach to human development?", answer: "The income approach" },
        { prompt: "How many basic needs did the basic needs approach name?", answer: "Six" },
      ],
      traps: [
        {
          title: "Four approaches, not three",
          body: "The NCERT list has **four**: income, welfare, basic needs and capability. An option that drops basic needs, or adds rights or sustainability, does not match it.",
        },
        {
          title: "Minimum needs is the same as basic needs",
          body: "An option may say **minimum needs** where the book says **basic needs**. It is the same approach, the one first proposed by the ILO.",
        },
      ],
    },
  ],
};
