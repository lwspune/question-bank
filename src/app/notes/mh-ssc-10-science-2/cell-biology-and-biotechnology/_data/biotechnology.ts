import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_CB_BIOTECHNOLOGY_NOTE: SubtopicNote = {
  subtopicName: "Biotechnology and its Applications",
  title: "Biotechnology, Stem Cells and Agricultural Development",
  oneLineDefinition:
    "Biotechnology brings about artificial genetic changes and hybridisation in organisms for human welfare; it is used in crops, animal husbandry, human health, industry, the environment and food, and stem cells, cloning and the green, white and blue revolutions belong to the same story.",
  whyItMatters:
    "41 questions, thirty of them from board papers, set in 2019, 2020 and every year from 2022 to 2026, the most of any page in this chapter. Stem cells came every year from 2022 to 2026 (the figure, the concept map, the term, four uses, two uses). The board also asked what biotechnology is (2019, 2020), its commercial uses (2019, 2020, 2025, 2026), its benefits (2024), cloning and DNA fingerprinting (2024), Dolly (2026), the tissue culture diagram (2023), protein and revolution correlations (2019, 2023, 2024, 2025, 2026), NKM-16 and medicinal plants (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2cb-meaning",
      name: "What biotechnology is: its areas and benefits",
      intuition:
        "People have used microbes for thousands of years to make curd and bread. Biotechnology does the same on purpose and on a large scale, and now it can also change the genes of a living thing to get what we need.",
      definition:
        "- **Biotechnology** is bringing about **artificial genetic changes and hybridisation in organisms for human welfare**. It includes cytology, biochemistry, molecular biology and genetic engineering.\n" +
        "- The most progress is in **agriculture** and **pharmacy** (antibodies, vitamins, hormones like insulin); high-class crop varieties came through **tissue culture**.\n" +
        "- **Benefits of biotechnology** (the book's four):\n" +
        "- Per hectare yield increased irrespective of the limits of crop-land area.\n" +
        "- Expenses on disease control reduced, since resistant varieties were developed.\n" +
        "- Fast fruit setting varieties increased the yield per annum.\n" +
        "- Stress resistant varieties withstand variable temperature, water stress and changing soil fertility.\n" +
        "- **In India:** the National Biotechnology Board was set up in **1982** and became the **Department of Biotechnology** under the Ministry of Science and Technology in **1986**. Its institutes include the National Institute of Immunology, National Centre for Cell Science, National Brain Research Centre and Central Institute of Medicinal and Aromatic Plants.",
      table: {
        columns: ["Main area of biotechnology", "Example from the book"],
        rows: [
          { cells: ["Using the abilities of microbes", "Yoghurt from milk, alcohol from molasses"] },
          { cells: ["Using the productivity of cells", "Antibiotics and vaccines made with the help of specific cells"] },
          { cells: ["Using bio-molecules like DNA and proteins", "Bio-molecules used in human welfare"] },
          { cells: ["Gene manipulation", "Human growth hormone made by genetically modified bacteria"] },
          { cells: ["Non-genetic technique (cell or tissue)", "Tissue culture, production of hybrid seeds"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give the book's definition of biotechnology and name two branches of science it includes.",
        steps: [
          "Definition: bringing about artificial genetic changes and hybridisation in organisms for human welfare.",
          "Branches: cytology, biochemistry, molecular biology, genetic engineering (any two).",
        ],
        answer: "Artificial genetic changes and hybridisation for human welfare; for example molecular biology and genetic engineering",
      },
      practiceSet: [
        { prompt: "In which year did the National Biotechnology Board become the Department of Biotechnology?", answer: "1986" },
        { prompt: "In which two fields has biotechnology made the most progress?", answer: "Agriculture and pharmacy" },
        { prompt: "Give one example of using the abilities of microbes.", answer: "Yoghurt from milk (or alcohol from molasses)" },
      ],
      pyqExampleId: "815e00aa-d9a4-4295-b984-c532f41ae1ac",
      traps: [
        {
          title: "A comparative note with one side only",
          body: "A note on usefulness and harmfulness needs both columns. For the harmful side, the book records the world-wide opposition to human cloning on various issues.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2cb-stemcells",
      name: "Stem cells, their uses and cloning",
      intuition:
        "A stem cell is like a blank tile that can still become any piece of the picture. Grow it with the right signal and it becomes nerve, bone or liver, which is why doctors hope to repair damaged organs with it.",
      definition:
        "- **Stem cells** are special cells that **give rise to all other types of cells** in the body. They are **undifferentiated** and can multiply themselves.\n" +
        "- **Embryonic stem cells:** cells of the embryo before differentiation, which starts from the **14th day** of conception. From them, **220 types** of cells of the human body form; this ability is **pleuripotency**. Collected on the **5th to 7th day** and given a biochemical stimulus, they turn into the desired cells, tissues and organs.\n" +
        "- **Adult stem cells:** from **red bone marrow, adipose connective tissue and blood**, and from **cord blood** just after birth.\n" +
        "- **Preservation:** samples from cord blood, red bone marrow or the blastocyst are kept in small sterile vials in **liquid nitrogen** at \\(-135\\,^{\\circ}\\text{C}\\) to \\(-190\\,^{\\circ}\\text{C}\\).\n" +
        "- **Uses:** (1) regenerative therapy: **cell therapy** replaces dead cells in diabetes, myocardial infarction, Alzheimer's and Parkinson's disease; and producing **blood cells** in anaemia, thalassemia, leukemia. (2) **Organ transplantation:** kidney and liver produced with stem cells and transplanted.\n" +
        "- **Cloning** is the production of a **replica of any cell, organ or entire organism**. Stem cell research is the revolutionary event after cloning.",
      table: {
        columns: ["Kind", "How it is done", "Result"],
        rows: [
          { cells: ["Reproductive cloning", "Nucleus of a somatic cell fused with an enucleated ovum; no sperm needed", "A new organism"] },
          {
            cells: ["Dolly the sheep", "Udder cell nucleus of a Finn Dorset sheep put into the enucleated ovum of a Scottish sheep", "Born in Scotland on 5 July 1996, with the characters of the Finn Dorset nucleus"],
            noteAmber: "Board 2026 asked: who am I? The first clone sheep born in Scotland.",
            pyqExampleId: "a6746d83-8ba7-4fe9-8f50-c647439ab03e",
          },
          { cells: ["Therapeutic cloning", "Somatic cell nucleus united with an enucleated egg cell in the laboratory", "Stem cells used to treat diseases"] },
          { cells: ["Gene cloning", "Millions of copies of the same gene", "Used for gene therapy and other purposes"] },
        ],
      },
      selfCheckExample: {
        prompt: "How do embryonic stem cells differ from adult stem cells?",
        steps: [
          "Embryonic stem cells are cells of the embryo before differentiation begins on the 14th day.",
          "Adult stem cells come from red bone marrow, adipose connective tissue and blood of an adult.",
        ],
        answer: "They differ in source: the early embryo against the adult body (bone marrow, fat tissue, blood)",
      },
      practiceSet: [
        { prompt: "At what temperature are stem cell samples kept in liquid nitrogen?", answer: "\\(-135\\,^{\\circ}\\text{C}\\) to \\(-190\\,^{\\circ}\\text{C}\\)" },
        { prompt: "What is pleuripotency?", answer: "The ability of embryonic stem cells to form all types of human cells (220 types)" },
        { prompt: "From which day of conception does cell differentiation start?", answer: "The 14th day" },
        { prompt: "Why is no sperm needed in reproductive cloning?", answer: "A clone is made by fusing the nucleus of a somatic cell with an enucleated ovum, so no fertilisation is needed" },
      ],
      pyqExampleId: "237e886a-a21c-450d-9f84-b4a8272d9d37",
      traps: [
        {
          title: "Uses without the disease",
          body: "Each use of stem cells earns its mark with an example: cell therapy for diabetes or Parkinson's disease, blood cells for thalassemia or leukemia, organ transplantation for kidney or liver failure.",
        },
        {
          title: "Dolly looked like the Scottish sheep",
          body: "Dolly showed the characters of the nucleus she got, from the Finn Dorset sheep; no character of the Scottish sheep that carried her was visible.",
        },
        {
          title: "Cloning defined as copying a gene only",
          body: "Cloning is the production of a replica of any cell, organ or entire organism. Give an example such as Dolly when asked to explain the term.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2cb-applications",
      name: "Commercial applications of biotechnology",
      intuition:
        "Biotechnology leaves the laboratory in six directions: into the field, the cattle shed, the hospital, the factory, the river and the kitchen. Learn one example for each and any uses question is easy.",
      definition:
        "- **Crop biotechnology:** hybrid seeds, genetically modified crops, herbicide tolerant plants, **biofertilizers** (bacteria **Rhizobium, Azotobacter, Nostoc, Anabaena** and the plant **Azolla**, which improve nitrogen fixation and phosphate solubilisation) and **tissue culture**.\n" +
        "- **Animal husbandry:** **artificial insemination** and **embryo transfer** improve the quantity and quality of milk, meat and wool.\n" +
        "- **Human health:** diagnosis of diabetes and heart disease before symptoms, of AIDS and dengue in minutes; **insulin** made by bacteria carrying the human insulin gene; vaccines; interferon; **gene therapy** (PKU treated by somatic cell gene therapy).\n" +
        "- **Vaccine:** the antigen containing material given for permanent or temporary immunity against a pathogen. Killed pathogens sometimes gave the disease, so antigens made in the laboratory from the pathogen's gene are now injected: safer, more thermo-stable (polio, hepatitis). **Edible vaccine:** raw transgenic potatoes against cholera and E. coli disease.\n" +
        "- **DNA fingerprinting:** each person's DNA sequence is unique, so DNA identifies a person; used in **forensic science** and to find the father of a child (Center for DNA Fingerprinting and Diagnostics, Hyderabad).",
      table: {
        columns: ["Field", "Example from the book"],
        rows: [
          { cells: ["Industrial (white) biotechnology", "Alcohol from sugar molasses using transgenic yeast"] },
          { cells: ["Food biotechnology", "Bread, cheese, wine, beer, yoghurt, vinegar made with microorganisms"] },
          { cells: ["Sewage and solid waste", "Microbes oxidise sewage before it reaches rivers, and make compost from organic waste"] },
          { cells: ["Oil spills", "Oil-digesting, fast multiplying bacteria, first suggested by Dr. Anand Mohan Chakravarti"] },
          { cells: ["Bioremediation", "Pseudomonas cleans oil pollutants; Pteris vitata absorbs arsenic; sunflower absorbs uranium and arsenic"] },
          {
            cells: ["Medicines", "Insulin for diabetes, interferon for viral infection, erythropoietin for anaemia"],
            noteAmber: "Board 2023 and 2026 asked these as correlations.",
            pyqExampleId: "9d2b166c-db42-4df5-854e-41ede7a19fc0",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why are vaccines made by biotechnology safer than the old vaccines?",
        steps: [
          "Old vaccines used completely or partially killed pathogens, and some persons caught the disease.",
          "Now the antigen is made in the laboratory from a gene of the pathogen and only that protein is injected.",
        ],
        answer: "Only the antigen protein is injected, not the pathogen, so the disease cannot be caught",
      },
      practiceSet: [
        { prompt: "Name the two main methods used in animal husbandry.", answer: "Artificial insemination and embryo transfer" },
        { prompt: "Name a plant used as a biofertilizer.", answer: "Azolla" },
        { prompt: "Where is DNA fingerprinting mainly useful?", answer: "In forensic science (identifying criminals; also the father of a child)" },
        { prompt: "Which disease of cattle is prevented by the transgenic tobacco developed by the Indian Institute of Science?", answer: "Rinderpest, a viral disease" },
      ],
      pyqExampleId: "fbf3da9a-af42-4a02-9d9c-b836fc2d7477",
      traps: [
        {
          title: "Interferon for cancer",
          body: "In the book's list, interleukin is used against cancer and interferon against viral infection. Do not swap them in a correlation.",
        },
        {
          title: "A commercial use without its field",
          body: "Write the field and an example together: crop biotechnology with Bt cotton, human health with insulin, animal husbandry with embryo transfer.",
        },
        {
          title: "Tissue culture diagram left half filled",
          body: "Board 2023 gave the tissue culture cycle (the book's diagram 8.1) to complete. Revise the stages from the Class 9 tissue culture lesson, since every blank box carries a mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2cb-agriculture",
      name: "Important stages in the development of agriculture",
      intuition:
        "India once feared hunger. Better seeds gave more grain, cooperatives gave more milk, and fish farms gave more fish. Each jump got a colour: green, white and blue.",
      definition:
        "- **Green revolution:** methods for **maximum yield from minimum land**: improved dwarf varieties of wheat and rice, proper use of fertilizers and pesticides, and water management. Contributors: **Dr. Norman Borlaug (USA)** and **Dr. M. S. Swaminathan (India)**.\n" +
        "- **White revolution:** **Dr. Verghese Kurien** made dairy a mainstream business through the cooperative movement of **Anand, Gujarat**.\n" +
        "- **Blue revolution:** **production of various useful aquatic organisms with the help of water**. The **Nil-Kranti Mission-2016 (NKM-16)** encourages **pisciculture** with 50% to 100% subsidies; rohu, catla, shrimps and lobsters are cultured.\n" +
        "- **Apiculture:** artificial bee boxes give honey without destroying the hive or killing bees.\n" +
        "- **Organic farming:** a complete ban on chemical fertilizers and pesticides, and use of local sturdy varieties, to keep the natural balance.\n" +
        "- **Pesticides** are a type of poison; they enter the food web and undergo **bio-magnification**. DDT, malathion and chloropyriphos have proved dangerous.\n" +
        "- **Medicinal plants:** India's ayurveda cures with natural sources; Adulsa leaves carry vasicine, used for cough. Forests shrank, so medicinal plants are now cultivated.\n" +
        "- **Fruit processing:** fruits are perishable, so cold storage, drying, salting, air tight packing, murabba and evaporating make them last all year (jams, jellies, juices).",
      table: {
        columns: ["Revolution", "Field", "Key person or programme"],
        rows: [
          {
            cells: ["Green revolution", "Food grain (crop) production", "Dr. Norman Borlaug, Dr. M. S. Swaminathan"],
            noteAmber: "Board 2019: White revolution : dairy production :: Green revolution : agricultural production.",
            pyqExampleId: "8244cd42-2f1c-4589-9ad9-895ce5547e5f",
          },
          { cells: ["White revolution", "Milk and dairy", "Dr. Verghese Kurien, Anand (Gujarat)"] },
          {
            cells: ["Blue revolution", "Fish and other aquatic organisms (pisciculture)", "Nil-Kranti Mission-2016 (NKM-16)"],
            noteAmber: "Board 2024 asked the blue revolution as a correlation and as a true or false item.",
            pyqExampleId: "d875df93-469d-4fff-b175-9f09d5599767",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why are farmers opting for organic farming?",
        steps: [
          "Chemical fertilizers and pesticides reached the human body through food and water, with harmful effects.",
          "Soil fertility fell and pest infestation became serious.",
          "Organic farming bans these chemicals and uses local sturdy varieties, keeping the natural balance.",
        ],
        answer: "To avoid the harm of chemical fertilizers and pesticides and keep the natural balance",
      },
      practiceSet: [
        { prompt: "Who made the cooperative dairy movement of Anand a success?", answer: "Dr. Verghese Kurien" },
        { prompt: "Name the active ingredient of Adulsa and its use.", answer: "Vasicine, present in the leaves; used for cough" },
        { prompt: "Name two pesticides the book calls dangerous.", answer: "Any two: DDT, malathion, chloropyriphos" },
        { prompt: "Give two methods of fruit processing.", answer: "Any two: cold storage, drying, salting, air tight packing, murabba, evaporating" },
      ],
      pyqExampleId: "8a49bbbf-0818-40f1-bc12-529785e75a93",
      traps: [
        {
          title: "Blue revolution as the sea alone",
          body: "Blue revolution is the production of useful aquatic organisms with the help of water: marine and fresh water fishery, and aquatic plants too.",
        },
        {
          title: "Precautions for pesticides without the reason",
          body: "Say why care is needed: a pesticide is a poison that enters the food web and builds up by bio-magnification.",
        },
      ],
    },
  ],
};
