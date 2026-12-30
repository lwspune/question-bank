import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_GW_NINETEENTH_NOTE: SubtopicNote = {
  subtopicName: "The Nineteenth Century (1815-1914)",
  title: "The Nineteenth Century (1815-1914)",
  oneLineDefinition:
    "Between 1815 and 1914 trade, workers and money moved across the world on a new scale: Britain imported its food, millions migrated, empires spread and Indian labourers went overseas.",
  whyItMatters:
    "13 questions, 8 of them from board papers. Why Europeans left for America and the Irish potato famine came in 2023 to 2026 as MCQs and short answers. In 2023 the board also asked about the changes in West Punjab and the ways indentured workers were recruited. The Corn Laws, rinderpest, food technology and the three flows are NCERT exercise questions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxgw-flows-corn-laws",
      name: "Three flows, the Corn Laws and new technology",
      intuition:
        "Once a country can buy cheap food from abroad, its own fields, its workers' plates and far-off farms all change together. One law can move people across oceans.",
      definition:
        "- Economists see three **flows**: **trade** (mainly goods such as cloth or wheat), **labour** (people moving for work) and **capital** (money invested over long distances).\n" +
        "- A growing population and growing towns pushed up British food prices. Under pressure from landed groups, the **Corn Laws** restricted the import of corn. Industrialists and townspeople forced their **abolition**.\n" +
        "- After that, imported food was cheaper. Land at home was left uncultivated, and thousands lost work and moved to cities or overseas. Food consumption rose.\n" +
        "- **Technology** (railways, steamships, telegraph) linked distant farms to markets. **Refrigerated ships** let meat be slaughtered in America, Australia or New Zealand and sent frozen, so Europe's poor could afford meat.\n" +
        "- Between 1820 and 1914 world trade grew **25 to 40 times**; nearly **60 per cent** was primary products.",
      formula: {
        label: "What scrapping the Corn Laws set off",
        latex: "\\text{Corn Laws scrapped} \\rightarrow \\text{cheap food imports} \\rightarrow \\text{new farms abroad} \\rightarrow \\text{railways, ports, capital and migrants}",
      },
      authoredExample: {
        prompt: "How did refrigerated ships change the lives of the poor in Europe? (3 marks)",
        steps: [
          "Before the 1870s animals were shipped alive; they took much space and many died or lost weight, so meat was a costly luxury.",
          "Refrigerated ships carried frozen meat from America, Australia and New Zealand, which cut shipping costs and meat prices.",
          "Many of the poor could now add meat, butter and eggs to a dull diet of bread and potatoes, which promoted social peace at home.",
        ],
        answer: "Cheaper frozen meat gave many of Europe's poor a more varied diet",
      },
      selfCheckExample: {
        prompt: "Which of the three flows is this: a London bank lends money to build a railway in another continent?",
        steps: ["Money invested over a long distance is the movement of capital."],
        answer: "The flow of capital",
      },
      practiceSet: [
        { prompt: "What were the Corn Laws?", answer: "Laws that allowed the British government to restrict the import of corn" },
        { prompt: "What share of world trade between 1820 and 1914 was made up of primary products?", answer: "Nearly 60 per cent" },
        { prompt: "By which year had a global agricultural economy taken shape?", answer: "By 1890" },
      ],
      pyqExampleId: "f70bf77f-1429-4247-8f80-059867546108",
      traps: [
        {
          title: "The Corn Laws read as cheapening food",
          body: "They kept food dear by restricting imports. It was their abolition that lowered prices.",
        },
        {
          title: "Refrigerated ships said to carry live animals",
          body: "Their point was that animals were slaughtered where they were reared and only frozen meat travelled.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxgw-emigration",
      name: "Emigration and the Irish potato famine",
      intuition:
        "Hunger at home and land abroad are two forces pointing the same way. When a single food fails, a whole people may have to move or starve.",
      definition:
        "- Nearly **50 million** people emigrated from Europe to America and Australia in the nineteenth century. Around **150 million** people in the world are estimated to have left their homes.\n" +
        "- Push factors in Europe: poverty, hunger, crowded cities, disease and religious persecution.\n" +
        "- Pull factors abroad: land to farm and a demand for workers where labour was short.\n" +
        "- In the **Great Irish Potato Famine (1845 to 1849)** around **10 lakh** (1,000,000) people died of starvation, and twice that number emigrated.",
      table: {
        columns: ["Ask", "Answer"],
        rows: [
          {
            cells: ["Why did Europeans flee to America?", "Poverty and hunger, disease, religious conflict and persecution"],
            noteAmber: "Board 2023 (MCQ and short answer) and 2024.",
            pyqExampleId: "a25434c9-440a-4b4f-a291-10b71779f117",
          },
          {
            cells: ["Which country did the potato famine hit hardest?", "Ireland"],
            noteAmber: "Board 2025 and 2026, both MCQs.",
            pyqExampleId: "e49b2586-ce80-429f-8fa8-827d62f38e27",
          },
          { cells: ["Where did the migrants go in large numbers?", "America and Australia"] },
        ],
      },
      practiceSet: [
        { prompt: "About how many people emigrated from Europe to America and Australia in the nineteenth century?", answer: "Nearly 50 million" },
        { prompt: "In the Irish famine, how did the number who emigrated compare with the number who died?", answer: "About twice as many emigrated as died" },
      ],
      pyqExampleId: "e49b2586-ce80-429f-8fa8-827d62f38e27",
      traps: [
        {
          title: "Famine placed in England or Scotland",
          body: "The Great Potato Famine of 1845 to 1849 is the Irish famine.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgw-canal-colonies",
      name: "Farming for the world: the Canal Colonies",
      intuition:
        "Water can turn a dry waste into a wheat field. The British dug canals for that, and then they needed farmers to live there.",
      definition:
        "- The British Indian government built a network of **irrigation canals** in **West Punjab**.\n" +
        "- **Semi desert wastes** became fertile land that could grow **wheat and cotton for export**.\n" +
        "- The areas watered by the new canals were called **Canal Colonies**.\n" +
        "- **Peasants from other parts of Punjab** settled there.\n" +
        "- This was one part of a wider change: regions began to specialise in goods such as cotton, wheat and rubber for distant markets.",
      formula: {
        label: "West Punjab in one chain",
        latex: "\\text{canals} \\rightarrow \\text{wasteland turns fertile} \\rightarrow \\text{wheat and cotton for export} \\rightarrow \\text{peasant settlers}",
      },
      authoredExample: {
        prompt: "What shows that by the late nineteenth century different regions were producing for a world market? Give two pieces of evidence. (2 marks)",
        steps: [
          "Cotton growing spread across the world to feed the textile mills of Britain, and rubber shows a similar story.",
          "Between 1820 and 1914 world trade multiplied about 25 to 40 times, and most of it was in farm products and minerals.",
        ],
        answer: "Crops such as cotton were grown far from where they were used, and world trade multiplied many times over",
      },
      practiceSet: [
        { prompt: "What is meant by regional specialisation in commodities?", answer: "Different regions concentrating on producing particular goods, such as cotton or wheat, for the world market" },
        { prompt: "Give two examples of primary products.", answer: "Any two of wheat, cotton and coal" },
      ],
      pyqExampleId: "f00af8ce-4999-4a50-a4c8-d2f53f15f699",
      traps: [
        {
          title: "Settlers said to come from Britain",
          body: "The Canal Colonies were settled by peasants from other parts of Punjab.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgw-rinderpest",
      name: "Colonial conquest and rinderpest in Africa",
      intuition:
        "For an African family with land and cattle there was little reason to work for wages. Take the cattle away, and the family has no choice.",
      definition:
        "- Late nineteenth century **colonialism** brought trade but also loss of freedom and livelihoods. In **1885** the big European powers met in **Berlin** to complete the carving up of Africa.\n" +
        "- Europeans wanted African land and minerals for **plantations and mines**, but few Africans would work for wages. Employers used **heavy taxes**, changed inheritance laws and shut mineworkers in compounds.\n" +
        "- **Rinderpest**, a cattle plague, arrived in the **late 1880s** with infected cattle brought from British Asia to feed Italian soldiers invading **Eritrea**.\n" +
        "- It moved west like forest fire, reached the Atlantic coast in **1892** and the Cape five years later, and killed **90 per cent** of the cattle.\n" +
        "- Planters, mine owners and colonial governments took control of the remaining cattle and pushed Africans into the labour market.",
      formula: {
        label: "How a cattle disease helped conquer Africa",
        latex: "\\text{cattle die} \\rightarrow \\text{livelihoods lost} \\rightarrow \\text{Europeans control what cattle remain} \\rightarrow \\text{Africans forced into wage work}",
      },
      authoredExample: {
        prompt: "Before rinderpest, how did European employers try to make Africans work for wages? Give two methods.",
        steps: [
          "Heavy taxes were imposed that could be paid only by earning wages on plantations and mines.",
          "Inheritance laws were changed so that only one member of a family could inherit land, pushing the rest into the labour market.",
        ],
        answer: "Heavy taxes and a new inheritance rule that left most family members without land",
      },
      practiceSet: [
        { prompt: "In which year did European powers meet in Berlin to complete the division of Africa?", answer: "1885" },
        { prompt: "Which invading army's food supply brought rinderpest into East Africa?", answer: "The Italian army invading Eritrea" },
        { prompt: "What share of African cattle did rinderpest kill?", answer: "About 90 per cent" },
      ],
      pyqExampleId: "a9b3d6ce-aba9-4748-877a-e55e58cb9b9b",
      traps: [
        {
          title: "Rinderpest called a human disease",
          body: "It was a cattle plague. It hurt people because their living depended on cattle.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxgw-indenture",
      name: "Indentured labour from India",
      intuition:
        "An indentured worker signed a paper to work for a fixed number of years in return for the journey. Many had been told very little truth before they signed.",
      definition:
        "- **Indentured labour:** a bonded labourer under contract to work for an employer for a set time, to pay off the passage to a new country or home. Contracts in India promised return travel after **five years**.\n" +
        "- **From:** mainly eastern Uttar Pradesh, Bihar, central India and dry districts of Tamil Nadu, where cottage industries had declined and rents had risen.\n" +
        "- **To:** the Caribbean (mainly Trinidad, Guyana and Surinam), Mauritius and Fiji; Tamils also to Ceylon and Malaya; also Assam tea gardens.\n" +
        "- It was called a **new system of slavery** and was abolished in **1921**.\n" +
        "- Workers kept their spirit through new cultural forms: **Hosay** in Trinidad, Rastafarianism and **Chutney music**.",
      table: {
        columns: ["How workers were recruited", "Detail"],
        rows: [
          {
            cells: ["Agents on commission", "Employers engaged agents and paid them a small commission"],
            noteAmber: "Board 2023 asked for any two methods of recruitment.",
            pyqExampleId: "dcbf2c59-5842-40ee-b14c-e5aa4731a183",
          },
          { cells: ["False information", "Agents lied about the destination, the mode of travel, the work and living conditions"] },
          { cells: ["Hiding the sea voyage", "Often workers were not told that they would cross the sea"] },
          { cells: ["Force", "Sometimes unwilling people were abducted"] },
        ],
        caption: "Many also went willingly, hoping to escape poverty or oppression.",
      },
      practiceSet: [
        { prompt: "In which year was indentured labour migration abolished?", answer: "1921" },
        { prompt: "What was Hosay?", answer: "The Muharram procession in Trinidad turned into a carnival for Imam Hussain, joined by workers of all races and religions" },
        { prompt: "Name the Indian bankers and traders who financed export agriculture in Central and Southeast Asia.", answer: "The Shikaripuri Shroffs and the Nattukottai Chettiars" },
      ],
      pyqExampleId: "dcbf2c59-5842-40ee-b14c-e5aa4731a183",
      traps: [
        {
          title: "Every migrant called abducted",
          body: "Abduction happened, but most methods were persuasion and deception. Write agents, false information and, in some cases, force.",
        },
        {
          title: "Indenture called slavery without the word new",
          body: "Workers had signed contracts. Historians call it a new system of slavery because of the harsh conditions and few rights.",
        },
      ],
    },
  ],
};
