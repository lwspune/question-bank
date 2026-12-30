import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_GL_FAIR_NOTE: SubtopicNote = {
  subtopicName: "The Struggle for a Fair Globalisation",
  title: "Towards a Fair Globalisation: What Can Be Done",
  oneLineDefinition:
    "Fair globalisation gives opportunities to all and shares its benefits better, through government action and people's campaigns.",
  whyItMatters:
    "6 questions, four of them from board papers, all from 2023: three long answers on the steps for a fair globalisation and an MCQ on its challenge.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxgl-fair-government",
      name: "Steps for a fair globalisation",
      intuition:
        "Since globalisation is here to stay, the task is to see that its gains reach more people.",
      definition:
        "**Fair globalisation** creates **opportunities for all** and shares **benefits better**. The government can:\n" +
        "- protect the interests of **all**, not only the rich and powerful;\n" +
        "- see that **labour laws** are properly implemented and workers get their rights;\n" +
        "- **support small producers** until they are strong enough to compete;\n" +
        "- use **trade and investment barriers** if needed;\n" +
        "- negotiate at the **WTO** for **fairer rules** and join other developing countries.\n" +
        "**People's organisations** have also influenced decisions through campaigns.",
      authoredExample: {
        prompt: "Workers in a garment unit are hired only for two months and get no benefits. Suggest what the government, the employer and the workers can each do.",
        steps: [
          "Government: check that labour laws are followed and workers get their rights.",
          "Employer: keep workers on a regular basis where the work continues, and pay proper benefits.",
          "Workers: organise, speak together and take part in campaigns.",
        ],
        answer: "Law enforced by government, fair terms from employers and collective action by workers",
      },
      selfCheckExample: {
        prompt: "Which step would protect small toy makers from a sudden flood of imports?",
        steps: ["Trade barriers can be used if necessary.", "Support can help them improve meanwhile."],
        answer: "Using trade barriers and supporting them until they can compete",
      },
      practiceSet: [
        { prompt: "What does fair globalisation share better?", answer: "Its benefits" },
        { prompt: "With whom can India join at the WTO?", answer: "Other developing countries with similar interests" },
      ],
      pyqExampleId: "42dcbf14-fc7f-40c0-8461-c79bd910e56d",
      traps: [
        {
          title: "Only asking the government to stop globalisation",
          body: "The chapter asks how to make it **fair**, not how to end it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxgl-fair-challenge",
      name: "The challenge: gains are unequal",
      intuition:
        "People with education, skill and money could use new chances; many others could not.",
      definition:
        "- Those with **education, skill and wealth** used the new opportunities best.\n" +
        "- Many others **did not share** the gains.\n" +
        "- New markets and talent are **opportunities**; unequal growth is a **challenge**.\n" +
        "- Looking ahead, countries will likely grow closer still through technology and MNCs, so the question of fairness will stay.",
      table: {
        columns: ["Opportunity", "Challenge"],
        rows: [
          {
            cells: ["New markets and new talent", "Unequal or disproportionate growth"],
            noteAmber: "Board 2023 asked the challenge: disproportionate growth.",
            pyqExampleId: "eea3de58-3454-469b-8794-a2bf5f4073b3",
          },
          { cells: ["More foreign investment", "Small producers squeezed out"] },
          { cells: ["New jobs in some services", "Insecure jobs for many workers"] },
        ],
      },
      practiceSet: [
        { prompt: "Which groups made the best use of globalisation?", answer: "People with education, skill and wealth" },
        { prompt: "Is access to new markets a challenge or an opportunity?", answer: "An opportunity" },
      ],
      selfCheckExample: {
        prompt: "A trained software engineer gets a good job, but a street toy maker loses sales. What does this show?",
        steps: ["The engineer's skill helps her use new chances.", "The toy maker cannot compete with cheaper goods."],
        answer: "Globalisation's gains are uneven",
      },
      pyqExampleId: "eea3de58-3454-469b-8794-a2bf5f4073b3",
      traps: [
        {
          title: "Picking access to new talent as a problem",
          body: "New markets and talent are benefits. The problem is **unequal** sharing.",
        },
      ],
    },
  ],
};
