import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_HH_ADOLESCENCE_NOTE: SubtopicNote = {
  subtopicName: "Adolescence",
  title: "Adolescence: Its Three Stages and the Changes They Bring",
  oneLineDefinition:
    "The years from 10 to 19 between childhood and adulthood: the early, middle and late stages, and the physical, emotional and social changes of each.",
  whyItMatters:
    "One question, from the 2025 board paper: define adolescence and give four features of the 15 to 17 year group. Learn the definition and the middle stage list together.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbhh-adolescence-stages",
      name: "Adolescence and its stages",
      intuition:
        "Adolescence is the bridge from child to adult. The body changes first, then the mind catches up: thinking turns abstract, friends start to matter more than parents, and a person begins to see who they are.",
      definition:
        "**Adolescence** is the period that begins with the appearance of **secondary sexual characters** and ends with the **cessation of body growth**. It is a transitional stage of physical and mental development between **puberty** and legal adulthood, from **10 to 19 years** of age (the National Youth Policy takes 13 to 19). The individual is no longer a child but not yet an adult.\n\n" +
        "It has three stages:\n" +
        "- **Early (10 to 14 years):** rapid growth and the start of puberty.\n" +
        "- **Middle (15 to 17 years):** the stage the board asks about most.\n" +
        "- **Late (18 to 19 years):** physical growth ends and adult identity settles.\n\n" +
        "**Features of the middle stage (15 to 17 years):**\n" +
        "- Secondary sexual characters are almost completely developed.\n" +
        "- Physical growth slows down; about **95% of adult stature** is reached.\n" +
        "- Thinking becomes more **abstract**, with a capacity for **long range thinking**, though it turns concrete again under stress.\n" +
        "- The body image is re-established, with a sense of leadership and all powerfulness.\n" +
        "- A **peer group** forms and helps define the behavioural code; romantic fantasy and attraction towards the opposite sex begin.\n\n" +
        "These years bring **physical, emotional and social changes**. Mental health problems such as psychoses and neuroses may appear; the WHO **mhGAP** programme aims to widen care for them.",
      table: {
        columns: ["Stage", "Age", "Main features"],
        rows: [
          { cells: ["Early", "10 to 14 years", "Puberty begins; rapid growth"] },
          { cells: ["Middle", "15 to 17 years", "Secondary sexual characters almost complete; 95% of adult height; abstract thinking; peer group"] },
          { cells: ["Late", "18 to 19 years", "Growth ends; adult identity and responsibility"] },
        ],
      },
      pyqExampleId: "d716b023-b3df-43c6-b194-49b702394aa6",
      selfCheckExample: {
        prompt: "A 16 year old has nearly reached adult height and now thinks about career plans years ahead. Which stage of adolescence is this, and which two features does it show?",
        steps: [
          "16 years falls in the middle stage, 15 to 17 years.",
          "Reaching about 95% of adult stature is one of its features.",
          "Planning years ahead is the capacity for long range thinking.",
        ],
        answer: "The middle stage: slowed growth at about 95% of adult stature, and long range, abstract thinking.",
      },
      practiceSet: [
        { prompt: "Adolescence covers which age range?", answer: "10 to 19 years" },
        { prompt: "Name the three stages of adolescence with their ages.", answer: "Early (10 to 14), middle (15 to 17) and late (18 to 19)" },
        { prompt: "About what share of adult stature is reached in the middle stage?", answer: "About 95%" },
        { prompt: "What helps an adolescent define the behavioural code in the middle stage?", answer: "The peer group" },
      ],
      traps: [
        {
          title: "Adolescence ends when growth stops, not at a birthday",
          body: "The definition is biological: it begins with **secondary sexual characters** and ends with the **cessation of body growth**. The ages 10 to 19 are the usual range, not the definition itself.",
        },
      ],
    },
  ],
};
