import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_PS_NATION_NOTE: SubtopicNote = {
  subtopicName: "National Symbols and the Constitution",
  title: "National Symbols and the Constitution",
  oneLineDefinition:
    "India's flag, symbols and national festivals belong to the whole country, and the Constitution sets out who holds which post and what rights every citizen has.",
  whyItMatters:
    "All seven questions of the chapter are on this page: five EASY and two MODERATE. Three are about national symbols (a national festival, the white band of the flag, and the spokes of the wheel) and four about the Constitution and the law (the Right to Equality, who appoints the Prime Minister, the first President, and the age of marriage).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6psna-symbols",
      name: "The flag, symbols and national festivals",
      intuition:
        "National symbols stand for the whole country, not one state or one faith. That is also what makes a festival national: everyone celebrates it together.",
      definition:
        "- The **National Flag** has three bands: **saffron** (courage and sacrifice) on top, **white** (peace and truth) in the middle and **green** (growth and prosperity) at the bottom.\n" +
        "- In the middle of the white band is the navy blue **Ashoka Chakra**, a wheel with **24 spokes**.\n" +
        "- **National festivals** are celebrated by the whole country: **Republic Day** (26 January), **Independence Day** (15 August) and **Gandhi Jayanti** (2 October). Baisakhi, Pongal and Chhath Puja are regional or religious festivals.",
      table: {
        columns: ["National symbol", "What it is"],
        rows: [
          { cells: ["Emblem", "the Lion Capital of Ashoka, from Sarnath"] },
          { cells: ["Motto", "Satyameva Jayate (truth alone wins)"] },
          { cells: ["Anthem", "Jana Gana Mana, by Rabindranath Tagore"] },
          { cells: ["Song", "Vande Mataram, by Bankim Chandra Chattopadhyay"] },
          { cells: ["Animal", "the tiger"] },
          { cells: ["Bird", "the peacock"] },
          { cells: ["Flower", "the lotus"] },
          { cells: ["Tree", "the banyan"] },
        ],
      },
      selfCheckExample: {
        prompt: "What does the saffron band of the Indian flag stand for?",
        steps: ["Saffron, the top band, stands for courage and sacrifice."],
        answer: "Courage and sacrifice",
      },
      practiceSet: [
        { prompt: "On which date is Republic Day celebrated?", answer: "26 January" },
        { prompt: "What is India's national bird?", answer: "The peacock" },
        { prompt: "What does the white band of the Indian flag stand for?", answer: "Peace and truth" },
        { prompt: "Who wrote the national anthem, Jana Gana Mana?", answer: "Rabindranath Tagore" },
      ],
      pyqExampleId: "384e054b-ea5b-4930-b451-fe0a5bf48320",
      traps: [
        {
          title: "National festival or regional festival",
          body: "Republic Day, Independence Day and Gandhi Jayanti are national festivals. Pongal, Baisakhi and Chhath Puja are regional or religious festivals.",
        },
        {
          title: "The anthem and the song",
          body: "Jana Gana Mana, by Tagore, is the national anthem. Vande Mataram, by Bankim Chandra Chattopadhyay, is the national song.",
        },
        {
          title: "Which colour stands for what",
          body: "Saffron is courage and sacrifice, white is peace and truth, and green is growth and prosperity.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6psna-constitution",
      name: "The Constitution, top posts and rights",
      intuition:
        "The Constitution is the rule book of the country. It says who does which job at the top, and what every citizen can expect, such as being treated equally by the law.",
      definition:
        "- The Constitution came into force on **26 January 1950**, which is why that day is Republic Day. **Dr. B. R. Ambedkar** led the committee that wrote it.\n" +
        "- The **President** is the head of the country and **appoints the Prime Minister**. **Dr. Rajendra Prasad** was the first President.\n" +
        "- The **Right to Equality** is in **Articles 14 to 18**. **Article 14** gives every person equality before the law, and Article 17 ends untouchability.\n" +
        "- The law against child marriage fixes the **minimum age of marriage at 18 for girls and 21 for boys**.",
      table: {
        columns: ["Post or right", "Fact"],
        rows: [
          { cells: ["President", "head of the country; appoints the Prime Minister"] },
          { cells: ["Prime Minister", "head of the government; the first was Jawaharlal Nehru"] },
          { cells: ["First President", "Dr. Rajendra Prasad"] },
          { cells: ["Article 14", "equality before the law"] },
          { cells: ["Article 17", "ends untouchability"] },
          { cells: ["Age of marriage", "at least 18 for girls and 21 for boys"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which Article of the Constitution gives every person equality before the law?",
        steps: ["The Right to Equality begins with Article 14, equality before the law."],
        answer: "Article 14",
      },
      practiceSet: [
        { prompt: "Who appoints the Prime Minister of India?", answer: "The President of India" },
        { prompt: "On which date did the Constitution of India come into force?", answer: "26 January 1950" },
        { prompt: "What is the minimum age of marriage for boys under Indian law?", answer: "21 years" },
        { prompt: "Which Article of the Constitution ends untouchability?", answer: "Article 17" },
      ],
      pyqExampleId: "4096e331-f952-4170-9b67-bac0f1dbac4f",
      traps: [
        {
          title: "The President appoints the Prime Minister",
          body: "The Prime Minister is appointed by the President, not by the Chief Justice or the Election Commission.",
        },
        {
          title: "18 and 21",
          body: "The minimum age of marriage is 18 for girls and 21 for boys. Both numbers must match.",
        },
        {
          title: "First President and first Prime Minister",
          body: "Dr. Rajendra Prasad was the first President. Jawaharlal Nehru was the first Prime Minister.",
        },
      ],
    },
  ],
};
