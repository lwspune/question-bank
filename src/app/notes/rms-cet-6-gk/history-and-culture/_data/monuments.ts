import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_HC_MONUMENTS_NOTE: SubtopicNote = {
  subtopicName: "Temples and Monuments",
  title: "Temples and Monuments",
  oneLineDefinition:
    "Each famous temple, cave or monument is asked by its place, its builder, its nickname or the religion it belongs to.",
  whyItMatters:
    "Eight questions are here: three EASY, four MODERATE and one HARD. Four are about temples and caves (a temple's nickname and place, the religion of the Ajanta paintings, and the HARD one checks three statements about builders and dates); four are about landmarks (a city, a site in Agra, a world tower and a building to identify from a photo).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6hcmo-temples",
      name: "Temples and caves",
      intuition:
        "For each temple learn three things: where it is, who built it or which god it is for, and any nickname. For caves, learn the religion their art belongs to.",
      definition:
        "- The **Ajanta** caves (Maharashtra) have paintings of the Buddha's life and the Jataka stories: they are **Buddhist**.\n" +
        "- The **Ellora** caves (Maharashtra) have Hindu, Buddhist and Jain caves; the **Kailasa temple** there is cut from a single rock.\n" +
        "- The **Elephanta** caves near Mumbai are about 1,500 years old (6th century) and are dedicated to **Shiva**.",
      table: {
        columns: ["Temple", "Place", "Remember"],
        rows: [
          { cells: ["Sun Temple", "Konark, Odisha", "the Black Pagoda; 13th century, King Narasimhadeva I"] },
          { cells: ["Jagannath Temple", "Puri, Odisha", "the White Pagoda"] },
          { cells: ["Lingaraja Temple", "Bhubaneswar, Odisha", "dedicated to Shiva"] },
          { cells: ["Brihadeeswara Temple", "Thanjavur, Tamil Nadu", "built by Raja Raja Chola I"] },
          { cells: ["Meenakshi Temple", "Madurai, Tamil Nadu", "tall carved gateways (gopurams)"] },
          { cells: ["Khajuraho temples", "Madhya Pradesh", "built by the Chandela kings"] },
          { cells: ["Dilwara Temples", "Mount Abu, Rajasthan", "Jain temples in white marble"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which state are the Khajuraho temples?",
        steps: ["Read the table."],
        answer: "Madhya Pradesh",
      },
      practiceSet: [
        { prompt: "At which caves is the Kailasa temple?", answer: "Ellora" },
        { prompt: "Who built the Brihadeeswara Temple?", answer: "Raja Raja Chola I" },
        { prompt: "The Dilwara Temples belong to which religion?", answer: "Jainism" },
        { prompt: "To which god are the Elephanta caves mainly dedicated?", answer: "Shiva" },
      ],
      pyqExampleId: "5f2b1cef-ae0f-41d6-826f-93af5c4bbc8a",
      traps: [
        {
          title: "Three temples in one state",
          body: "Konark, Puri and Bhubaneswar are all in Odisha. Tie each temple to its own city.",
        },
        {
          title: "Two Sun Temples",
          body: "Konark's Sun Temple is in Odisha; there is another famous Sun Temple at Modhera in Gujarat. Read the place named in the question.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6hcmo-landmarks",
      name: "Landmarks in India and the world",
      intuition:
        "A landmark question gives a building and asks its city, or shows a photo. Learn each with its city and one thing that makes it look different.",
      definition:
        "- A **UNESCO World Heritage Site** is a place the world agrees to protect. The Taj Mahal, Red Fort, Qutub Minar, Hampi and the Ajanta caves are among India's.\n" +
        "- World landmarks: the **Eiffel Tower** (Paris), **Big Ben** (London), the **Leaning Tower** (Pisa, Italy), the **Statue of Liberty** (New York), the **Colosseum** (Rome), the **Great Wall** (China), the **Pyramids** (Giza, Egypt).",
      table: {
        columns: ["Landmark", "City", "Remember"],
        rows: [
          { cells: ["Taj Mahal", "Agra", "built by Shah Jahan in white marble"] },
          { cells: ["Red Fort", "Delhi", "the Prime Minister speaks here on 15 August"] },
          { cells: ["Qutub Minar", "Delhi", "a tall brick tower begun by Qutb-ud-din Aibak"] },
          { cells: ["Gateway of India", "Mumbai", "an arch on the waterfront"] },
          { cells: ["Charminar", "Hyderabad", "four minarets"] },
          { cells: ["Hawa Mahal", "Jaipur", "Palace of Winds, built by Sawai Pratap Singh in 1799"] },
          { cells: ["Victoria Memorial", "Kolkata", "a white marble hall"] },
          { cells: ["Cellular Jail", "Port Blair, Andaman", "wings of small cells round a central tower"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which landmark in Hyderabad has four minarets?",
        steps: ["Char means four."],
        answer: "Charminar",
      },
      practiceSet: [
        { prompt: "In which city is the Statue of Liberty?", answer: "New York" },
        { prompt: "In which city is the Victoria Memorial?", answer: "Kolkata" },
        { prompt: "In which city is the Hawa Mahal?", answer: "Jaipur" },
        { prompt: "In which country is the Leaning Tower of Pisa?", answer: "Italy" },
      ],
      pyqExampleId: "8090d234-42d6-4d00-bbff-2d0a96358eca",
      traps: [
        {
          title: "A palace that is not a fort",
          body: "The Hawa Mahal is a palace with hundreds of small windows, not a fort. Jaipur's forts (Amber, Nahargarh) are on the hills around the city.",
        },
        {
          title: "Port Blair's new name",
          body: "Port Blair was renamed Sri Vijaya Puram in 2024. Either name may appear in a question.",
        },
      ],
    },
  ],
};
