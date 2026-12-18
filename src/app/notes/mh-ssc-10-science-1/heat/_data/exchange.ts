import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_HT_EXCHANGE_NOTE: SubtopicNote = {
  subtopicName: "Principle of Heat Exchange",
  title: "Principle of Heat Exchange and Mixture Problems",
  oneLineDefinition:
    "When a hot and a cold object exchange heat inside a heat resistant box, heat flows from hot to cold till both reach the same temperature, and the heat lost by the hot object equals the heat gained by the cold one.",
  whyItMatters:
    "11 questions, four of them from board papers. The 2022 and 2026 papers set the textbook's heat exchange paragraph as a passage: where heat flows, which principle it shows and how to state it. The textbook adds the property measured with the principle, the steam needed to melt and warm ice, and the final temperature when ice is dropped into a calorimeter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-ht-principle",
      name: "The principle of heat exchange",
      intuition:
        "Put a hot cup of milk in a box with a cold glass of water and shut the lid. The milk cools, the water warms, and they stop when they are equally warm. Whatever heat left the milk went into the water, because none could leave the box.",
      definition:
        "- When a hot and a cold object exchange heat, the **cold object's temperature rises** (it gains energy) and the **hot object's temperature falls** (it loses energy).\n" +
        "- This goes on **till both reach the same temperature**.\n" +
        "- If the two are kept in a **heat resistant box**, isolated from the surroundings, no energy can flow out of or into the box.\n" +
        "- Then: **heat energy lost by the hot object = heat energy gained by the cold object**. This is the **principle of heat exchange**.\n" +
        "- It is used to measure the **specific heat** of a substance (mixing method, calorimeter).",
      table: {
        columns: ["Passage question", "Answer"],
        rows: [
          {
            cells: ["Heat is transferred from where to where?", "From the hot object to the cold object, till both reach the same temperature"],
            pyqExampleId: "25646d3b-b58b-4670-8947-0985d7634e51",
            noteAmber: "Board 2022 and 2026 asked these three passage questions.",
          },
          { cells: ["Which principle do we learn?", "The principle of heat exchange"] },
          {
            cells: ["State the principle briefly", "Heat energy lost by the hot object = heat energy gained by the cold object"],
            pyqExampleId: "fc16ca56-daea-4079-b4f7-0afddd825586",
          },
          { cells: ["Property measured with it", "Specific heat capacity of a substance"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why must the hot and cold objects be kept in a heat resistant box for the principle of heat exchange to hold?",
        steps: [
          "Outside the box, some heat would flow to or from the surroundings.",
          "Then the heat lost by the hot object would not all reach the cold object.",
        ],
        answer: "So that heat is exchanged only between the two objects and none is lost to the surroundings",
      },
      practiceSet: [
        { prompt: "When does the exchange of heat between a hot and a cold object stop?", answer: "When both reach the same temperature" },
        { prompt: "Name the method that uses the principle of heat exchange to measure specific heat.", answer: "The mixing method, with a calorimeter" },
      ],
      pyqExampleId: "fc16ca56-daea-4079-b4f7-0afddd825586",
      traps: [
        {
          title: "Principle stated without the condition",
          body: "Heat lost equals heat gained only when the system is isolated (heat resistant box). Say so for full marks.",
        },
        {
          title: "Heat flows from the bigger object",
          body: "Heat flows from the object at higher temperature to the one at lower temperature, whatever their sizes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-ht-mixing",
      name: "Mixture problems: heat lost = heat gained",
      intuition:
        "Write down every body that loses heat and every body that gains it, set the two totals equal, and solve for the one thing you do not know.",
      definition:
        "- Let the final temperature be T. For each body write \\(m \\times c \\times \\Delta T\\): the hot ones lose heat, the cold ones gain it.\n" +
        "- Include the **calorimeter** if it is given.\n" +
        "- Where the state changes, add \\(m \\times L\\): ice melting gains \\(m \\times 80\\) cal; steam condensing loses \\(m \\times 540\\) cal.\n" +
        "- Ice at 0 °C that melts and then warms to T gains \\(m \\times 80 + m \\times 1 \\times (T - 0)\\).\n" +
        "- Steam at 100 °C that condenses and cools to T loses \\(m \\times 540 + m \\times 1 \\times (100 - T)\\).\n" +
        "- Set heat lost = heat gained and solve. Check that T lies between the starting temperatures.",
      formula: {
        label: "Heat exchange equation",
        latex: "\\sum m\\,c\\,(T_{hot} - T) = \\sum m\\,c\\,(T - T_{cold})",
      },
      authoredExample: {
        prompt: "60 g of water at 70 °C is mixed with 140 g of water at 20 °C in an insulated pot. Find the final temperature.",
        steps: [
          "Let the final temperature be T. Water: \\(c = 1\\ \\text{cal/g}\\,^\\circ\\text{C}\\).",
          "Heat lost by hot water \\(= 60 \\times 1 \\times (70 - T)\\).",
          "Heat gained by cold water \\(= 140 \\times 1 \\times (T - 20)\\).",
          "\\(4200 - 60T = 140T - 2800\\), so \\(200T = 7000\\).",
          "\\(T = 35\\,^\\circ\\text{C}\\).",
        ],
        answer: "35 °C",
      },
      selfCheckExample: {
        prompt: "An iron ball of mass 200 g at 90 °C is dropped into 88 g of water at 20 °C. Neglecting the vessel, find the final temperature. (specific heat of iron = 0.11 cal/g °C)",
        steps: [
          "Heat lost by iron \\(= 200 \\times 0.11 \\times (90 - T) = 22(90 - T)\\).",
          "Heat gained by water \\(= 88 \\times (T - 20)\\), since water's specific heat is one cal/g °C.",
          "\\(1980 - 22T = 88T - 1760\\), so \\(110T = 3740\\).",
          "\\(T = 34\\,^\\circ\\text{C}\\).",
        ],
        answer: "34 °C",
      },
      practiceSet: [
        { prompt: "20 g of water at 45 °C is mixed with 30 g of water at 20 °C. Find the final temperature.", answer: "\\(20(45 - T) = 30(T - 20)\\), so \\(T = 30\\,^\\circ\\text{C}\\)" },
        { prompt: "Steam is passed into cold water in a calorimeter. Which bodies lose heat and which gain heat?", answer: "The steam loses heat (it condenses and cools); the water and the calorimeter gain heat" },
      ],
      pyqExampleId: "be97f08a-c4da-4ee5-a02e-42ed869c5900",
      traps: [
        {
          title: "Forgetting the latent heat",
          body: "Ice must first melt (latent heat) before its water warms up. Leaving out \\(m \\times L\\) gives a far wrong answer.",
        },
        {
          title: "A final temperature outside the range",
          body: "The mixture's temperature must lie between the hottest and the coldest starting temperatures. If it does not, recheck the signs.",
        },
      ],
    },
  ],
};
