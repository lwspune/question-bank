import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_AI_BEFORE_NOTE: SubtopicNote = {
  subtopicName: "Before the Industrial Revolution",
  title: "Before the Industrial Revolution",
  oneLineDefinition:
    "Europe made goods for world markets in village homes long before factories, and even after factories arrived the change was slow and uneven.",
  whyItMatters:
    "5 questions, one of them from a board paper: a 2023 MCQ on the industry that grew with Britain's railways from the 1840s to the 1860s. The NCERT exercises ask what proto-industrialisation was, why merchants went to the villages, and whether most of Europe's workers were in modern industry.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxai-proto",
      name: "Proto-industrialisation: industry before factories",
      intuition:
        "A town merchant wants more cloth than the town can make. So he carries wool and money to village families, who spin and weave in their own homes and hand the work back to him.",
      definition:
        "- **Proto-industrialisation:** large-scale production for an **international market** that was **not based on factories** (17th and 18th centuries).\n" +
        "- Town merchants went to the countryside, gave money to peasants and artisans and got goods made.\n" +
        "- **Why not in towns:** **guilds** (associations of producers) were strong. They trained workers, controlled production and prices, and kept newcomers out. Rulers gave them monopoly rights.\n" +
        "- **Why villagers agreed:** open fields were vanishing and commons were being enclosed. Tiny plots could not support a family.\n" +
        "- A merchant clothier bought wool from a **wool stapler** (who sorts wool) and passed it to spinners, weavers, **fullers** and dyers. Finishing was done in **London**, called a finishing centre.\n" +
        "- Each merchant employed 20 to 25 workers at each stage.",
      formula: {
        label: "Why merchants moved to the villages",
        latex: "\\text{rising demand} + \\text{strong town guilds} \\rightarrow \\text{merchants employ village families}",
      },
      authoredExample: {
        prompt: "How did poor peasants gain from working for merchants? (2 marks)",
        steps: [
          "They could stay in the village and keep farming their small plots.",
          "The extra earning topped up their shrinking farm income and gave work to all members of the family.",
        ],
        answer: "It added to their income and used the whole family's labour without leaving the village",
      },
      selfCheckExample: {
        prompt: "What is the difference between a guild and a clothier?",
        steps: [
          "A guild is an association of town producers that controlled a trade.",
          "A clothier is a merchant who got cloth made by many village workers.",
        ],
        answer: "A guild restricts production in towns; a clothier organises production in villages",
      },
      practiceSet: [
        { prompt: "Why did demand for goods grow in the seventeenth century?", answer: "World trade expanded and colonies were acquired in many parts of the world" },
        { prompt: "What does a fuller do?", answer: "He gathers cloth by pleating it" },
        { prompt: "Which city became known as a finishing centre?", answer: "London" },
      ],
      pyqExampleId: "b0235938-ec35-4990-a230-f4b5133de9e9",
      traps: [
        {
          title: "Proto-industrial goods said to be for local use",
          body: "The point of the term is that they were made for an international market, though not in factories.",
        },
        {
          title: "Guilds said to help new merchants",
          body: "Guilds restricted entry, which is why new merchants had to turn to the countryside.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxai-factory-pace",
      name: "Factories, cotton, iron and the pace of change",
      intuition:
        "A new machine does not change a whole country in a year. It is costly, it breaks, and many old ways of working go on beside it.",
      definition:
        "- Earliest English factories: the **1730s**. Their number multiplied only in the late eighteenth century.\n" +
        "- **Cotton** was the first symbol of the new age. Raw cotton imports rose from 2.5 million pounds in **1760** to 22 million pounds in **1787**.\n" +
        "- **Richard Arkwright** created the **cotton mill**, bringing all processes under one roof, so work and quality could be watched.\n" +
        "- Cotton led up to the **1840s**; then **iron and steel** led, as railways spread in England from the 1840s and in the colonies from the 1860s.\n" +
        "- Change was slow. The typical worker in the mid nineteenth century was still a craftsperson or labourer.",
      table: {
        columns: ["Claim about the pace", "Fact"],
        rows: [
          {
            cells: ["Which industry grew with the railways?", "Iron and steel"],
            noteAmber: "Board 2023, MCQ.",
            pyqExampleId: "9e720c71-f1bd-4318-b7fb-d983eb3fb06a",
          },
          { cells: ["Were most workers in advanced industry by 1900?", "No. Less than 20 per cent of the workforce was, even at the end of the nineteenth century"] },
          { cells: ["Did old industries stand still?", "No. Small changes helped food processing, building, pottery, tanning and furniture making"] },
          { cells: ["Exports of iron and steel, 1873", "About 77 million pounds, double the value of cotton exports"] },
        ],
      },
      practiceSet: [
        { prompt: "Who created the cotton mill?", answer: "Richard Arkwright" },
        { prompt: "Which two industries were the most dynamic in Britain?", answer: "Cotton and metals" },
      ],
      pyqExampleId: "9e720c71-f1bd-4318-b7fb-d983eb3fb06a",
      traps: [
        {
          title: "Factory workers seen as the typical worker",
          body: "In the mid nineteenth century the typical worker was a craftsperson or labourer, not a machine operator.",
        },
      ],
    },
  ],
};
