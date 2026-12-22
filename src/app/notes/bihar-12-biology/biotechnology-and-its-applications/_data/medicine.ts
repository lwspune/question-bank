import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_BA_MEDICINE_NOTE: SubtopicNote = {
  subtopicName: "Biotechnological Applications in Medicine",
  title: "Biotechnology in Medicine: Insulin, Gene Therapy and Diagnosis",
  oneLineDefinition:
    "Recombinant DNA technology gives human proteins as medicines, replaces a missing gene in ADA deficiency, and finds a pathogen with PCR, probes and ELISA before any symptom shows.",
  whyItMatters:
    "3 questions, two in 2024 and one in 2026: what alpha-1-antitrypsin treats, the 2-mark \"What is ELISA?\" and the enzyme whose lack the first gene therapy made up for. Each one asks a single name, so learn the names and full forms exactly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbba-humanproteins",
      name: "Human proteins as medicines: insulin and alpha-1-antitrypsin",
      intuition:
        "A protein made from human DNA is the same protein the body knows, so it heals without setting off the body's alarm.",
      definition:
        "- rDNA technology allows mass production of **safe and more effective** medicines. Recombinant therapeutics **do not cause unwanted immune reactions**, which are common with similar products taken from non-human sources. About **30** are approved for human use worldwide, and **12** are sold in India.\n" +
        "- Insulin for diabetes once came from the **pancreas of slaughtered cattle and pigs**. Some patients became **allergic** to this foreign protein.\n" +
        "- Insulin is two short chains, **A and B**, held together by **disulphide bridges**. The body first makes **pro-insulin**, which carries an extra piece, the **C peptide**. The C peptide is cut away as insulin matures, so getting the chains into the mature form was the hard part.\n" +
        "- In **1983** the American company **Eli Lilly** made two DNA sequences for chains A and B and put them into **plasmids of E. coli**. Each chain was made **separately**; the chains were then extracted and joined by **disulphide bonds**.\n" +
        "- **Alpha-1-antitrypsin** is a human protein used to treat **emphysema**. NCERT describes it under transgenic animals, which can be given the gene and made to produce it.\n" +
        "- Keep the two apart: insulin treats **diabetes**; alpha-1-antitrypsin treats **emphysema**.",
      table: {
        columns: ["Human protein", "Made in", "Used to treat"],
        rows: [
          { cells: ["Insulin", "E. coli carrying the DNA for chains A and B", "Diabetes"] },
          { cells: ["Alpha-1-antitrypsin", "Transgenic animals given its gene", "Emphysema"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Pro-insulin cannot be used as it is. Name the extra piece it carries, and say how Eli Lilly turned bacterial products into working human insulin.",
        steps: [
          "Pro-insulin carries the C peptide, which is removed when insulin matures.",
          "Eli Lilly's E. coli made chain A and chain B separately, from two DNA sequences.",
          "The two chains were extracted and joined by disulphide bonds.",
        ],
        answer: "The C peptide; chains A and B were made apart in E. coli and then joined by disulphide bonds",
      },
      practiceSet: [
        {
          prompt: "Why did some diabetic patients react badly to insulin taken from cattle and pigs?",
          answer: "It is a foreign protein, and some patients developed allergy to it",
        },
        { prompt: "Name the company that first made human insulin in bacteria, and the year.", answer: "Eli Lilly, in 1983" },
        { prompt: "How many recombinant therapeutics are sold in India, as NCERT states?", answer: "12" },
      ],
      pyqExampleId: "76b8db7e-0506-4818-afd9-3a84f0e113fe",
      traps: [
        {
          title: "Emphysema, not asthma or diabetes",
          body: "Alpha-1-antitrypsin treats emphysema, a lung disease. Asthma is a different lung disease, and insulin is the protein for diabetes.",
        },
        {
          title: "Mature insulin has no C peptide",
          body: "Only the pro-hormone carries the C peptide; it is cut off as the hormone matures. Mature, working insulin is just chain A joined to chain B.",
        },
        {
          title: "The two chains were made apart",
          body: "Eli Lilly did not get whole insulin out of one bacterium. Chains A and B were made separately and joined afterwards.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbba-adatherapy",
      name: "Gene therapy for ADA deficiency",
      intuition:
        "When a gene is missing, hand the patient's own cells a working copy so they can make the enzyme again.",
      definition:
        "- **Gene therapy** is a set of methods for correcting a gene defect found in a child or an embryo. A **normal gene** is put into the person's cells or tissues to do the work of the **faulty one**.\n" +
        "- The patient of the first clinical gene therapy (**1990**) was a **girl of four** who lacked the enzyme **adenosine deaminase (ADA deficiency)**. The **immune system** cannot work without ADA.\n" +
        "- The disorder is caused by **deletion of the gene for adenosine deaminase**.\n" +
        "- Older treatments are **bone marrow transplantation** and **enzyme replacement therapy** (working ADA given by injection). Neither is completely curative.\n" +
        "- In gene therapy, **lymphocytes** from the patient's blood are grown in culture outside the body. A working **ADA cDNA** is put into them with a **retroviral vector**, and the cells go back into the patient.\n" +
        "- Lymphocytes are **not immortal**, so the patient needs these engineered cells **again from time to time** (periodic infusion).\n" +
        "- If the ADA gene, isolated from marrow cells that make ADA, is put into cells at an **early embryonic stage**, it could be a **permanent cure**.",
      table: {
        columns: ["Treatment", "Is it a complete cure?"],
        rows: [
          { cells: ["Bone marrow transplantation", "Helps some children, but not completely curative"] },
          { cells: ["Enzyme replacement therapy", "Not completely curative"] },
          { cells: ["Engineered lymphocytes", "No: the cells die, so infusions are repeated"] },
          { cells: ["ADA gene put into early embryonic cells", "Could be a permanent cure"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A child given gene therapy for ADA deficiency stays well for some months and then needs treatment again. Explain why, and name the route that could cure the child for good.",
        steps: [
          "The working ADA cDNA was put into the child's lymphocytes, and lymphocytes are not immortal.",
          "As the engineered cells die out, fresh ones must be infused from time to time.",
          "Putting the ADA gene into cells at an early embryonic stage could be a permanent cure.",
        ],
        answer: "The engineered lymphocytes are not immortal; the gene put into early embryonic cells could give a permanent cure",
      },
      practiceSet: [
        { prompt: "Which vector carries the ADA cDNA into the cultured lymphocytes?", answer: "A retroviral vector" },
        { prompt: "What causes ADA deficiency?", answer: "Deletion of the gene for adenosine deaminase" },
        { prompt: "What is injected into the patient in enzyme replacement therapy?", answer: "Working (functional) ADA" },
      ],
      pyqExampleId: "28da3b90-4611-4786-85c0-103041153966",
      traps: [
        {
          title: "Adenosine deaminase, not a DNA enzyme",
          body: "Options such as DNA polymerase sound like gene work. The first gene therapy made up for adenosine deaminase, an enzyme of the immune system.",
        },
        {
          title: "Lymphocytes are not immortal",
          body: "This is the reason for repeated infusions. Do not write that the gene is lost or that the vector stops working.",
        },
        {
          title: "Only the embryonic route could be permanent",
          body: "Marrow transplant, enzyme injection and engineered lymphocytes all fall short of a full cure. Only the gene put into early embryonic cells could be permanent.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbba-diagnosis",
      name: "Early diagnosis: PCR, probes and ELISA",
      intuition:
        "Catch the germ by its own molecules while there are still very few of them, long before the patient feels ill.",
      definition:
        "- Early diagnosis helps treatment, but conventional tests such as **serum and urine analysis** cannot find a disease early.\n" +
        "- A pathogen is usually suspected only after a symptom appears, and by then its numbers in the body are already high.\n" +
        "- **PCR (Polymerase Chain Reaction)** copies the pathogen's nucleic acid many times, so even a **very low concentration** of a bacterium or virus is found **before symptoms**. It is used to detect **HIV** in suspected AIDS patients and **gene mutations** in suspected cancer patients.\n" +
        "- A **probe** is a single-stranded DNA or RNA with a **radioactive tag**. It pairs with its complementary DNA in a clone of cells and is seen by **autoradiography**. A clone with a **mutated gene does not show** on the film, since the probe cannot pair with it.\n" +
        "- **ELISA** stands for **Enzyme Linked Immuno-sorbent Assay**. It works on **antigen-antibody interaction** and finds an infection either by the pathogen's **antigens** (proteins, glycoproteins) or by the **antibodies** made against it. It is the widely used test for **AIDS**.\n" +
        "- A 2-mark \"What is ELISA?\" answer gives the full form, the principle, what it detects, and one use.",
      table: {
        columns: ["Technique", "What it picks up"],
        rows: [
          { cells: ["PCR", "The pathogen's nucleic acid, even at a very low concentration"] },
          { cells: ["Radioactive probe", "Complementary DNA in a clone; a clone with a mutated gene stays blank"] },
          { cells: ["ELISA", "Antigens of the pathogen, or antibodies made against it"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A blood donor feels perfectly well, but a doctor wants to know at once whether HIV is present in very small numbers. Why will a routine serum test not do, and which technique should be used?",
        steps: [
          "Serum and urine analysis cannot detect an infection this early.",
          "PCR copies the virus's nucleic acid many times, so a very low concentration becomes detectable.",
        ],
        answer: "Conventional serum analysis cannot find early infection; PCR amplifies the viral nucleic acid and detects it",
      },
      practiceSet: [
        { prompt: "How is a radioactive probe seen after it pairs with DNA?", answer: "By autoradiography" },
        {
          prompt: "Why does a clone carrying a mutated gene not appear on the photographic film?",
          answer: "The probe is not complementary to the mutated gene, so it does not pair with it",
        },
        { prompt: "Name one use of PCR in a suspected cancer patient.", answer: "Detecting mutations in genes" },
      ],
      pyqExampleId: "e96f313d-3214-40fd-8066-955d693ec7f8",
      traps: [
        {
          title: "PCR copies nucleic acid; ELISA reads antigen and antibody",
          body: "PCR finds a pathogen by copying its DNA or RNA. ELISA finds it by antigen-antibody interaction. Do not give one the other's principle.",
        },
        {
          title: "Write the full form exactly",
          body: "ELISA is Enzyme Linked Immuno-sorbent Assay. Dropping \"Linked\" or writing \"absorbent\" can cost the mark.",
        },
        {
          title: "The blank clone is the mutated one",
          body: "With a radioactive probe, the clone with the normal gene shows on the film. The clone with the mutated gene does not.",
        },
      ],
    },
  ],
};
