import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BI_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "Applications of Biotechnology",
  title: "Applications of Biotechnology",
  oneLineDefinition:
    "What rDNA technology gives medicine (recombinant proteins, insulin, vaccines, gene therapy) and farming (Bt and other pest resistant plants, crops with added nutrients, transgenic animals).",
  whyItMatters:
    "19 questions, every one from the 2026 shifts. Transgenic crops lead with ten: the crop and transgene match of the functional food table came three times, and the Bt toxin and the α-amylase inhibitor gene four times. Recombinant proteins and vaccines give five, transgenic animals three and gene therapy one. Most are a match the column or a fill in the blank, so learn each item with its partner.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbiap-medicine",
      name: "Recombinant proteins, insulin and vaccines",
      intuition:
        "Many illnesses come down to one protein the body lacks or needs more of. Put the human gene for it into bacteria or other cells and they make that protein by the tonne. So each disorder pairs with one protein, and the CET simply asks you to match the pairs.",
      definition:
        "Human proteins by rDNA technology: learn the table below as pairs.\n\n" +
        "Human insulin:\n" +
        "- Insulin is a peptide hormone of the **β-cells of the islets of Langerhans**. It was discovered by **Sir Edward Sharpey Schafer (1916)**.\n" +
        "- **Itakura and others (1977)** chemically made the DNA for the two chains, **A and B**, and put each into its own **pBR322** plasmid, next to the β-galactosidase gene. Each plasmid went into ***E. coli***, and insulin was later separated by **trypsin** treatment.\n" +
        "- Insulin production by rDNA technology was **designed by Gilbert and Villa-Komaroff (1978)**.\n\n" +
        "Vaccines:\n" +
        "- A vaccine gives **active acquired immunity**. Vaccines have **eliminated smallpox and polio** and other deadly diseases.\n" +
        "- Recombinant kinds: **naked DNA vaccines**, **viral vector vaccines** and **plant derived vaccines**.\n" +
        "- **Oral (edible) vaccines:** some pathogen proteins stay **immunogenic when taken orally**; their gene is expressed in a plant, and eating that part vaccinates. GM bananas are proposed against **hepatitis B**.\n" +
        "- **Melt in the mouth** vaccines go under the tongue: the **flu vaccine made by *Bacillus subtilis***.\n" +
        "- Benefits: comfort of giving, **low cost** and **ease of storage**.",
      table: {
        columns: ["Disorder or condition", "Recombinant protein"],
        rows: [
          { cells: ["Anaemia", "Erythropoietin"] },
          { cells: ["Asthma", "Interleukin-1 receptor"] },
          { cells: ["Atherosclerosis", "Platelet derived growth factor"] },
          {
            cells: ["Parturition (childbirth)", "Relaxin"],
            noteAmber: "2026: relaxin was the odd one out among cancer proteins.",
            pyqExampleId: "f3146a0b-35e5-4ee5-bc0a-a9270d79ad94",
          },
          { cells: ["Blood clots", "Tissue plasminogen activator (TPA), urokinase"] },
          { cells: ["Cancer", "Interferons, tumour necrosis factor, interleukins, macrophage activating factor"] },
          {
            cells: ["Diabetes", "Insulin"],
            pyqExampleId: "284b749c-620f-4374-91d3-f90e965118f8",
          },
          { cells: ["Emphysema", "α1-antitrypsin"] },
          { cells: ["Haemophilia A", "Factor VIII"] },
          { cells: ["Haemophilia B", "Factor IX"] },
          { cells: ["Hepatitis B", "Hepatitis B vaccine"] },
        ],
      },
      pyqExampleId: "d7cefd08-ea6f-458a-bfdf-cc368af673fa",
      selfCheckExample: {
        prompt: "A boy bleeds for a long time from small cuts and is found to lack clotting factor IX. Which disorder is this, and which recombinant protein treats it?",
        steps: [
          "Haemophilia A is the lack of factor VIII; haemophilia B is the lack of factor IX.",
          "The treatment supplies the missing factor.",
        ],
        answer: "Haemophilia B, treated with recombinant factor IX.",
      },
      practiceSet: [
        { prompt: "Who chemically made the DNA for the A and B chains of insulin in 1977?", answer: "Itakura and others" },
        { prompt: "Which recombinant protein is used for emphysema?", answer: "α1-antitrypsin" },
        { prompt: "Which bacterium is used to make the melt in the mouth flu vaccine?", answer: "Bacillus subtilis" },
        { prompt: "Give two benefits of oral vaccines.", answer: "Low cost and ease of storage (also comfort of giving)" },
      ],
      traps: [
        {
          title: "Relaxin is for childbirth",
          body: "Interferons, interleukins and tumour necrosis factor fight **cancer**. **Relaxin** is listed for **parturition**, so in a \"NOT used against cancer\" list it is the answer.",
        },
        {
          title: "Itakura made the DNA; Gilbert and Villa-Komaroff designed production",
          body: "When the stem says insulin production by rDNA technology was **designed** by, answer **Gilbert and Villa-Komaroff (1978)**. Itakura (1977) synthesised the chain DNA; Sharpey Schafer (1916) discovered insulin.",
        },
        {
          title: "Oral vaccines are cheap and easy to store",
          body: "A statement calling oral vaccines **expensive and difficult to store** is the false one. Their selling points are low cost and easy storage.",
        },
        {
          title: "Clots and blood vessels",
          body: "**Urokinase** and **TPA** dissolve **blood clots**; **platelet derived growth factor** goes with **atherosclerosis**. Both are about blood vessels, so they get swapped in a match.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbiap-gene-therapy",
      name: "Gene therapy",
      intuition:
        "Gene therapy treats the cause of a genetic illness, not its signs: it gives the patient a working copy of the faulty gene. Where the gene goes decides who is changed. Put it in body cells and only the patient changes. Put it in sperm, eggs or an early embryo and every later generation changes too.",
      definition:
        "- **Gene therapy** is the treatment of a disorder by **replacing, altering or supplementing a gene** that is absent or abnormal and causes the disorder.\n" +
        "- More than 5000 human diseases come from single gene defects, such as sickle cell anaemia, **thalassemia**, Tay-Sachs disease, cystic fibrosis, Huntington's chorea, haemophilia, alkaptonuria and albinism. These are **inherited**, not acquired.\n" +
        "- Uses: replace missing or defective genes, speed up the destruction of cancer cells or make them revert to normal, deliver bacterial or viral genes as a vaccination, block viral replication, and help tissue grow or heal.\n" +
        "- Delivery: **ex vivo** (cells taken out, given the gene, put back, as tried for Parkinson's disease), **in vivo** (the gene put straight into the target tissue, as into a tumour) and **virosomes** (liposome with inactivated HIV) or bionic chips.\n" +
        "- **Somatic cell gene therapy** is the only feasible option in humans. Clinical trials have used it for **acquired** disorders such as **cancer and rheumatoid arthritis**, and for blood disorders such as SCID, Gaucher's disease and haemophilia.",
      table: {
        columns: ["Point", "Germ line gene therapy", "Somatic cell gene therapy"],
        rows: [
          { cells: ["Cells that get the gene", "Sperms, eggs, early embryos", "Bone marrow, liver cells, fibroblasts, pulmonary epithelium and other body cells"] },
          { cells: ["Passed to children?", "Yes, to the next generation", "No, only the treated person changes"] },
          { cells: ["Status in humans", "Not encouraged, for technical and ethical reasons", "The only feasible option; in clinical trials"] },
        ],
      },
      pyqExampleId: "7ca73042-57ef-490b-b29b-0bb2830f86b5",
      selfCheckExample: {
        prompt: "A healthy gene is delivered into the lung epithelial cells of a cystic fibrosis patient. Which form of gene therapy is this, and will the patient's children receive the gene?",
        steps: [
          "Lung epithelial cells are body (somatic) cells, not germ cells.",
          "Only a change in sperm, eggs or an early embryo is passed on.",
        ],
        answer: "Somatic cell gene therapy; the children will not receive the gene.",
      },
      practiceSet: [
        { prompt: "Define gene therapy.", answer: "Treatment of a disorder by replacing, altering or supplementing a gene that is absent or abnormal and causes the disorder" },
        { prompt: "In which way of gene delivery are the cells taken out of the patient and returned after the gene is added?", answer: "Ex vivo delivery" },
        { prompt: "What is a virosome?", answer: "A liposome combined with inactivated HIV, used to deliver genes" },
        { prompt: "Name two acquired disorders for which somatic cell gene therapy has been tried.", answer: "Cancer and rheumatoid arthritis" },
      ],
      traps: [
        {
          title: "Thalassemia is inherited",
          body: "A statement that lists **thalassemia** among **acquired** disorders is false. Cancer and rheumatoid arthritis are the acquired examples; thalassemia is a single gene defect a child is born with.",
        },
        {
          title: "Germ line changes reach the next generation",
          body: "Germ line therapy works on sperms, eggs and early embryos, so the change is **inherited**. That is exactly why it is **not encouraged** in humans.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbiap-pest",
      name: "Bt toxin and other pest resistance genes",
      intuition:
        "A Bt plant carries a bacterial gene for a protein that is harmless as it is. It turns deadly only inside the caterpillar that eats the plant: the insect's own gut chemistry cuts it into the toxic piece. So the plant needs no spraying, and the toxin acts only on the insects whose gut does that cutting.",
      definition:
        "Bt plants:\n" +
        "- Insect resistant plants carry either a gene from ***Bacillus thuringiensis*** or the **cowpea trypsin inhibitor gene**. Bt sprays are limited because the protein is unstable in the field. **Bt cotton** is the best known.\n" +
        "- The **cry gene** of *B. thuringiensis* makes a protein that forms **crystalline inclusions** in the bacterial spores.\n" +
        "- In the insect that eats it, a combination of **high pH** and the enzyme **proteinase** of the **midgut** processes the crystals hydrolytically and releases the **core toxic fragments**.\n" +
        "- Within minutes this causes **midgut paralysis**, and ends with **disruption of the midgut cells**.\n" +
        "- Bt toxin acts on insects of the orders **Lepidoptera, Diptera and Coleoptera**.\n\n" +
        "The α-amylase inhibitor gene:\n" +
        "- The **α-amylase inhibitor gene (αAI-Pv)** was isolated from the bean, which the book names as **adzuki bean (*Phaseolus vulgaris*)**, and transferred to **tobacco**.\n" +
        "- It works against the pests ***Zabrotes subfasciatus*** and ***Callosobruchus chinensis***.",
      table: {
        columns: ["Gene", "Source", "Put into", "Acts against"],
        rows: [
          {
            cells: ["cry gene (Bt toxin)", "Bacillus thuringiensis", "Cotton and other Bt crops", "Lepidoptera, Diptera, Coleoptera"],
            pyqExampleId: "21e7313a-3aeb-4030-b2ac-7304d07ab0c5",
          },
          {
            cells: ["α-amylase inhibitor (αAI-Pv)", "Adzuki bean, Phaseolus vulgaris", "Tobacco", "Zabrotes subfasciatus, Callosobruchus chinensis"],
            noteAmber: "The papers have used both names for the source: pick whichever of the two the options give.",
            pyqExampleId: "efc0462a-6a95-4145-8161-0fbeffd278d7",
          },
          { cells: ["Cowpea trypsin inhibitor gene", "Cowpea", "Insect resistant plants", "Insect pests"] },
        ],
      },
      pyqExampleId: "75b8f314-a39f-4383-bbf8-6c3b5d01a18c",
      selfCheckExample: {
        prompt: "Why does the Bt protein not harm the bacterium that makes it, or the plant that carries the gene?",
        steps: [
          "The protein is made as an inactive crystal.",
          "It becomes toxic only when the high pH and proteinase of an insect's midgut cut it into its core fragments.",
        ],
        answer: "It stays an inactive crystal until an insect's alkaline midgut and its proteinase release the toxic fragments.",
      },
      practiceSet: [
        { prompt: "Into which plant was the α-amylase inhibitor gene transferred?", answer: "Tobacco" },
        { prompt: "Name the two pests the α-amylase inhibitor gene works against.", answer: "Zabrotes subfasciatus and Callosobruchus chinensis" },
        { prompt: "Which three insect orders does Bt toxin act on?", answer: "Lepidoptera, Diptera and Coleoptera" },
        { prompt: "Besides a Bacillus thuringiensis gene, which gene gives insect resistance to plants?", answer: "The cowpea trypsin inhibitor gene" },
      ],
      traps: [
        {
          title: "Eat, activate, then paralyse",
          body: "The order is fixed: the insect **eats** the crystals, the midgut's high pH and proteinase **release** the toxic fragments, then the midgut is **paralysed** and its cells **disrupted**. Paralysis can never come first.",
        },
        {
          title: "Proteinase, not pectinase",
          body: "A protein is broken by a **proteinase**. Pectinase, acid phosphatase and penicillinase sound similar in the options and act on other things.",
        },
        {
          title: "The α-amylase inhibitor gene is from a bean",
          body: "It comes from a **bean** and goes into **tobacco**. Options that give its source as Agrobacterium or Bacillus thuringiensis, or its host as potato, Brassica or tomato, are wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbiap-crops",
      name: "Crops with added nutrients and plants as factories",
      intuition:
        "Rice feeds millions but is poor in vitamin A and iron, so a gene is added to make it supply them. In the same way genes can add vitamin E to canola, better oil to sunflower, or a glue protein to tobacco. Each crop is paired with one substance and one gene, which is why the CET keeps asking the same match.",
      definition:
        "Better nutrition (biofortification):\n" +
        "- **Golden rice** and **golden mustard**, made by Swiss researchers, are high in **β-carotene**, the precursor of vitamin A, against **vitamin A deficiency** and night blindness.\n" +
        "- Genes for the iron storage protein **ferritin**, isolated from **soybean and *Phaseolus***, were transferred to **rice**.\n" +
        "- **Arabidopsis genes** improved the oil content and oil quality of soybean, oil palm, rapeseed and sunflower.\n" +
        "- A gene from the **Brazil nut** raised **methionine** in **soybeans**.\n\n" +
        "Shelf life:\n" +
        "- In the **Flavr Savr** tomato, **antisense genes** block **polygalacturonase**, the enzyme that breaks down pectin and softens the fruit.\n\n" +
        "Plants as factories:\n" +
        "- A **superglue** from tobacco carrying the genes for the adhesive proteins of **marine mussels**, for body repairs in surgery.\n" +
        "- Oil like cod liver oil from a marine algal gene, the antimalarial **artemisinin**, stronger painkillers from **opium poppy**, human growth hormone in tobacco chloroplasts, and **edible vaccines**.",
      table: {
        columns: ["Substance", "Benefit", "Crop", "Transgene"],
        rows: [
          { cells: ["Provitamin A", "Anti-oxidant", "Rice", "Phytoene synthase, lycopene cyclase"] },
          {
            cells: ["Vitamin E", "Anti-oxidant", "Canola", "γ-tocopherol methyl transferase"],
            pyqExampleId: "27bf7f65-eff7-423b-a760-2daad971eca0",
          },
          { cells: ["Flavonoids", "Anti-oxidants", "Tomato", "Chalcone isomerase"] },
          {
            cells: ["Fructans", "Low calories", "Sugar beet", "1-sucrose:sucrose fructosyl transferase"],
            pyqExampleId: "53059f61-d219-49eb-8b4c-b0c6a35c86f1",
          },
          {
            cells: ["Iron", "Iron fortification", "Rice", "Ferritin, metallothionein, phytase"],
            pyqExampleId: "ab631af5-7bec-410d-a253-3b6795f9bb5a",
          },
        ],
        caption: "Rice appears twice: once for provitamin A, once for iron.",
      },
      pyqExampleId: "fd6fb6b3-47f0-4376-860b-486b4fc4f026",
      selfCheckExample: {
        prompt: "Golden rice has a yellow colour. Which substance gives it the colour, and which deficiency is it meant to fight?",
        steps: [
          "The golden colour is β-carotene.",
          "β-carotene is the precursor of vitamin A.",
        ],
        answer: "β-carotene; it fights vitamin A deficiency, which causes night blindness.",
      },
      practiceSet: [
        { prompt: "Which enzyme is blocked by antisense genes in the Flavr Savr tomato?", answer: "Polygalacturonase" },
        { prompt: "Genes from which plant improve the oil content and quality of soybean and sunflower?", answer: "Arabidopsis" },
        { prompt: "Which crop carries chalcone isomerase for flavonoids?", answer: "Tomato" },
        { prompt: "Which useful product do tobacco plants with marine mussel genes make?", answer: "A superglue for body repairs in surgery" },
      ],
      traps: [
        {
          title: "Fructans are in sugar beet",
          body: "Fructans (low calories) were raised in **sugar beet**. A pair that gives fructans to **potato** is the incorrect one.",
        },
        {
          title: "Rice with ferritin or metallothionein",
          body: "Both are iron genes of rice. One paper's match pairs rice with **ferritin**, another with **metallothionein**; either is right because the iron row lists both.",
        },
        {
          title: "Canola for vitamin E, tomato for flavonoids",
          body: "Canola takes **γ-tocopherol methyl transferase** (vitamin E); tomato takes **chalcone isomerase** (flavonoids). The two anti-oxidant rows are the ones swapped in the options.",
        },
        {
          title: "Mussel genes make glue, not wool",
          body: "Marine mussel genes give the **superglue**. Wool keratin comes from the bacterial **cys E and cys M** genes in sheep, a different row of the same match.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbiap-animals",
      name: "Transgenic animals",
      intuition:
        "A transgenic animal carries a foreign gene in every cell, because the gene went in through the germ line. Each one is made for a job: more milk protein, better wool, faster growth, a human medicine in its milk, or organs for a human patient.",
      definition:
        "- A **transgenic animal** has a deliberate change in its genome made by rDNA technology, passed through the **germ line** so every cell carries it. Examples: mice, rats, rabbits, pigs, sheep, cows, fowls and fish.\n" +
        "- **Cattle for food:** extra copies of **bovine β and κ casein** genes gave an **8 to 20% rise in β casein** and a **two-fold rise in κ casein**.\n" +
        "- **Cattle for medicine:** human lactoferrin, α-lactalbumin, serum albumin and bile salt stimulated lipase have been made in milk. **Tracy**, a transgenic cow born in **Scotland in 1990**, made a human protein in her milk.\n" +
        "- **Sheep:** the human growth hormone gene for growth and meat; the bacterial **cys E and cys M** genes, which make cysteine for the **keratin of wool**, for more and better wool.\n" +
        "- **Pigs:** more growth and meat. A pig's heart is about the size of a human heart, and the **cloned pig** is the first step towards animal organs for human transplants (**xenotransplantation**).\n" +
        "- **Mice:** Philip Leder's mouse model for breast cancer, with the oncogenes **myc and ras**.\n" +
        "- **Fish:** growth hormone and other genes gave better growth and **cold tolerance**. **Chicken:** resistance to **viral and coccidial diseases**, lower fat and cholesterol, protein-rich eggs.",
      table: {
        columns: ["Animal", "Gene or change", "Result"],
        rows: [
          { cells: ["Dairy cattle", "Extra bovine β and κ casein genes", "β casein up 8 to 20%, κ casein two-fold"] },
          {
            cells: ["Sheep", "Bacterial cys E and cys M genes", "More keratin, so more and better wool"],
            pyqExampleId: "a3f75194-9f16-42f2-a807-aa11b45f3e03",
          },
          {
            cells: ["Pig", "Cloned, bred for organs", "First animal used for xenotransplantation"],
            pyqExampleId: "86cef4eb-3884-493c-8e72-4769b900a466",
          },
          { cells: ["Mouse", "Oncogenes myc and ras", "Model to study breast cancer"] },
          { cells: ["Chicken", "Foreign genes", "Resistance to viral and coccidial diseases"] },
        ],
      },
      pyqExampleId: "9d48235d-833a-4168-82ef-80f523918a41",
      selfCheckExample: {
        prompt: "Name the transgenic cow born in Scotland in 1990, and say what was special about her milk.",
        steps: [
          "The mammary gland of a dairy cow is a good protein factory.",
          "Tracy was given a human gene that is expressed in her milk.",
        ],
        answer: "Tracy; her milk carried a human protein used in medicine.",
      },
      practiceSet: [
        { prompt: "Which oncogenes did Philip Leder's transgenic mice carry?", answer: "myc and ras" },
        { prompt: "Why are pigs bred as donors for heart transplants?", answer: "A pig's heart is about the same size as a human heart" },
        { prompt: "Which amino acid do the cys E and cys M genes help make?", answer: "Cysteine" },
        { prompt: "Name two human proteins made in the milk of transgenic cows.", answer: "Lactoferrin and α-lactalbumin (also serum albumin, bile salt stimulated lipase)" },
      ],
      traps: [
        {
          title: "β casein by a percentage, κ casein by a factor",
          body: "**β casein** rose **8 to 20%**; **κ casein** rose **two-fold**. The options swap the two, or give 5 to 10%. Fix it as \"beta by percent, kappa doubled\".",
        },
        {
          title: "cys genes are for wool",
          body: "**cys E and cys M** go into **sheep** for **keratin**. Casein in milk, disease resistance and xenotransplantation belong to cattle, chicken and pigs.",
        },
        {
          title: "Pig, not sheep, for organs",
          body: "Dolly made the sheep famous for cloning, but the first animal used for **xenotransplantation** is the **cloned pig**.",
        },
      ],
    },
  ],
};
