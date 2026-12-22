import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_BA_TRANSGENIC_NOTE: SubtopicNote = {
  subtopicName: "Transgenic Animals",
  title: "Transgenic Animals: Why They Are Made",
  oneLineDefinition:
    "An animal whose DNA has been changed to carry and express a foreign gene; it helps study genes and disease, makes costly human proteins and tests vaccines and chemicals.",
  whyItMatters:
    "2 questions. The 2023 paper asked, in a one-word part, the name of the first transgenic cow. The 2026 paper gave a long OR question: what transgenic animals are, why they are made and how they benefit people.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbba-animaluses",
      name: "Five reasons transgenic animals are made",
      intuition:
        "One added gene turns an animal into a test bench: for how the body grows, for a disease, for a medicine factory or for a safety check.",
      definition:
        "- **Transgenic animals** are animals whose DNA has been manipulated so that they **possess and express an extra (foreign) gene**.\n" +
        "- Rats, rabbits, pigs, sheep, cows and fish have been made transgenic, but **over 95 per cent** of all transgenic animals are **mice**.\n" +
        "- **1. Normal physiology and development:** they show how genes are regulated and how they affect body functions and growth. One example is the study of **insulin-like growth factor**, by adding genes from other species that change how it is made.\n" +
        "- **2. Study of disease:** they act as **models for human diseases**, so new treatments can be studied. Models exist for **cancer, cystic fibrosis, rheumatoid arthritis and Alzheimer's**.\n" +
        "- **3. Biological products:** they make costly products for medicine, such as **alpha-1-antitrypsin**, used to treat **emphysema**.\n" +
        "- **4. Vaccine safety:** transgenic mice test vaccines before use on humans, for example the **polio vaccine**. They may replace **monkeys** in batch testing.\n" +
        "- **5. Chemical safety testing (toxicity testing):** animals carrying genes that make them **more sensitive to toxic substances** are exposed to a chemical. Results come in **less time**.",
      table: {
        columns: ["Reason", "Benefit to people", "Book's example"],
        rows: [
          { cells: ["Normal physiology and development", "Shows how genes are regulated", "Insulin-like growth factor"] },
          { cells: ["Study of disease", "Models for testing new treatments", "Cancer, cystic fibrosis, Alzheimer's"] },
          { cells: ["Biological products", "Costly human proteins made cheaply", "Alpha-1-antitrypsin for emphysema"] },
          { cells: ["Vaccine safety", "Vaccines checked before human use", "Polio vaccine in transgenic mice"] },
          {
            cells: ["Chemical safety testing", "Toxic effects found faster", "Mice made extra sensitive to toxins"],
            noteAmber: "Board 2026 asked what transgenic animals are, why they are made and their benefits: define, then give each reason with its example.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A research team wants to try a new drug for cystic fibrosis without first testing it on patients. How can a transgenic animal help?",
        steps: [
          "An animal can be made transgenic so that it develops a condition like human cystic fibrosis.",
          "Such an animal is a model for the human disease.",
          "The new drug is tried on the model first, and its effects on the disease are studied.",
        ],
        answer: "A transgenic animal serving as a model of cystic fibrosis lets the team study the drug before it reaches patients",
      },
      practiceSet: [
        { prompt: "Which animal makes up over 95 per cent of existing transgenic animals?", answer: "The mouse" },
        { prompt: "Which disease is treated with alpha-1-antitrypsin?", answer: "Emphysema" },
        { prompt: "Which animals may transgenic mice replace in testing batches of polio vaccine?", answer: "Monkeys" },
      ],
      pyqExampleId: "c3ba48b0-31f9-4da7-be5c-38eb0e8344d0",
      traps: [
        {
          title: "Carries and expresses",
          body: "A transgenic animal must have the foreign gene in its DNA and must express it. An animal that has been given a drug or a vaccine is not transgenic.",
        },
        {
          title: "Three parts, three answers",
          body: "The 2026 question asked what, why and the benefits. Give a definition line, then the reasons, then the benefits with examples; an answer that only lists animals misses most marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbba-rosie",
      name: "Rosie and milk with a human protein",
      intuition:
        "Cow milk is not ideal for a human baby. Give the cow a human gene and her milk moves closer to what a baby needs.",
      definition:
        "- In **1997** the **first transgenic cow, Rosie**, produced milk enriched with a human protein, **2.4 grams per litre**.\n" +
        "- The milk contained **human alpha-lactalbumin**.\n" +
        "- It was **nutritionally more balanced** for human babies than natural cow milk.\n" +
        "- Rosie is an example of a transgenic animal made for a **biological product**.",
      table: {
        columns: ["Fact", "Answer"],
        rows: [
          {
            cells: ["First transgenic cow", "Rosie"],
            noteAmber: "Board 2023 asked for her name in a one-word part.",
          },
          { cells: ["Year", "1997"] },
          { cells: ["Human protein in her milk", "Alpha-lactalbumin"] },
          { cells: ["Amount of the human protein", "2.4 grams per litre"] },
          { cells: ["Why it mattered", "Milk better balanced for human babies"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which human protein made Rosie's milk better suited to human babies, and how much of it did a litre contain?",
        steps: [
          "Rosie carried a human gene for a milk protein.",
          "That protein was alpha-lactalbumin.",
          "Her milk held 2.4 grams of the human protein in each litre.",
        ],
        answer: "Human alpha-lactalbumin, 2.4 grams per litre",
      },
      practiceSet: [
        { prompt: "In which year was the first transgenic cow produced?", answer: "1997" },
        { prompt: "For whom was Rosie's milk more nutritionally balanced than ordinary cow milk?", answer: "Human babies" },
      ],
      pyqExampleId: "7991dbc1-1999-4f67-8f5d-c4a4766a2c3e",
      traps: [
        {
          title: "Alpha-lactalbumin, not alpha-1-antitrypsin",
          body: "Rosie's milk had alpha-lactalbumin. Alpha-1-antitrypsin is the protein for emphysema. The two names look alike in a hurry.",
        },
        {
          title: "The protein is human, not extra cow protein",
          body: "Rosie's milk was special because it carried a human protein made from a human gene. Writing that she simply gave more milk or richer cow milk misses the point.",
        },
      ],
    },
  ],
};
