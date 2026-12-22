import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_CT_WOMEN_NOTE: SubtopicNote = {
  subtopicName: "Status of Women and Economic Inequality",
  title: "Status of Women and Economic Inequality",
  oneLineDefinition:
    "Women's status is rising through education, work, equal rights in law and seats in local bodies; economic inequality, the wide gap between rich and poor, is reduced by land reforms, fair taxes, jobs and free services for the poor.",
  whyItMatters:
    "2 questions, both 4-mark answers: justify that the status of women in India is improving (2024), and explain the measures to remove economic inequality (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxct-women-status",
      name: "Why the status of women is improving",
      intuition:
        "Compare a grandmother who never went to school with her granddaughter who is studying to be an engineer. The change between them is the answer to \"justify\": each point names one field where women have moved ahead.",
      definition:
        "A **justify** question wants evidence, one point a line:\n" +
        "- **Education:** more girls go to school and college, so women's literacy is rising.\n" +
        "- **Work:** women work in every field: government service, science, defence, sports, business and politics.\n" +
        "- **Equal rights in law:** the Constitution gives women equal rights, and laws protect them against dowry, child marriage and domestic violence.\n" +
        "- **Political voice:** **one-third of seats** in panchayats and municipalities are reserved for women (the 73rd and 74th Amendments).\n" +
        "- **Earning power:** women's **self help groups** have made many women economically independent.\n" +
        "- **Property and family:** daughters have equal rights in family property, and women take part in decisions at home and in society.",
      formula: {
        label: "A full-marks justify answer",
        latex: "\\text{Education} + \\text{Work} + \\text{Rights in law} + \\text{Seats in local bodies} \\rightarrow \\text{Better status}",
      },
      authoredExample: {
        prompt: "Give three examples that show women in India have more say in public life today than before.",
        steps: [
          "One-third of the seats in panchayats and municipalities are reserved for women, so many women are elected members and presidents.",
          "Women now serve in the armed forces, the police and the civil services.",
          "Women's self help groups manage their own savings and loans and run small businesses.",
        ],
        answer: "Reserved seats in local bodies, women in public services and women's self help groups",
      },
      selfCheckExample: {
        prompt: "How have self help groups improved the status of rural women?",
        steps: [
          "Women in a group save small amounts together and lend to members.",
          "With these loans they start small businesses and earn their own money.",
        ],
        answer: "They have made many rural women economically independent",
      },
      practiceSet: [
        { prompt: "What share of seats in panchayats is reserved for women?", answer: "One-third" },
        { prompt: "Name two social evils against which laws protect women.", answer: "Dowry and child marriage (also domestic violence)" },
        { prompt: "Give one sign that women's education is improving.", answer: "The literacy rate of women is rising and more girls go to school and college" },
      ],
      pyqExampleId: "f9019b89-84ca-4f6c-926d-79253254e46a",
      traps: [
        {
          title: "Writing problems instead of progress",
          body: "\"Justify that the status is improving\" wants signs of progress. A list of problems women still face answers a different question.",
        },
        {
          title: "Too few points for the marks",
          body: "A 4-mark answer needs at least four separate points, each from a different field: education, work, law, politics, money.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxct-inequality",
      name: "Removing economic inequality",
      intuition:
        "Economic inequality means a few people hold most of the land and wealth while many have very little. Every remedy does one of two things: it gives the poor more, or it stops wealth piling up with a few.",
      definition:
        "- **Economic inequality** is the large gap in income and wealth between the rich and the poor.\n" +
        "- **Land reforms:** take surplus land above the ceiling and give it to the landless.\n" +
        "- **Progressive taxation:** higher incomes pay a higher rate of tax, and the money is spent on the poor.\n" +
        "- **Jobs:** create employment, especially in rural areas, and encourage small-scale and cottage industries.\n" +
        "- **Free services:** education, health care and housing for the poor.\n" +
        "- **Fair wages and limits on wealth:** fix minimum wages, and control monopolies and the gathering of wealth in a few hands.",
      formula: {
        label: "Two kinds of remedy",
        latex: "\\text{Raise the income of the poor} + \\text{limit wealth at the top} \\rightarrow \\text{Less inequality}",
      },
      authoredExample: {
        prompt: "In a district, a few families own most of the farmland and many farm workers earn very low wages. Suggest four measures to reduce this inequality.",
        steps: [
          "Land reforms: give the surplus land of the big owners to the landless workers.",
          "Fix and enforce minimum wages for farm workers.",
          "Create jobs in the district through small-scale and cottage industries.",
          "Give the poor families free education and health care so that the next generation can earn more.",
        ],
        answer: "Land reforms, minimum wages, rural jobs and free education and health care",
      },
      selfCheckExample: {
        prompt: "How does progressive taxation reduce economic inequality?",
        steps: [
          "People with higher incomes pay tax at a higher rate.",
          "The government spends this money on schemes for the poor.",
        ],
        answer: "It takes more from the rich and spends it on the poor, so the gap narrows",
      },
      practiceSet: [
        { prompt: "What is economic inequality?", answer: "The large gap in income and wealth between the rich and the poor" },
        { prompt: "How do land reforms reduce inequality?", answer: "Surplus land is taken from big landowners and given to the landless" },
        { prompt: "Why are cottage industries encouraged to reduce inequality?", answer: "They create jobs for many poor people, especially in villages" },
      ],
      pyqExampleId: "04c8d6f5-0ce8-47ed-a866-cd482919eca7",
      traps: [
        {
          title: "Equal tax for everyone",
          body: "A flat tax does not narrow the gap. The remedy is progressive taxation: the higher the income, the higher the rate.",
        },
        {
          title: "Naming measures without saying how they help",
          body: "Write each measure with its effect, for example \"land reforms: surplus land goes to the landless\". A bare list of words is thin for a 4-mark answer.",
        },
      ],
    },
  ],
};
