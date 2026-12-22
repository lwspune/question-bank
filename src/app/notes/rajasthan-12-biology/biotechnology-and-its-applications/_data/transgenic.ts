import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_BA_TRANSGENIC_NOTE: SubtopicNote = {
  subtopicName: "Transgenic Animals",
  title: "Transgenic Animals and Their Uses",
  oneLineDefinition:
    "A transgenic animal carries and expresses a foreign gene; such animals are used to study genes and disease, to make human proteins and to test vaccines and chemicals.",
  whyItMatters:
    "4 questions: the meaning of a transgenic animal (2023), the human protein in the milk of the cow Rosie (2025, a blank), and two Section B short answers, how transgenic animals help study disease (2025) and how they make biological products (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbba-models",
      name: "Transgenic animals and the reasons they are made",
      intuition:
        "Add one foreign gene to an animal and watch what changes: the animal becomes a living experiment for a gene, a disease or a safety test.",
      definition:
        "- An animal whose DNA has been altered so that it **carries and expresses an extra (foreign) gene** is a **transgenic animal**.\n" +
        "- Transgenic rats, rabbits, pigs, sheep, cows and fish exist, but **mice** make up **over 95 per cent** of all transgenic animals.\n" +
        "- **Normal physiology and development:** they show how genes are regulated and how they shape body function and growth. Genes from another species that change the making of **insulin-like growth factor** are added, and the effects reveal what that factor does.\n" +
        "- **Study of disease:** many are designed to show how genes contribute to a disease. They act as **models of human diseases**, so new treatments can be tried on them. Models exist for **cancer, cystic fibrosis, rheumatoid arthritis and Alzheimer's disease**.\n" +
        "- **Biological products:** they can be made to produce costly human proteins needed in medicines (the next concept).\n" +
        "- **Vaccine safety:** transgenic mice are being used to check vaccines such as the **polio vaccine** before people get them. If reliable, they could take the place of **monkeys** in batch testing.\n" +
        "- **Chemical safety (toxicity) testing:** animals given genes that make them **more sensitive to poisons** are exposed to a chemical and observed. The results come **faster**.",
      table: {
        columns: ["Use", "How the animal helps", "Example from the book"],
        rows: [
          {
            cells: ["What the animal is", "Carries and expresses an extra, foreign gene", "Transgenic mice, rats, cows and fish"],
            noteAmber: "Board 2023 asked what a transgenic animal is.",
            pyqExampleId: "9f22f0b9-daa8-4dcd-a4ff-715bf58b9340",
          },
          { cells: ["Normal physiology and development", "Reveals how a gene is regulated and what it does", "Insulin-like growth factor"] },
          {
            cells: ["Study of disease", "Works as a model of a human disease for testing treatments", "Cancer, cystic fibrosis, rheumatoid arthritis, Alzheimer's"],
            noteAmber: "Board 2025 asked, in Section B, how transgenic animals are used to study diseases.",
          },
          { cells: ["Biological products", "Produces a costly human protein", "Alpha-1-antitrypsin"] },
          { cells: ["Vaccine safety", "Tests a vaccine before human use", "Polio vaccine in transgenic mice"] },
          {
            cells: ["Chemical safety testing", "Shows toxic effects quickly", "Animals made extra sensitive to poisons"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A company has made a new pesticide and wants its harmful effects checked quickly. How can transgenic animals help?",
        steps: [
          "Animals are given genes that make them more sensitive to toxic substances than normal animals.",
          "They are exposed to the pesticide and their effects are studied.",
          "Because they react more readily, the results come in less time. This is toxicity testing.",
        ],
        answer: "Use transgenic animals made more sensitive to toxins; exposing them to the pesticide gives toxicity results faster",
      },
      practiceSet: [
        { prompt: "Which animal makes up over 95 per cent of all existing transgenic animals?", answer: "The mouse" },
        { prompt: "Name the growth factor whose role in the body is studied with transgenic animals.", answer: "Insulin-like growth factor" },
        { prompt: "Name any two transgenic animals other than mice.", answer: "Any two of rats, rabbits, pigs, sheep, cows and fish" },
      ],
      pyqExampleId: "e7d1d6d3-f513-49c3-87ef-dce489914852",
      traps: [
        {
          title: "The gene must be foreign and expressed",
          body: "A vaccinated or medicated animal is not transgenic. Its DNA must be changed so that it carries and expresses an extra gene.",
        },
        {
          title: "Say 'model' and name diseases",
          body: "For how transgenic animals help study disease, write that they serve as models of human diseases for testing new treatments, and name two diseases such as cancer and cystic fibrosis. Just 'they help research' earns nothing.",
        },
        {
          title: "Mice may replace monkeys",
          body: "Transgenic mice are the ones tested for polio vaccine safety; if reliable they could replace monkeys. Do not write that monkeys are the transgenic animals.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbba-products",
      name: "Rosie and other protein-making animals",
      intuition:
        "Some medicines need a human protein that is costly to make in a factory. Give an animal the gene and it makes the protein for us, even in its milk.",
      definition:
        "- Medicines for some human diseases contain **biological products** that are **expensive to make**.\n" +
        "- A transgenic animal is given the piece of DNA (gene) that codes for the product, and it then **makes that product**.\n" +
        "- **Alpha-1-antitrypsin**, a human protein, is made this way and is used to treat **emphysema**.\n" +
        "- Similar attempts are under way for **phenylketonuria (PKU)** and **cystic fibrosis**.\n" +
        "- In **1997** the first transgenic cow, **Rosie**, gave milk enriched with a human protein, **2.4 grams per litre**.\n" +
        "- That milk carried **human alpha-lactalbumin** and was **nutritionally more balanced for human babies** than natural cow milk.",
      table: {
        columns: ["Product", "Made by", "Used for"],
        rows: [
          { cells: ["Alpha-1-antitrypsin (human protein)", "Transgenic animals carrying the gene", "Treating emphysema"] },
          {
            cells: ["Human alpha-lactalbumin in milk", "Rosie, the first transgenic cow (1997)", "Milk better balanced for human babies"],
            noteAmber: "Board 2025 asked, as a blank, which human protein enriched Rosie's milk.",
            pyqExampleId: "1b114f54-7e97-4bbc-b88b-b3261e374d67",
          },
          { cells: ["Products still being developed", "Transgenic animals", "Phenylketonuria and cystic fibrosis"] },
        ],
      },
      selfCheckExample: {
        prompt: "A baby cannot be breast-fed. Why was the milk of the transgenic cow Rosie expected to suit such a baby better than ordinary cow milk?",
        steps: [
          "Rosie carried a human gene, so her milk was enriched with a human protein.",
          "That protein was human alpha-lactalbumin.",
          "This made the milk nutritionally more balanced for human babies than natural cow milk.",
        ],
        answer: "It contained human alpha-lactalbumin, which made it nutritionally more balanced for human babies",
      },
      practiceSet: [
        { prompt: "Which disease is treated with alpha-1-antitrypsin?", answer: "Emphysema" },
        { prompt: "In which year was Rosie, the first transgenic cow, produced?", answer: "1997" },
        { prompt: "Name two diseases for which transgenic animals are being developed to make treatment products.", answer: "Phenylketonuria (PKU) and cystic fibrosis" },
      ],
      pyqExampleId: "6934aaa9-8e55-47c3-b60e-72c4c8ce3721",
      traps: [
        {
          title: "Two different alpha proteins",
          body: "Alpha-1-antitrypsin treats emphysema. Alpha-lactalbumin was the human protein in Rosie's milk. Swapping the two is the common slip in a blank.",
        },
        {
          title: "Explain the idea, then the example",
          body: "A Section B answer on biological products should first say that the gene for a useful protein is put into the animal, then give one example. Naming Rosie alone is not an explanation.",
        },
        {
          title: "Rosie is a cow",
          body: "The first transgenic cow was Rosie, and she gave human protein-enriched milk. Do not call her a sheep or a goat.",
        },
      ],
    },
  ],
};
