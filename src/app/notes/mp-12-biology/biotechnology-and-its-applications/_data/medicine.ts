import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_BA_MEDICINE_NOTE: SubtopicNote = {
  subtopicName: "Biotechnological Applications in Medicine",
  title: "Recombinant Insulin, Gene Therapy and Molecular Diagnosis",
  oneLineDefinition:
    "Recombinant DNA methods make human insulin in bacteria, put a working gene into a patient's cells and find a pathogen long before symptoms show.",
  whyItMatters:
    "6 questions, the busiest page of the chapter. Four were objective parts: the extra stretch in proinsulin (2024 blank), the disease caused by a faulty adenosine deaminase gene (2024 blank), a true or false on treating ADA deficiency with lymphocytes (2025) and the bonds joining insulin's chains (2026 blank). Two were long written answers: four uses of biotechnology in medicine (2025) and gene therapy with the permanent cure of ADA deficiency (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbba-insulin",
      name: "Human insulin made by bacteria",
      intuition:
        "Insulin from a pig is close to ours but not the same, and the body may react to it. Give a bacterium the human genes and it makes our own insulin by the tonne.",
      definition:
        "- Insulin was once taken from the **pancreas of slaughtered cattle and pigs**. Some patients became **allergic** to this foreign protein.\n" +
        "- Insulin has two short polypeptide chains, **A and B**, joined by **disulphide bridges**.\n" +
        "- In the body it is first made as **proinsulin**, a pro-hormone carrying an extra stretch, the **C peptide**. The C peptide is **removed** as proinsulin matures into insulin.\n" +
        "- So the hard part with rDNA work was getting **mature, assembled** insulin.\n" +
        "- In **1983** the American company **Eli Lilly** made two DNA sequences matching the A and B chains and put them into **plasmids of E. coli**.\n" +
        "- The chains were made **separately**, extracted and joined by **forming disulphide bonds**, which gave human insulin.\n" +
        "- Recombinant medicines **do not cause unwanted immune reactions** the way animal products can. About **30** such therapeutics are approved worldwide, and **12** are sold in India.",
      table: {
        columns: ["Step or fact", "What to write"],
        rows: [
          { cells: ["Old source", "Pancreas of slaughtered cattle and pigs; caused allergy in some patients"] },
          { cells: ["Structure", "Chains A and B joined by disulphide bridges"] },
          {
            cells: ["Natural precursor", "Proinsulin, with an extra C peptide removed on maturation"],
            noteAmber: "Board 2024 asked, as a blank, what proinsulin has that mature insulin lacks: the C peptide.",
            pyqExampleId: "88adc638-20ab-4e32-9b01-2830458486e4",
          },
          { cells: ["Made by", "Eli Lilly, 1983, in plasmids of E. coli"] },
          { cells: ["Assembly", "A and B made apart, then joined by disulphide bonds"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why did Eli Lilly make the A and B chains as two separate products instead of making proinsulin in E. coli and waiting for it to mature?",
        steps: [
          "In the body, proinsulin carries a C peptide that must be cut out to give mature insulin.",
          "A bacterium cannot be relied on to process proinsulin into mature insulin.",
          "Making each chain from its own DNA sequence and then joining A and B chemically avoids the maturation step.",
        ],
        answer: "Because the C peptide has to be removed for maturation; making the chains separately and joining them gives mature insulin directly",
      },
      practiceSet: [
        { prompt: "In which bacterium did Eli Lilly produce the chains of human insulin?", answer: "Escherichia coli, using its plasmids" },
        { prompt: "In which year was recombinant human insulin first prepared?", answer: "1983" },
        { prompt: "Why did some patients react badly to insulin from pigs and cattle?", answer: "It is a foreign protein, so it caused allergy or other reactions" },
      ],
      pyqExampleId: "7747aef3-5b0d-438a-90c4-3ccc289f9717",
      traps: [
        {
          title: "Disulphide, not peptide or hydrogen",
          body: "The A and B chains are held together by disulphide bonds (bridges). Peptide bonds join amino acids inside each chain, so 'peptide bonds' is the wrong blank.",
        },
        {
          title: "C peptide is in proinsulin only",
          body: "The C peptide is present in proinsulin and absent from mature insulin. Saying mature insulin has three chains is a common slip.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbba-genetherapy",
      name: "Gene therapy for ADA deficiency",
      intuition:
        "If one gene is missing, add a working copy. Put it into blood cells and the help lasts only as long as those cells; put it into an early embryo and it lasts a lifetime.",
      definition:
        "- **Gene therapy** is a collection of methods that corrects a **gene defect diagnosed in a child or embryo**. A **normal gene** is delivered into the person's cells to **take over the function** of the faulty one.\n" +
        "- The **first clinical gene therapy** was given in **1990** to a **4-year-old girl** with **adenosine deaminase (ADA) deficiency**.\n" +
        "- ADA is needed for the **immune system** to work. The disorder comes from **deletion of the ADA gene**; the child's immunity fails badly (severe combined immunodeficiency).\n" +
        "- **Older treatments:** a **bone marrow transplant**, or **enzyme replacement therapy** (functional ADA given by injection). Neither is completely curative.\n" +
        "- **Gene therapy steps:** lymphocytes from the patient's blood are **grown in culture outside the body**; a functional **ADA cDNA** is put into them with a **retroviral vector**; the cells are **returned to the patient**.\n" +
        "- Lymphocytes are **not immortal**, so the patient needs **periodic infusions** of these engineered cells.\n" +
        "- **Permanent cure:** the ADA gene isolated from **marrow cells** that make ADA is introduced into cells at an **early embryonic stage**.",
      table: {
        columns: ["Treatment", "How it works", "Lasting?"],
        rows: [
          { cells: ["Bone marrow transplant", "Healthy marrow is given to the child", "Cures some children only"] },
          { cells: ["Enzyme replacement therapy", "Working ADA enzyme is injected", "No, has to be repeated"] },
          {
            cells: ["Lymphocyte gene therapy", "ADA cDNA put into cultured lymphocytes by a retroviral vector, cells returned", "No, periodic infusions needed"],
            noteAmber: "Board 2025 set a true or false on ADA deficiency and lymphocytes. Lymphocyte gene therapy treats the disease, but the infusion must be repeated.",
          },
          { cells: ["Gene put in at an early embryonic stage", "ADA gene from marrow cells introduced into embryo cells", "Yes, a permanent cure"] },
        ],
      },
      selfCheckExample: {
        prompt: "A boy treated with ADA-engineered lymphocytes is well for some months and then falls ill again. Explain why, and say what the doctors must do.",
        steps: [
          "The working ADA gene sits only in the lymphocytes that were returned to him.",
          "Lymphocytes are not immortal, so these cells die off over time.",
          "With fewer engineered cells, ADA falls again and immunity weakens.",
          "The doctors must give fresh infusions of genetically engineered lymphocytes from time to time.",
        ],
        answer: "The engineered lymphocytes die because they are not immortal; he needs periodic infusions of new engineered lymphocytes",
      },
      practiceSet: [
        { prompt: "In which year was the first clinical gene therapy given?", answer: "1990" },
        { prompt: "Which kind of vector carries the ADA cDNA into the patient's lymphocytes?", answer: "A retroviral vector" },
        { prompt: "Name the two older treatments for ADA deficiency that are not completely curative.", answer: "Bone marrow transplantation and enzyme replacement therapy" },
      ],
      pyqExampleId: "c81c9729-677f-4b6b-bb3d-333b8450c116",
      traps: [
        {
          title: "Lymphocytes treat, the embryo cures",
          body: "Gene therapy through lymphocytes has to be repeated. Only putting the gene into cells at an early embryonic stage is called a permanent cure, so keep the two apart in a written answer.",
        },
        {
          title: "Name the enzyme in full",
          body: "Write adenosine deaminase, not just 'deaminase' or 'ADA enzyme of the liver'. A blank on the disease wants severe combined immunodeficiency (ADA deficiency).",
        },
        {
          title: "Cells grow outside the body",
          body: "The lymphocytes are cultured outside the body, given the gene and then returned. Writing that the gene is injected into the blood skips the step that earns the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbba-diagnosis",
      name: "Molecular diagnosis and the four medical uses",
      intuition:
        "An ordinary test waits for enough germs to cause symptoms. Molecular methods copy or tag the germ's own DNA or proteins, so even a few are found.",
      definition:
        "- Early diagnosis is not possible with **conventional methods** such as serum and urine analysis. **Recombinant DNA technology, PCR and ELISA** give early diagnosis.\n" +
        "- A pathogen is normally suspected only **after symptoms appear**, when it is already plentiful in the body.\n" +
        "- **PCR** amplifies the nucleic acid of a bacterium or virus present in **very low amounts**. It is used to detect **HIV in suspected AIDS patients** and **mutations in suspected cancer patients**.\n" +
        "- A **probe** is a single-stranded DNA or RNA tagged with a **radioactive molecule**. It hybridises to its complementary DNA and is found by **autoradiography**. A clone with a **mutated gene does not show** on the film, because the probe does not pair with it.\n" +
        "- **ELISA** works on **antigen and antibody interaction**: it finds the pathogen's antigens or the antibodies made against it.\n" +
        "- For a four-use answer, write: **genetically engineered insulin**, **gene therapy**, **molecular diagnosis** and **recombinant therapeutics** such as vaccines, each with one line and an example.",
      table: {
        columns: ["Use in medicine", "What it does", "Example"],
        rows: [
          { cells: ["Genetically engineered insulin", "Human insulin from E. coli, no allergy", "Eli Lilly, 1983"] },
          { cells: ["Gene therapy", "A normal gene replaces a faulty one", "ADA deficiency, 1990"] },
          { cells: ["Molecular diagnosis by PCR", "Copies tiny amounts of pathogen DNA", "HIV in suspected AIDS patients"] },
          { cells: ["Molecular diagnosis by ELISA", "Detects antigens or antibodies", "Infection found before symptoms"] },
          { cells: ["Radioactive DNA probe", "Pairs with normal DNA; a mutated clone stays dark on the film", "Finding a mutated gene"] },
        ],
      },
      selfCheckExample: {
        prompt: "A blood donor was exposed to a virus a few days ago and has no symptoms. Why can a urine or serum test miss it, and which method can find the virus now?",
        steps: [
          "Conventional serum and urine tests work only when the pathogen is plentiful, which happens after symptoms appear.",
          "At this stage the virus is present in very low amounts.",
          "PCR copies the virus's nucleic acid many times, so even a little can be detected.",
        ],
        answer: "The virus is still too scarce for conventional tests; PCR amplifies its nucleic acid and detects it",
      },
      practiceSet: [
        { prompt: "On what principle does ELISA work?", answer: "Antigen and antibody interaction" },
        { prompt: "How is a radioactive probe detected after it pairs with DNA?", answer: "By autoradiography" },
        { prompt: "How many recombinant therapeutics are being marketed in India, according to the book?", answer: "12" },
      ],
      pyqExampleId: "1807f0cc-b7b9-4084-9187-32ecb3ea5277",
      traps: [
        {
          title: "Four uses need four headings",
          body: "A long answer on medical uses is marked point by point. Give each use its own heading and one example; listing 'insulin, PCR, ELISA, probes' counts as fewer uses than you think, since the last three are all diagnosis.",
        },
        {
          title: "The mutated clone does not appear",
          body: "With a probe, the normal gene shows on the film and the mutated one stays blank. Students often write the reverse.",
        },
      ],
    },
  ],
};
