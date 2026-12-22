import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_NI_STRANDS_NOTE: SubtopicNote = {
  subtopicName: "Differing Strands within the Movement",
  title: "Differing Strands within the Movement",
  oneLineDefinition:
    "Different groups joined Non-Cooperation for their own reasons: the middle class in the towns, peasants in Awadh, tribals in the Gudem Hills and plantation workers in Assam, each with its own idea of swaraj.",
  whyItMatters:
    "1 question. A 2024 OR asked how the Non-Cooperation Movement spread in the towns.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxni-city-boycott",
      name: "Non-Cooperation in the towns",
      intuition:
        "In the towns the movement had two faces: people walking out of British schools, courts and councils, and people refusing British cloth. The second hurt Britain more. But both needed Indian substitutes, and those were slow to come.",
      definition:
        "- The movement **started with middle-class participation in the cities**.\n" +
        "- Nearly every province stayed away from the council elections. **Madras** was the exception: its **Justice Party**, which spoke for non-Brahmans, chose to contest, seeing a seat in the council as a rare route to power.\n" +
        "- The **economic** effects were more dramatic: the import of foreign cloth **halved between 1921 and 1922**, from **Rs 102 crore to Rs 57 crore**.\n" +
        "**Why it slowed down in the cities:**\n" +
        "- **Khadi** was often dearer than mass-produced mill cloth, and the poor could not afford it for long.\n" +
        "- Alternative **Indian institutions** were slow to come up, so students and teachers drifted back to government schools and lawyers to government courts.",
      table: {
        columns: ["What people did", "Who did it"],
        rows: [
          {
            cells: ["Left government-controlled schools and colleges", "Thousands of students; headmasters and teachers resigned"],
            noteAmber: "Board 2024 (OR) asked how the movement spread in the towns.",
            pyqExampleId: "ff2d221a-7ce7-4b81-a77d-f8157d61e916",
          },
          { cells: ["Gave up legal practice", "Lawyers"] },
          { cells: ["Boycotted foreign goods, burnt foreign cloth in bonfires", "Townspeople across the cities"] },
          { cells: ["Picketed liquor shops", "Volunteers of the movement"] },
          { cells: ["Refused to trade in or finance foreign goods", "Merchants and traders"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why did the Justice Party in Madras not boycott the council elections?",
        steps: [
          "It was the party of the non-Brahmans.",
          "It felt that entering the council was one way to gain some power, which usually only Brahmans had.",
        ],
        answer: "Because entering the council was a way for non-Brahmans to gain some power.",
      },
      practiceSet: [
        {
          prompt: "By how much did the value of imported foreign cloth fall between 1921 and 1922?",
          answer: "From Rs 102 crore to Rs 57 crore; the import roughly halved.",
        },
        {
          prompt: "What happened to the production of Indian mills and handlooms as the boycott spread?",
          answer: "It went up, as people discarded imported clothes and wore only Indian ones.",
        },
      ],
      pyqExampleId: "ff2d221a-7ce7-4b81-a77d-f8157d61e916",
      traps: [
        {
          title: "Only the spread, not the slowdown",
          body: "A full answer on the towns often adds why the movement slowed there: costly khadi and too few Indian schools and courts to replace British ones.",
        },
        {
          title: "Every province boycotted the councils",
          body: "Madras did not. The Justice Party of the non-Brahmans contested, to win some power.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxni-swaraj-meanings",
      name: "Peasants, tribals and plantation workers",
      intuition:
        "Ask four people what freedom means and you get four answers. For a tenant in Awadh it meant no begar; for a hill tribal it meant the forest; for a tea garden worker it meant going home. Each heard Gandhiji's call in his own way.",
      definition:
        "- **Awadh peasants**, led by **Baba Ramchandra** (a sanyasi who had been an indentured labourer in Fiji), fought talukdars and landlords who demanded very high rents and **begar** (forced unpaid work). Their demands: cut the revenue, abolish begar, and boycott cruel landlords socially, even through **nai-dhobi bandhs** that kept barbers and washermen away. By October 1920 the **Oudh Kisan Sabha** was set up, headed by Jawaharlal Nehru, Baba Ramchandra and a few others.\n" +
        "- **Tribal peasants** in the **Gudem Hills** of Andhra Pradesh, shut out of forests and forced into begar for road building, began a militant guerrilla movement in the early 1920s under **Alluri Sitaram Raju**.\n" +
        "- **Plantation workers in Assam**, barred by the **Inland Emigration Act of 1859** from leaving the tea gardens without permission, walked out in thousands, sure that Gandhi Raj would give them land at home. A railway and steamer strike left them stuck on the way, and the police caught them and beat them badly.\n" +
        "- These groups read **swaraj** in their own ways, yet by chanting Gandhiji's name they linked their struggle to an all-India movement.",
      formula: {
        label: "Swaraj for each group",
        latex: "\\text{Peasants: no begar} \\mid \\text{Tribals: forest rights} \\mid \\text{Workers: freedom to go home}",
      },
      authoredExample: {
        prompt: "What did swaraj mean to the plantation workers of Assam?",
        steps: [
          "Under the Inland Emigration Act of 1859 they could not leave the tea gardens without permission, which was rarely given.",
          "So freedom meant the right to move freely in and out of the gardens and to keep a link with their home villages.",
        ],
        answer: "The right to move freely in and out of the plantations and to keep a link with their villages.",
      },
      selfCheckExample: {
        prompt: "Who led the tribal movement in the Gudem Hills of Andhra Pradesh?",
        steps: ["A militant guerrilla movement spread there in the early 1920s.", "Its leader claimed special powers and spoke of Gandhiji's greatness."],
        answer: "Alluri Sitaram Raju",
      },
      practiceSet: [
        { prompt: "What is begar?", answer: "Labour that villagers were forced to give without any payment." },
        { prompt: "Who led the peasants of Awadh?", answer: "Baba Ramchandra, a sanyasi who had been an indentured labourer in Fiji." },
      ],
      traps: [
        {
          title: "Every strand followed the Congress line",
          body: "The book says these movements were not defined by the Congress programme. The Gudem guerrilla struggle was a form of protest the Congress could not approve.",
        },
      ],
    },
  ],
};
