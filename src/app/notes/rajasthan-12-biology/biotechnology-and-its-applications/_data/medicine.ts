import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_BA_MEDICINE_NOTE: SubtopicNote = {
  subtopicName: "Biotechnological Applications in Medicine",
  title: "Biotechnology for Medicine",
  oneLineDefinition:
    "Recombinant DNA technology makes human insulin in bacteria, gives a working ADA gene to a child who lacks it, and finds a disease early with PCR, probes and ELISA.",
  whyItMatters:
    "5 questions, four of them short objective parts. The board asked two importances of biotechnology in medicine (2020, a written answer), the organ insulin was taken from and the job of adenosine deaminase (2023), one example of biotechnology in medicine (2025) and the deficiency the first gene therapy treated (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbba-medicaluses",
      name: "What biotechnology does for medicine",
      intuition:
        "Biotechnology helps a patient in three ways: it makes a human medicine in a microbe, it replaces a faulty gene, and it spots a disease while the germ is still scarce.",
      definition:
        "- Recombinant DNA methods give **mass production** of therapeutic drugs that are **safe and more effective**.\n" +
        "- A recombinant medicine is the human product itself, so it **does not set off unwanted immune reactions**, which products taken from non-human sources often do.\n" +
        "- About **30** recombinant therapeutics are approved for human use across the world, and **12** of them are sold in India.\n" +
        "- **Molecular diagnosis:** serum and urine analysis find a disease only late. **Recombinant DNA technology, PCR (Polymerase Chain Reaction) and ELISA (Enzyme Linked Immuno-sorbent Assay)** allow early diagnosis.\n" +
        "- **PCR** copies the nucleic acid of a bacterium or virus many times, so a tiny amount is found before symptoms show. It is used to detect **HIV** in suspected AIDS patients and **mutations** in suspected cancer patients.\n" +
        "- A **probe** is single-stranded DNA or RNA carrying a **radioactive** tag. It pairs with its complementary DNA in a clone of cells and is seen by **autoradiography**; a clone with a **mutated gene does not appear** on the film.\n" +
        "- **ELISA** rests on **antigen-antibody interaction**. It detects either the pathogen's antigens (proteins, glycoproteins) or the antibodies the body made against it.",
      table: {
        columns: ["Use in medicine", "What it does", "Example"],
        rows: [
          {
            cells: ["Recombinant therapeutics", "Safe human proteins made in large amounts", "Human insulin made in E. coli"],
            noteAmber: "Board 2020 asked for two importances of biotechnology in the medical field.",
            pyqExampleId: "c1cbb892-77de-438e-b532-f97d6d3fa06b",
          },
          { cells: ["Gene therapy", "A normal gene takes over from a faulty one", "ADA deficiency"] },
          { cells: ["PCR", "Amplifies scarce nucleic acid of a pathogen", "Detecting HIV early"] },
          { cells: ["Radioactive probe", "Finds a clone carrying a mutated gene", "Gene mutation checks"] },
          {
            cells: ["ELISA", "Finds antigens or antibodies of an infection", "Detecting a pathogen's presence"],
            noteAmber: "Board 2025 asked for any one example of biotechnology in medicine.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A doctor suspects that a patient being checked for cancer carries a mutation in one gene. Name a technique that can find it and say how it helps.",
        steps: [
          "Serum and urine tests cannot pick up a gene mutation.",
          "PCR amplifies the patient's DNA, so the gene can be examined even from a small sample.",
          "A radioactive probe can also be used: a clone with the mutated gene does not show on the film.",
        ],
        answer: "PCR (or a radioactive probe): it amplifies the DNA so the mutation can be detected",
      },
      practiceSet: [
        { prompt: "Write the full form of ELISA.", answer: "Enzyme Linked Immuno-sorbent Assay" },
        { prompt: "ELISA finds an infection by detecting which two kinds of molecule?", answer: "Antigens of the pathogen, or antibodies made against the pathogen" },
        { prompt: "Why does a recombinant therapeutic rarely cause an unwanted immune reaction?", answer: "It is the human product, not a protein from a non-human source" },
      ],
      pyqExampleId: "12a21ff3-f768-4361-8b29-4e0451d8617b",
      traps: [
        {
          title: "Two importances means two different uses",
          body: "For 'two importances' write two separate uses, say human insulin and gene therapy, not insulin twice in other words.",
        },
        {
          title: "Old tests are late",
          body: "Serum and urine analysis are the conventional tests that cannot detect a disease early. Do not list them as biotechnology tools.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbba-insulin",
      name: "Human insulin by recombinant DNA",
      intuition:
        "Animal insulin works but is foreign to the body. Teach a bacterium the human recipe and you get the real human hormone in any amount.",
      definition:
        "- Insulin for diabetes was earlier taken from the **pancreas of slaughtered cattle and pigs**. Some patients reacted to this foreign protein with an **allergy** or other reactions.\n" +
        "- Insulin is made of two short polypeptide chains, **chain A and chain B**, held together by **disulphide bridges**.\n" +
        "- In mammals it is first made as a pro-hormone, **pro-insulin**, which has an extra piece called the **C peptide**. The C peptide is cut out as the hormone matures, so mature insulin lacks it.\n" +
        "- The hard part for rDNA technology was getting insulin **assembled in its mature form**.\n" +
        "- In **1983** the American company **Eli Lilly** made **two DNA sequences** for chains A and B of human insulin and put them into **plasmids of E. coli**.\n" +
        "- The bacteria made the two chains **separately**. They were extracted and joined by forming **disulphide bonds**, giving human insulin.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          {
            cells: ["Earlier source", "Pancreas of slaughtered cattle and pigs"],
            noteAmber: "Board 2023 asked, as a blank, the organ insulin was taken from.",
          },
          { cells: ["Drawback", "Allergy or other reactions to a foreign protein"] },
          { cells: ["Structure", "Chains A and B joined by disulphide bridges"] },
          { cells: ["Removed on maturing", "The C peptide of pro-insulin"] },
          { cells: ["Made by", "Eli Lilly, 1983, using plasmids of E. coli"] },
        ],
      },
      selfCheckExample: {
        prompt: "A diabetic patient on pig insulin develops an allergy. Why does insulin made in E. coli by recombinant DNA avoid this problem?",
        steps: [
          "Pig insulin is a foreign protein, so the body may react against it.",
          "The E. coli product is human insulin, coded by human DNA sequences for chains A and B.",
          "A human protein does not set off the unwanted immune reaction.",
        ],
        answer: "Recombinant insulin is human insulin, so it does not trigger the reaction a foreign animal protein can",
      },
      practiceSet: [
        { prompt: "Name the extra stretch of pro-insulin that is absent from mature insulin.", answer: "The C peptide" },
        { prompt: "What holds chain A and chain B of insulin together?", answer: "Disulphide bridges" },
        { prompt: "Which company first made human insulin in E. coli, and in which year?", answer: "Eli Lilly, in 1983" },
      ],
      pyqExampleId: "27305991-71cb-49ba-8d3a-92dfb21c012e",
      traps: [
        {
          title: "The blank wants the organ",
          body: "Insulin came from the pancreas of cattle and pigs. Writing 'pig' or 'cattle' in an organ blank does not answer it.",
        },
        {
          title: "No C peptide in the final hormone",
          body: "Mature insulin has only chains A and B. The C peptide belongs to pro-insulin and is removed.",
        },
        {
          title: "The chains were joined later",
          body: "E. coli made chain A and chain B apart; they were joined by disulphide bonds after extraction. Leaving out the joining step makes the answer incomplete.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbba-ada",
      name: "Gene therapy for ADA deficiency",
      intuition:
        "A child missing one working gene is given that gene, carried into the child's own white blood cells, so the cells can make the enzyme the immune system needs.",
      definition:
        "- **Gene therapy** is a set of methods to correct a gene defect found in a child or an embryo. A **normal gene** is delivered into the person's cells to take over from the non-functional one.\n" +
        "- **Adenosine deaminase (ADA)** is an enzyme the **immune system needs in order to work**. ADA deficiency comes from **deletion of the ADA gene**.\n" +
        "- The **first clinical gene therapy** was given in **1990** to a **four-year-old girl** with ADA deficiency.\n" +
        "- Some children are helped by **bone marrow transplantation**, others by **enzyme replacement therapy** (working ADA given by injection). Neither cures the disease completely.\n" +
        "- **The method:** lymphocytes from the patient's blood are grown in culture outside the body, a functional **ADA cDNA** is put into them with a **retroviral vector**, and the cells are returned to the patient.\n" +
        "- These lymphocytes are **not immortal**, so the patient needs **repeated infusions** of them.\n" +
        "- If the ADA gene taken from marrow cells were put into cells at an **early embryonic stage**, the cure could be **permanent**.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Role of ADA", "An enzyme needed for the immune system to function"] },
          { cells: ["Cause of the deficiency", "Deletion of the gene for adenosine deaminase"] },
          {
            cells: ["First clinical gene therapy", "Given in 1990 to a girl aged four"],
            noteAmber: "Board 2026 asked, as a blank, which deficiency the first clinical gene therapy treated.",
            pyqExampleId: "bbca8e15-7811-4c8c-9626-693f1a434a25",
          },
          { cells: ["Cells treated", "The patient's lymphocytes, grown outside the body"] },
          { cells: ["Vector", "A retroviral vector carrying ADA cDNA"] },
          { cells: ["Why repeated", "Engineered lymphocytes are not immortal"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is gene therapy with engineered lymphocytes not a one-time cure for an ADA-deficient child, and how could the cure be made permanent?",
        steps: [
          "The lymphocytes given the ADA cDNA are not immortal; they die off with time.",
          "So fresh engineered lymphocytes must be infused again and again.",
          "Putting the ADA gene into cells at an early embryonic stage could give a permanent cure.",
        ],
        answer: "The engineered lymphocytes are not immortal, so infusions are repeated; an early embryonic gene transfer could cure permanently",
      },
      practiceSet: [
        { prompt: "Which kind of vector carries the functional ADA cDNA into lymphocytes?", answer: "A retroviral vector" },
        { prompt: "Name two treatments for ADA deficiency other than gene therapy.", answer: "Bone marrow transplantation and enzyme replacement therapy" },
        { prompt: "What change in the genes causes ADA deficiency?", answer: "Deletion of the gene for adenosine deaminase" },
      ],
      pyqExampleId: "08144be0-2cac-45a9-b235-6b75e068f6b0",
      traps: [
        {
          title: "Lymphocytes, not red cells",
          body: "The ADA cDNA goes into the patient's lymphocytes, which are white blood cells. Red blood cells and bone marrow transplantation are not part of this method.",
        },
        {
          title: "Enzyme replacement is not gene therapy",
          body: "Injecting working ADA supplies the enzyme only. Gene therapy supplies the gene, so the cells make the enzyme themselves.",
        },
        {
          title: "Write the enzyme's full name",
          body: "In a blank on the first gene therapy write 'adenosine deaminase (ADA)'. The deficiency is of an enzyme, not of insulin or of a vitamin.",
        },
      ],
    },
  ],
};
