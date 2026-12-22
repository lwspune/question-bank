import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_LL_ROADWAYS_NOTE: SubtopicNote = {
  subtopicName: "Roadways",
  title: "Roadways",
  oneLineDefinition:
    "India has one of the largest road networks in the world, from village roads to national highways; border roads, built by the Border Roads Organisation, link the hilly northern and north-eastern frontier.",
  whyItMatters:
    "1 question. A 2024 written answer asked the importance of border roads. Give who builds them, where, and three or four uses.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxll-border",
      name: "Border roads and why they matter",
      intuition:
        "On a high pass in Arunachal Pradesh or Ladakh, a road is often the only link between a soldier's post, a village and the rest of India. Without it, food, medicine and troops cannot move for months.",
      definition:
        "- **Border Roads Organisation (BRO):** a Government of India undertaking, set up in **1960**, that builds and maintains roads in the border areas.\n" +
        "- It builds roads of **strategic importance** in the **northern and north-eastern** border areas.\n" +
        "**Importance of border roads:**\n" +
        "- Quick movement of the army and its supplies to defend the border.\n" +
        "- Better access to areas of difficult terrain, such as high mountains.\n" +
        "- Economic development of these remote areas, as trade and goods can reach them.\n" +
        "- Remote hill villages are linked to the rest of the country.\n" +
        "- The BRO also built the **Atal Tunnel** (9.02 km), the world's longest highway tunnel, which links Manali to the Lahul-Spiti valley all through the year.\n" +
        "**Road classes:** Golden Quadrilateral super highways, national highways, state highways, district roads, other (rural) roads and border roads.",
      formula: {
        label: "A written answer on border roads",
        latex: "\\text{Who builds them} + \\text{Where} + \\text{Uses: defence, access, development}",
      },
      authoredExample: {
        prompt: "What is the Golden Quadrilateral? Write two points.",
        steps: [
          "It is a road project that links Delhi, Kolkata, Chennai and Mumbai by six-lane super highways.",
          "It aims to cut the time and distance between these mega cities of India.",
        ],
        answer: "Six-lane super highways linking Delhi, Kolkata, Chennai and Mumbai, meant to cut travel time between the four cities.",
      },
      selfCheckExample: {
        prompt: "In which year was the Border Roads Organisation set up?",
        steps: ["It is the Government of India undertaking for strategic roads in the north and north-east."],
        answer: "1960",
      },
      practiceSet: [
        { prompt: "Which organisation built the Atal Tunnel?", answer: "The Border Roads Organisation" },
        { prompt: "Which two places does the Atal Tunnel link through the year?", answer: "Manali and the Lahul-Spiti valley" },
        {
          prompt: "In which border areas does the Border Roads Organisation build roads of strategic importance?",
          answer: "The northern and north-eastern border areas",
        },
      ],
      pyqExampleId: "343cb1a0-7feb-4d78-83b7-79e261d44237",
      traps: [
        {
          title: "Border roads only for the army",
          body: "Defence is the first use, but the book also says border roads improve access in difficult terrain and help the economic development of these areas. Give both kinds of point.",
        },
        {
          title: "Border roads built by the state government",
          body: "They are built and kept up by the Border Roads Organisation, a Government of India undertaking, not by the states or the district.",
        },
      ],
    },
  ],
};
