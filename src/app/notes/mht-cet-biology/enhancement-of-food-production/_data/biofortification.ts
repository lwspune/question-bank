import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EF_BIOFORTIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Biofortification",
  title: "Biofortification: Crops Bred for Better Nutrition",
  oneLineDefinition:
    "Breeding crops that carry more vitamins, minerals, protein or fat, and the five crop and nutrient pairs the book names.",
  whyItMatters:
    "3 questions, all from 2026 (21 April Shift I, 22 April Shift II, 10 May Shift I), and all three are the same match the columns: a biofortified crop against the nutrient it is rich in. The options are built by swapping maize, wheat, the vegetables and the vitamins, so one five-row table is the whole page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbef-biofortified-crops",
      name: "Biofortified crops and what each is rich in",
      intuition:
        "Many people eat enough food but too few vitamins and minerals. Biofortification puts the missing nutrient into the crop itself, so a family gets it from the meal they already cook.",
      definition:
        "**Biofortification** is breeding crops to have higher levels of vitamins, minerals and fats, that is, better nutritive value. It can also be done by supplying nutrients from outside. It helps overcome **malnutrition**.\n" +
        "- Its breeding aims: protein content and quality, oil content and quality, vitamin content, and micronutrient content and quality.\n" +
        "- It is done by **conventional selective breeding** and by **rDNA technology**.\n" +
        "- The vitamin C rich bitter gourd and tomato were developed by **IARI** (Indian Agricultural Research Institute).",
      table: {
        columns: ["Biofortified crop", "Rich in"],
        rows: [
          {
            cells: ["Maize", "Twice the amount of the amino acids lysine and tryptophan"],
            noteAmber: "MHT-CET 2026 (21 April, Shift I) used spinach and tomato in place of carrot and bitter gourd; maize was still lysine and tryptophan.",
            pyqExampleId: "5145bda9-a1f7-4c51-b403-01a32728428d",
          },
          { cells: ["Wheat, Atlas 66", "High protein"] },
          {
            cells: ["Iron-fortified rice", "Five times more iron than normal rice"],
            noteAmber: "MHT-CET 2026 (10 May, Shift I) put rice in the list, paired with five times more iron.",
            pyqExampleId: "e6f360c5-4d09-43a7-88e3-14fc3b8207d8",
          },
          { cells: ["Carrot and spinach", "More vitamin A and minerals"] },
          { cells: ["Bitter gourd and tomato", "Vitamin C (developed by IARI)"] },
        ],
      },
      pyqExampleId: "03292efc-6ffc-4621-8964-8e11b8141dd5",
      selfCheckExample: {
        prompt: "A school meal scheme wants a crop that helps children who are short of iron. Which biofortified crop from the book fits, and by how much is it better?",
        steps: [
          "Shortage of iron calls for a crop rich in iron.",
          "The book's iron crop is iron-fortified rice.",
          "It has five times more iron than ordinary rice.",
        ],
        answer: "Iron-fortified rice, with five times more iron than normal rice.",
      },
      practiceSet: [
        { prompt: "Name the four aims of a biofortification breeding programme.", answer: "Protein content and quality, oil content and quality, vitamin content, and micronutrient content and quality" },
        { prompt: "Besides breeding, how else can a crop's nutrient level be raised?", answer: "By supplying nutrients to it from outside" },
        { prompt: "Which institute developed the vitamin C rich bitter gourd and tomato?", answer: "IARI (Indian Agricultural Research Institute)" },
        { prompt: "Name the two ways crops are biofortified by breeding.", answer: "Conventional selective breeding and rDNA technology" },
      ],
      traps: [
        {
          title: "Maize is amino acids, not vitamin A",
          body: "The first wrong option often pairs **maize with vitamin A**. Maize is rich in **lysine and tryptophan**; vitamin A belongs to **carrot and spinach**.",
        },
        {
          title: "Spinach is vitamin A, tomato is vitamin C",
          body: "Spinach sits with carrot (**vitamin A and minerals**) and tomato with bitter gourd (**vitamin C**). An option that gives spinach vitamin C has swapped the two vegetable pairs.",
        },
        {
          title: "Atlas 66 is protein",
          body: "**Atlas 66** wheat is bred for **high protein**, not for lysine and tryptophan. Keep the wheat row and the maize row apart.",
        },
      ],
    },
  ],
};
