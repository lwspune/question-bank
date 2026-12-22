import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_SI_GDP_NOTE: SubtopicNote = {
  subtopicName: "Comparing the Three Sectors",
  title: "Comparing the Three Sectors: Final Goods and GDP",
  oneLineDefinition:
    "To compare the sectors we add up the value of the final goods and services each one produces in a year; the total of the three is the country's GDP.",
  whyItMatters:
    "3 questions, all written answers: 2024 asked how the value of production is calculated, with an example; 2025 gave a table of the three sectors and asked for the GDP and a difference; 2026 asked why intermediate goods are left out of GDP. Expect one of these every year.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxsi-final-goods",
      name: "Final goods, intermediate goods and why we count only one",
      intuition:
        "Cotton becomes yarn, yarn becomes cloth. When you pay for the cloth, its price already covers the cotton and the yarn. Count the cotton and the yarn again, and you have paid for them twice on paper.",
      definition:
        "- We cannot add cars to computers, so we add their **values** (quantity × price).\n" +
        "- **Final goods** are goods that reach the consumer, such as biscuits.\n" +
        "- **Intermediate goods** are used up in making final goods, such as the wheat and the flour that go into biscuits.\n" +
        "- The value of a final good **already includes** the value of every intermediate good used to make it.\n" +
        "- So only final goods and services are counted. Counting the intermediate goods too would count the same thing a number of times: as wheat, as flour and again as biscuits.",
      formula: {
        label: "What goes into the count",
        latex: "\\text{value counted} = \\text{value of FINAL goods and services only}",
      },
      authoredExample: {
        prompt: "A farmer sells cotton to a spinning mill for Rs 60. The mill sells the yarn to a weaver for Rs 90. The weaver sells the cloth to customers for Rs 200. What value should be counted, and why?",
        steps: [
          "The cloth reaches the customer, so it is the final good. Cotton and yarn are intermediate goods.",
          "The Rs 200 price of the cloth already covers the yarn, and the yarn's price covers the cotton.",
          "Adding all three gives \\(60 + 90 + 200 = 350\\) rupees, which counts the cotton and yarn again.",
          "So only the final good is counted: Rs 200.",
        ],
        answer: "Rs 200, the value of the cloth alone; adding Rs 350 would count the cotton and yarn twice",
      },
      selfCheckExample: {
        prompt: "Sugarcane is sold to a mill for Rs 30, the mill sells sugar to a sweet maker for Rs 70, and the sweets are sold to customers for Rs 180. What value goes into the count of production?",
        steps: [
          "Sweets reach the customer: the final good.",
          "Sugarcane and sugar are used up in making the sweets: intermediate goods.",
          "Count the final good only.",
        ],
        answer: "Rs 180, not \\(30 + 70 + 180 = 280\\) rupees",
      },
      practiceSet: [
        { prompt: "In making bread, is the flour a final good or an intermediate good?", answer: "An intermediate good" },
        { prompt: "What is the value of 500 kg of rice sold at Rs 40 per kg?", answer: "\\(500 \\times 40 = 20{,}000\\) rupees" },
        { prompt: "Which goods are counted in GDP: all goods, or only final goods and services?", answer: "Only final goods and services" },
      ],
      pyqExampleId: "a8d97fd6-e3d0-4b2b-beb8-839e9df869e8",
      traps: [
        {
          title: "Adding every sale along the chain",
          body: "Adding the price at every step counts the early goods again and again. Count only the price of the good that reaches the consumer.",
        },
        {
          title: "Forgetting the example",
          body: "\"Explain with a suitable example\" carries marks for the example. Give a short chain of three steps and name which good is final.",
        },
        {
          title: "Adding numbers of goods",
          body: "You cannot add 10 cars to 200 computers. Production is measured by value, quantity times price.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxsi-gdp-total",
      name: "GDP: adding the three sectors",
      intuition:
        "Each sector's production in a year is the value of its final goods and services. Put the three totals together and you have the size of the whole economy for that year.",
      definition:
        "- The value of final goods and services produced in a sector during a year is that **sector's total production** for the year.\n" +
        "- **Gross Domestic Product (GDP):** the value of all final goods and services produced **within a country** during a particular year. It is the sum of the production of the three sectors.\n" +
        "- GDP shows **how big the economy is**.\n" +
        "- In India GDP is measured by a **central government ministry**, with the help of government departments of all the states and union territories.\n" +
        "- In a table question, add the three sectors for GDP; subtract one sector from another for \"how much more\"; divide a sector by GDP and multiply by 100 for its share.",
      formula: {
        label: "GDP from the three sectors",
        latex: "\\text{GDP} = \\text{Primary} + \\text{Secondary} + \\text{Tertiary}",
        symbols: [
          { symbol: "\\(\\text{GDP}\\)", meaning: "Gross Domestic Product, the value of all final goods and services in a year" },
        ],
      },
      authoredExample: {
        prompt: "In a year a country's primary sector produced Rs 45,000 crore, its secondary sector Rs 75,000 crore and its tertiary sector Rs 1,80,000 crore. Find the GDP and the tertiary sector's share of it.",
        steps: [
          "GDP \\(= 45{,}000 + 75{,}000 + 1{,}80{,}000 = 3{,}00{,}000\\) crore rupees.",
          "Tertiary share \\(= \\dfrac{1{,}80{,}000}{3{,}00{,}000} \\times 100\\)",
          "\\(= 60\\) per cent.",
        ],
        answer: "GDP is Rs 3,00,000 crore, and the tertiary sector gives 60 per cent of it",
      },
      selfCheckExample: {
        prompt: "A country's GDP is Rs 2,00,000 crore. Its primary sector produced Rs 30,000 crore and its secondary sector Rs 70,000 crore. What did the tertiary sector produce?",
        steps: [
          "Tertiary \\(= \\text{GDP} - \\text{Primary} - \\text{Secondary}\\)",
          "\\(= 2{,}00{,}000 - 30{,}000 - 70{,}000 = 1{,}00{,}000\\) crore rupees.",
        ],
        answer: "Rs 1,00,000 crore, half of the GDP",
      },
      practiceSet: [
        { prompt: "A country's GDP is Rs 2,40,000 crore, of which the tertiary sector gives Rs 1,30,000 crore. How much do the primary and secondary sectors give together?", answer: "\\(2{,}40{,}000 - 1{,}30{,}000 = 1{,}10{,}000\\) crore rupees" },
        { prompt: "A country's GDP is Rs 1,00,000 crore and its primary sector produced Rs 20,000 crore. What share of GDP came from the primary sector?", answer: "\\(\\dfrac{20{,}000}{1{,}00{,}000} \\times 100 = 20\\) per cent" },
        { prompt: "Who measures GDP in India?", answer: "A central government ministry, with the help of the departments of all the states and union territories" },
      ],
      pyqExampleId: "8aa8f5b1-3f03-4a45-88f6-4efb9d621481",
      traps: [
        {
          title: "Dropping the unit",
          body: "Write the unit given in the table, such as crore rupees, after every answer. A bare number loses part of the mark.",
        },
        {
          title: "Misreading Indian commas",
          body: "1,80,000 is one lakh eighty thousand. Line up the digits before adding: 45,000 + 75,000 + 1,80,000 = 3,00,000.",
        },
        {
          title: "Adding up several years",
          body: "GDP counts what is produced within the country in one year, not over many years.",
        },
      ],
    },
  ],
};
