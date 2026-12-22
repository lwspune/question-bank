import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_WR_SCARCITY_NOTE: SubtopicNote = {
  subtopicName: "Water Scarcity and its Causes",
  title: "Water Scarcity and the Need to Conserve Water",
  oneLineDefinition:
    "Most of the Earth's water is salt water in the oceans and only a small share is fresh, so a growing population, irrigation, industry and pollution can leave even a rainy region short of usable water.",
  whyItMatters:
    "2 questions: a 2026 MCQ on the share of the world's water held in the oceans, and a 2025 short answer on why water must be conserved and managed. Learn the share figures exactly and four reasons for conservation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxwr-water-share",
      name: "How the world's water is shared",
      intuition:
        "Fill a big bucket to stand for all the water on Earth. Nearly all of it is the salty sea. The fresh part is only a mug, and most of that mug is frozen in ice or hidden under the ground.",
      definition:
        "- About three-fourths of the Earth's surface is covered with water, and water is a **renewable** resource through the **hydrological cycle**.\n" +
        "- About **96.5 per cent** of the world's water is in the **oceans**.\n" +
        "- Only about **2.5 per cent** is **fresh water**.\n" +
        "- Of this fresh water, nearly **70 per cent** is locked as **ice sheets and glaciers** (Antarctica, Greenland and high mountains), and a little less than **30 per cent** is **groundwater**.\n" +
        "- Fresh water comes to us from **precipitation, surface run-off and groundwater**.",
      table: {
        columns: ["Where the water is", "Share"],
        rows: [
          { cells: ["Oceans (salt water)", "About 96.5 per cent of all water"], noteAmber: "Board 2026 asked what percentage of the world's water is in the oceans.", pyqExampleId: "8ba16262-f409-4c68-87e1-fbe5076fa642" },
          { cells: ["Fresh water", "About 2.5 per cent of all water"] },
          { cells: ["Ice sheets and glaciers", "Nearly 70 per cent of the fresh water"] },
          { cells: ["Groundwater", "A little less than 30 per cent of the fresh water"] },
        ],
        caption: "The options in such an MCQ differ by one point, so learn the figure to its decimal.",
      },
      selfCheckExample: {
        prompt: "Fresh water is only about 2.5 per cent of all water. Where is most of this fresh water found?",
        steps: [
          "Nearly 70 per cent of the fresh water is frozen.",
          "So most fresh water is in ice sheets and glaciers.",
        ],
        answer: "In ice sheets and glaciers",
      },
      practiceSet: [
        { prompt: "About what share of the Earth's surface is covered with water?", answer: "About three-fourths" },
        { prompt: "Through which cycle does water renew itself?", answer: "The hydrological cycle (water cycle)" },
        { prompt: "Name the three sources of fresh water for people.", answer: "Precipitation, surface run-off and groundwater" },
      ],
      pyqExampleId: "8ba16262-f409-4c68-87e1-fbe5076fa642",
      traps: [
        {
          title: "Fresh water mixed up with ocean water",
          body: "The small figure, about 2.5 per cent, is fresh water. The oceans hold almost all the rest.",
        },
        {
          title: "Most fresh water is in rivers",
          body: "Rivers and lakes hold only a tiny part. Most fresh water is ice and glaciers, and most of the rest is groundwater.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxwr-why-conserve",
      name: "Causes of water scarcity and why we conserve water",
      intuition:
        "A city can sit beside a river and still have dry taps. The water is there, but too many people want it, farms and factories take a large share, and some of it is too dirty to drink. Scarcity is about demand and quality, not only about rain.",
      definition:
        "**Causes of water scarcity:**\n" +
        "- A **large and growing population** needs more water for homes and to grow more food.\n" +
        "- **Irrigated agriculture** is the **largest user** of water; farm wells and tube-wells cause **falling groundwater levels**.\n" +
        "- **Industries** use much water and also need hydel power; growing **cities** add to the demand.\n" +
        "- **Bad quality:** water polluted by domestic and industrial waste, chemicals, pesticides and fertilisers is unsafe even where it is plenty.\n" +
        "- **Unequal access** to water among people.\n" +
        "**Why conserve and manage water:**\n" +
        "- To protect **health** from unsafe water.\n" +
        "- To ensure **food security**.\n" +
        "- To keep **livelihoods and productive work** going.\n" +
        "- To stop the **degradation of natural ecosystems**.",
      authoredExample: {
        prompt: "A town gets heavy rain every year but still runs short of drinking water. Give two reasons.",
        steps: [
          "Reason 1: its large and growing population, with homes, shops and industries, uses more water than the supply.",
          "Reason 2: much of the water is polluted by sewage and factory waste, so it is not safe to drink.",
        ],
        answer: "Too much demand from a growing town, and pollution that makes the water unsafe",
      },
      selfCheckExample: {
        prompt: "Why does over-use of tube-wells for irrigation lead to water scarcity?",
        steps: [
          "Tube-wells pump out groundwater faster than rain can refill it.",
          "So the groundwater level falls and wells dry up, hurting water supply and food security.",
        ],
        answer: "It lowers the groundwater level faster than it is recharged",
      },
      practiceSet: [
        { prompt: "Which activity is the largest user of water in India?", answer: "Irrigated agriculture" },
        { prompt: "Name two things that pollute water in India.", answer: "Industrial waste and pesticides (or domestic waste, fertilisers, chemicals)" },
        { prompt: "Give one reason to conserve water other than drinking.", answer: "Food security (or livelihoods, protecting ecosystems)" },
      ],
      pyqExampleId: "ddcd46c2-7f29-4dee-a9e3-415de49bbd5b",
      traps: [
        {
          title: "Scarcity only in dry regions",
          body: "A region with plenty of rain can still face scarcity from too much demand, unequal access or polluted water.",
        },
        {
          title: "Listing causes when the question asks the need",
          body: "\"What is the need for conservation\" asks why it matters: health, food security, livelihoods, ecosystems. Give the reasons, then one line on how (harvesting, careful irrigation, stopping pollution).",
        },
      ],
    },
  ],
};
