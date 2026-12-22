import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_DM_EARTHQUAKE_NOTE: SubtopicNote = {
  subtopicName: "Earthquake and Tsunami",
  title: "Earthquake and Tsunami",
  oneLineDefinition:
    "An earthquake is a sudden shaking of the ground as energy is released inside the earth; it is measured on the Richter scale, and an earthquake under the sea can raise a tsunami.",
  whyItMatters:
    "5 questions: two in 2024, two in 2025 and one in 2026. Four are MCQs: the year of the Gujarat earthquake, how much stronger each Richter unit is, the seismic zone of Kutch and the most destructive earthquake wave. One written answer (2025) asked which areas earthquakes and tsunamis affect most.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxdm-quake-waves",
      name: "Earthquake waves, the Richter scale and seismic zones",
      intuition:
        "Think of a stone thrown into a pond. Rings spread out from the point where it hit. An earthquake sends out waves the same way, from a point deep inside the earth, and the last waves to arrive, the ones rolling along the surface, shake buildings the hardest.",
      definition:
        "- The point inside the earth where the energy is released is the **focus**; the point on the surface right above it is the **epicentre**.\n" +
        "- **P-waves** (primary) are the fastest and arrive first; they pass through solids, liquids and gases.\n" +
        "- **S-waves** (secondary) come next; they pass only through solids.\n" +
        "- **L-waves** (surface waves) travel along the surface, arrive last and shake the ground most, so they are the **most destructive**.\n" +
        "- The **Richter scale** measures magnitude. Each whole unit means **ten times** more ground motion.\n" +
        "- India is divided into **seismic zones II to V**; **Zone V** has the highest risk. It includes Kutch in Gujarat, the north-east, parts of the Himalaya and the Andaman and Nicobar Islands.",
      table: {
        columns: ["Wave", "Speed and path", "Damage"],
        rows: [
          { cells: ["P-wave", "Fastest; through solids, liquids and gases", "Least"] },
          { cells: ["S-wave", "Slower; through solids only", "More"] },
          { cells: ["L-wave", "Slowest; along the surface", "Most destructive"], pyqExampleId: "6dffea9c-497e-4188-9c8a-0bddb5b1e509", noteAmber: "Board 2026 asked which wave is the most destructive." },
        ],
      },
      selfCheckExample: {
        prompt: "One earthquake measures 6 on the Richter scale and another measures 4. How many times greater is the ground motion of the first?",
        steps: [
          "Each unit means ten times more ground motion.",
          "The difference is 6 minus 4, which is 2 units.",
          "So the motion is 10 times 10, which is 100 times greater.",
        ],
        answer: "100 times",
      },
      practiceSet: [
        { prompt: "What is the epicentre of an earthquake?", answer: "The point on the surface right above the focus" },
        { prompt: "Which earthquake waves arrive first?", answer: "P-waves (primary waves)" },
        { prompt: "Which seismic zone has the highest earthquake risk in India?", answer: "Zone V" },
      ],
      pyqExampleId: "6dffea9c-497e-4188-9c8a-0bddb5b1e509",
      traps: [
        {
          title: "Each Richter unit is double",
          body: "Each whole unit is ten times more ground motion, not two times. An MCQ offers five or seven times as distractors.",
        },
        {
          title: "P-waves as the most destructive",
          body: "P-waves come first but do the least damage. The surface L-waves do the most.",
        },
        {
          title: "Kutch placed in Zone IV",
          body: "Kutch is in Zone V, the highest-risk zone; the 2001 Bhuj earthquake struck there.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxdm-quake-areas",
      name: "Where earthquakes and tsunamis strike",
      intuition:
        "Earthquakes cluster where the earth's plates push against each other: along the Himalaya and the north-east, and in a few places like Kutch. A tsunami needs the sea, so it threatens coasts and islands.",
      definition:
        "- **Earthquake areas:** the Himalayan region, the north-east, Kutch in Gujarat and the Andaman and Nicobar Islands, all in seismic zones IV and V. In Bihar, the north near Nepal is most at risk; the great Bihar-Nepal earthquake struck on **15 January 1934**.\n" +
        "- **Gujarat earthquake:** struck **Bhuj** in Kutch on **26 January 2001** and killed about 20,000 people.\n" +
        "- A **tsunami** is a series of huge sea waves raised by an earthquake (or a volcano or landslide) under the sea. In the open sea the waves are low; near the coast they rise into high walls of water.\n" +
        "- **Tsunami areas:** coasts and islands, especially the **eastern coast** (Tamil Nadu, Andhra Pradesh) and the **Andaman and Nicobar Islands**, which the tsunami of **26 December 2004** hit hard.",
      table: {
        columns: ["Event", "Date", "Where"],
        rows: [
          { cells: ["Bihar-Nepal earthquake", "15 January 1934", "North Bihar and Nepal"] },
          { cells: ["Bhuj earthquake", "26 January 2001", "Kutch, Gujarat"], pyqExampleId: "efccbe5c-a6a1-4ae1-8e5a-f94c0263c29a", noteAmber: "Board 2024 asked the year of the severe Gujarat earthquake." },
          { cells: ["Indian Ocean tsunami", "26 December 2004", "Tamil Nadu coast, Andaman and Nicobar Islands"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why are the Andaman and Nicobar Islands at risk from both earthquakes and tsunamis?",
        steps: [
          "They lie in a high seismic zone, so earthquakes are common there.",
          "They are islands in the sea, so an undersea earthquake nearby can send a tsunami onto them.",
        ],
        answer: "They are in a high seismic zone and surrounded by sea",
      },
      practiceSet: [
        { prompt: "What is a tsunami?", answer: "A series of huge sea waves raised by an earthquake, volcano or landslide under the sea" },
        { prompt: "Which part of Bihar is most at risk from earthquakes?", answer: "North Bihar, near Nepal" },
        { prompt: "Which coast of India did the 2004 tsunami hit hardest?", answer: "The eastern coast, especially Tamil Nadu" },
      ],
      pyqExampleId: "89270ce0-a39e-43c7-ab1a-a96ff4674bb0",
      traps: [
        {
          title: "Tsunami risk given for inland areas",
          body: "A tsunami reaches only coasts and islands. For tsunami areas write the coasts and the Andaman and Nicobar Islands, not Delhi or Bihar.",
        },
        {
          title: "Bhuj earthquake dated 2004",
          body: "Bhuj was in 2001. The 2004 disaster was the Indian Ocean tsunami.",
        },
      ],
    },
  ],
};
