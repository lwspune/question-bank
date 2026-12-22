import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_AI_HAND_NOTE: SubtopicNote = {
  subtopicName: "Hand Labour and Steam Power",
  title: "Hand Labour and Steam Power",
  oneLineDefinition:
    "New inventions and Arkwright's mill made spinning faster and brought production under one roof, yet Britain had so many workers that labour stayed cheap and the lives of workers stayed hard.",
  whyItMatters:
    "3 questions, all written answers. The 2023 paper and the 2025 paper both asked how the abundance of labour affected the lives of workers, and a 2025 OR asked what impact the eighteenth-century inventions had on the production process.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxai-mill-system",
      name: "The inventions and the cotton mill",
      intuition:
        "Before the mill, one merchant's cloth passed through dozens of village homes, and nobody could watch the quality. Put every machine in one building under one manager, and the owner can see every step.",
      definition:
        "- A series of inventions in the eighteenth century raised the **efficacy of each step** of production: **carding, twisting and spinning, and rolling**.\n" +
        "- They raised the **output per worker**, so each worker produced more, and they made **stronger threads and yarn** possible.\n" +
        "- **Richard Arkwright** created the **cotton mill**. The costly new machines could be bought, set up and kept in the mill.\n" +
        "- In the mill all processes came **under one roof and one management**. This allowed careful supervision of production, a watch over quality and the regulation of labour, all hard to do when work was spread over village homes.\n" +
        "- **Carding** is the process that prepares fibres such as cotton or wool before spinning.",
      formula: {
        label: "Three effects of the inventions",
        latex: "\\text{Each step more efficient} + \\text{More output per worker} + \\text{Stronger yarn}",
      },
      authoredExample: {
        prompt: "Why could a mill owner control quality better than a merchant who got cloth made in village homes?",
        steps: [
          "In the countryside the work was spread over many households, so supervision was difficult.",
          "In the mill all the processes were brought together under one roof and one management.",
          "So the owner could supervise production closely, watch over quality and regulate the workers.",
        ],
        answer: "Because the mill brought every process under one roof and one management, making supervision and quality checks possible.",
      },
      selfCheckExample: {
        prompt: "Name the person who created the cotton mill.",
        steps: ["After the inventions that sped up spinning, one man brought the machines together in a mill."],
        answer: "Richard Arkwright",
      },
      practiceSet: [
        {
          prompt: "Name the steps of production that the eighteenth-century inventions made more efficient.",
          answer: "Carding, twisting and spinning, and rolling.",
        },
        {
          prompt: "What is carding?",
          answer: "The process in which fibres such as cotton or wool are prepared before spinning.",
        },
        {
          prompt: "Who improved Newcomen's steam engine and patented it in 1781?",
          answer: "James Watt",
        },
      ],
      pyqExampleId: "08765294-40c6-4924-8825-e59972301377",
      traps: [
        {
          title: "Machines spread fast everywhere",
          body: "The book stresses that technology spread slowly. New machines were costly and often broke down, and at the start of the nineteenth century England had no more than 321 steam engines.",
        },
        {
          title: "Leaving out the mill",
          body: "An answer on the impact of the inventions is incomplete without Arkwright's mill, which brought the processes under one roof. That is where the factory system began.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxai-too-many-hands",
      name: "Life of the workers when labour was plentiful",
      intuition:
        "When a hundred people queue for ten jobs, the ninety left out wait, and the ten who get in cannot ask for much. That is what an abundance of labour did to British workers.",
      definition:
        "- Britain had **no shortage of human hands**, so industrialists had little need to replace workers with machines. (Nineteenth-century America, short of labour, used machines more.)\n" +
        "- As news of jobs reached the countryside, **hundreds tramped to the cities**.\n" +
        "- **Wages increased somewhat** in the early nineteenth century, but when prices rose sharply in the long **Napoleonic War**, the real value of wages fell, since the same wage bought fewer things.\n" +
        "- Income also depended on **how many days** a worker found work.\n" +
        "- At the best of times till the mid-nineteenth century about **10 per cent** of the urban population was extremely poor. In a slump like the **1830s**, unemployment rose to **35 to 75 per cent** in different regions.",
      table: {
        columns: ["Effect", "What it meant for the worker"],
        rows: [
          {
            cells: ["Jobs depended on contacts", "A worker with a friend or relative in the factory got a job quickly; others waited"],
            noteAmber: "Board 2023 and 2025 both asked how abundant labour affected workers.",
            pyqExampleId: "52b1ac67-3089-4348-a14e-d663e9dacfa2",
          },
          { cells: ["Long waits for work", "Many waited weeks, sleeping under bridges, in night shelters, Night Refuges or Casual Wards"] },
          { cells: ["Seasonal work", "After the busy season the poor were on the streets again, and odd jobs were hard to find"] },
          { cells: ["Wages lost value", "Rising prices meant the same wage bought less"] },
          { cells: ["Fear of new machines", "Women who lived by hand spinning attacked the Spinning Jenny"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why did women hand spinners in the woollen industry attack the Spinning Jenny?",
        steps: [
          "The Jenny let one worker turn a single wheel and run many spindles at once, so it reduced the demand for labour.",
          "Women who lived by hand spinning feared losing their work.",
        ],
        answer: "Because the machine reduced the need for hand spinners, and they feared unemployment.",
      },
      practiceSet: [
        {
          prompt: "Who devised the Spinning Jenny, and in which year?",
          answer: "James Hargreaves, in 1764.",
        },
        {
          prompt: "In the slump of the 1830s, what share of people in different regions were unemployed?",
          answer: "Anything between 35 and 75 per cent.",
        },
        {
          prompt: "After the 1840s, which kind of activity opened up more jobs in the cities?",
          answer: "Building activity: roads were widened, railway stations and lines built, tunnels dug, drains and sewers laid and rivers embanked.",
        },
      ],
      pyqExampleId: "52b1ac67-3089-4348-a14e-d663e9dacfa2",
      traps: [
        {
          title: "Higher wages means a better life",
          body: "Wages rose a little, but prices rose faster during the Napoleonic War, so the real value of wages fell. Write both halves.",
        },
        {
          title: "Every worker found a job in the end",
          body: "Work was seasonal. After the busy season many were jobless again, and in the 1830s slump unemployment reached 35 to 75 per cent in places.",
        },
        {
          title: "The jobber in a British answer",
          body: "In Britain a job came through friends and relatives already in the factory. The jobber who recruited workers from the villages belongs to the Indian mills.",
        },
      ],
    },
  ],
};
