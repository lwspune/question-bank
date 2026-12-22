import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_NI_CIVIL_NOTE: SubtopicNote = {
  subtopicName: "Towards Civil Disobedience",
  title: "Towards Civil Disobedience",
  oneLineDefinition:
    "From the Simon Commission and Purna Swaraj, Gandhiji turned salt into a symbol, broke the salt law at Dandi in 1930 and began Civil Disobedience; the later struggle ran through the Round Table Conference to Quit India.",
  whyItMatters:
    "3 questions. The 2023 paper asked you to describe the Civil Disobedience Movement in detail, with an MCQ on which Round Table Conference Gandhiji attended, and the 2024 paper asked you to describe the Quit India Movement.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxni-salt-and-dandi",
      name: "The Salt March and the Civil Disobedience Movement",
      intuition:
        "Freedom is a big, far-off word. Salt is on every plate, rich or poor. By marching to the sea to make salt, Gandhiji turned 'Purna Swaraj' into something every Indian could understand and do.",
      definition:
        "**Background:**\n" +
        "- Agricultural prices fell from **1926** and collapsed after **1930** in the world depression; by 1930 the countryside was in turmoil.\n" +
        "- The **Simon Commission** had no Indian member. It arrived in **1928** to the slogan **'Go back Simon'**. Lord Irwin's vague offer of dominion status in **October 1929** did not satisfy the Congress.\n" +
        "- In **December 1929** the **Lahore Congress**, under Jawaharlal Nehru, formalised the demand for **Purna Swaraj**; **26 January 1930** was to be Independence Day.\n" +
        "**The march:**\n" +
        "- On **31 January 1930** Gandhiji wrote to Irwin with **eleven demands**; the most stirring was to **abolish the salt tax**. If not met by **11 March**, civil disobedience would begin.\n" +
        "- With **78** volunteers he walked **over 240 miles** from **Sabarmati** to **Dandi**, about 10 miles a day for 24 days, and on **6 April** made salt by boiling sea water.\n" +
        "**The movement:** people broke the salt law, boycotted foreign cloth, picketed liquor shops, refused revenue and chaukidari taxes, and broke forest laws. The government arrested leaders, including **Abdul Ghaffar Khan** (April 1930) and Gandhiji, and about **100,000** people were arrested.",
      formula: {
        label: "Layout of a long answer on Civil Disobedience",
        latex: "\\text{Background} \\rightarrow \\text{Salt March} \\rightarrow \\text{What people did} \\rightarrow \\text{Repression and pact} \\rightarrow \\text{Limits}",
      },
      authoredExample: {
        prompt: "Why did Gandhiji choose salt as the symbol to unite the nation?",
        steps: [
          "Salt was eaten by the rich and the poor alike and was one of the most essential items of food.",
          "The tax on salt and the government's monopoly over making it showed, in Gandhiji's words, the most oppressive face of British rule.",
          "So a protest on salt could bring every class into one united campaign.",
        ],
        answer: "Because everyone used salt, and the salt tax and monopoly showed British rule at its most oppressive.",
      },
      selfCheckExample: {
        prompt: "How was the Civil Disobedience Movement different from the Non-Cooperation Movement?",
        steps: [
          "In Non-Cooperation people refused to cooperate with the British.",
          "In Civil Disobedience they were asked also to break colonial laws, starting with the salt law.",
        ],
        answer: "People not only refused cooperation but also broke colonial laws.",
      },
      practiceSet: [
        { prompt: "What was the slogan that greeted the Simon Commission?", answer: "'Go back Simon'" },
        { prompt: "Which Congress session demanded Purna Swaraj, and under whose presidency?", answer: "The Lahore Congress of December 1929, under Jawaharlal Nehru." },
        { prompt: "Why was the Simon Commission opposed?", answer: "It did not have a single Indian member; all were British." },
      ],
      pyqExampleId: "50a61d32-3872-4994-9e12-0690352048e6",
      traps: [
        {
          title: "The march began at Dandi",
          body: "It began at Gandhiji's ashram in Sabarmati and ended at Dandi, a coastal town in Gujarat, where he made salt.",
        },
        {
          title: "Only the march in a long answer",
          body: "'Describe in detail' wants the background, the march, what people did, the repression and the pact, and who stayed away. Five headed points beat one long story.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxni-pact-to-quit",
      name: "From the Gandhi-Irwin Pact to Quit India",
      intuition:
        "After Dandi the struggle moved in waves: a pause for talks in London, a new round of repression, a slow fade by 1934, and then, during the Second World War, one last call for the British to quit.",
      definition:
        "- On **5 March 1931** Gandhiji called off the movement and signed the **Gandhi-Irwin Pact**. He agreed to attend a Round Table Conference in London; the government agreed to release political prisoners. The Congress had **boycotted the first** conference.\n" +
        "- In **December 1931** Gandhiji went to London for the **Second Round Table Conference**, but talks broke down. Back home he found new repression; he relaunched the movement, which **lost momentum by 1934**.\n" +
        "- **Quit India:** the failure of the **Cripps Mission** and the effects of **World War II** created discontent. The **Congress Working Committee** at **Wardha** passed the Quit India resolution on **14 July 1942**. On **8 August 1942** in **Bombay** the **All India Congress Committee** endorsed it, and Gandhiji gave his **'Do or Die'** speech.\n" +
        "- Thousands of ordinary students, workers and peasants threw themselves in. **Jayprakash Narayan, Aruna Asaf Ali** and **Ram Manohar Lohia** took an active part, and so did women like **Matangini Hazra** (Bengal), **Kanaklata Barua** (Assam) and **Rama Devi** (Odisha). The British used much force, yet it took **more than a year** to suppress it.",
      table: {
        columns: ["Event", "Date", "Key fact"],
        rows: [
          { cells: ["Gandhi-Irwin Pact", "5 March 1931", "Movement called off; prisoners to be released"] },
          {
            cells: ["Second Round Table Conference", "December 1931", "Gandhiji attended; talks broke down"],
            noteAmber: "Board 2023 asked which Round Table Conference Gandhiji attended.",
            pyqExampleId: "975a9527-8fe2-45f5-ac28-d22100ff130b",
          },
          { cells: ["Quit India resolution", "14 July 1942", "Passed by the Congress Working Committee at Wardha"] },
          {
            cells: ["Resolution endorsed", "8 August 1942", "All India Congress Committee in Bombay; 'Do or Die' speech"],
            noteAmber: "Board 2024 asked you to describe the Quit India Movement.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "What did each side agree to in the Gandhi-Irwin Pact?",
        steps: [
          "Gandhiji agreed to take part in a Round Table Conference in London.",
          "The government agreed to release the political prisoners.",
        ],
        answer: "Gandhiji would attend the Round Table Conference; the government would free political prisoners.",
      },
      practiceSet: [
        { prompt: "Which two events created the discontent that led to Quit India?", answer: "The failure of the Cripps Mission and the effects of World War II." },
        { prompt: "Name the woman from Assam who took part in the Quit India Movement.", answer: "Kanaklata Barua" },
        { prompt: "By which year had the relaunched Civil Disobedience Movement lost its momentum?", answer: "1934" },
      ],
      pyqExampleId: "975a9527-8fe2-45f5-ac28-d22100ff130b",
      traps: [
        {
          title: "Gandhiji at all three conferences",
          body: "The Congress boycotted the first Round Table Conference. Gandhiji went only to the second, after the Gandhi-Irwin Pact.",
        },
        {
          title: "One body, one date for Quit India",
          body: "The Working Committee passed the resolution at Wardha in July; the All India Congress Committee endorsed it in Bombay in August, when Gandhiji said 'Do or Die'. Do not merge the two.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxni-joiners-and-absentees",
      name: "Who joined Civil Disobedience and who stayed away",
      intuition:
        "Every group asked one question: what will swaraj give me? Rich peasants wanted lower revenue, businessmen wanted protection from imports, women wanted to serve. Dalits and many Muslims were not sure the Congress would look after them.",
      definition:
        "- **Rich peasants** (Patidars of Gujarat, Jats of Uttar Pradesh), hit by falling prices, fought high revenue, and were disappointed when the movement was called off in 1931 without revenue being revised.\n" +
        "- **Poor peasants** wanted unpaid rent remitted; the Congress would not back 'no rent' campaigns in most places.\n" +
        "- **Business classes** wanted protection against imports. They formed the **Indian Industrial and Commercial Congress (1920)** and **FICCI (1927)**, led by **Purshottamdas Thakurdas** and **G.D. Birla**.\n" +
        "- **Industrial workers** joined in small numbers, except in the **Nagpur** region.\n" +
        "- **Women** took part on a large scale: marches, making salt, picketing.\n" +
        "- **Dalits:** **Dr B.R. Ambedkar** formed the **Depressed Classes Association (1930)** and clashed with Gandhiji at the Second Round Table Conference over separate electorates; the **Poona Pact (September 1932)** gave reserved seats, voted by the general electorate.\n" +
        "- **Many Muslims** felt alienated after Non-Cooperation-Khilafat declined, as the Congress came closer to groups like the **Hindu Mahasabha**.",
      formula: {
        label: "Why groups joined or stayed away",
        latex: "\\text{Own demand met?} \\Rightarrow \\text{join} \\quad \\text{Own demand ignored?} \\Rightarrow \\text{stay away}",
      },
      authoredExample: {
        prompt: "Why was dalit participation in the Civil Disobedience Movement limited?",
        steps: [
          "For long the Congress had ignored dalits for fear of offending conservative high-caste Hindus.",
          "Many dalit leaders wanted a political solution: reserved seats in education and a separate electorate for dalit members of councils.",
          "So, especially in the Maharashtra and Nagpur region where their organisation was strong, dalit participation stayed limited.",
        ],
        answer: "Dalit leaders sought political safeguards such as separate electorates, which the Congress programme did not offer.",
      },
      selfCheckExample: {
        prompt: "What did the Poona Pact give the Depressed Classes?",
        steps: ["Ambedkar accepted Gandhiji's position after his fast.", "The pact gave reserved seats in councils, filled by the general electorate."],
        answer: "Reserved seats in provincial and central councils, voted in by the general electorate.",
      },
      practiceSet: [
        { prompt: "Name two rich peasant communities active in Civil Disobedience.", answer: "The Patidars of Gujarat and the Jats of Uttar Pradesh." },
        { prompt: "In which region did industrial workers take part in large numbers?", answer: "The Nagpur region" },
      ],
      traps: [
        {
          title: "Everyone joined equally",
          body: "Dalits and many Muslims kept away, poor peasants were unsure of the Congress, and most workers stayed aloof. A 'describe' answer that mentions the limits shows a full reading.",
        },
      ],
    },
  ],
};
