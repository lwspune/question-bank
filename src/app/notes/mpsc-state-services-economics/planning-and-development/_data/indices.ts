import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PD_INDICES_NOTE: SubtopicNote = {
  subtopicName: "Development Indices: HDI, MPI, GII and PQLI",
  title: "Development Indices: HDI, MPI, GII and PQLI",
  oneLineDefinition:
    "What each development index measures and who brought it in: the Human Development Index (मानव विकास निर्देशांक), the Human Poverty and Multidimensional Poverty Indices, the Gender Inequality Index, the PQLI and the Human Capital Index.",
  whyItMatters:
    "Ten questions in the bank, each on what an index measures, when it came, or what it leaves out.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscspdin-indices",
      name: "The indices and their dimensions",
      intuition: "Each index has three dimensions; the trap swaps in income where it does not belong.",
      definition:
        "- **HDI**: health, education and standard of living; the standard of living is measured by **GNI** per capita, not GDP.\n" +
        "- **Human Poverty Index**: brought in by the **Human Development Report 1997**, later replaced by the **MPI**. The **HDR 2011** found about **one-third** of people in its **109** countries multidimensionally poor.\n" +
        "- **Gender Inequality Index** (लिंग असमानता निर्देशांक): **reproductive health, empowerment and labour market**; a **higher** value means **worse**; empowerment partly counts **parliamentary seats**.\n" +
        "- **PQLI**: literacy, infant mortality and life expectancy; **per capita income is not used**.\n" +
        "- **Human Capital Index** (World Development Report 2019): the **productivity of the next generation** of workers, from **0 to 1**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Index replaced by the Multidimensional Poverty Index", "Human Poverty Index"], pyqExampleId: "7acd88e4-2bea-4a88-aea6-78c4fc46f061" },
          { cells: ["Share of people multidimensionally poor, HDR 2011", "One-third"], pyqExampleId: "ed19b40c-2e65-4ed4-b05e-d3e127578a2a" },
          { cells: ["Three dimensions of the GII", "Reproductive health, empowerment, labour market"], pyqExampleId: "a159b2e3-770e-4aaa-b6d9-8b4e0e6563c4" },
          { cells: ["Report that introduced the Human Poverty Index", "Human Development Report 1997"], pyqExampleId: "941645e1-dcab-40ae-9c86-3f70eaaacb60" },
          { cells: ["HDI composite of three; living standard by GDP per capita", "Only the first"], pyqExampleId: "9dc90004-417c-4e63-9742-b8f3a55c162c" },
          { cells: ["HCI measures next-generation productivity; ranges 0 to 1", "Both correct"], pyqExampleId: "bd3725f8-c864-4504-afb0-f1b6221d7753" },
          { cells: ["Factor not used in the PQLI", "Per capita income"], pyqExampleId: "65cd489f-4f64-4f45-88a6-2a0372a2f96e" },
          { cells: ["GII: three dimensions; higher is worse; parliament seats", "All three"], pyqExampleId: "c0c63a9a-81bf-4365-ac11-8e09af883f38" },
        ],
      },
      pyqExampleId: "c0c63a9a-81bf-4365-ac11-8e09af883f38",
      selfCheckExample: {
        prompt: "Which of these does the PQLI not use: literacy, infant mortality, life expectancy or per capita income?",
        steps: ["The PQLI was built to look past income.", "It keeps three physical measures."],
        answer: "Per capita income.",
      },
      practiceSet: [{ prompt: "Does a higher GII value mean better or worse gender equality?", answer: "Worse" }],
      traps: [
        {
          title: "GNI, not GDP",
          body: "The HDI's standard of living uses **GNI** per capita, so a line saying GDP is wrong.",
        },
        {
          title: "1997 is the HPI",
          body: "The **HPI** came in **1997**; the **MPI** that replaced it came in **2010**.",
        },
      ],
    },
  ],
};
