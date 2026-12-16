import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_CB_PROTEINS_NOTE: SubtopicNote = {
  subtopicName: "Proteins and their Sources",
  title: "Proteins Made by Biotechnology and their Diseases",
  oneLineDefinition:
    "Biotechnology makes medical proteins such as insulin, somatostatin, erythropoietin, Factor VIII, interleukin and interferon with the help of bacteria, and each is used against one disease.",
  whyItMatters:
    "5 questions, all from the textbook exercises: match the pairs and complete the correlations from the book's list of proteins and the diseases they are used against. The board asks the same pairs as one-mark correlations (2023, 2025, 2026), filed with biotechnology's applications.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2cb-proteins",
      name: "Six proteins and the diseases they are used against",
      intuition:
        "Each of these proteins fixes one problem: a missing hormone, a missing clotting factor, or a weak defence. Learn them as six fixed pairs, because the board swaps one word and asks for its partner.",
      definition:
        "- The book lists **proteins produced by biotechnology** and the disease each is used against. Learn them as pairs.\n" +
        "- **Interferon** is a group of small protein molecules used in the treatment of **viral diseases**. It is produced in blood; now **transgenic E. coli** produce it.\n" +
        "- A correlation runs **protein : disease** on both sides, so find the pattern first, then fill the blank.\n" +
        "- Do not confuse **interferon** (viral infection) with **interleukin** (cancer), or **insulin** (diabetes) with **erythropoietin** (anaemia).",
      table: {
        columns: ["Protein", "Disease it is used against"],
        rows: [
          { cells: ["Insulin", "Diabetes"] },
          {
            cells: ["Somatostatin", "Dwarfism"],
            noteAmber: "The book's list prints somatostatin here, but the hormone used against dwarfism is somatotropin (growth hormone), which the book's own treatment section names. Board correlations follow the list, so expect somatostatin; know that somatotropin is the correct hormone.",
            pyqExampleId: "ade6feb1-3ec9-46c9-a46f-eb10903801a4",
          },
          { cells: ["Erythropoietin", "Anaemia"] },
          { cells: ["Factor VIII", "Haemophilia"] },
          {
            cells: ["Interleukin", "Cancer"],
            pyqExampleId: "e6f42fe2-2c4f-44f7-821a-82052cae77d6",
          },
          { cells: ["Interferon", "Viral infection"] },
        ],
      },
      selfCheckExample: {
        prompt: "Complete: Factor VIII : Haemophilia :: Insulin : ______",
        steps: [
          "The pattern is protein : disease it is used against.",
          "Insulin is used in the treatment of diabetes.",
        ],
        answer: "Diabetes",
      },
      practiceSet: [
        { prompt: "Which protein is used against cancer?", answer: "Interleukin" },
        { prompt: "Which disease is treated with Factor VIII?", answer: "Haemophilia" },
        { prompt: "Which protein is used against dwarfism in the book's list?", answer: "Somatostatin" },
      ],
      pyqExampleId: "e29fce15-27ac-4258-8f6f-e86fdd4724b0",
      traps: [
        {
          title: "Interferon and interleukin swapped",
          body: "Interferon is used against viral infection; interleukin is used against cancer. They look alike, so check the second half of the word.",
        },
        {
          title: "A match the pairs with a leftover",
          body: "When Column B has one extra disease, it belongs to a protein not in Column A. Match only from the book's six pairs and leave the extra one out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2cb-insulin",
      name: "How insulin, interferon and vaccines are made today",
      intuition:
        "Insulin once came from animals, a little at a time. Put the human insulin gene into bacteria, and the bacteria multiply and make human insulin in large amounts.",
      definition:
        "- The hormone **insulin** is used in the treatment of **diabetes**.\n" +
        "- **Earlier**, insulin was collected from the **pancreas of horses**.\n" +
        "- **Now** the **human insulin gene** is inserted into the genome of **bacteria**, which make insulin. Vaccines and antibiotics are produced in the same way.\n" +
        "- Biotechnology also produces hormones like **somatotropin** and **blood clotting factors**.",
      table: {
        columns: ["Product", "Earlier source", "Made today by", "Used for"],
        rows: [
          { cells: ["Insulin", "Pancreas of horses", "Bacteria carrying the human insulin gene", "Diabetes"] },
          { cells: ["Interferon", "Produced in blood", "Transgenic E. coli", "Viral diseases"] },
          { cells: ["Vaccine", "Completely or partially killed pathogens", "Antigen made in the laboratory from a gene of the pathogen", "Immunity against a specific pathogen"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is insulin made by bacteria today instead of being taken from animals?",
        steps: [
          "Earlier insulin was collected from the pancreas of horses.",
          "The human insulin gene inserted into bacteria lets the bacteria make human insulin.",
        ],
        answer: "Bacteria carrying the human insulin gene make it, so it no longer has to be collected from horses",
      },
      practiceSet: [
        { prompt: "From which organ of horses was insulin collected earlier?", answer: "The pancreas" },
        { prompt: "Which organism is used to produce interferon today?", answer: "Transgenic E. coli" },
      ],
      pyqExampleId: "fbd77445-e484-43d9-ad7c-a88bfadc7033",
      traps: [
        {
          title: "Insulin from the human pancreas",
          body: "Insulin used to be collected from the pancreas of horses. Today it is made by bacteria into whose genome the human insulin gene has been inserted.",
        },
      ],
    },
  ],
};
