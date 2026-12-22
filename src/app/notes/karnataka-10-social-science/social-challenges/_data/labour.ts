import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_SC_LABOUR_NOTE: SubtopicNote = {
  subtopicName: "Child Labour",
  title: "Child Labour",
  oneLineDefinition:
    "Child labour is the employment of children in work that takes away their schooling, health and childhood; Indian law bans it and a free helpline protects children in danger.",
  whyItMatters:
    "4 questions: two MCQs, on the year of the child labour Act (2023) and the children's helpline number (2024), a 1-mark answer on why the Act was made (2024), and a 3-mark answer on the effects of child labour (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxsc-labour-law",
      name: "The child labour law and the children's helpline",
      intuition:
        "A child working in a hotel kitchen or a fireworks unit is not just doing a job: the child is missing school and risking health. The law steps in to stop the employer, and the helpline lets anyone call for help.",
      definition:
        "- **Child labour** means making children work for wages, often long hours in harmful conditions, instead of going to school.\n" +
        "- The **Child Labour (Prohibition and Regulation) Act** was passed in **1986**. The board paper calls it the Child Labour Prohibition and Control Act.\n" +
        "- It was made to **prohibit the employment of children** as labourers and to **stop their exploitation**. Employers who break it are punished.\n" +
        "- In 2016 it was amended: children below 14 may not be employed in any work, and adolescents of 14 to 18 years may not work in hazardous jobs.\n" +
        "- **1098** is the **Childline** number: a free telephone helpline, open day and night, for children who need care and protection.",
      table: {
        columns: ["Law or service", "Year or number", "What it does"],
        rows: [
          { cells: ["Child Labour (Prohibition and Regulation) Act", "1986", "Bans the employment of children and stops their exploitation"] },
          { cells: ["Amendment to the child labour Act", "2016", "No work at all below 14; no hazardous work from 14 to 18"] },
          { cells: ["Childline", "1098", "Free helpline for children in need of care and protection"] },
        ],
      },
      selfCheckExample: {
        prompt: "Ravi sees a young boy being beaten by the owner of a roadside tea stall where the boy works. What can Ravi do at once?",
        steps: [
          "The boy is a child in need of protection.",
          "Ravi can call the free children's helpline, Childline, and report the case.",
        ],
        answer: "Call Childline and report it, so that the child can be rescued",
      },
      practiceSet: [
        { prompt: "Why was the child labour Act made?", answer: "To prohibit the employment of children as labourers and to stop their exploitation" },
        { prompt: "Under the amended law, may a 15-year-old work in a firecracker factory?", answer: "No. Adolescents of 14 to 18 years may not do hazardous work" },
        { prompt: "What is Childline?", answer: "A free telephone helpline for children in need of care and protection" },
      ],
      pyqExampleId: "23fa6d52-ddab-4b44-b517-298135d91b9b",
      traps: [
        {
          title: "Mixing up the laws on children",
          body: "The child labour Act is about children at work. The Prohibition of Child Marriage Act is about marriage, and the law on sex selection is about female foeticide. Learn each law with its own year from the table.",
        },
        {
          title: "Confusing the helpline with emergency numbers",
          body: "The children's helpline is Childline. The fire service and the ambulance have their own, different numbers.",
        },
        {
          title: "Saying the law only fines the employer",
          body: "The main aim is to stop children being employed and exploited. Punishing the employer is how the law is enforced, not its whole purpose.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxsc-labour-effects",
      name: "Effects of child labour",
      intuition:
        "Follow one working child for twenty years. No school means no skill; no skill means low wages as an adult; low wages mean his own children may have to work. Child labour harms the child today and the nation tomorrow.",
      definition:
        "Write the effects as separate points, from the child outward:\n" +
        "- **Education and childhood lost:** the child cannot go to school or play.\n" +
        "- **Health harmed:** physical and mental growth suffers; malnutrition and disease are common.\n" +
        "- **Danger at work:** many children work in unsafe places and meet with accidents.\n" +
        "- **Exploitation:** low wages, long hours and often abuse.\n" +
        "- **Poverty goes on:** without education the child stays unskilled and poor as an adult.\n" +
        "- **Harm to the nation:** adults lose jobs to cheap child workers, unemployment rises and national progress slows.",
      formula: {
        label: "The chain of harm",
        latex: "\\text{Work instead of school} \\rightarrow \\text{No skill} \\rightarrow \\text{Low wages} \\rightarrow \\text{Poverty goes on}",
      },
      authoredExample: {
        prompt: "Meera, aged 11, works all day rolling beedis at home instead of going to school. Explain three ways this harms her.",
        steps: [
          "She loses her education and her childhood, because she cannot attend school or play.",
          "Breathing tobacco dust for long hours harms her health and growth.",
          "Without schooling she will stay unskilled, earn little as an adult and remain poor.",
        ],
        answer: "Lost education, harmed health and lifelong poverty",
      },
      selfCheckExample: {
        prompt: "How does child labour increase unemployment among adults?",
        steps: [
          "Employers hire children because they can be paid less.",
          "The jobs that adults could have done go to children, so adults are left without work.",
        ],
        answer: "Cheap child workers take the jobs of adults",
      },
      practiceSet: [
        { prompt: "Give one effect of child labour on a child's health.", answer: "Physical and mental growth suffers, with malnutrition and disease" },
        { prompt: "Why does child labour keep a family poor for generations?", answer: "Without education the child grows into an unskilled, low-paid adult whose own children may also have to work" },
        { prompt: "Give one effect of child labour on the nation.", answer: "Adult unemployment rises and national progress slows" },
      ],
      pyqExampleId: "f52df25d-59da-4dc4-85d1-b5995aaf245f",
      traps: [
        {
          title: "Writing causes instead of effects",
          body: "Poverty and illiteracy of parents are CAUSES of child labour. A question on effects wants what happens to the child and the nation because of it.",
        },
        {
          title: "Three points that say the same thing",
          body: "\"No school\", \"no education\" and \"cannot study\" are one point. Each point must name a different harm: education, health, danger, exploitation, poverty, the nation.",
        },
      ],
    },
  ],
};
