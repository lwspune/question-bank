import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_ES_CG_ENVIRONMENT_NOTE: SubtopicNote = {
  subtopicName: "Environment, Health and Economy",
  title: "Environment, Health and Economy",
  oneLineDefinition:
    "Greenhouse gases and the treaties that limit them, nutrition and population pyramids, and the basic economic terms UCEED sets as true-or-false statements.",
  whyItMatters:
    "This page has 9 questions, from 2015 to 2018, 4 of them EASY and 5 MODERATE. Most list statements and ask which are true, so one wrong word, a date or a name, decides each one.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucecg-greenhouse",
      name: "Greenhouse gases and environmental treaties",
      intuition:
        "Greenhouse gases let sunlight in but trap the heat the earth gives off. UCEED asks which gases count, what causes them, what a carbon footprint is, and which treaty did what.",
      definition:
        "- **Greenhouse gases** absorb infrared (heat) radiation: **carbon dioxide**, **methane** (cattle, rice fields, landfills), **nitrous oxide** (mainly from nitrogen fertilisers), **ozone**, **water vapour** and the man-made **CFCs**. Oxygen and nitrogen, the main gases of air, are not greenhouse gases.\n" +
        "- **Causes and effects:** burning fossil fuels and **cutting forests** add carbon dioxide (fewer trees absorb less of it); warming melts land ice and expands sea water, so **sea level rises**.\n" +
        "- **Carbon footprint:** the total greenhouse gas released by a person, product or activity, given as carbon dioxide equivalent.\n" +
        "- **Treaties:** **Ramsar Convention** (1971, wetlands); **Vienna Convention** (1985) and **Montreal Protocol** (1987), both to protect the **ozone layer** by phasing out CFCs; **Kyoto Protocol** (1997) and **Paris Agreement** (2015), to cut greenhouse gas emissions.",
      table: {
        columns: ["Treaty", "Year", "Purpose"],
        rows: [
          { cells: ["Ramsar Convention", "1971", "Wetlands"] },
          { cells: ["Vienna Convention", "1985", "Ozone layer"] },
          { cells: ["Montreal Protocol", "1987", "Phase out CFCs, ozone layer"] },
          { cells: ["Kyoto Protocol", "1997", "Cut greenhouse gas emissions"] },
          { cells: ["Paris Agreement", "2015", "Hold warming well below 2 degrees C"] },
        ],
      },
      selfCheckExample: {
        prompt: "A statement says: deforestation lowers the carbon dioxide in the air. True or false?",
        steps: ["Trees absorb carbon dioxide; cutting them, and often burning them, leaves more of it in the air."],
        answer: "False: deforestation raises carbon dioxide",
      },
      practiceSet: [
        { prompt: "Which treaty is about wetlands?", answer: "The Ramsar Convention (1971)" },
        { prompt: "What is the main human source of nitrous oxide?", answer: "Nitrogen fertilisers and farming" },
        { prompt: "Is methane a greenhouse gas?", answer: "Yes" },
      ],
      pyqExampleId: "ccd53c7c-a019-45dc-bed6-adafac6b5963",
      traps: [
        {
          title: "Ozone is a greenhouse gas",
          body: "Ozone protects us from ultraviolet light high up, but it also traps heat. Oxygen does not.",
        },
        {
          title: "Montreal is ozone, Kyoto is climate",
          body: "The Montreal Protocol phases out ozone-damaging CFCs. Cutting carbon dioxide and other greenhouse gases is Kyoto and Paris.",
        },
        {
          title: "Toxic is not greenhouse",
          body: "Chlorine and hydrogen sulphide are poisonous, but they are not counted as greenhouse gases.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucecg-health-population",
      name: "Nutrition and population pyramids",
      intuition:
        "A population pyramid stacks a country's people by age, men on one side and women on the other. Its shape tells you birth rate, life expectancy and how developed the country is.",
      definition:
        "- **Wide base, narrowing fast** (a triangle): many births, many deaths at each age; **high growth, low life expectancy**; typical of a developing country.\n" +
        "- **Nearly straight sides** (a column): births and deaths balanced; **low or no growth**; typical of a developed country.\n" +
        "- **Narrow base, wider middle and top** (an urn): fewer births than before and long lives; an **ageing society**, as in Japan.\n" +
        "- **Deficiency diseases:** **kwashiorkor** = lack of protein (swollen belly); **marasmus** = lack of total energy, protein and calories (wasting); **scurvy** = vitamin C; **rickets** = vitamin D; **night blindness** = vitamin A; **beriberi** = vitamin B1; **pellagra** = niacin (B3); **anaemia** = iron. **Anorexia** is an eating disorder.",
      table: {
        columns: ["Pyramid shape", "What it means"],
        rows: [
          { cells: ["Wide base, steep sides", "High births, high growth, short lives"] },
          { cells: ["Straight sides", "Stable population, developed country"] },
          { cells: ["Narrow base, wide top", "Ageing society, falling births"] },
        ],
      },
      selfCheckExample: {
        prompt: "A child's diet has enough calories but almost no protein, and the belly has swollen. Which disease is this?",
        steps: ["Protein lack with enough calories, and swelling, is kwashiorkor."],
        answer: "Kwashiorkor",
      },
      practiceSet: [
        { prompt: "Lack of which vitamin causes scurvy?", answer: "Vitamin C" },
        { prompt: "What does a narrow base on a population pyramid show?", answer: "Fewer births than before" },
        { prompt: "Pellagra is caused by a lack of what?", answer: "Niacin (vitamin B3)" },
      ],
      pyqExampleId: "c579ce2d-b82f-400b-9cd9-13e90ab862c7",
      traps: [
        {
          title: "Marasmus is total hunger",
          body: "Kwashiorkor is mainly protein lack, with swelling; marasmus is lack of energy from all food, with wasting.",
        },
        {
          title: "Read the base first",
          body: "The base of a pyramid is the newborns. Its width tells you the birth rate before anything else.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucecg-economy",
      name: "Basic economic terms",
      intuition:
        "Economy statements test whether you know a definition exactly. Most false statements change one word: the most urgent need becomes the least, or a deficit becomes the wrong difference.",
      definition:
        "- **Law of diminishing marginal utility:** each extra unit of the same thing gives less satisfaction than the one before.\n" +
        "- **Scarcity:** wants are unlimited and resources limited, so a rational consumer meets the **most urgent** needs first.\n" +
        "- **Budget deficit:** total expenditure minus total receipts. **Fiscal deficit:** total expenditure minus receipts other than borrowing.\n" +
        "- **Devaluation:** a government deliberately lowers its currency's official value against others; exports get cheaper, imports dearer.\n" +
        "- **Inflation:** a general rise in prices. **GDP:** the value of all final goods and services produced in a country in a year.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Diminishing marginal utility", "Each extra unit satisfies less"] },
          { cells: ["Budget deficit", "Expenditure minus receipts"] },
          { cells: ["Devaluation", "Lowering a currency's official value"] },
          { cells: ["Inflation", "A general rise in prices"] },
        ],
      },
      selfCheckExample: {
        prompt: "After devaluation of the rupee, do Indian exports become cheaper or dearer for buyers abroad?",
        steps: ["Devaluation lowers the rupee's value, so foreign buyers get more rupees for their money."],
        answer: "Cheaper",
      },
      practiceSet: [
        { prompt: "Does a rational consumer satisfy the most or least urgent needs first?", answer: "The most urgent" },
        { prompt: "Define a budget deficit.", answer: "Total expenditure minus total receipts" },
        { prompt: "What is inflation?", answer: "A general rise in prices" },
      ],
      pyqExampleId: "b4732410-89a2-4e44-bc80-047bd8e89e74",
      traps: [
        {
          title: "Devaluation is not agreed with the IMF",
          body: "Devaluation is a country's own decision to lower its currency's value. A statement calling it a value fixed with the IMF and World Bank is false.",
        },
        {
          title: "Most urgent, not least",
          body: "Scarcity makes a rational consumer meet the most urgent needs first. A statement saying least urgent is false.",
        },
        {
          title: "Budget versus fiscal deficit",
          body: "The budget deficit counts all receipts. The fiscal deficit leaves out borrowing. Do not swap the two.",
        },
      ],
    },
  ],
};
