import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_DV_FUNCTIONS_NOTE: SubtopicNote = {
  subtopicName: "Functions of an Economy",
  title: "Functions of an Economy",
  oneLineDefinition:
    "An economy is the system through which people earn a living; economic activities produce goods and services for income, and the economy's work is to produce, distribute and consume them.",
  whyItMatters:
    "2 questions, both short answers: the 2025 paper asked what an economic activity is, and the 2026 paper asked for two important functions of the economy.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxdv-economic-activity",
      name: "Economic and non-economic activities",
      intuition:
        "Ask one question of any activity: is it done to earn money or to produce goods and services for the market? A cook in a hotel is doing economic work. A mother cooking for her family out of love is not, though the work looks the same.",
      definition:
        "- An **economic activity** is any activity people do to earn income, by producing goods or services to satisfy wants.\n" +
        "- Examples: farming, running a shop, working in a factory, teaching in a school, driving a bus.\n" +
        "- A **non-economic activity** is done out of love, duty or pleasure, with no income in return: a mother cooking for her family, playing with friends, helping a neighbour.\n" +
        "- An **economy** is the sum of all the economic activities of a place: a village, a state or a country.",
      formula: {
        label: "Test for an economic activity",
        latex: "\\text{activity} + \\text{income or goods for the market} \\Rightarrow \\text{economic activity}",
      },
      authoredExample: {
        prompt: "A tailor stitches shirts for customers, and on Sunday he stitches a shirt for his own son as a gift. Which is an economic activity?",
        steps: [
          "Stitching shirts for customers earns him income, so it is an economic activity.",
          "Stitching a shirt for his son as a gift earns nothing; it is done out of love.",
          "So the second is a non-economic activity, though the work is the same.",
        ],
        answer: "Stitching for customers is economic; stitching for his son as a gift is non-economic.",
      },
      selfCheckExample: {
        prompt: "Is a teacher giving free lessons to her own children an economic activity?",
        steps: ["She earns no income from it.", "It is done out of love and duty."],
        answer: "No, it is a non-economic activity.",
      },
      practiceSet: [
        { prompt: "Give two examples of economic activities.", answer: "Farming and running a shop (also factory work, teaching, transport)" },
        { prompt: "What decides whether an activity is economic?", answer: "Whether it is done to earn income by producing goods or services" },
      ],
      pyqExampleId: "76abcb06-c68a-492f-8af6-a050b7fa077d",
      traps: [
        {
          title: "Judging by the kind of work",
          body: "The same work can be economic or not. Cooking in a hotel for pay is economic; cooking at home for the family is not. Judge by the purpose and the income.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxdv-economy-work",
      name: "The main functions of an economy",
      intuition:
        "Follow a sack of wheat. A farmer grows it (production), it is sold through traders (exchange and distribution), a family eats it (consumption), and the farmer saves part of his earnings to buy a pump next year (saving and investment).",
      definition:
        "- **Production:** making goods and services to satisfy people's needs.\n" +
        "- **Exchange and distribution:** passing what is produced to the people, through markets and through incomes such as wages, rent, interest and profit.\n" +
        "- **Consumption:** using goods and services to satisfy wants.\n" +
        "- **Saving and investment:** part of income is saved and invested in machines, tools and buildings, so that more can be produced later.",
      formula: {
        label: "The cycle of an economy",
        latex: "\\text{production} \\rightarrow \\text{distribution} \\rightarrow \\text{consumption} \\rightarrow \\text{saving and investment}",
      },
      authoredExample: {
        prompt: "Why is investment called a function of the economy?",
        steps: [
          "People save a part of their income.",
          "The savings are invested in new machines, tools and buildings.",
          "These raise production in the future, so the economy grows.",
        ],
        answer: "Because invested savings add to tools and machines, which raise future production.",
      },
      selfCheckExample: {
        prompt: "A family buys and eats rice. Which function of the economy is this?",
        steps: ["Using goods to satisfy a want is consumption."],
        answer: "Consumption.",
      },
      practiceSet: [
        { prompt: "What is the making of goods and services called?", answer: "Production" },
        { prompt: "Name two forms of income through which output is distributed.", answer: "Wages and profit (also rent and interest)" },
      ],
      pyqExampleId: "df6dfac8-3b3f-4300-95ef-b44b300908bd",
      traps: [
        {
          title: "Naming functions without explaining them",
          body: "Write each function with one line on what it means: \"Production: making goods and services to meet needs\". A bare word earns little.",
        },
      ],
    },
  ],
};
