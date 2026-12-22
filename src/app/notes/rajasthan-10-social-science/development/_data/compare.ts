import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_DV_COMPARE_NOTE: SubtopicNote = {
  subtopicName: "How to Compare Different Countries or States",
  title: "Comparing Countries: Per Capita Income and Its Limits",
  oneLineDefinition:
    "Countries are compared by their average income, the total income divided by the population, also called per capita income; because an average hides how income is shared, the UNDP also compares education and health.",
  whyItMatters:
    "1 question: a 2023 fill in the blank on the three things the UNDP's Human Development Report compares (educational level, health status and per capita income). Know what per capita income is and why it is not enough.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxdv-average-income",
      name: "Average income, and why the UNDP looks further",
      intuition:
        "A country with many people can have a huge total income and still have poor citizens. To compare fairly, share the total income equally among all the people. But a fair share on paper does not mean a fair share in real life, so we look at more than income.",
      definition:
        "- The **total income** of a country is the income of all its residents. But a country with more people will usually earn more in total, so the total tells us little about how much one ordinary person gets.\n" +
        "- So we compare the **average income**: total income divided by total population. The average income is also called **per capita income**.\n" +
        "- The **World Bank** uses per capita income to classify countries in its World Development Reports. In 2019, countries with US$ 49,300 a year and above were **high income (rich) countries**; those with US$ 2,500 or less were **low income countries**. India, at about US$ 6,700, was a **low middle income** country.\n" +
        "- **Averages hide disparities.** Two countries can have the same average while one shares income fairly and the other has one very rich person and many poor ones.\n" +
        "- So the **Human Development Report** of the **UNDP** compares countries on three things: **educational levels** of the people, their **health status** and **per capita income**.",
      formula: {
        label: "Average (per capita) income",
        latex: "\\text{Per capita income} = \\dfrac{\\text{Total income of the country}}{\\text{Total population of the country}}",
      },
      authoredExample: {
        prompt: "A district has 5,000 people and a total income of Rs 9,00,00,000 in a year. Find its per capita income.",
        steps: [
          "Given: total income = Rs 9,00,00,000; population = 5,000.",
          "Formula: per capita income = total income divided by total population.",
          "Substitution: \\(\\dfrac{9{,}00{,}00{,}000}{5{,}000} = 18{,}000\\).",
        ],
        answer: "Rs 18,000 a year for each person",
      },
      selfCheckExample: {
        prompt: "The five citizens of Country C each earn Rs 8,000 a month. In Country D, four citizens earn Rs 1,000 each and one earns Rs 36,000. Find both averages and say where you would rather live.",
        steps: [
          "Country C: total = \\(5 \\times 8{,}000 = 40{,}000\\), average = \\(\\dfrac{40{,}000}{5} = 8{,}000\\).",
          "Country D: total = \\(4 \\times 1{,}000 + 36{,}000 = 40{,}000\\), average = \\(8{,}000\\).",
          "The averages are the same, but in D four of the five people are poor.",
        ],
        answer: "Both averages are Rs 8,000; Country C is better because its income is shared equally",
      },
      practiceSet: [
        { prompt: "A town of 800 people has a total income of Rs 1,12,00,000. Find its per capita income.", answer: "\\(\\dfrac{1{,}12{,}00{,}000}{800} = 14{,}000\\), so Rs 14,000" },
        { prompt: "What is another name for average income?", answer: "Per capita income" },
        { prompt: "Which body classifies countries by per capita income in its World Development Reports?", answer: "The World Bank" },
        { prompt: "In which income group did India fall in 2019?", answer: "Low middle income countries" },
      ],
      pyqExampleId: "fa40e332-eb27-4331-981a-028033e48333",
      traps: [
        {
          title: "Dividing by the workers only",
          body: "Per capita means per head. Divide the total income by the whole population, children and old people included, not by the number of earners.",
        },
        {
          title: "The World Bank and the UNDP mixed up",
          body: "The World Bank classifies countries by per capita income alone. The UNDP's Human Development Report adds education and health. Do not give the Human Development Report to the World Bank.",
        },
      ],
    },
  ],
};
