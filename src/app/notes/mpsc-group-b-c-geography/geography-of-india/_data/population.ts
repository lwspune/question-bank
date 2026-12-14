import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GI_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Population and Settlements",
  title: "Population and Settlements",
  oneLineDefinition:
    "India's Census 2011 numbers, the terms of population study, how the census defines a town, and the shapes rural settlements take.",
  whyItMatters:
    "Seventeen questions in the bank, split between census figures and the terms of population study. A few definitions and four numbers cover most of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggipo-census",
      name: "Census figures and population terms",
      intuition:
        "Population changes through three doors only: births, deaths and migration. Every rate in the census measures one of them.",
      definition:
        "- Census 2011: density **382** per sq km; literacy **73.0%**; the sex ratio has **never** favoured females.\n" +
        "- State densities 2011: **Bihar 1,106**, **Haryana 573**, **Jharkhand 414**, **Himachal Pradesh 123**.\n" +
        "- Population change comes from **birth rate, death rate and migration**.\n" +
        "- **1981-2011** was a period of **high growth with a declining trend**.\n" +
        "- **Infant mortality**: deaths **under one year** per 1,000 live births.\n" +
        "- Death rates fell through **epidemic control**, less **malaria and tuberculosis**, and more **education**.\n" +
        "- Migration forced by unavoidable conditions is driven by **push** factors (ढकल घटक).\n" +
        "- In 2001, **Madhya Pradesh** had the most Scheduled Tribe people.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Density, 2011", "382 per sq km"], pyqExampleId: "624a0b7e-de57-4454-9fda-cc1af3fd44d8" },
          { cells: ["Literacy, 2011", "73.0%"], pyqExampleId: "1e2c9225-32dc-462c-8965-c642a37b22dc" },
          { cells: ["Bihar; Haryana", "1,106; 573"], pyqExampleId: "8b813a27-de38-497f-a657-6bb6e89f8832" },
          { cells: ["Jharkhand; Himachal Pradesh", "414; 123"], pyqExampleId: "8b813a27-de38-497f-a657-6bb6e89f8832" },
          { cells: ["Three factors of change", "Birth rate, death rate, migration"], pyqExampleId: "06408cf1-b128-48ff-b5b7-8f9dfedc342b" },
          { cells: ["1981-2011", "High growth, declining trend"], pyqExampleId: "4b0666a1-73e3-4c4d-a900-a60fe63431b9" },
          { cells: ["Infant mortality counts deaths under", "One year"], pyqExampleId: "b269ac31-8b8b-4206-8a48-09b76467ecc0" },
          { cells: ["Causes of falling mortality", "Epidemic control, less malaria and TB, education"], pyqExampleId: "7e99b0a6-6e8f-466f-bfe9-ad4b1480c515" },
          { cells: ["Forced migration", "Push factors"], pyqExampleId: "8d3e2662-ff37-4281-ab29-6eb750cdc643" },
          { cells: ["Most Scheduled Tribes, 2001", "Madhya Pradesh"], pyqExampleId: "881c9e96-cf21-4f59-8e7f-90532ce3af68" },
        ],
      },
      pyqExampleId: "8b813a27-de38-497f-a657-6bb6e89f8832",
      selfCheckExample: {
        prompt: "Which statement is wrong: density 382 in 2011, literacy 73.0% in 2011, or a sex ratio always favourable to females?",
        steps: [
          "382 and 73.0% are the 2011 figures.",
          "India's sex ratio has always been under 1,000 females per 1,000 males.",
        ],
        answer: "The sex-ratio statement.",
      },
      practiceSet: [
        { prompt: "What was India's population density in 2011?", answer: "382 per sq km" },
        { prompt: "Infant mortality counts deaths under what age?", answer: "One year" },
        { prompt: "Which factors push people out of a place?", answer: "Push factors, such as unavoidable hardship" },
      ],
      traps: [
        {
          title: "Joint family does not lower mortality",
          body: "The list of reasons for falling death rates slips in the **joint family system**. Leave it out.",
        },
        {
          title: "573 is Haryana, 414 is Jharkhand",
          body: "The density match swaps these two. **Bihar 1,106** and **Himachal 123** are the easy ends.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggipo-settlements",
      name: "Towns, villages and tribes",
      intuition:
        "The census calls a place urban by size, density and kind of work; a village's shape follows its roads.",
      definition:
        "- An **urban** settlement (नागरी वस्ती) has a municipality or corporation, a population above **5,000** and a density above **400** per sq km; the work rule is **75%** of male workers outside farming, not 50%.\n" +
        "- Roads parallel and crossing at right angles, houses in rows: a **chessboard** pattern.\n" +
        "- Density is measured **per square kilometre**.\n" +
        "- The **Bhil** and **Gond** live in the hills along the northern and eastern edges of the Deccan plateau.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Census town tests", "Municipality, over 5,000, density over 400"], pyqExampleId: "845dc454-e123-40fd-abcc-e444f365ace1" },
          { cells: ["Grid of roads, houses in rows", "Chessboard pattern"], pyqExampleId: "a0bb602b-68c4-409b-ba99-4d6fab238551" },
          { cells: ["Unit of density", "Per square kilometre"], pyqExampleId: "fbe840a7-3563-47a9-bbc8-a62460951afe" },
          { cells: ["Tribes on the Deccan's north and east edges", "Bhil and Gond"], pyqExampleId: "1a97d29e-afe3-4d0a-9f1a-ffd7a30e5e13" },
        ],
      },
      pyqExampleId: "845dc454-e123-40fd-abcc-e444f365ace1",
      selfCheckExample: {
        prompt: "Is '50% of people in non-farm work' a census test of a town?",
        steps: [
          "The census work test counts male main workers, not all people.",
          "Its threshold is 75%, not 50%.",
        ],
        answer: "No; the test is 75% of male workers outside farming.",
      },
      practiceSet: [
        { prompt: "What population must a census town exceed?", answer: "5,000" },
        { prompt: "Which tribes live on the northern and eastern edges of the Deccan?", answer: "Bhil and Gond" },
      ],
      traps: [
        {
          title: "75%, not 50%",
          body: "The statement with **50%** non-farm workers is the false one among the town tests.",
        },
        {
          title: "Garo and Khasi are Meghalaya",
          body: "The Deccan-edge tribes are **Bhil and Gond**; Garo and Khasi live in the north-east hills.",
        },
      ],
    },
  ],
};
