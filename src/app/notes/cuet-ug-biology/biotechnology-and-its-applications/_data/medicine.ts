import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_BA_MEDICINE_NOTE: SubtopicNote = {
  subtopicName: "Medicine, Transgenic Animals and Ethics",
  title: "Medicine, Transgenic Animals and Ethics",
  oneLineDefinition:
    "Human insulin made in E. coli, gene therapy for ADA deficiency, early diagnosis by PCR and ELISA, what transgenic animals are used for, and the ethical questions of GM research and biopiracy.",
  whyItMatters:
    "This page has 9 of the chapter's 14 questions. Five are on medicine (recombinant insulin, gene therapy, ELISA three times), one asks which diseases transgenic animals help us study, and three are on ethics: the full name of GEAC and two statement questions on biopiracy and GM research.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbba-insulin",
      name: "Genetically engineered insulin",
      intuition:
        "Insulin is two short chains held together by sulphur bridges. The body makes it as one longer chain and then cuts out a middle piece. E. coli cannot do that trimming, so the trick was to make the two final chains separately and join them afterwards.",
      definition:
        "- Insulin used to be taken from the pancreas of slaughtered cattle and pigs, and it caused allergy or other reactions in some patients.\n" +
        "- Human insulin is made of two short polypeptide chains, **chain A** and **chain B**, linked by **disulphide bridges**.\n" +
        "- In mammals it is made as a pro-hormone, **pro-insulin**, which has an extra stretch, the **C peptide**. The C peptide is **removed** during maturation and is not present in mature insulin.\n" +
        "- **Eli Lilly**, an American company, prepared two DNA sequences corresponding to the A and B chains of human insulin and introduced them into plasmids of *E. coli*.\n" +
        "- The A and B chains were produced **separately**, extracted, and combined by creating disulphide bonds to form human insulin.",
      table: {
        columns: ["Part", "Fact"],
        rows: [
          { cells: ["Chains in mature insulin", "A and B"] },
          { cells: ["Link between them", "Disulphide bridges"] },
          { cells: ["C peptide", "In pro-insulin only; removed"] },
          { cells: ["Host used", "E. coli"] },
          { cells: ["Company", "Eli Lilly (USA)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why did insulin from cattle and pigs cause problems?",
        steps: ["It is an animal protein, slightly different from human insulin."],
        answer: "Some patients developed allergy or other reactions to it",
      },
      practiceSet: [
        { prompt: "Which bonds join chains A and B?", answer: "Disulphide bonds" },
        { prompt: "What is the inactive precursor of insulin called?", answer: "Pro-insulin" },
        { prompt: "In which bacterium were the insulin chains produced?", answer: "E. coli" },
      ],
      pyqExampleId: "814259e2-69c4-4850-b755-902d8ba0c65e",
      traps: [
        {
          title: "Two chains, made separately",
          body: "Eli Lilly's E. coli made chain A and chain B separately; they were joined only after extraction.",
        },
        {
          title: "Pro-insulin is not mature insulin",
          body: "Pro-insulin is the single-chain precursor; mature insulin is the two-chain hormone that acts in the body.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbba-diagnosis",
      name: "Gene therapy and molecular diagnosis",
      intuition:
        "Gene therapy fixes the cause, a faulty gene, rather than the symptoms. Molecular diagnosis catches a disease before the symptoms show, while the pathogen is still too scarce for ordinary tests to find.",
      definition:
        "- **Gene therapy** is a collection of methods that allows **correction of a gene defect diagnosed in a child or embryo**: a normal gene is delivered into the person to take over the function of the faulty one.\n" +
        "- The first clinical gene therapy (1990) was given to a 4-year-old girl with **adenosine deaminase (ADA) deficiency**. Her lymphocytes were grown outside the body, a functional ADA cDNA was introduced using a retroviral vector, and the cells were returned; this needs periodic infusion. A gene introduced into cells at an early embryonic stage could be a permanent cure.\n" +
        "- Conventional diagnosis (serum and urine analysis) finds a disease only once symptoms appear. **Recombinant DNA technology, PCR and ELISA** allow **early diagnosis**.\n" +
        "- **PCR** can detect HIV in suspected AIDS patients and mutations in genes in suspected cancer patients. A radioactively labelled single-stranded DNA or RNA **probe** hybridises to its complementary DNA and is detected by autoradiography.\n" +
        "- **ELISA** is based on the principle of **antigen-antibody interaction**: it detects the antigen (proteins, glycoproteins of the pathogen) or the antibodies made against it.",
      table: {
        columns: ["Technique", "Use"],
        rows: [
          { cells: ["Gene therapy", "Corrects a gene defect (ADA deficiency)"] },
          { cells: ["PCR", "Detects HIV; gene mutations in cancer"] },
          { cells: ["Probe + autoradiography", "Finds a mutated gene"] },
          { cells: ["ELISA", "Antigen or antibody, by antigen-antibody interaction"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does ADA gene therapy using lymphocytes need repeated infusions?",
        steps: ["Lymphocytes are not immortal; the corrected cells die off over time."],
        answer: "The engineered lymphocytes do not live for ever",
      },
      practiceSet: [
        { prompt: "Which enzyme deficiency was treated by the first gene therapy?", answer: "Adenosine deaminase (ADA)" },
        { prompt: "Which technique can detect HIV in a suspected AIDS patient?", answer: "PCR" },
        { prompt: "Do serum and urine analysis allow early diagnosis?", answer: "No: they detect a disease only after symptoms appear" },
      ],
      pyqExampleId: "e06b16bb-8364-4e2b-b6b0-f0b10dcd26dd",
      traps: [
        {
          title: "Gene therapy corrects a gene",
          body: "It targets a gene defect in a child or embryo. It does not correct a physical shape or a lifestyle disorder.",
        },
        {
          title: "Serum analysis is not early diagnosis",
          body: "Conventional serum and urine tests work only once the pathogen is plentiful and symptoms have appeared. PCR and ELISA catch it earlier.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbba-transgenic",
      name: "Transgenic animals",
      intuition:
        "A transgenic animal carries a foreign gene in its DNA. Scientists use them as living models: switch a human gene on in a mouse and watch what it does, make a cow produce a human protein in its milk, or test a vaccine before it reaches people.",
      definition:
        "- Animals whose DNA has been manipulated to possess and express an extra (foreign) gene are **transgenic**. Rats, rabbits, pigs, sheep, cows and fish have been made, but over 95% of existing transgenic animals are **mice**.\n" +
        "- **Normal physiology and development**: to study how genes are regulated and how they affect normal body functions.\n" +
        "- **Study of disease**: transgenic models help us understand the contribution of genes to the development of a disease, for **cancer, cystic fibrosis, rheumatoid arthritis and Alzheimer's**, and so to find new treatments.\n" +
        "- **Biological products**: transgenic animals make useful proteins. **α-1-antitrypsin**, used to treat emphysema, is one. In 1997 the first transgenic cow, **Rosie**, produced human protein-enriched milk (2.4 g per litre) carrying human **alpha-lactalbumin**; it was nutritionally more balanced for human babies than natural cow milk.\n" +
        "- **Vaccine safety** (polio vaccine tested on transgenic mice) and **chemical safety testing** (toxicity testing, with results obtained in less time).",
      table: {
        columns: ["Use", "Example"],
        rows: [
          { cells: ["Disease models", "Cancer, cystic fibrosis, rheumatoid arthritis, Alzheimer's"] },
          { cells: ["Biological products", "α-1-antitrypsin; Rosie's milk"] },
          { cells: ["Vaccine safety", "Polio vaccine on mice"] },
          { cells: ["Chemical safety", "Toxicity testing"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which human protein did Rosie's milk carry?",
        steps: ["It was the milk protein that made it suitable for human babies."],
        answer: "Human alpha-lactalbumin",
      },
      practiceSet: [
        { prompt: "Which animal makes up over 95% of transgenic animals?", answer: "Mice" },
        { prompt: "Which vaccine has been tested on transgenic mice?", answer: "The polio vaccine" },
        { prompt: "What was the name of the first transgenic cow?", answer: "Rosie" },
      ],
      pyqExampleId: "d92743b7-bd67-4167-9f3a-c5abc3a8c2db",
      traps: [
        {
          title: "Rosie's milk is compared with cow milk",
          body: "Rosie's milk was more balanced for human babies than natural cow milk. NCERT does not say it beats human milk.",
        },
        {
          title: "α-1-antitrypsin treats emphysema",
          body: "It is a protein from transgenic animals used for emphysema, a lung disease. It is not an antibiotic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbba-ethics",
      name: "Ethical issues and biopiracy",
      intuition:
        "Changing living things raises questions no lab can answer alone: is a GM organism safe to release, and who should profit from plants and knowledge that a community has looked after for centuries? India answers the first with a government committee and the second through its patent law.",
      definition:
        "- The Indian Government has set up organisations such as **GEAC**, which makes decisions on the **validity of GM research** and the **safety of introducing GM organisms** for public services.\n" +
        "- **Patents** have been granted on bio-resources: an American company got patent rights on **Basmati rice** through the US Patent and Trademark Office in 1997, though India has 27 documented varieties of Basmati. Turmeric and neem have also been patented.\n" +
        "- **Biopiracy** is the use of bio-resources by multinational companies and other organisations **without proper authorisation** from the countries and people concerned, and **without compensatory payment**.\n" +
        "- Industrialised (developed) nations are rich financially but **poor in biodiversity and traditional knowledge**; developing and underdeveloped nations are **rich** in both.\n" +
        "- The Indian Parliament has cleared the second amendment of the Indian Patents Bill, which covers patent terms, emergency provisions and research and development.",
      table: {
        columns: ["", "Developed nations", "Developing nations"],
        rows: [
          { cells: ["Money", "Rich", "Poor"] },
          { cells: ["Biodiversity", "Poor", "Rich"] },
          { cells: ["Traditional knowledge", "Poor", "Rich"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company takes a medicinal plant and a tribe's knowledge of it, patents the drug and pays nothing. What is this called?",
        steps: ["Bio-resources were used without authorisation or compensation."],
        answer: "Biopiracy",
      },
      practiceSet: [
        { prompt: "Which crop was patented by an American company in 1997?", answer: "Basmati rice" },
        { prompt: "How many documented varieties of Basmati does India have?", answer: "27" },
        { prompt: "Are developing nations rich or poor in traditional knowledge?", answer: "Rich" },
      ],
      pyqExampleId: "de8c468e-6b26-4551-9ac6-0bad4dd2f0a8",
      traps: [
        {
          title: "Biopiracy has no authorisation",
          body: "The defining feature of biopiracy is use without proper authorisation and without compensation. Use with permission and fair benefit sharing is not biopiracy.",
        },
        {
          title: "The rich in money are poor in biodiversity",
          body: "Developed nations lack biodiversity and traditional knowledge; developing nations have both. An option that reverses this is wrong.",
        },
      ],
    },
  ],
};
