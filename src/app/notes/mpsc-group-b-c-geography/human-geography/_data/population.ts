import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_HG_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Population of India and the World",
  title: "Population of India and the World",
  oneLineDefinition:
    "India's Census 2011 totals, the states at the top and bottom of density, growth and sex ratio, the world's most populous countries, and the stages of the demographic transition.",
  whyItMatters:
    "Eleven questions in the bank, six of them on Census 2011. Learn the handful of state figures below; the rest test the demographic transition.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscghgpo-census",
      name: "Census 2011 by state",
      intuition:
        "Census questions name a state at an extreme: the densest, the slowest-growing, the one with more women than men.",
      definition:
        "- India's population in 2011: about **121 crore**.\n" +
        "- **Kerala** is the only state whose total, rural and urban sex ratio (लिंग गुणोत्तर) are all above 1,000; its sex ratio is **1,084**.\n" +
        "- Density **under 100** per sq km: **Arunachal Pradesh, Mizoram, Sikkim**. **Kerala** is below 1,000, so a list putting it above 1,000 is wrong.\n" +
        "- Lowest growth, 2001-2011: **Nagaland** (which fell), **Kerala**, **Goa**.\n" +
        "- The share of children under six **fell in every state except Jammu and Kashmir**; the national share fell from 15.9% to about 13.1%, not 12.1%.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Population, 2011", "About 121 crore"], pyqExampleId: "116401fa-f486-40f6-aa20-1ae3fc24e46c" },
          { cells: ["Sex ratio above 1,000 everywhere", "Kerala"], pyqExampleId: "19239eb5-a99c-4153-b52c-de3de229c415" },
          { cells: ["Kerala's sex ratio", "1,084"], pyqExampleId: "aaba0293-ac5c-4743-9935-e301940987f2" },
          { cells: ["Density under 100", "Arunachal Pradesh, Mizoram, Sikkim"], pyqExampleId: "217fc60c-78f4-4959-93d6-151be66ac4bc" },
          { cells: ["Lowest growth, 2001-2011", "Nagaland, Kerala, Goa"], pyqExampleId: "501445b1-9bf1-4857-8268-5d35e64233f1" },
          { cells: ["Child share rose only in", "Jammu and Kashmir"], pyqExampleId: "3d7e003f-a607-408b-8475-55f0cb1def69" },
        ],
      },
      pyqExampleId: "501445b1-9bf1-4857-8268-5d35e64233f1",
      selfCheckExample: {
        prompt: "Which group grew slowest in 2001-2011: Kerala, Goa, Haryana or Nagaland, Kerala, Goa?",
        steps: [
          "Nagaland's population actually fell in that decade.",
          "Kerala and Goa had the next lowest growth; Haryana grew fast.",
        ],
        answer: "Nagaland, Kerala, Goa.",
      },
      practiceSet: [
        { prompt: "What is Kerala's sex ratio in Census 2011?", answer: "1,084" },
        { prompt: "Name a state with density under 100 per sq km.", answer: "Arunachal Pradesh, Mizoram or Sikkim" },
      ],
      traps: [
        {
          title: "Kerala's density is under 1,000",
          body: "A statement puts **Kerala** with Bihar and West Bengal above 1,000 per sq km. Kerala is about 860, so the statement is false.",
        },
        {
          title: "13.1%, not 12.1%",
          body: "The child share fell from **15.9%** to about **13.1%**. The statement with 12.1% is the false one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscghgpo-world",
      name: "Most populous countries",
      intuition:
        "In 2012 the ranking ran China, India, the USA, Indonesia; India has since passed China.",
      definition:
        "- By 2012 data: **China** first, **India** second, **USA** third, **Indonesia** fourth.\n" +
        "- Brazil and Pakistan came after these four.",
      table: {
        columns: ["Rank, 2012", "Country"],
        rows: [
          { cells: ["Third", "USA"], pyqExampleId: "caff8a8d-17d1-470b-adc8-7c879e013f70" },
          { cells: ["Fourth", "Indonesia"], pyqExampleId: "caff8a8d-17d1-470b-adc8-7c879e013f70" },
        ],
      },
      pyqExampleId: "caff8a8d-17d1-470b-adc8-7c879e013f70",
      selfCheckExample: {
        prompt: "After China and India, which two countries ranked third and fourth by population in 2012?",
        steps: ["The USA had about 31 crore people.", "Indonesia came next with about 25 crore."],
        answer: "The USA, then Indonesia.",
      },
      practiceSet: [{ prompt: "Which country ranked fourth by population in 2012?", answer: "Indonesia" }],
      traps: [
        {
          title: "USA before Indonesia",
          body: "Options lead with **Indonesia**. The third place is the **USA**.",
        },
        {
          title: "Brazil and Pakistan come later",
          body: "Both are large, but neither was third or fourth in 2012.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscghgpo-transition",
      name: "Demographic transition and over-population",
      intuition:
        "A country moves from high births and deaths to low births and deaths; the death rate falls first, so population races ahead in between.",
      definition:
        "- Stage 1: birth and death rates both **high**.\n" +
        "- Stage 2: birth rate stays **high**, death rate **falls fast**; rapid growth.\n" +
        "- Stage 3: the **birth rate falls** sharply.\n" +
        "- **Over-population**: more people than the resources can support. **Under-population**: plenty of resources, few people.",
      table: {
        columns: ["Stage or term", "Meaning"],
        rows: [
          { cells: ["Second stage", "Birth rate high, death rate falling fast"], pyqExampleId: "96e3d7a1-f2e9-47b5-bb6a-babea96aa202" },
          { cells: ["Third stage", "Birth rate falls sharply"], pyqExampleId: "70afec7d-e4f6-40f3-a3aa-da4494b7a67f" },
          { cells: ["Many resources, few people", "Under-population, not over-population"], pyqExampleId: "3ab63486-a781-4dc3-8d99-8024deed4aa7" },
        ],
      },
      pyqExampleId: "70afec7d-e4f6-40f3-a3aa-da4494b7a67f",
      selfCheckExample: {
        prompt: "In which stage of the demographic transition does the birth rate fall sharply?",
        steps: ["Stage 1 has both rates high.", "Stage 2 cuts the death rate; stage 3 cuts the birth rate."],
        answer: "The third stage.",
      },
      practiceSet: [
        { prompt: "What happens to the death rate in the second stage?", answer: "It falls fast while the birth rate stays high" },
        { prompt: "What is many resources with a small population called?", answer: "Under-population" },
      ],
      traps: [
        {
          title: "The death rate never rises",
          body: "\"Death rate increases significantly\" is not part of any stage; in the transition the death rate falls.",
        },
        {
          title: "Over- and under-population swapped",
          body: "The paper describes **under**-population and calls it over-population. Check which side is short: people or resources.",
        },
      ],
    },
  ],
};
