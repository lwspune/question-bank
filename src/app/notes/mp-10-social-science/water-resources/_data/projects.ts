import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_WR_PROJECTS_NOTE: SubtopicNote = {
  subtopicName: "Multi-purpose River Projects",
  title: "Water Scarcity, Dams and Multi-purpose River Projects",
  oneLineDefinition:
    "A dam holds back the water of a river, and a multi-purpose project uses that stored water for many jobs at once: irrigation, electricity, water supply, flood control, recreation, inland navigation and fish breeding.",
  whyItMatters:
    "3 questions, the most of any page in this chapter. The 2024 paper gave the book's definition of a dam as a true or false item, the 2025 paper asked in an MCQ which project covers Maharashtra, Madhya Pradesh, Gujarat and Rajasthan, and the 2026 match question paired the Mahanadi basin with the Hirakud project.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxwr-scarcity",
      name: "Water scarcity and the need to manage water",
      intuition:
        "Three-fourth of the earth's surface is water, and the water cycle keeps renewing it. So why do so many places run short? The book's answer is that most shortage is made by people: too much use, unequal sharing and dirty water, not only too little rain.",
      definition:
        "- Freshwater comes from **precipitation, surface run off and groundwater**. The **hydrological cycle** keeps renewing and recharging it, so water is a **renewable resource**.\n" +
        "- In most cases **water scarcity** is caused by **over-exploitation, excessive use and unequal access** to water among different social groups.\n" +
        "- **More people:** a large and growing population needs more water for homes and to grow more food. **Irrigated agriculture is the largest consumer of water.**\n" +
        "- **Wells and tube-wells** on farms can lead to **falling groundwater levels**, which hurts water supply and food security.\n" +
        "- **Industries** use a lot of water and also need power, much of it from **hydroelectric power**.\n" +
        "- **Cities** with large, dense populations need more water and energy; many housing societies pump their own groundwater, and water has been over-exploited in several cities.\n" +
        "- **Bad quality:** even where there is enough water, it may be polluted by domestic and industrial wastes, chemicals, pesticides and fertilisers, so it is unsafe to use.\n" +
        "- We must conserve and manage water to stay safe from health hazards, to ensure food security, to keep livelihoods and productive work going, and to protect natural ecosystems.",
      authoredExample: {
        prompt:
          "A large city gets plenty of rain every monsoon, yet many of its families buy drinking water from tankers. Give three reasons, in points, for this water scarcity.",
        steps: [
          "Cause 1: a large and dense population needs much more water for homes than the supply can give.",
          "Cause 2: housing societies pump their own groundwater, so groundwater is over-exploited and its level falls.",
          "Cause 3: domestic and industrial wastes pollute the water that is available, so it is not safe to drink.",
          "Close with one line: the shortage here comes from high demand, over-use and bad quality, not from low rainfall.",
        ],
        answer: "High demand from a dense population, over-use of groundwater, and polluted water",
      },
      practiceSet: [
        { prompt: "Why is water called a renewable resource?", answer: "The hydrological cycle keeps renewing and recharging it" },
        { prompt: "Which use of water is the largest consumer of water?", answer: "Irrigated agriculture" },
        { prompt: "What does the Jal Jeevan Mission aim to give every rural household?", answer: "An assured supply of potable piped water, 55 litres per person per day" },
      ],
      traps: [
        {
          title: "Linking water scarcity only to low rainfall",
          body: "The book says scarcity is mostly caused by over-exploitation, excessive use and unequal access. A region with high rainfall still suffers scarcity if its population is very large or its water is polluted.",
        },
        {
          title: "Forgetting the quality side of scarcity",
          body: "Scarcity is not only about how much water there is. Water polluted by wastes, chemicals, pesticides and fertilisers is unsafe, so a place with enough water can still face scarcity.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxwr-dam",
      name: "What a dam is and how dams are classified",
      intuition:
        "People in India have built dams of stone rubble, reservoirs, embankments and canals since ancient times. A dam is simply a wall across a river that holds the water back so it can be used later.",
      definition:
        "- **Dam:** a barrier across flowing water that **obstructs, directs or retards** the flow, often creating a **reservoir, lake or impoundment**.\n" +
        "- The word \"dam\" refers to the reservoir rather than the structure.\n" +
        "- Most dams have a **spillway or weir**, a section over which or through which water is meant to flow, now and then or all the time.\n" +
        "- Dams were first built to hold river water and rainwater for irrigating fields later. Today they are also built for electricity, water supply for homes and industry, flood control, recreation, inland navigation and fish breeding.\n" +
        "- **Ancient hydraulic works** the book names: a water harvesting system at **Sringaverapura near Allahabad** in the first century B.C., using the flood water of the Ganga; dams, lakes and irrigation systems in the time of **Chandragupta Maurya**; and **Bhopal Lake**, built in the 11th century, one of the largest artificial lakes of its time.",
      table: {
        columns: ["Basis of classification", "Types of dams"],
        rows: [
          { cells: ["Structure and materials used", "Timber dams, embankment dams and masonry dams, each with several subtypes"] },
          { cells: ["Height", "Large dams and major dams, or else low dams, medium height dams and high dams"] },
          { cells: ["Intended purpose", "What the stored water is for: one use, or many uses joined in a multi-purpose project"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the part of a dam over which or through which water is meant to flow called?", answer: "A spillway or weir" },
        { prompt: "Name the three types of dams based on structure and materials.", answer: "Timber dams, embankment dams and masonry dams" },
        { prompt: "Which large artificial lake was built in the 11th century?", answer: "Bhopal Lake" },
      ],
      pyqExampleId: "c86ff6a7-a63c-4dd3-9b4f-2be7e2f0af5f",
      traps: [
        {
          title: "Changing one word of the definition",
          body: "A true or false item hangs on the verbs. A dam obstructs, directs or retards the flow. A statement that says a dam speeds up the flow, or stops all water for ever, is false.",
        },
        {
          title: "Thinking \"dam\" means only the wall",
          body: "The book says the word dam refers to the reservoir rather than the structure. The part that lets water pass over or through is the spillway or weir.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxwr-named-projects",
      name: "Multi-purpose projects named in the book",
      intuition:
        "After Independence, big dams were seen as the way to develop the nation. Jawaharlal Nehru called them the 'temples of modern India', because they would join farming and the village economy with fast growth of industry and cities.",
      definition:
        "- A **multi-purpose project** joins many uses of the stored water with one another.\n" +
        "- **Bhakra Nangal** (Sutluj-Beas river basin): its water is used both for **hydel power and irrigation**.\n" +
        "- **Hirakud** (Mahanadi basin): joins **conservation of water with flood control**.\n" +
        "- **Sardar Sarovar Dam** is built over the **Narmada River in Gujarat**. It is one of the largest water resource projects of India and covers four states: **Maharashtra, Madhya Pradesh, Gujarat and Rajasthan**. It will meet the water needs of drought-prone and desert areas.\n" +
        "- Sardar Sarovar will irrigate 18.45 lakh hectares in Gujarat (3112 villages in 15 districts), 2,46,000 hectares in the desert districts of **Barmer and Jalore** in Rajasthan, and 37,500 hectares in the tribal hilly tract of Maharashtra through lift.\n" +
        "- **Koyna:** the Maharashtra government's plan to divert more water at Koyna for a multi-purpose project led to the **Krishna-Godavari dispute**, because Karnataka and Andhra Pradesh objected.\n" +
        "- **In words, for a map answer:** Sardar Sarovar lies on the Narmada in Gujarat; Hirakud lies in the Mahanadi basin; Bhakra Nangal lies in the Sutluj-Beas basin.",
      table: {
        columns: ["Project", "River or basin", "What the book says about it"],
        rows: [
          { cells: ["Bhakra Nangal", "Sutluj-Beas basin", "Water used for both hydel power and irrigation"] },
          { cells: ["Hirakud", "Mahanadi basin", "Joins conservation of water with flood control"] },
          {
            cells: ["Sardar Sarovar", "Narmada, dam in Gujarat", "Covers Maharashtra, Madhya Pradesh, Gujarat and Rajasthan; water for drought-prone and desert areas"],
            noteAmber: "Board 2025 asked which project covers these four states.",
          },
          { cells: ["Koyna", "Koyna, in Maharashtra", "More water diverted for a multi-purpose project; objections led to the Krishna-Godavari dispute"] },
        ],
      },
      practiceSet: [
        { prompt: "Which project's water is used for both hydel power and irrigation in the Sutluj-Beas basin?", answer: "Bhakra Nangal" },
        { prompt: "Who called dams the 'temples of modern India'?", answer: "Jawaharlal Nehru" },
        { prompt: "Name the two desert districts of Rajasthan that Sardar Sarovar will irrigate.", answer: "Barmer and Jalore" },
      ],
      pyqExampleId: "a3d25a6d-940c-42d0-9e78-36f99ea60fe5",
      traps: [
        {
          title: "Placing Sardar Sarovar in Madhya Pradesh",
          body: "The dam is built over the Narmada in Gujarat. Madhya Pradesh is one of the four states the project covers, not the state where the dam stands.",
        },
        {
          title: "Swapping Hirakud and Bhakra Nangal",
          body: "Hirakud is in the Mahanadi basin and joins water conservation with flood control. Bhakra Nangal is in the Sutluj-Beas basin and gives hydel power and irrigation.",
        },
        {
          title: "Guessing the last pairs of a match question",
          body: "The MP match question mixes chapters, so one pair (Mahanadi basin with Hirakud) may be the only one from this chapter. Fix the pairs you are sure of first and cross them out; each wrong pair loses its mark.",
        },
      ],
    },
  ],
};
