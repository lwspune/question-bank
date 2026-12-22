import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_WR_HARVESTING_NOTE: SubtopicNote = {
  subtopicName: "Rainwater Harvesting",
  title: "Rainwater Harvesting",
  oneLineDefinition:
    "Rainwater harvesting is catching and storing rain where it falls, and Rajasthan's khadins, johads and tankas are among India's oldest ways of doing it.",
  whyItMatters:
    "3 questions. The 2024 paper asked, as a blank, the district of Rajasthan with khadins. The 2025 paper asked, for 2 marks, to identify and explain the rainwater harvesting system in a picture. The 2026 paper asked, as an MCQ, what khadins, johads and tankas are.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxwr-traditional",
      name: "Traditional water harvesting systems",
      intuition:
        "Long before pumps and pipes, people in every region found a way to catch the water their land gets: channels in the hills, flood channels in Bengal, and in dry Rajasthan, fields and tanks that hold every drop of rain.",
      definition:
        "- Many saw rainwater harvesting as a better choice than big dams, both for society and for the environment.\n" +
        "- In ancient India people knew their rainfall and soils well and built ways to harvest rainwater, groundwater, river water and flood water to suit local conditions.\n" +
        "- In dry and semi-dry areas, farm fields were turned into **rain fed storage structures** that let water stand and moisten the soil: **khadins in Jaisalmer** and **johads in other parts of Rajasthan**.",
      table: {
        columns: ["Region", "System", "What it does"],
        rows: [
          { cells: ["Western Himalayas (hills)", "Guls or kuls", "Diversion channels that carry water to fields"] },
          { cells: ["Rajasthan", "Rooftop harvesting into tankas", "Stores drinking water"] },
          { cells: ["Flood plains of Bengal", "Inundation channels", "Carry flood water to irrigate fields"] },
          {
            cells: ["Jaisalmer and other parts of Rajasthan", "Khadins (Jaisalmer) and johads", "Fields where rainwater stands and moistens the soil"],
            noteAmber: "Board 2024 asked the district of khadins (Jaisalmer); Board 2026 asked what khadins, johads and tankas are: local rainwater harvesting structures of Rajasthan.",
          },
          { cells: ["Meghalaya", "Bamboo drip irrigation", "Bamboo pipes carry spring water down to plants"] },
        ],
      },
      selfCheckExample: {
        prompt: "What are guls or kuls, and where are they found?",
        steps: ["Guls or kuls are diversion channels built for farming.", "They are found in the Western Himalayas."],
        answer: "Diversion channels for agriculture in the Western Himalayas.",
      },
      practiceSet: [
        { prompt: "What did people of the Bengal flood plains build to irrigate their fields?", answer: "Inundation channels" },
        { prompt: "How old is Meghalaya's bamboo drip irrigation system?", answer: "About 200 years" },
        { prompt: "In Meghalaya's bamboo drip system, how much water finally reaches the plant?", answer: "20 to 80 drops per minute" },
      ],
      pyqExampleId: "520e90cc-dfda-4a06-86b3-ae1323bb1753",
      traps: [
        {
          title: "Khadins as sand dunes or farming methods",
          body: "Khadins and johads are rain fed storage structures in fields, and tankas are underground tanks. All are ways of harvesting rainwater.",
        },
        {
          title: "Khadins in Bikaner",
          body: "Khadins are named with Jaisalmer. Bikaner, Phalodi and Barmer are named for tankas.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxwr-rooftop",
      name: "Rooftop harvesting and the tankas of Rajasthan",
      intuition:
        "A sloping roof is a free rain catcher. Lead its water down a pipe into a covered tank under the house, and a family in the desert has clean drinking water long after the rains end.",
      definition:
        "- In the dry areas of Rajasthan, especially **Bikaner, Phalodi and Barmer**, almost every house had an underground tank or **tanka** for drinking water. One tank in Phalodi was 6.1 metres deep, 4.27 metres long and 2.44 metres wide.\n" +
        "- Tankas were built inside the house or the courtyard and joined to the sloping roof by a pipe.\n" +
        "- The **first spell of rain was not collected**, because it cleaned the roof and pipes. Later showers were stored.\n" +
        "- The water lasted till the next rain, a reliable source in summer. Rainwater, called **palar pani**, is thought the purest natural water. Rooms beside the tanka stayed cool in summer.\n" +
        "- In western Rajasthan the practice is declining because the perennial **Indira Gandhi Canal** brings water.\n" +
        "- **Shillong** (Meghalaya) faces water shortage although Cherapunjee and Mawsynram, 55 km away, get the world's highest rainfall; nearly every house there harvests rooftop water. **Tamil Nadu** is the first state to make rooftop harvesting compulsory for all houses.",
      formula: {
        label: "How a rooftop system works",
        latex: "\\text{roof} \\rightarrow \\text{pipe} \\rightarrow \\text{filter (sand, bricks)} \\rightarrow \\text{underground tank or recharge}",
      },
      authoredExample: {
        prompt: "Why was the first spell of rain not collected in a tanka?",
        steps: [
          "The first rain washes the dust and dirt off the roof.",
          "It also cleans the pipes that lead to the tanka.",
          "Collecting only the later showers keeps the stored drinking water clean.",
        ],
        answer: "Because it cleaned the roof and pipes; only the later, clean showers were stored.",
      },
      selfCheckExample: {
        prompt: "Why is rooftop rainwater harvesting declining in western Rajasthan?",
        steps: ["The perennial Indira Gandhi Canal now supplies plenty of water.", "Some houses still keep tankas because they do not like the taste of tap water."],
        answer: "Because the Indira Gandhi Canal supplies plenty of water.",
      },
      practiceSet: [
        { prompt: "What is rainwater called in the tanka areas of Rajasthan?", answer: "Palar pani" },
        { prompt: "Which state first made rooftop rainwater harvesting compulsory for all houses?", answer: "Tamil Nadu" },
        { prompt: "Name the three dry towns or areas of Rajasthan known for tankas.", answer: "Bikaner, Phalodi and Barmer" },
      ],
      pyqExampleId: "c8d39735-78e5-461e-a128-dc6c30e49f3e",
      traps: [
        {
          title: "Collecting the first rain",
          body: "The first spell washes the roof and pipes, so it was let go. Only the later showers went into the tanka.",
        },
        {
          title: "Shillong short of water because it is dry",
          body: "Shillong lies near the wettest places on earth, yet its water is short. That is why its houses harvest rooftop rain.",
        },
      ],
    },
  ],
};
