import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_FS_REVOLUTIONARIES_NOTE: SubtopicNote = {
  subtopicName: "Revolutionaries",
  title: "The Revolutionaries",
  oneLineDefinition:
    "The revolutionaries believed freedom would come only through armed struggle. They formed secret societies in India and abroad, collected arms and struck at British officials.",
  whyItMatters:
    "1 question: a 3-mark question in 2024 on how the revolutionary methods were different. The answer is a contrast with the peaceful Moderates, then the secret societies and the leaders.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxfs-revolutionaries",
      name: "Secret societies, actions and leaders",
      intuition:
        "Some young Indians lost patience with both petitions and boycotts. They thought the British would leave only when they were afraid, so they trained in secret, made bombs and were ready to die for the cause.",
      definition:
        "- **Belief:** petitions and prayers would not win freedom; only **force and armed struggle** would.\n" +
        "- **Method:** they formed **secret societies**, collected arms, made bombs and attacked British officials known for cruelty to Indians.\n" +
        "- **Abroad too:** Indians in London, America and elsewhere set up groups such as **India House** and the **Ghadar Party** to work for freedom from outside.\n" +
        "- **Sacrifice:** many were hanged or sent to the Andaman jail. **Bhagat Singh, Sukhdev and Rajguru** were hanged on **23 March 1931**.\n" +
        "- **Their gain:** they were few in number, but their courage inspired the youth and showed the British that Indians would fight.",
      table: {
        columns: ["Society or action", "Leaders", "Place and year"],
        rows: [
          { cells: ["Shooting of the plague officer Rand", "Damodar and Balkrishna Chapekar", "Pune, 1897"] },
          { cells: ["Abhinav Bharat, a secret society", "V. D. Savarkar and his brother Ganesh", "Nasik, 1904"] },
          { cells: ["India House, a centre for Indian students", "Shyamji Krishna Varma", "London, 1905"] },
          { cells: ["Ghadar Party", "Lala Hardayal", "San Francisco, USA, 1913"] },
          { cells: ["Kakori train action", "Ram Prasad Bismil and Ashfaqulla Khan", "Near Lucknow, 1925"] },
          { cells: ["Hindustan Socialist Republican Association", "Bhagat Singh and Chandrashekhar Azad", "Delhi, 1928"], pyqExampleId: "f7280fdc-5b9a-4de3-b3ce-6e87ab67d867", noteAmber: "Board 2024 asked how the revolutionary methods were different (3 marks): name the belief, the method and one or two societies." },
          { cells: ["Bombs thrown in the Central Legislative Assembly", "Bhagat Singh and Batukeshwar Dutt", "Delhi, 1929"] },
        ],
      },
      practiceSet: [
        { prompt: "Who founded the Ghadar Party, and where?", answer: "Lala Hardayal, at San Francisco in the USA, in 1913" },
        { prompt: "Name the two revolutionaries who threw bombs in the Central Legislative Assembly in 1929.", answer: "Bhagat Singh and Batukeshwar Dutt" },
        { prompt: "Which secret society did V. D. Savarkar start at Nasik?", answer: "Abhinav Bharat" },
      ],
      pyqExampleId: "f7280fdc-5b9a-4de3-b3ce-6e87ab67d867",
      traps: [
        {
          title: "Mixing up revolutionaries and Extremists",
          body: "The Extremists (Lal, Bal, Pal) used boycott and Swadeshi. The revolutionaries used arms and secret societies. A question on revolutionary methods wants the second.",
        },
        {
          title: "Leaving out the contrast",
          body: "\"How were the methods different\" needs a comparison: first say what they rejected (petitions and prayers), then what they did instead (armed struggle).",
        },
        {
          title: "Ghadar Party placed in India",
          body: "The Ghadar Party began in America, at San Francisco, among Indians living abroad.",
        },
      ],
    },
  ],
};
