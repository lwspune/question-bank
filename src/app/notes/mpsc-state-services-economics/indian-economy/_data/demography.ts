import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_IE_DEMOGRAPHY_NOTE: SubtopicNote = {
  subtopicName: "Population and Demography",
  title: "Population and Demography",
  oneLineDefinition:
    "Total fertility rate, the demographic dividend, the 'missing women', India's falling population growth, female education and fertility, the Malthusian trap and the NPP 2000 targets.",
  whyItMatters:
    "Seven questions in the bank, each on a demographic term or a population fact.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsiede-demography",
      name: "Demographic terms and facts",
      intuition: "Most of these turn on reading a term exactly: fertility, dividend, missing women.",
      definition:
        "- **Total fertility rate**: live births to a woman over her **whole reproductive period**.\n" +
        "- **Demographic dividend**: a falling birth rate shifts the age structure towards the **working ages**.\n" +
        "- **'Missing women'** come from **son preference** and **high maternal mortality**.\n" +
        "- India's **annual growth rate** is falling and the **young** share has begun to fall.\n" +
        "- Women's education cuts fertility because it makes women **more receptive to information on contraception**.\n" +
        "- The **Malthusian trap** links population growth and development. NPP 2000: marriage for girls not before 18 and **preferably after 20**; a stable population by **2045**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Total Fertility Rate refers to", "Live births to a woman over her reproductive period"], pyqExampleId: "baff3442-b0f3-46b5-bef4-e2f15dabb0f3" },
          { cells: ["Cause of the demographic dividend", "Falling birth rate shifting age structure to working ages"], pyqExampleId: "f23b54a5-2861-4711-bf18-e483af0fc829" },
          { cells: ["Causes of 'missing' girls and women", "Son preference and high MMR"], pyqExampleId: "60db6fdd-af2e-494a-a598-aa2c5c57fa73" },
          { cells: ["Growth rate declining; young share declining", "Both correct"], pyqExampleId: "8541e00c-3127-46bd-8851-e02baeabfeb4" },
          { cells: ["Why women's education reduces fertility", "Receptiveness to contraception information"], pyqExampleId: "df3fc681-c573-49e6-990e-d267f2feac2a" },
          { cells: ["NPP 2000: marriage preferably after 21; stable by 2030", "Both incorrect"], pyqExampleId: "f13b1c3f-086e-4329-a3cb-f54aee9d57d6" },
          { cells: ["The Malthusian Population Trap is related to", "Population growth and development"], pyqExampleId: "efdb0c82-7bed-4c47-bda8-333a212d955d" },
        ],
      },
      pyqExampleId: "f23b54a5-2861-4711-bf18-e483af0fc829",
      selfCheckExample: {
        prompt: "NPP 2000 wanted girls to marry preferably after which age?",
        steps: ["The legal minimum was 18.", "The policy preferred a later age, a round number."],
        answer: "20.",
      },
      practiceSet: [{ prompt: "What does the total fertility rate count?", answer: "Live births to a woman over her whole reproductive period" }],
      traps: [
        {
          title: "Not death rate",
          body: "The dividend comes from a falling **birth** rate; a falling death rate alone does not create it.",
        },
        {
          title: "2045, not 2030",
          body: "NPP 2000 aims at a stable population by **2045**.",
        },
      ],
    },
  ],
};
