import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_BA_MEDICINE_NOTE: SubtopicNote = {
  subtopicName: "Biotechnological Applications in Medicine",
  title: "Biotechnology in Medicine",
  oneLineDefinition:
    "Recombinant DNA technology gives human insulin made in E. coli, gene therapy for ADA deficiency, and early diagnosis of disease by recombinant DNA methods, PCR and ELISA.",
  whyItMatters:
    "1 question so far, a 5-mark answer in 2026 (Exam 2) split into two parts: how Eli Lilly made human insulin (2 marks) and the three biotechnological techniques used for early diagnosis (3 marks). Gene therapy for ADA deficiency sits in the same NCERT section and suits the same long answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabba-rdnamedicine",
      name: "Human insulin, gene therapy and molecular diagnosis",
      intuition:
        "Biotechnology in medicine does three jobs: it makes a human protein in bacteria, it hands a patient a working copy of a broken gene, and it finds a germ while there is still very little of it.",
      definition:
        "- Recombinant DNA methods allow **mass production of safe and more effective drugs**. Recombinant therapeutics **do not provoke unwanted immune responses**, unlike similar products taken from non-human sources. About **30** have been approved for human use in the world, and **12** are marketed in India.\n" +
        "- **Insulin before rDNA:** taken from the **pancreas of slaughtered cattle and pigs**. Some patients developed **allergy** or other reactions to this foreign protein.\n" +
        "- **Structure:** insulin is two short polypeptide chains, **chain A and chain B**, joined by **disulphide bridges**. In the body it is made as a pro-hormone, **pro-insulin**, which carries an extra stretch, the **C peptide**; the C peptide is removed when insulin matures. Getting the insulin assembled in its mature form was the main difficulty.\n" +
        "- **Eli Lilly (1983):** this American company prepared **two DNA sequences** matching **chains A and B** of human insulin and put them into **plasmids of E. coli**. The bacteria made the A and B chains **separately**; the chains were extracted and joined by forming **disulphide bonds**, giving human insulin.\n" +
        "- **Gene therapy:** methods to correct a gene defect diagnosed in a child or embryo, by delivering a **normal gene** that takes over from the non-functional one. The first clinical gene therapy was in **1990**, for a **4-year-old girl** with **adenosine deaminase (ADA) deficiency**, caused by deletion of the ADA gene; the enzyme is vital for the immune system.\n" +
        "- In it, **lymphocytes** from the patient's blood are grown in culture, a functional **ADA cDNA** is introduced with a **retroviral vector**, and the cells are returned. They are **not immortal**, so infusions must be repeated. Putting the gene into cells at an **early embryonic stage** could be a permanent cure. Bone marrow transplantation and enzyme replacement therapy help some children but do not fully cure.\n" +
        "- **Molecular diagnosis:** serum and urine tests cannot detect a disease early. **Recombinant DNA technology, the Polymerase Chain Reaction (PCR) and the Enzyme Linked Immuno-sorbent Assay (ELISA)** serve early diagnosis.\n" +
        "- **PCR** amplifies the nucleic acid of a bacterium or virus present in very low amounts, before symptoms appear. It is used routinely to detect **HIV** in suspected AIDS patients and to find **mutations** in suspected cancer patients.\n" +
        "- **Probe:** a single-stranded DNA or RNA tagged with a **radioactive** molecule hybridises to its complementary DNA in a clone of cells and is detected by **autoradiography**. A clone with the **mutated gene does not show** on the film, because the probe cannot pair with it.\n" +
        "- **ELISA** works on **antigen-antibody interaction**: it detects the pathogen's antigens (proteins, glycoproteins) or the antibodies made against the pathogen.",
      table: {
        columns: ["Technique", "What it detects or does", "Example of use"],
        rows: [
          {
            cells: ["Recombinant insulin (Eli Lilly, 1983)", "A and B chains made separately in E. coli, joined by disulphide bonds", "Insulin for diabetes without allergy to a foreign protein"],
            noteAmber: "Board 2026 (Exam 2) asked how Eli Lilly produced human insulin, for 2 marks.",
          },
          { cells: ["Gene therapy", "Functional ADA cDNA put into the patient's lymphocytes", "ADA deficiency, first treated in 1990"] },
          { cells: ["PCR", "Amplifies a pathogen's nucleic acid present in tiny amounts", "HIV in suspected AIDS patients"] },
          { cells: ["Radioactive probe", "Pairs with complementary DNA; a mutated gene does not show", "Finding a clone that carries a mutated gene"] },
          { cells: ["ELISA", "Antigens of the pathogen, or antibodies against it", "Detecting an infection by a pathogen"] },
        ],
      },
      selfCheckExample: {
        prompt: "A blood test by serum analysis finds nothing, yet a person recently exposed to HIV may carry a very small amount of the virus. Which technique can still find it, and how?",
        steps: [
          "Conventional serum and urine tests cannot detect a pathogen this early.",
          "PCR amplifies the nucleic acid of the virus, so even a very low concentration becomes detectable.",
          "This works before any symptom appears, and PCR is routinely used to detect HIV.",
        ],
        answer: "PCR: it amplifies the virus's nucleic acid, so a very low concentration is detected before symptoms",
      },
      practiceSet: [
        { prompt: "What is the C peptide, and is it present in mature insulin?", answer: "An extra stretch of pro-insulin; it is removed during maturation, so mature insulin does not have it" },
        { prompt: "Why does a patient on gene therapy for ADA deficiency need repeated infusions of lymphocytes?", answer: "The genetically engineered lymphocytes are not immortal" },
        { prompt: "On what principle is ELISA based?", answer: "Antigen-antibody interaction" },
      ],
      pyqExampleId: "6ee0294c-ab2e-40d7-a387-87e6881cbfe6",
      traps: [
        {
          title: "The two chains were made apart",
          body: "Eli Lilly's E. coli made chain A and chain B separately. They were joined by disulphide bonds after extraction; a 2-mark answer without the joining step is short of a mark.",
        },
        {
          title: "Three techniques, three different names",
          body: "For early diagnosis write recombinant DNA technology, PCR and ELISA. Serum and urine analysis are the conventional methods that cannot detect disease early.",
        },
        {
          title: "Gene therapy uses lymphocytes, not red cells",
          body: "In ADA gene therapy the functional ADA cDNA goes into the patient's lymphocytes with a retroviral vector. Bone marrow transplantation is a separate treatment, not gene therapy.",
        },
      ],
    },
  ],
};
