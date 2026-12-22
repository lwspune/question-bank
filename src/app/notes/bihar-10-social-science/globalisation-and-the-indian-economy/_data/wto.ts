import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_GL_WTO_NOTE: SubtopicNote = {
  subtopicName: "World Trade Organisation",
  title: "World Trade Organisation",
  oneLineDefinition:
    "The World Trade Organisation (WTO) was set up to make international trade free: it frames rules for trade between countries and sees that members follow them.",
  whyItMatters:
    "2 questions. A 2024 MCQ asked when India became a member of the WTO, and a 2025 short answer asked the purpose for which the WTO was formed.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxgl-wto-purpose",
      name: "The WTO: when, why and how fair",
      intuition:
        "A cricket match needs one set of rules that both teams accept and an umpire to see them followed. The WTO tries to be that rule book and umpire for trade between countries.",
      definition:
        "- The WTO came into being on **1 January 1995**. It took the place of an older agreement called **GATT** (General Agreement on Tariffs and Trade). Its headquarters is in **Geneva**.\n" +
        "- **India is a founder member**: it joined on the first day, in 1995.\n" +
        "- It was started at the initiative of the **developed countries**. About **160 countries** are members.\n" +
        "- **Purpose:** to **liberalise international trade**. It frames rules for trade, asks members to cut trade barriers such as import taxes, and settles trade disputes between members.\n" +
        "- **Is it fair?** WTO rules have made developing countries remove their trade barriers, but developed countries have unfairly kept many of theirs. For example, the US government gives its farmers huge sums, so they sell farm goods abroad at very low prices and hurt farmers of poorer countries.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Began", "1 January 1995, in place of GATT"] },
          {
            cells: ["India's membership", "Founder member, from 1995"],
            noteAmber: "Board 2024 asked when India became a WTO member: 1995.",
          },
          { cells: ["Headquarters", "Geneva"] },
          { cells: ["Started by", "The initiative of developed countries"] },
          { cells: ["Aim", "Free international trade with common rules"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do developing countries say the WTO is not fair to them?",
        steps: [
          "Under WTO rules developing countries such as India removed their trade barriers.",
          "Developed countries kept many of their own barriers.",
          "They also pay large sums to their farmers, who then sell abroad at very low prices.",
          "So farmers and producers of poorer countries lose.",
        ],
        answer: "Developing countries opened up while developed countries kept protecting their producers.",
      },
      practiceSet: [
        { prompt: "Which agreement did the WTO replace?", answer: "GATT, the General Agreement on Tariffs and Trade" },
        { prompt: "Where is the headquarters of the WTO?", answer: "Geneva" },
        { prompt: "At whose initiative was the WTO started?", answer: "The developed countries" },
      ],
      pyqExampleId: "907d2ed6-b9c1-45a4-b394-5d9081e27e0c",
      traps: [
        {
          title: "India joined late",
          body: "India did not join after a gap. It was a founder member, there from the day the WTO began.",
        },
        {
          title: "WTO to protect home industry",
          body: "The WTO asks countries to REMOVE trade barriers. Protecting home producers with barriers is the opposite of its aim.",
        },
        {
          title: "A purpose answer with one point",
          body: "For a short answer give at least two points: rules for trade between countries, and cutting barriers so trade is free. Settling disputes is a good third.",
        },
      ],
    },
  ],
};
