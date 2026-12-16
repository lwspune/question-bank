import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_BA_TRANSGENIC_NOTE: SubtopicNote = {
  subtopicName: "Transgenic Animals",
  title: "Transgenic Animals",
  oneLineDefinition:
    "Transgenic animals carry and express a foreign gene; they are made to study genes and disease, to produce human proteins, and to test the safety of vaccines and chemicals.",
  whyItMatters:
    "15 questions, all from board papers: one in 2023, five each in 2024 and 2025, and four in 2026. The board asks what transgenic animals are and why they are made, and about Rosie, alpha-1-antitrypsin and the mice that test the polio vaccine.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbba-animals",
      name: "What transgenic animals are, and why they are made",
      intuition:
        "Add one foreign gene to an animal and watch what changes: you learn what the gene does, and you can make the animal useful.",
      definition:
        "- **Transgenic animals** are animals whose DNA has been manipulated to **possess and express an extra (foreign) gene**.\n" +
        "- Transgenic rats, rabbits, pigs, sheep, cows and fish have been produced, but **over 95 per cent** of all existing transgenic animals are **mice**.\n" +
        "- **Normal physiology and development:** they show how genes are regulated and how they affect body functions and development, for example the study of **insulin-like growth factor**.\n" +
        "- **Study of disease:** they serve as **models for human diseases**, so new treatments can be investigated. Models exist for **cancer, cystic fibrosis, rheumatoid arthritis and Alzheimer's**.\n" +
        "- **Biological products:** they can be given the gene for a useful product, such as a human protein.\n" +
        "- **Vaccine safety:** they test the safety of vaccines before use on humans.\n" +
        "- **Chemical safety testing** (toxicity testing): animals carrying genes that make them **more sensitive to toxic substances** are exposed to the substance and studied, giving results in **less time**.",
      table: {
        columns: ["Reason", "What the animal is used for"],
        rows: [
          { cells: ["Normal physiology and development", "Studying how genes such as those for insulin-like growth factor act"] },
          { cells: ["Study of disease", "Models for cancer, cystic fibrosis, rheumatoid arthritis, Alzheimer's"] },
          { cells: ["Biological products", "Making human proteins used as medicines"] },
          {
            cells: ["Chemical safety testing", "Animals more sensitive to toxic substances give faster results"],
            pyqExampleId: "89a180a3-0558-4f63-b5f0-9cedb55d4146",
            noteAmber: "Board 2024: the role of transgenic animals in products, disease study and chemical safety.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A laboratory wants to know quickly whether a new chemical is toxic. How can transgenic animals help, and why are the results faster?",
        steps: [
          "Animals are made that carry genes making them more sensitive to toxic substances than normal animals.",
          "They are exposed to the chemical and the effects are studied; their sensitivity shows the effect sooner.",
        ],
        answer: "Chemical safety testing: animals made more sensitive to toxic substances show the effects in less time",
      },
      practiceSet: [
        { prompt: "Name four human diseases for which transgenic models exist.", answer: "Cancer, cystic fibrosis, rheumatoid arthritis and Alzheimer's" },
        { prompt: "Name a growth factor whose role was studied using transgenic animals.", answer: "Insulin-like growth factor" },
      ],
      pyqExampleId: "aa92db95-bb6d-4474-b2cd-1e5c5aa092c5",
      traps: [
        {
          title: "Mice, by a long way",
          body: "Over 95 per cent of all existing transgenic animals are mice, though rats, rabbits, pigs, sheep, cows and fish have also been made.",
        },
        {
          title: "Transgenic means a foreign gene that is expressed",
          body: "The animal's DNA is manipulated so that it possesses and expresses an extra, foreign gene. A drug or a vaccine given to it does not make it transgenic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbba-products",
      name: "Rosie, alpha-1-antitrypsin and vaccine mice",
      intuition:
        "A transgenic animal can be a living factory for a costly human protein, or a safer test bed for a vaccine.",
      definition:
        "- Medicines for some human diseases contain biological products that are **expensive to make**. Transgenic animals that produce them are made by introducing the DNA (gene) that codes for the product.\n" +
        "- The human protein **alpha-1-antitrypsin**, produced this way, is used to treat **emphysema**. Similar attempts are being made for **phenylketonuria (PKU)** and **cystic fibrosis**.\n" +
        "- In **1997** the first transgenic cow, **Rosie**, produced **human protein-enriched milk** (**2.4 grams per litre**). The milk contained **human alpha-lactalbumin** and was nutritionally a **more balanced product for human babies** than natural cow milk.\n" +
        "- **Vaccine safety:** **transgenic mice** are being used to test the safety of the **polio vaccine**. If reliable, they could **replace monkeys** for testing the safety of batches of the vaccine.",
      table: {
        columns: ["Example", "What it gives"],
        rows: [
          {
            cells: ["Rosie, the first transgenic cow (1997)", "Milk with human alpha-lactalbumin, 2.4 grams per litre"],
            pyqExampleId: "bdc0f601-8c19-474c-8846-311f7947cf13",
            noteAmber: "Board 2023 MCQ asked what the first transgenic cow, Rosie, was made to produce.",
          },
          {
            cells: ["Transgenic mice", "Testing the safety of the polio vaccine"],
            pyqExampleId: "646570e7-6ca0-4308-aa44-37ea879afbbe",
            noteAmber: "Board 2024: the animal used to test polio vaccine safety.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "How could transgenic mice change the way batches of polio vaccine are tested?",
        steps: [
          "Transgenic mice are being developed to test the safety of the polio vaccine.",
          "If they prove reliable, they could be used instead of monkeys.",
        ],
        answer: "They could replace monkeys in testing the safety of each batch of the vaccine",
      },
      practiceSet: [
        { prompt: "Besides emphysema, name two disorders for which human proteins from transgenic animals are being attempted.", answer: "Phenylketonuria (PKU) and cystic fibrosis" },
        { prompt: "How much human protein did each litre of Rosie's milk carry?", answer: "2.4 grams" },
        { prompt: "Why was Rosie's milk better for human babies than natural cow milk?", answer: "It contained human alpha-lactalbumin and was nutritionally more balanced" },
      ],
      pyqExampleId: "71415db6-dab7-4a73-851d-a16afc3150c6",
      traps: [
        {
          title: "Alpha-lactalbumin",
          body: "Rosie's milk carried human alpha-lactalbumin: not beta-lactalbumin, and not a lactoglobulin.",
        },
        {
          title: "Two different human proteins",
          body: "Alpha-lactalbumin is the milk protein of Rosie; alpha-1-antitrypsin is the protein used to treat emphysema.",
        },
      ],
    },
  ],
};
