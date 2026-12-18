import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_BA_MEDICINE_NOTE: SubtopicNote = {
  subtopicName: "Biotechnological Applications in Medicine",
  title: "Biotechnology in Medicine",
  oneLineDefinition:
    "Recombinant DNA technology makes human insulin in bacteria, treats ADA deficiency by gene therapy, and finds a pathogen with PCR, probes and ELISA before symptoms appear.",
  whyItMatters:
    "13 UP Board questions, in 2023, 2024 and 2025. Human insulin is asked the most: how it is made by rDNA technology and why insulin from cattle and pigs falls short. Gene therapy for ADA deficiency, the full form of ELISA, and the uses of biotechnology in medicine fill the rest.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbba-insulin",
      name: "Genetically engineered insulin",
      intuition:
        "Give E. coli the human DNA for each insulin chain, let it make the chains, then join them outside the cell.",
      definition:
        "- Recombinant DNA processes allow mass production of **safe and more effective therapeutic drugs**. Recombinant therapeutics **do not induce unwanted immunological responses**, which are common with similar products from non-human sources. About **30** recombinant therapeutics are approved worldwide, and **12** are marketed in India.\n" +
        "- Insulin for diabetes was earlier extracted from the **pancreas of slaughtered cattle and pigs**. Some patients developed **allergy** or other reactions to this foreign protein.\n" +
        "- Insulin consists of two short polypeptide chains, **chain A and chain B**, linked together by **disulphide bridges**.\n" +
        "- In mammals, including humans, insulin is made as a pro-hormone, **pro-insulin**, which has an extra stretch called the **C peptide**. The C peptide is **removed during maturation** into insulin and is not present in mature insulin. Getting insulin assembled into its mature form was the main challenge.\n" +
        "- In **1983**, **Eli Lilly**, an American company, prepared two DNA sequences corresponding to **chains A and B** of human insulin and introduced them into **plasmids of E. coli**.\n" +
        "- Chains A and B were produced **separately**, extracted, and combined by creating **disulphide bonds** to form human insulin.",
      table: {
        columns: ["Source of insulin", "Method or problem"],
        rows: [
          {
            cells: ["Pancreas of cattle and pigs", "Some patients developed allergy to the foreign protein"],
          },
          {
            cells: ["Eli Lilly, 1983", "DNA for chains A and B put into plasmids of E. coli; each chain made separately"],
          },
          {
            cells: ["Assembly", "Chains A and B extracted and joined by disulphide bonds"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A diabetic patient reacts badly to insulin taken from pigs. Why would Eli Lilly's insulin not cause this?",
        steps: [
          "Pig insulin is a foreign protein, and some patients develop allergy to it.",
          "Eli Lilly's insulin is made from DNA sequences of human insulin chains, so it is human insulin.",
          "Recombinant therapeutics do not induce unwanted immunological responses.",
        ],
        answer: "It is human insulin made from human DNA sequences, so it does not provoke the allergy a foreign protein does",
      },
      practiceSet: [
        { prompt: "How many recombinant therapeutics are marketed in India, according to NCERT?", answer: "12" },
        { prompt: "What links chains A and B of insulin?", answer: "Disulphide bridges" },
        { prompt: "Into which bacterium did Eli Lilly put the insulin chain DNA?", answer: "Escherichia coli" },
      ],
      pyqExampleId: "b94ff4ef-df83-43dd-ae97-1079c90284d2",
      traps: [
        {
          title: "The chains were made apart",
          body: "Eli Lilly's E. coli made chain A and chain B separately; the two were joined by disulphide bonds after extraction.",
        },
        {
          title: "Mature insulin has no C peptide",
          body: "The C peptide belongs to pro-insulin and is removed during maturation. Mature insulin is chains A and B only.",
        },
        {
          title: "Eli Lilly, 1983",
          body: "Recombinant human insulin is credited to Eli Lilly in 1983. Cohen and Boyer made the first recombinant DNA in 1972.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbba-genetherapy",
      name: "Gene therapy for ADA deficiency",
      intuition:
        "If a gene is missing, deliver a working copy into the patient's own cells so they can make the enzyme.",
      definition:
        "- **Gene therapy** is a collection of methods that allows correction of a gene defect diagnosed in a child or embryo. Genes are inserted into a person's cells and tissues to treat a disease: a **normal gene** is delivered to take over the function of, and compensate for, the **non-functional gene**.\n" +
        "- The **first clinical gene therapy** was given in **1990** to a **4-year-old girl** with **adenosine deaminase (ADA) deficiency**. This enzyme is crucial for the **immune system** to function.\n" +
        "- The disorder is caused by the **deletion of the gene** for adenosine deaminase.\n" +
        "- Some children can be treated by **bone marrow transplantation**; others by **enzyme replacement therapy**, in which functional ADA is given by injection. Neither approach is completely curative.\n" +
        "- In gene therapy, **lymphocytes** from the patient's blood are grown in culture outside the body. A functional **ADA cDNA** is introduced into them using a **retroviral vector**, and they are returned to the patient.\n" +
        "- These cells are **not immortal**, so the patient needs **periodic infusion** of such genetically engineered lymphocytes.\n" +
        "- If the gene isolated from **marrow cells producing ADA** is introduced into cells at **early embryonic stages**, it could be a **permanent cure**.",
      table: {
        columns: ["Treatment", "What it involves"],
        rows: [
          {
            cells: ["Bone marrow transplantation", "Works in some children; not completely curative"],
          },
          { cells: ["Enzyme replacement therapy", "Functional ADA given by injection; not completely curative"] },
          { cells: ["Gene therapy with lymphocytes", "ADA cDNA put into cultured lymphocytes by a retroviral vector, which are then returned"] },
          {
            cells: ["Gene into early embryonic cells", "Could be a permanent cure"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "In the gene therapy for ADA deficiency, what carries the functional ADA cDNA into the patient's cells, and which cells are used?",
        steps: [
          "The patient's lymphocytes are taken from the blood and grown in culture.",
          "The functional ADA cDNA is introduced into them using a retroviral vector.",
        ],
        answer: "A retroviral vector, into lymphocytes grown in culture from the patient's blood",
      },
      practiceSet: [
        { prompt: "In which year was the first clinical gene therapy given?", answer: "1990" },
        { prompt: "What causes ADA deficiency?", answer: "Deletion of the gene for adenosine deaminase" },
        { prompt: "For which body system is ADA crucial?", answer: "The immune system" },
      ],
      pyqExampleId: "e2f970be-eb65-4a0a-8639-54a1d742d094",
      traps: [
        {
          title: "Lymphocytes are not immortal",
          body: "The engineered lymphocytes die in time, which is why the patient needs periodic infusions.",
        },
        {
          title: "Only the embryonic route could be permanent",
          body: "Bone marrow transplantation, enzyme replacement and lymphocyte gene therapy are not complete cures. Putting the gene into cells at early embryonic stages could be.",
        },
        {
          title: "cDNA into lymphocytes, by a retrovirus",
          body: "What goes into the cultured lymphocytes is a functional ADA cDNA, carried by a retroviral vector.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbba-diagnosis",
      name: "Molecular diagnosis",
      intuition:
        "Find the pathogen's own molecules while there are still very few of them, long before the patient feels ill.",
      definition:
        "- For effective treatment, **early diagnosis** and understanding the pathophysiology of a disease are important. **Conventional methods** (serum and urine analysis, etc.) cannot detect a disease early.\n" +
        "- **Recombinant DNA technology**, **Polymerase Chain Reaction (PCR)** and **Enzyme Linked Immuno-sorbent Assay (ELISA)** serve the purpose of early diagnosis.\n" +
        "- A pathogen is normally suspected only after it has produced a symptom, by which time its concentration is already high. A **very low concentration** of a bacterium or virus can be detected by **amplifying its nucleic acid by PCR**.\n" +
        "- PCR is routinely used to detect **HIV in suspected AIDS patients**, to detect **mutations in genes in suspected cancer patients**, and to identify many other genetic disorders.\n" +
        "- A **probe** is a single stranded DNA or RNA **tagged with a radioactive molecule**. It hybridises to its complementary DNA in a clone of cells and is detected by **autoradiography**. A clone with a **mutated gene will not appear** on the photographic film, because the probe has no complementarity with it.\n" +
        "- **ELISA** is based on the principle of **antigen-antibody interaction**. Infection is detected by the presence of **antigens** (proteins, glycoproteins, etc.) of the pathogen, or of **antibodies** made against it.",
      table: {
        columns: ["Kind of diagnosis", "Can it find a disease before symptoms?"],
        rows: [
          {
            cells: ["Conventional: serum and urine analysis", "No: early detection is not possible"],
          },
          {
            cells: ["Molecular: rDNA technology, PCR, ELISA", "Yes: even a very low concentration of a pathogen can be found"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A clone of cells is checked with a radioactive probe for a gene, and no spot appears on the photographic film. What does this suggest?",
        steps: [
          "A probe shows up only where it hybridises with complementary DNA.",
          "A mutated gene is not complementary to the probe, so it does not appear on the film.",
        ],
        answer: "The clone probably carries the mutated form of the gene",
      },
      practiceSet: [
        { prompt: "Name one use of PCR in suspected cancer patients.", answer: "Detecting mutations in genes" },
        { prompt: "How is a probe detected after it hybridises?", answer: "By autoradiography, as it carries a radioactive tag" },
        { prompt: "Name two kinds of molecule whose presence ELISA can detect.", answer: "Antigens of the pathogen and antibodies made against it" },
      ],
      pyqExampleId: "1bf92f7e-b94b-413c-81ee-1e78aced9fd5",
      traps: [
        {
          title: "PCR amplifies nucleic acid",
          body: "PCR finds a pathogen by copying its nucleic acid many times. It does not rely on antibodies.",
        },
        {
          title: "ELISA can look for either side",
          body: "ELISA detects the pathogen's antigens or the antibodies made against it; both rest on antigen-antibody interaction.",
        },
        {
          title: "The mutated clone is the blank one",
          body: "With a probe, the clone carrying the mutated gene does not appear on the film. The normal clone does.",
        },
      ],
    },
  ],
};
