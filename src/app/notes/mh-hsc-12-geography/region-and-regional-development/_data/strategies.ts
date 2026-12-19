import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_RR_STRATEGIES_NOTE: SubtopicNote = {
  subtopicName: "Strategies to Reduce Regional Imbalance",
  title: "Strategies to Reduce Regional Imbalance",
  oneLineDefinition:
    "How India identifies backward regions and invests in them, and the two branches of the book's strategy chart: public goods and services, and infrastructure and stimulus.",
  whyItMatters:
    "Eight questions, six from board papers: notes on strategies (2024, 2026), diagrams of the strategy chart's two branches (2024, 2025, 2026) and a true or false on India's policies (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgrr-strategies",
      name: "Strategies to reduce regional imbalance",
      intuition:
        "First find the regions left behind and why, then send money and services there: water, schools, roads, power, skills.",
      definition:
        "India has implemented **many policies** to reduce regional imbalance.\n\n" +
        "1. Backward regions are **identified**, and the **reasons** (physical, social or economic) are found.\n" +
        "2. **Funds are allocated** to the sectors they need, through **subsidies** and investment in roads, schools, agriculture, irrigation, industries, housing and health.\n" +
        "3. **Special care** is taken of **drought-prone, desert, hilly** and **tribal** areas.\n" +
        "4. **Decentralisation of industries** spreads industry away from the leading regions.\n\n" +
        "**The strategy chart** (Fig. 7.2) has two branches:\n" +
        "- **Provision of public goods and services**: drinking water, education, electricity to all, all-weather roads, justice and law and order, medical and health facilities.\n" +
        "- **Provision of infrastructure and stimulus**: policy review and reforms, special funds, skill development, support to infrastructure projects, governance.",
      table: {
        columns: ["Public goods and services", "Infrastructure and stimulus"],
        rows: [
          { cells: ["Drinking water", "Policy review and reforms"], pyqExampleId: "11616579-65e4-412e-8682-63a6a6e4339a" },
          { cells: ["Education", "Special funds"] },
          { cells: ["Electricity to all", "Skill development"], pyqExampleId: "f1fccf99-e8f7-4cc5-89b9-bf58bc5c570c" },
          { cells: ["All-weather roads", "Support to infrastructure projects"] },
          { cells: ["Justice, law and order; health", "Governance"] },
        ],
      },
      pyqExampleId: "8b01af79-1527-4fcb-a7f1-9aadaae9fae6",
      selfCheckExample: {
        prompt: "Which kinds of area get special care in India's plans to reduce imbalance?",
        steps: ["The book names four kinds of difficult area."],
        answer: "Drought-prone, desert, hilly and tribal-dominated areas.",
      },
      practiceSet: [
        { prompt: "What is the first step in reducing regional imbalance?", answer: "Identifying the regions that are not developed and the reasons" },
        { prompt: "Name two public goods or services in the strategy chart.", answer: "Any two of drinking water, education, electricity, all-weather roads, justice and law and order, and health facilities" },
        { prompt: "How does decentralisation of industries help?", answer: "It spreads industry and jobs to less developed regions" },
      ],
      traps: [
        {
          title: "Keep the chart's two branches apart",
          body: "In a diagram, put water, schools, power, roads, justice and health under **public goods and services**, and reforms, funds, skills, projects and governance under **infrastructure and stimulus**.",
        },
      ],
    },
  ],
};
