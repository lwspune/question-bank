import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_HC_MONUMENTS_NOTE: SubtopicNote = {
  subtopicName: "Monuments and Heritage",
  title: "Monuments and Heritage",
  oneLineDefinition:
    "Each famous monument stands in one city and was built by someone, so learn the monument, the place and the builder together.",
  whyItMatters:
    "Seven questions are here: six EASY and one HARD. Five ask where a monument is (the Meenakshi Temple, the Charminar, Golconda Fort twice, and a palace in Gwalior) and two ask who built or stands in a monument (the Taj Mahal and the world's tallest statue).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6hcmo-places",
      name: "Monuments and their cities",
      intuition:
        "Some cities hold more than one famous monument. Hyderabad has both the Charminar and Golconda Fort; Delhi has the Red Fort and the Qutub Minar. Group monuments by city and they are easier to recall.",
      definition:
        "- The **Meenakshi Temple** is in **Madurai**, Tamil Nadu.\n" +
        "- The **Charminar** (a monument with four tall towers) and **Golconda Fort** are both in **Hyderabad**, Telangana.\n" +
        "- The **Jai Vilas Palace** in **Gwalior** was built in 1874 by Maharaja Jayajirao Scindia in Italian and Tuscan style. Part of it is now a museum.\n" +
        "- Palaces of Rajasthan: **Hawa Mahal** in Jaipur, **Umaid Bhawan Palace** in Jodhpur, **Lake Palace** in Udaipur.",
      table: {
        columns: ["Monument", "City", "State"],
        rows: [
          { cells: ["Meenakshi Temple", "Madurai", "Tamil Nadu"] },
          { cells: ["Charminar", "Hyderabad", "Telangana"] },
          { cells: ["Golconda Fort", "Hyderabad", "Telangana"] },
          { cells: ["Jai Vilas Palace", "Gwalior", "Madhya Pradesh"] },
          { cells: ["Hawa Mahal", "Jaipur", "Rajasthan"] },
          { cells: ["Sun Temple", "Konark", "Odisha"] },
          { cells: ["Gateway of India", "Mumbai", "Maharashtra"] },
          { cells: ["Sabarmati Ashram", "Ahmedabad", "Gujarat"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which city is the Meenakshi Temple?",
        steps: ["The Meenakshi Temple stands in Madurai in Tamil Nadu."],
        answer: "Madurai",
      },
      practiceSet: [
        { prompt: "In which city is the Charminar?", answer: "Hyderabad" },
        { prompt: "In which city is the Hawa Mahal?", answer: "Jaipur" },
        { prompt: "In which city is the Jai Vilas Palace?", answer: "Gwalior" },
        { prompt: "In which state is the Sun Temple of Konark?", answer: "Odisha" },
      ],
      pyqExampleId: "4f9f8b81-9d44-4923-aacf-a1fcde4d690c",
      traps: [
        {
          title: "Hyderabad has two famous monuments",
          body: "The Charminar and Golconda Fort are both in Hyderabad. Neither is in Jaisalmer, Jodhpur or Aurangabad.",
        },
        {
          title: "Madurai, not Rameswaram",
          body: "Both are temple towns of Tamil Nadu, but the Meenakshi Temple is in Madurai.",
        },
        {
          title: "Gwalior's palace, not Rajasthan's",
          body: "The Jai Vilas Palace is in Gwalior. Hawa Mahal, Umaid Bhawan and the Lake Palace are in Rajasthan.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6hcmo-builders",
      name: "Who built it",
      intuition:
        "Many great buildings were built by a ruler to remember someone, or by the nation to honour a leader. Learn the builder and the reason together.",
      definition:
        "- The Mughal emperor **Shah Jahan** built the **Taj Mahal** in **Agra** in memory of his wife **Mumtaz Mahal**. He also built the **Red Fort** in Delhi.\n" +
        "- The **Statue of Unity** in **Gujarat** is a statue of **Sardar Vallabhbhai Patel**, about **182 metres** tall. It is the tallest statue in the world.\n" +
        "- The Mughal emperors in order: **Babur, Humayun, Akbar, Jahangir, Shah Jahan, Aurangzeb**.",
      table: {
        columns: ["Monument", "Built by or for"],
        rows: [
          { cells: ["Taj Mahal, Agra", "Shah Jahan, in memory of Mumtaz Mahal"] },
          { cells: ["Red Fort, Delhi", "Shah Jahan"] },
          { cells: ["Humayun's Tomb, Delhi", "built for the emperor Humayun"] },
          { cells: ["Statue of Unity, Gujarat", "a statue of Sardar Vallabhbhai Patel"] },
          { cells: ["Jai Vilas Palace, Gwalior", "Maharaja Jayajirao Scindia"] },
        ],
      },
      selfCheckExample: {
        prompt: "Whose statue is the Statue of Unity?",
        steps: ["The Statue of Unity in Gujarat shows Sardar Vallabhbhai Patel."],
        answer: "Sardar Vallabhbhai Patel",
      },
      practiceSet: [
        { prompt: "In which city is the Taj Mahal?", answer: "Agra" },
        { prompt: "In whose memory was the Taj Mahal built?", answer: "Mumtaz Mahal" },
        { prompt: "Which Mughal emperor built the Red Fort in Delhi?", answer: "Shah Jahan" },
        { prompt: "About how tall is the Statue of Unity?", answer: "About 182 metres" },
      ],
      pyqExampleId: "ddfd05b5-37bc-4f38-8ecb-eecd0d50e96e",
      traps: [
        {
          title: "Shah Jahan, not Akbar",
          body: "The Taj Mahal was built by Shah Jahan, Akbar's grandson. Babur, Humayun and Akbar ruled before him.",
        },
        {
          title: "The Statue of Unity is in India",
          body: "The Statue of Liberty is in the USA. The tallest statue in the world, the Statue of Unity, stands in Gujarat.",
        },
      ],
    },
  ],
};
