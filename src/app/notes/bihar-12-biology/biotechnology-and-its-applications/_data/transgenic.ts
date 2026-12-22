import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_BA_TRANSGENIC_NOTE: SubtopicNote = {
  subtopicName: "Transgenic Animals",
  title: "Transgenic Animals and their Uses",
  oneLineDefinition:
    "An animal given a foreign gene that it expresses is transgenic; mice, cows and sheep of this kind help us learn about genes and disease, produce human proteins, and test vaccines and chemicals.",
  whyItMatters:
    "3 questions, one each in 2024, 2025 and 2026: an MCQ on what alpha-1-antitrypsin treats, a 2-mark answer on two advantages of genetically modified animals, and an MCQ on the human protein in the milk of Rosie, the first transgenic cow.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbba-animaluses",
      name: "Why transgenic animals are made",
      intuition:
        "Give an animal one extra gene and watch what changes. You learn what the gene does, and the animal can be put to work for medicine.",
      definition:
        "- A **transgenic animal** is one whose DNA has been changed so that it **possesses and expresses an extra (foreign) gene**.\n" +
        "- Transgenic rats, rabbits, pigs, sheep, cows and fish exist, but **over 95 per cent** of all transgenic animals are **mice**.\n" +
        "- NCERT gives five reasons for making them:\n" +
        "- **Normal physiology and development:** they show how genes are regulated and how they shape body functions. Genes from other species that alter the formation of **insulin-like growth factor** are put in, and the effects reveal what the factor does.\n" +
        "- **Study of disease:** they act as **models of human disease**, so new treatments can be tried. Models exist for **cancer, cystic fibrosis, rheumatoid arthritis and Alzheimer's**.\n" +
        "- **Biological products:** given the gene for a costly product, such as a human protein, they make it for us.\n" +
        "- **Vaccine safety:** vaccines are tested on them before use on humans.\n" +
        "- **Chemical safety testing:** animals carrying genes that make them **more sensitive to toxic substances** are exposed to a substance, which gives results **in less time**.\n" +
        "- For a 2-mark \"two advantages\" answer, name two of these reasons and give a named example with each.",
      table: {
        columns: ["Use", "A named example"],
        rows: [
          { cells: ["Normal physiology and development", "Learning the role of insulin-like growth factor"] },
          { cells: ["Study of disease", "Models for cancer, cystic fibrosis, rheumatoid arthritis, Alzheimer's"] },
          { cells: ["Biological products", "A human protein made in the animal, such as alpha-lactalbumin in cow milk"] },
          { cells: ["Vaccine safety", "Transgenic mice testing the polio vaccine"] },
          { cells: ["Chemical safety testing", "Animals made more sensitive to toxic substances"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A drug company must find out quickly whether a new pesticide is poisonous to mammals. How can transgenic animals help, and why are the results faster?",
        steps: [
          "Animals are made that carry genes making them more sensitive to toxic substances than ordinary animals.",
          "They are exposed to the pesticide and the effects are studied.",
          "Their extra sensitivity shows any effect sooner.",
        ],
        answer: "By chemical safety (toxicity) testing on animals made more sensitive to toxic substances, which gives results in less time",
      },
      practiceSet: [
        { prompt: "What share of all existing transgenic animals are mice?", answer: "Over 95 per cent" },
        {
          prompt: "Name three human diseases for which transgenic animal models exist.",
          answer: "Any three of cancer, cystic fibrosis, rheumatoid arthritis and Alzheimer's",
        },
        {
          prompt: "Which growth factor's role in the body has been studied with transgenic animals?",
          answer: "Insulin-like growth factor",
        },
      ],
      pyqExampleId: "09466eeb-8718-4ab0-9770-b0c6742ac6e9",
      traps: [
        {
          title: "It must express the gene",
          body: "A transgenic animal both carries and expresses the foreign gene. An animal that was only given a drug or a vaccine is not transgenic.",
        },
        {
          title: "Mice, not cows",
          body: "Cows and sheep make the famous examples, but over 95 per cent of transgenic animals are mice.",
        },
        {
          title: "An advantage needs an example",
          body: "Writing \"study of disease\" alone is thin for 2 marks. Add the disease, such as cystic fibrosis, or the product, such as alpha-lactalbumin.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbba-rosiecow",
      name: "Rosie the cow and the polio vaccine mice",
      intuition:
        "A transgenic animal can be a living factory for a human protein, or a kinder test bed for a vaccine.",
      definition:
        "- Medicines for some human diseases contain biological products that are **costly to make**. A transgenic animal given the DNA for the product can make it instead.\n" +
        "- In **1997** **Rosie**, the first transgenic cow, gave milk enriched with human protein, **2.4 grams per litre**.\n" +
        "- The protein was **human alpha-lactalbumin**. The milk was nutritionally **more balanced for human babies** than natural cow milk.\n" +
        "- In the same way, the human protein **alpha-1-antitrypsin** is made for treating **emphysema**, and attempts are on for **phenylketonuria (PKU)** and **cystic fibrosis**.\n" +
        "- **Transgenic mice** are being used to test the safety of the **polio vaccine**. If they prove reliable, they could **replace monkeys** for testing batches of the vaccine.",
      table: {
        columns: ["Animal", "What it gives"],
        rows: [
          { cells: ["Rosie, the first transgenic cow", "Milk with human alpha-lactalbumin, better for human babies"] },
          { cells: ["Transgenic mice", "Safety testing of the polio vaccine, perhaps in place of monkeys"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Each batch of polio vaccine has long been tested for safety on monkeys. What could transgenic mice offer instead?",
        steps: [
          "Transgenic mice are being used to test the safety of the polio vaccine.",
          "If they prove reliable, they could take the place of monkeys in batch testing.",
        ],
        answer: "They could replace monkeys for testing the safety of each batch, once found reliable",
      },
      practiceSet: [
        { prompt: "How much human protein did each litre of Rosie's milk contain?", answer: "2.4 grams" },
        {
          prompt: "Apart from emphysema, name two disorders for which human proteins from transgenic animals are being tried.",
          answer: "Phenylketonuria (PKU) and cystic fibrosis",
        },
        { prompt: "In which year was Rosie, the first transgenic cow, produced?", answer: "1997" },
      ],
      pyqExampleId: "b14e525b-c656-4f37-8d66-e46e5663c63d",
      traps: [
        {
          title: "Alpha-lactalbumin, not plain albumin",
          body: "Rosie's milk carried human alpha-lactalbumin. Albumin alone is a distractor that looks almost the same.",
        },
        {
          title: "Two human proteins, two jobs",
          body: "Alpha-lactalbumin is the milk protein of Rosie. Alpha-1-antitrypsin is the protein that treats emphysema.",
        },
      ],
    },
  ],
};
