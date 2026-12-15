import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_ES_CG_GEOGRAPHY_NOTE: SubtopicNote = {
  subtopicName: "Indian Geography and Maps",
  title: "Indian Geography and Maps",
  oneLineDefinition:
    "India's rivers and climate, the sizes and shapes of its states on a map, and its national parks and birds, as UCEED asks them.",
  whyItMatters:
    "This page has 10 questions, from 2016 to 2025, 4 of them EASY and 6 MODERATE. Several show a map or a state's outline, so know where things sit and roughly how big each state is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucecg-rivers-climate",
      name: "Rivers, latitude and climate",
      intuition:
        "UCEED asks you to place India's rivers on a map, say which states a line of latitude crosses, or explain a climate term. Learn the rivers by the direction they flow and the sea they reach.",
      definition:
        "- **Himalayan rivers** run all year, fed by snow: the **Indus** and its five Punjab tributaries (Jhelum, Chenab, Ravi, Beas, **Sutlej**); the **Ganga** with the **Yamuna**, which flows past Delhi and joins it at Prayagraj; the **Brahmaputra** in Assam.\n" +
        "- **Peninsular rivers** depend on rain. Most flow **east to the Bay of Bengal**: **Mahanadi**, **Godavari** (the longest in the peninsula), **Krishna**, **Kaveri (Cauvery)**. Two flow **west to the Arabian Sea** through rift valleys: **Narmada** and **Tapi**.\n" +
        "- **Tropic of Cancer** (about 23.5 degrees N) crosses eight states: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram. Maharashtra lies wholly south of it.\n" +
        "- **El Nino** is Spanish for **the boy child**: Peruvian fishermen named the warm Pacific current that appears around Christmas. It often weakens India's monsoon. **La Nina** (the girl) is its cool opposite.",
      table: {
        columns: ["River", "Flows into", "Note"],
        rows: [
          { cells: ["Sutlej", "Indus system", "Enters Punjab from Himachal Pradesh"] },
          { cells: ["Yamuna", "Ganga, at Prayagraj", "Flows past Delhi"] },
          { cells: ["Godavari", "Bay of Bengal", "Longest peninsular river"] },
          { cells: ["Kaveri", "Bay of Bengal", "Southernmost major river"] },
          { cells: ["Narmada", "Arabian Sea", "Flows west through a rift valley"] },
        ],
      },
      selfCheckExample: {
        prompt: "A river rises in the Western Ghats and flows east across Karnataka and Tamil Nadu to the Bay of Bengal. Which is it?",
        steps: ["The southernmost of the big east-flowing peninsular rivers, across Karnataka and Tamil Nadu, is the Kaveri."],
        answer: "The Kaveri (Cauvery)",
      },
      practiceSet: [
        { prompt: "Which two major peninsular rivers flow west to the Arabian Sea?", answer: "The Narmada and the Tapi" },
        { prompt: "Does the Tropic of Cancer pass through Maharashtra?", answer: "No, Maharashtra lies wholly south of it" },
        { prompt: "What does El Nino mean?", answer: "The boy child" },
      ],
      pyqExampleId: "c6fb2bb4-b271-4b8c-9332-9d962cacfb82",
      traps: [
        {
          title: "Godavari, not Krishna",
          body: "The longest peninsular river is the Godavari. The Krishna flows south of it, also to the Bay of Bengal.",
        },
        {
          title: "Two rivers flow west",
          body: "Most peninsular rivers reach the Bay of Bengal. The Narmada and the Tapi are the two big ones that flow west to the Arabian Sea.",
        },
        {
          title: "Yamuna runs beside the Ganga",
          body: "On a map the Yamuna runs west of and roughly parallel to the Ganga before joining it. Do not mark it as a separate river reaching the sea.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucecg-state-map",
      name: "States on the map: size and position",
      intuition:
        "Questions ask you to order states by area, spot a map drawn at the wrong scale, or find which state lies between two others. Know the rough area of the big states and where each sits.",
      definition:
        "- **Largest states by area:** **Rajasthan** (about 3,42,000 sq km), Madhya Pradesh (3,08,000), Maharashtra (3,08,000), Uttar Pradesh (2,41,000), Gujarat (1,96,000).\n" +
        "- **Middle sizes:** Karnataka (1,92,000), Andhra Pradesh (1,63,000), Odisha (1,56,000), Chhattisgarh (1,35,000), Tamil Nadu (1,30,000), Telangana (1,12,000), Bihar (94,000), West Bengal (89,000), Arunachal Pradesh (84,000), Jharkhand (80,000), Assam (78,000).\n" +
        "- **Smaller states:** Himachal Pradesh (56,000), Uttarakhand (53,000), Punjab (50,000), Haryana (44,000), Kerala (39,000); the smallest is **Goa** (3,700).\n" +
        "- **Scale:** on one map every state is shrunk by the same factor, so a small state drawn as big as a large one has been rescaled.",
      table: {
        columns: ["State", "Area (sq km, about)"],
        rows: [
          { cells: ["Rajasthan", "3,42,000 (largest)"] },
          { cells: ["Madhya Pradesh", "3,08,000"] },
          { cells: ["Uttar Pradesh", "2,41,000"] },
          { cells: ["Gujarat", "1,96,000"] },
          { cells: ["West Bengal", "89,000"] },
          { cells: ["Kerala", "39,000"] },
          { cells: ["Goa", "3,700 (smallest)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Arrange in ascending order of area: Madhya Pradesh, Kerala, Bihar, Rajasthan.",
        steps: ["Kerala about 39,000, Bihar about 94,000, Madhya Pradesh about 3,08,000, Rajasthan about 3,42,000 sq km."],
        answer: "Kerala, Bihar, Madhya Pradesh, Rajasthan",
      },
      practiceSet: [
        { prompt: "Which is India's largest state by area?", answer: "Rajasthan" },
        { prompt: "Is Punjab larger than Assam?", answer: "No, Assam is larger" },
        { prompt: "Which is larger, Chhattisgarh or Jharkhand?", answer: "Chhattisgarh" },
      ],
      pyqExampleId: "7216bb5d-919e-4b0d-8152-6c81648183bd",
      traps: [
        {
          title: "Uttar Pradesh is not the largest",
          body: "Uttar Pradesh has the most people, but Rajasthan, Madhya Pradesh and Maharashtra are all larger in area.",
        },
        {
          title: "Hill states are big",
          body: "Arunachal Pradesh, though thinly peopled, is larger than Kerala, Punjab or Haryana.",
        },
        {
          title: "Maharashtra matches Madhya Pradesh",
          body: "Madhya Pradesh and Maharashtra are almost the same size, about 3,08,000 sq km each. Do not rank one far ahead of the other.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucecg-parks-birds",
      name: "National parks and wildlife",
      intuition:
        "A national park is usually asked with its state or its famous animal. Bird questions show pictures and ask which are found in India, so know which birds belong elsewhere.",
      definition:
        "- **Jim Corbett** (Uttarakhand): India's first national park, 1936, tigers. **Ranthambore** (Rajasthan): tigers among old fort ruins. **Kaziranga** (Assam): the **one-horned rhinoceros**. **Kanha** (Madhya Pradesh): barasingha, the swamp deer.\n" +
        "- **Gir** (Gujarat): the last **Asiatic lions**. **Sundarbans** (West Bengal): mangrove tigers. **Periyar** (Kerala): elephants. **Keoladeo** (Bharatpur, Rajasthan): wetland birds. **Hemis** (Ladakh): snow leopards.\n" +
        "- **India's national bird** is the peacock; common Indian birds include the myna, bulbul, kingfisher, hornbill and the Indian roller.\n" +
        "- Many famous birds are **not** Indian: penguins and kiwis live in the southern hemisphere, the bald eagle in North America, birds of paradise in New Guinea.",
      table: {
        columns: ["Park", "State", "Known for"],
        rows: [
          { cells: ["Jim Corbett", "Uttarakhand", "First national park, tigers"] },
          { cells: ["Kaziranga", "Assam", "One-horned rhinoceros"] },
          { cells: ["Gir", "Gujarat", "Asiatic lion"] },
          { cells: ["Kanha", "Madhya Pradesh", "Barasingha"] },
          { cells: ["Keoladeo", "Rajasthan", "Wetland birds"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which national park is the only home of the wild Asiatic lion?",
        steps: ["The last wild Asiatic lions live in Gir, in Gujarat."],
        answer: "Gir National Park, Gujarat",
      },
      practiceSet: [
        { prompt: "In which state is Kaziranga National Park?", answer: "Assam" },
        { prompt: "Which was India's first national park?", answer: "Jim Corbett (1936)" },
        { prompt: "Which is India's national bird?", answer: "The peacock" },
      ],
      pyqExampleId: "f1a32e38-42b2-430f-bd42-0e2710235ad6",
      traps: [
        {
          title: "Kanha is Madhya Pradesh",
          body: "Kanha and Bandhavgarh are in Madhya Pradesh; Ranthambore is Rajasthan. Options often swap these.",
        },
        {
          title: "Rhino means Assam",
          body: "The one-horned rhinoceros points to Kaziranga in Assam, not to any park in the Himalayan foothills.",
        },
      ],
    },
  ],
};
