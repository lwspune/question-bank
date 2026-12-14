import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_BT_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "Applications of Biotechnology",
  title: "Applications of Biotechnology",
  oneLineDefinition:
    "What biotechnology makes for medicine (recombinant proteins, insulin, vaccines), how gene therapy works, and what transgenic plants and animals are made for.",
  whyItMatters:
    "The board's favourite part of the chapter: twelve of the chapter's seventeen board questions from 2024 to 2026. The table of recombinant proteins came as a chart in 2025 and a match in 2026, the uses of gene therapy were asked in 2024 and 2025, germ line and somatic gene therapy in 2026, and Table 12.8's transgenes and the Flavr Savr tomato are one-mark favourites.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbbt-recombinant-proteins",
      name: "Human proteins made by rDNA technology",
      intuition:
        "Many diseases come from a missing or faulty protein. Once the human gene for that protein is put into bacteria or other cells, they make the protein in bulk. Each disease in the table pairs with the one protein that treats it.",
      definition:
        "Healthcare biotechnology:\n" +
        "- Gives **medicines, diagnostics and vaccines**, and also stem cell technology, genetic counselling, forensic medicine, gene probes, DNA fingerprinting and karyotyping.\n" +
        "- Human proteins made by rDNA technology treat specific disorders (Table 12.7). Learn the pairs: the board asks them as a match, as a chart to complete, and as a blank.",
      table: {
        columns: ["Disorder or condition", "Recombinant protein"],
        rows: [
          {
            cells: ["Anaemia", "Erythropoietin"],
            noteAmber: "Board 2026 matched six of these pairs.",
            pyqExampleId: "04cb96c7-2315-4aa0-b9d0-5647625aeb6d",
          },
          { cells: ["Asthma", "Interleukin-1 receptor"] },
          { cells: ["Atherosclerosis", "Platelet derived growth factor"] },
          {
            cells: ["Parturition", "Relaxin"],
            noteAmber: "Board 2025 chart: parturition with relaxin, emphysema with α1-antitrypsin, hepatitis B with its vaccine.",
            pyqExampleId: "9ebe5aa0-0095-4574-8209-3cf7c2b06f59",
          },
          { cells: ["Blood clots", "Tissue plasminogen activator (TPA), urokinase"] },
          { cells: ["Cancer", "Interferons, tumour necrosis factor, interleukins, macrophage activating factor"] },
          { cells: ["Diabetes", "Insulin"] },
          { cells: ["Emphysema", "α1-antitrypsin"] },
          {
            cells: ["Haemophilia A", "Factor VIII"],
            pyqExampleId: "c20779e1-a82c-46ba-a695-83420c1fd102",
          },
          { cells: ["Haemophilia B", "Factor IX"] },
          { cells: ["Hepatitis B", "Hepatitis B vaccine"] },
        ],
      },
      pyqExampleId: "4eeecd95-6a75-4161-b29f-78d5d3ee2d2c",
      selfCheckExample: {
        prompt: "A patient lacks a blood clotting factor and bleeds for a long time after a small cut. Which recombinant protein helps, for haemophilia A and for haemophilia B?",
        steps: [
          "Haemophilia A is the lack of factor VIII.",
          "Haemophilia B is the lack of factor IX.",
        ],
        answer: "Factor VIII for haemophilia A and factor IX for haemophilia B.",
      },
      practiceSet: [
        { prompt: "Which recombinant protein is used to dissolve blood clots?", answer: "Tissue plasminogen activator (TPA)" },
        { prompt: "Which recombinant protein is used for anaemia?", answer: "Erythropoietin" },
        { prompt: "Relaxin is used in which condition?", answer: "Parturition" },
        { prompt: "Which recombinant protein is used for emphysema?", answer: "α1-antitrypsin" },
        { prompt: "Name two recombinant proteins used against cancer.", answer: "Interferons and tumour necrosis factor (also interleukins)" },
      ],
      traps: [
        {
          title: "Factor VIII is A, factor IX is B",
          body: "Haemophilia **A** takes factor **VIII**; haemophilia **B** takes factor **IX**. Swapping them is the usual slip in a match.",
        },
        {
          title: "TPA for clots, PDGF for atherosclerosis",
          body: "Both concern blood vessels. **Tissue plasminogen activator** dissolves **blood clots**; **platelet derived growth factor** is listed for **atherosclerosis**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbbt-insulin-vaccines",
      name: "Human insulin and vaccines",
      intuition:
        "Insulin is two short chains, A and B. Scientists made the DNA for each chain, put each into its own plasmid, and let bacteria make the chains. Vaccines work by showing the body a harmless part of a germ; biotechnology can now put that part into a fruit or a tablet that melts in the mouth.",
      definition:
        "Human insulin:\n" +
        "- Insulin is a **peptide hormone** made by the **β-cells** of the **islets of Langerhans** of the pancreas. It controls blood sugar; in **diabetes mellitus** the body cannot make enough.\n" +
        "- **Itakura and others (1977)** chemically made the DNA for the two chains, **A and B**, and inserted each into a separate **pBR322** plasmid, next to the **β-galactosidase** gene.\n" +
        "- Each recombinant plasmid was put into ***E. coli***, which made the hormone as pre-pro insulin; insulin was then separated by **trypsin** treatment.\n" +
        "- Insulin production by rDNA technology was designed by **Gilbert and Villa-Komaroff (1978)**.\n\n" +
        "Vaccines:\n" +
        "- A **vaccine** is a biological preparation that gives **active acquired immunity** against a disease. It is made from a weakened or killed microbe, its toxin, or one of its surface proteins.\n" +
        "- Recombinant vaccines include **naked DNA vaccines**, viral vector vaccines and plant-derived vaccines.\n" +
        "- **Oral (edible) vaccines:** the gene for a germ's immunogenic protein is put into a plant, which makes the protein in its edible parts. Eating it vaccinates the person. GM bananas can act as an edible vaccine against **hepatitis B**.\n" +
        "- **Melt in the mouth vaccines** are placed under the tongue, for example a flu vaccine made by *Bacillus subtilis*.\n" +
        "- Advantages of oral vaccines: **easy to give** (no injection), **low cost**, **easy to store**.",
      table: {
        columns: ["Point", "Human insulin by rDNA technology"],
        rows: [
          {
            cells: ["Cells that make insulin", "β-cells of the islets of Langerhans"],
            pyqExampleId: "9081551a-1ade-4db4-8645-50d420566c8f",
          },
          { cells: ["Chains", "Two, A and B, each made from its own synthetic gene"] },
          { cells: ["Vector", "pBR322, one plasmid for each chain"] },
          { cells: ["Host", "*E. coli*"] },
          { cells: ["Disease treated", "Diabetes mellitus"] },
        ],
      },
      pyqExampleId: "3b881f87-3a3d-489e-8948-c13e2aa6149a",
      selfCheckExample: {
        prompt: "Give two reasons an edible vaccine would suit a village far from a hospital.",
        steps: [
          "It is eaten, so no trained person or needle is needed.",
          "It is a plant product, cheap to grow and easy to keep.",
        ],
        answer: "It needs no injection, so it is easy to give, and it is cheap to produce and easy to store.",
      },
      practiceSet: [
        { prompt: "Which cells of the pancreas make insulin?", answer: "The β-cells of the islets of Langerhans" },
        { prompt: "Which vector was used to make human insulin by rDNA technology?", answer: "The plasmid pBR322" },
        { prompt: "What is an edible vaccine?", answer: "A vaccine made in a plant's edible parts by putting into the plant the gene for a germ's immunogenic protein; eating it gives immunity" },
        { prompt: "Which fruit can act as an edible vaccine against hepatitis B?", answer: "GM banana" },
        { prompt: "Which bacterium makes a melt in the mouth flu vaccine?", answer: "*Bacillus subtilis*" },
      ],
      traps: [
        {
          title: "β-cells, not α-cells",
          body: "Insulin comes from the **β-cells** of the islets of Langerhans. The α-cells make glucagon.",
        },
        {
          title: "Define before you list",
          body: "When asked \"What is a vaccine? Give advantages of oral vaccines\", write the definition first. A list of advantages alone answers half the question.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbbt-gene-therapy",
      name: "Gene therapy",
      intuition:
        "Some diseases happen because one gene is missing or faulty. Gene therapy tries to fix the cause instead of the symptoms: deliver a working copy of the gene into the patient's cells. If the gene goes into body cells, only the patient is changed. If it goes into sperm or eggs, every future generation is changed, which is why that kind is not allowed.",
      definition:
        "Gene therapy:\n" +
        "- **Gene therapy** is the treatment of a disorder by **replacing, altering or supplementing a gene** that is absent or abnormal and causes the disorder.\n" +
        "- More than 5000 human diseases come from single gene defects, such as sickle cell anaemia, thalassemia, cystic fibrosis, haemophilia and albinism.\n\n" +
        "Uses of gene therapy:\n" +
        "- Replace missing or defective genes.\n" +
        "- Deliver genes that speed up the destruction of cancer cells, or make cancer cells revert to normal.\n" +
        "- Deliver bacterial or viral genes as a form of **vaccination**.\n" +
        "- Supply genes that stop **viral replication**.\n" +
        "- Provide genes that promote or slow the growth of new tissue, and genes that help heal damaged tissue.\n\n" +
        "Delivery of genes:\n" +
        "- **Ex vivo:** cells are taken out of the patient, the gene is put in, and the cells are returned (as for Parkinson's disease).\n" +
        "- **In vivo:** the gene is delivered straight into cells at the target site, for example injected into a tumour.\n" +
        "- **Virosomes** (liposome with inactivated HIV) and bionic chips.",
      table: {
        columns: ["Basis", "Germ line gene therapy", "Somatic cell gene therapy"],
        rows: [
          {
            cells: ["Cells treated", "Germ cells: sperm, eggs, early embryos", "Body cells: bone marrow, liver cells, fibroblasts, lung epithelium"],
            noteAmber: "Board 2026 asked both kinds and why germ line therapy is not encouraged.",
            pyqExampleId: "e97a4c1d-90dd-4964-b9de-f48adfddefb3",
          },
          { cells: ["Passed to the next generation", "Yes", "No, only the treated person is affected"] },
          { cells: ["Used in humans", "Not encouraged, for technical and ethical reasons", "The only feasible option; in clinical trials"] },
          { cells: ["Disorders", "Genetic disorders in general", "Cancer, rheumatoid arthritis (acquired); haemophilia, cystic fibrosis, sickle cell anaemia, thalassemia (inherited)"] },
        ],
      },
      pyqExampleId: "1121f2a1-e94d-4655-82ae-e6f6f92b36ed",
      selfCheckExample: {
        prompt: "A healthy gene is put into a patient's bone marrow cells. Will the patient's children inherit it? Why?",
        steps: [
          "Bone marrow cells are somatic cells, not germ cells.",
          "Only changes in germ cells pass to the next generation.",
        ],
        answer: "No. This is somatic cell gene therapy; it changes only the patient's body cells, not the sperm or eggs.",
      },
      practiceSet: [
        { prompt: "Define gene therapy.", answer: "Treatment of a disorder by replacing, altering or supplementing a gene that is absent or abnormal and causes the disorder" },
        { prompt: "Which form of gene therapy is not encouraged in humans?", answer: "Germ line gene therapy" },
        { prompt: "In ex vivo delivery, where is the gene put into the cells?", answer: "Outside the body: the cells are removed, given the gene, and returned to the patient" },
        { prompt: "Name two acquired disorders treated by somatic cell gene therapy in clinical trials.", answer: "Cancer and rheumatoid arthritis" },
        { prompt: "What is a virosome?", answer: "A liposome combined with inactivated HIV, used to deliver genes" },
      ],
      traps: [
        {
          title: "Say why germ line therapy is not encouraged",
          body: "It changes the genes of **every later generation**, and it raises **technical and ethical** problems. Naming it without the reason loses the mark.",
        },
        {
          title: "Count the uses asked for",
          body: "\"Enlist any four uses\" wants four separate points. Three points, or one point split into two, earns less.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbbt-transgenic-plants",
      name: "Transgenic plants",
      intuition:
        "A transgenic plant carries a gene from another organism. The gene is chosen for one job: kill a pest, add a vitamin, stop the fruit going soft, or make a medicine. So most questions come down to pairing a plant with the gene it got and the job the gene does.",
      definition:
        "GMOs and transgenic plants:\n" +
        "- A **GMO** (genetically modified organism) is a living organism whose genetic material has been changed in a laboratory by genetic engineering.\n" +
        "- The first transgenic plant was **tobacco**. Others: maize, rice, wheat, tomato, soybean, potato, cotton, brinjal.\n\n" +
        "Advantages of GM plants:\n" +
        "- **Insect resistance:** ***Bt* cotton** carries the **cry gene** of *Bacillus thuringiensis*. Its protein is turned into a toxin by the high pH and enzymes of the insect's midgut, paralysing the gut. It acts on Lepidoptera, Diptera and Coleoptera.\n" +
        "- The **α-amylase inhibitor gene** (αAI-Pv) from the bean *Phaseolus vulgaris* was put into **tobacco** against the pests *Zabrotes subfasciatus* and *Callosobruchus chinensis*.\n" +
        "- **Biofortification:** **golden rice** and golden mustard are rich in **β-carotene** (provitamin A), against vitamin A deficiency and night blindness. **Ferritin** genes from soybean and *Phaseolus* in rice give iron-rich rice.\n" +
        "- **Oil:** **Arabidopsis genes** improve the oil content and quality of soybean, oil palm, rapeseed and sunflower.\n" +
        "- **Post-harvest:** in the **Flavr Savr tomato**, **antisense genes** block **polygalacturonase**, the enzyme that breaks down pectin and softens the fruit. The fruit stays firm and has a **longer shelf life**.\n\n" +
        "Plants as factories (products commercially exploited):\n" +
        "- A **superglue** made by tobacco with the mussel's adhesive protein genes, for body repairs in surgery.\n" +
        "- Oil from a marine algal gene, with nutritional value like **cod liver oil**.\n" +
        "- The antimalarial drug **artemisinin**.\n" +
        "- Genetically engineered **opium poppy** for stronger painkillers.\n" +
        "- Others: human growth hormone in tobacco chloroplasts, humanised antibodies against HIV, and **edible vaccines**.",
      table: {
        columns: ["Substance (benefit)", "Crop", "Transgene"],
        rows: [
          { cells: ["Provitamin A (anti-oxidant)", "Rice", "Phytoene synthase, lycopene cyclase"] },
          { cells: ["Vitamin E (anti-oxidant)", "Canola", "γ-tocopherol methyl transferase"] },
          {
            cells: ["Flavonoids (anti-oxidants)", "Tomato", "Chalcone isomerase"],
            pyqExampleId: "fc6a038f-db6a-451b-b692-4c61b25ecdc2",
          },
          { cells: ["Fructans (low calories)", "Sugar beet", "1-sucrose:sucrose fructosyl transferase"] },
          { cells: ["Iron (iron fortification)", "Rice", "Ferritin, metallothionein, phytase"] },
        ],
        caption: "Table 12.8. The book prints chalcone isomerase as \"chalone isomerase\"; either spelling matches the board's option.",
      },
      pyqExampleId: "f59bf8b5-6869-4802-b00a-d6dc9df075d5",
      selfCheckExample: {
        prompt: "Why do Flavr Savr tomatoes reach the market undamaged while ordinary tomatoes bruise on the way?",
        steps: [
          "In ripening tomatoes, polygalacturonase breaks down pectin in the cell wall, so the fruit softens.",
          "In Flavr Savr, antisense genes block this enzyme.",
        ],
        answer: "Antisense genes block polygalacturonase, so the pectin is not broken down; the fruit stays firm, keeps longer and survives transport.",
      },
      practiceSet: [
        { prompt: "Which gene makes Bt cotton resistant to insects?", answer: "The cry gene of *Bacillus thuringiensis*" },
        { prompt: "Which gene was put into tobacco against *Zabrotes subfasciatus*?", answer: "The α-amylase inhibitor gene (αAI-Pv) from *Phaseolus vulgaris*" },
        { prompt: "Which genes improve the oil content and oil quality of oil crops?", answer: "*Arabidopsis* genes" },
        { prompt: "What makes golden rice golden?", answer: "β-carotene, the precursor of vitamin A" },
        { prompt: "Which was the first transgenic plant?", answer: "Tobacco" },
      ],
      traps: [
        {
          title: "Bt toxin is not toxic in the bacterium",
          body: "The cry protein becomes toxic only in the **insect's midgut**, where the high pH and enzymes break it into its toxic part.",
        },
        {
          title: "Flavr Savr is about shelf life",
          body: "It does not resist pests or add iron. It **delays softening**, so the tomato keeps longer.",
        },
        {
          title: "Answer the products question with products",
          body: "\"Commercially exploited products of transgenic plants\" asks for products such as the tobacco **superglue**, the cod liver oil-like **oil**, **artemisinin** and stronger **painkillers** from poppy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbbt-transgenic-animals",
      name: "Transgenic animals",
      intuition:
        "A transgenic animal has a foreign gene that it passes on through its germ cells, so every cell carries it. Each animal is changed for a purpose: a mouse to study cancer, a cow to make a human protein in its milk, a sheep to grow better wool, a pig to grow faster or to give organs.",
      definition:
        "Transgenic animals:\n" +
        "- A **transgenic animal** has a deliberate change in its genome made by rDNA technology. The foreign DNA passes through the **germ line**, so every cell carries it.\n" +
        "- Examples: mice, rats, rabbits, pigs, sheep, cows, fowl and fish.\n\n" +
        "Objectives of animal breeding with gene transfer:\n" +
        "- Efficiency of **meat production** and better **meat quality**.\n" +
        "- **Milk** quality and quantity, **egg** production, **wool** quality and quantity.\n" +
        "- **Disease resistance**.\n" +
        "- Production of low-cost **pharmaceuticals and biologicals**.\n\n" +
        "Uses also include medical research, toxicology (testing for toxicants), developmental genetics, drug testing, and animals for **xenografting**.",
      table: {
        columns: ["Animal", "Gene or change", "Benefit"],
        rows: [
          {
            cells: ["Mouse", "An oncogene (myc and ras in Philip Leder's breast cancer model)", "Model to study how oncogenes cause cancer, and its treatment"],
            pyqExampleId: "5e3a21b6-becf-4383-9749-80b94432fd3c",
          },
          {
            cells: ["Cattle (food)", "Extra copies of the bovine β and κ casein genes", "8 to 20% more β casein and twice the κ casein in milk"],
            pyqExampleId: "e08ed159-52a5-4a02-8d2b-776773e1dc44",
          },
          { cells: ["Cattle (medicine)", "Human genes expressed in the mammary gland", "Human proteins in milk: lactoferrin, α-lactalbumin, serum albumin, factor IX; Tracy (1990)"] },
          { cells: ["Sheep", "Human growth hormone gene; bacterial cys E and cys M genes", "Faster growth and more meat; more and better wool (cysteine for keratin)"] },
          { cells: ["Pig", "Growth genes", "More growth and meat; a heart of human size for xenotransplantation"] },
          { cells: ["Fish", "Growth hormone gene", "Better growth and cold tolerance"] },
          { cells: ["Chicken", "Foreign genes", "Disease resistance, lower fat and cholesterol, protein-rich eggs"] },
        ],
      },
      pyqExampleId: "89c403e4-118d-4f3c-bbc0-2a5408083057",
      selfCheckExample: {
        prompt: "Why is a cow, rather than a bacterium, used to make some human proteins?",
        steps: [
          "The mammary gland of a dairy cow is an excellent protein production factory.",
          "The protein comes out in the milk, which is easy to collect in large amounts.",
        ],
        answer: "The cow's mammary gland makes large amounts of the human protein and secretes it in milk, which is easy to collect; one transgenic cow could supply the world's yearly need of factor IX.",
      },
      practiceSet: [
        { prompt: "What is a transgenic animal?", answer: "An animal whose genome has been deliberately changed by introducing foreign DNA by rDNA technology, passed on through the germ line" },
        { prompt: "Name the first transgenic cow that made a human protein in her milk.", answer: "Tracy (born 1990, Scotland)" },
        { prompt: "Which bacterial genes are put into sheep to improve wool?", answer: "cys E and cys M" },
        { prompt: "Why are pigs bred for heart transplants?", answer: "A pig's heart is about the same size as a human heart" },
        { prompt: "Which oncogenes did Philip Leder study in transgenic mice?", answer: "myc and ras" },
      ],
      traps: [
        {
          title: "Name the animal and the benefit",
          body: "\"How are transgenic pigs and cattle commercially beneficial?\" needs both animals, each with its benefits. One animal answers half.",
        },
        {
          title: "Holstein cow means milk yield",
          body: "When the **Holstein cow** appears in a GMO chart, its purpose is **higher milk yield**: about 6,000 litres a year on average, against 2,000 to 3,000 litres a century ago.",
        },
      ],
    },
  ],
};
