import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 10 Social Science (Economics): Development. Statements checked
 * against the NCERT text. Most-asked years and marks from the CBSE board
 * past-paper questions in the bank, 2022-2026.
 */
const sheet: RevisionSheet = {
  "examSlug": "cbse-10",
  "subjectName": "Social Science",
  "subjectRoute": "social-science",
  "chapterName": "Development",
  "chapterSlug": "development",
  "source": "NCERT Understanding Economic Development (CBSE Class 10), Chapter 1",
  "keyPoints": [
    {
      "term": "Different people, different goals",
      "text": "Persons have different developmental goals because their life situations differ. Landless labourers want more days of work and better wages; prosperous farmers want higher support prices for crops and cheap labour."
    },
    {
      "term": "Conflicting goals",
      "text": "What is development for one may not be development for another, and may even be **destructive**. Industrialists may want dams for electricity, but tribals are displaced when their land is submerged."
    },
    {
      "term": "Income and other goals",
      "text": "People want more income, but also equal treatment, freedom, security and respect. Quality of life depends on non-material things too."
    },
    {
      "term": "Per capita (average) income",
      "text": "Total income of a country divided by its total population. Used to compare countries because total income does not tell what an average person earns when populations differ."
    },
    {
      "term": "World Bank classification",
      "text": "World Development Report (2019 figures): per capita income of US$ 49,300 a year and above is **high income**; US$ 2500 or less is **low income**. India, at US$ 6700, is a **low middle income** country."
    },
    {
      "term": "Limitation of average income",
      "text": "It does not show how income is distributed. Two countries can have the same average while one has very unequal incomes."
    },
    {
      "term": "Infant Mortality Rate (IMR)",
      "text": "Number of children who die before the age of one year as a proportion of 1000 live children born in that year. Kerala has a low IMR."
    },
    {
      "term": "Literacy Rate and Net Attendance Ratio",
      "text": "**Literacy Rate:** proportion of literate population in the 7-and-above age group. **Net Attendance Ratio:** children aged 14 and 15 attending school as a percentage of all children of that age group."
    },
    {
      "term": "Public facilities",
      "text": "Money cannot buy all you need to live well, such as a pollution free environment or protection from infectious diseases. The best and cheapest way is to provide them **collectively**: schools, health care, PDS."
    },
    {
      "term": "Body Mass Index (BMI)",
      "text": "A way to check nourishment: weight in kg divided by the square of height in metres."
    },
    {
      "term": "Human Development Report",
      "text": "Published by **UNDP**. Compares countries on the educational levels of people, their health status and per capita income."
    },
    {
      "term": "Sustainability of development",
      "text": "Development should continue for future generations. Scientists warn that the present type and levels of development are not sustainable."
    },
    {
      "term": "Renewable and non-renewable resources",
      "text": "**Renewable** (groundwater) are replenished by nature but can still be overused. **Non-renewable** (crude oil) have a fixed stock and get exhausted."
    },
    {
      "term": "Groundwater overuse",
      "text": "Under serious threat in many parts of India: about 300 districts report a fall of over 4 metres in 20 years; nearly one-third of the country is overusing its reserves, especially Punjab and Western U.P."
    }
  ],
  "formulas": [
    {
      "label": "Per capita income",
      "latex": "\\text{Per capita income} = \\dfrac{\\text{total income of the country}}{\\text{total population}}"
    },
    {
      "label": "Body Mass Index",
      "latex": "\\text{BMI} = \\dfrac{\\text{weight (kg)}}{\\text{height (m)}^2}"
    }
  ],
  "derivations": [
    {
      "title": "Why is average income used to compare countries? What are its limitations?",
      "steps": [
        "Countries have different populations, so total income does not show what an average person earns.",
        "Per capita income = total income ÷ total population; the World Bank uses it to classify countries.",
        "Limitation: it hides how income is distributed.",
        "Limitation: it ignores health, education, equality and public facilities (Haryana and Kerala)."
      ]
    },
    {
      "title": "How does the UNDP criterion for development differ from the World Bank's?",
      "steps": [
        "World Bank (World Development Report): uses only per capita income.",
        "UNDP (Human Development Report): uses education, health status and per capita income together.",
        "So UNDP looks at what is happening to people: their health and well being."
      ]
    },
    {
      "title": "Explain the role of public facilities in development",
      "steps": [
        "Money cannot buy a pollution free environment, unadulterated medicines or protection from infectious diseases.",
        "Collective provision is the best and cheapest way: security, schools, health care.",
        "Kerala has a low IMR because of adequate basic health and educational facilities.",
        "Where the PDS works well, health and nutrition are likely to be better."
      ]
    },
    {
      "title": "Why is sustainability important for development?",
      "steps": [
        "Development must be kept up for future generations.",
        "Groundwater is overused in many parts of India, though nature replenishes it.",
        "Non-renewable resources such as crude oil have a fixed stock and will run out.",
        "Environmental degradation crosses national and state boundaries, so our future is linked."
      ]
    }
  ],
  "diagrams": [],
  "mostAsked": [
    {
      "topic": "Human Development Report and HDI: who publishes it, its criteria, comparing countries in a table",
      "marks": 1,
      "years": [
        2026,
        2025,
        2024,
        2023
      ]
    },
    {
      "topic": "Average and per capita income: meaning, sums from tables, World Bank classification, limits of income",
      "marks": 1,
      "years": [
        2026,
        2025,
        2024,
        2023
      ]
    },
    {
      "topic": "Sustainability of development: groundwater overuse, resources, environmental damage",
      "years": [
        2026,
        2025,
        2024,
        2023,
        2022
      ]
    },
    {
      "topic": "Developmental goals: different persons, conflicting goals, development for one may harm another",
      "years": [
        2026,
        2025,
        2024,
        2023
      ]
    },
    {
      "topic": "IMR, literacy rate and attendance ratio: meanings and comparing States",
      "marks": 1,
      "years": [
        2026,
        2025,
        2024,
        2023
      ]
    },
    {
      "topic": "Public facilities and goods money cannot buy; Body Mass Index",
      "years": [
        2026,
        2025,
        2024,
        2023
      ]
    }
  ],
  "mistakes": [
    {
      "title": "Total income in place of per capita income",
      "body": "Countries are compared on **per capita** income, not total income, because populations differ."
    },
    {
      "title": "Mixing up the two reports",
      "body": "**World Development Report** is the World Bank's and uses income. **Human Development Report** is UNDP's and uses education, health and income."
    },
    {
      "title": "Writing the wrong age group",
      "body": "Literacy Rate is for ages **7 and above**. Net Attendance Ratio in the book's table is for ages **14 and 15**. IMR is deaths before **one year** of age."
    },
    {
      "title": "Answering with no example",
      "body": "For questions on goals, public facilities or sustainability, add an example: the dam and the tribals, Kerala and Haryana, or groundwater."
    }
  ]
};

export default sheet;
