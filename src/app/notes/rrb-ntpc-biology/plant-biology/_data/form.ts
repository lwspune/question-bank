import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_BPB_FORM_NOTE: SubtopicNote = {
  subtopicName: "Plant Form and Tissues",
  title: "Plant Form, Tissues and Fruits",
  oneLineDefinition:
    "How monocots and dicots differ, stems and leaves that change shape to do another job, the simple and complex tissues of a plant, the part of a fruit we eat, and the milky latex some plants make.",
  whyItMatters:
    "Seven questions in the bank: three on a plant's form (a monocot's leaf and root, a flattened stem, a leaf-like petiole), two on tissues, one on the edible part of a fruit and one on latex. Each names a plant or a part and asks what it is, so the example plants carry the marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbbpbfo-modified",
      name: "Monocots, dicots and modified stems and leaves",
      intuition:
        "Two quick looks sort most flowering plants: the veins of a leaf and the shape of the root. Then come the disguises. A stem can flatten and turn green to work as a leaf, and a leaf stalk can do the same. To name the disguise, ask which organ it really is.",
      definition:
        "Monocot or dicot:\n" +
        "- **Monocots** (one cotyledon in the seed): **parallel venation** and a **fibrous root** system. Grasses such as **bamboo**, wheat, rice and maize, and also onion and banana.\n" +
        "- **Dicots** (two cotyledons): **reticulate** (net) venation and a **tap root**. Mango, pea, gram, mustard, sunflower.\n\n" +
        "A stem in disguise:\n" +
        "- **Phylloclade or cladode**: a **flattened green stem** that does the leaf's job of photosynthesis, as in **Opuntia** and **Ruscus**. The true leaves are spines or scales.\n" +
        "- **Stem thorn**: a hard, pointed branch for defence (Citrus, Bougainvillea). **Stem tendril**: a coiling thread for climbing (cucumber, pumpkin, grapevine).\n" +
        "- **Underground stems** store food: **rhizome** (ginger, turmeric), **tuber** (potato), **corm** (Colocasia), **bulb** (onion). Spreading stems such as the **runners** of grass and strawberry start new plants.\n\n" +
        "A leaf in disguise:\n" +
        "- **Phyllode**: a **flattened green petiole** (leaf stalk) that works as the leaf blade, as in **Australian Acacia**.\n" +
        "- **Leaf tendril** (pea) for climbing, **leaf spine** (cactus) for defence, **fleshy scale leaves** (onion, garlic) for storage, and the **pitcher** of the pitcher plant for catching insects.\n\n" +
        "**Speed move**: decide the organ first. A green flat **stem** is a cladode; a green flat **petiole** is a phyllode. That one choice removes most options.",
      table: {
        columns: ["Name", "Organ it comes from", "Job", "Example"],
        rows: [
          { cells: ["Cladode (phylloclade)", "Stem", "Photosynthesis in place of leaves", "Opuntia, Ruscus"] },
          { cells: ["Phyllode", "Petiole of a leaf", "Photosynthesis in place of the blade", "Australian Acacia"], pyqExampleId: "0897676b-7960-4036-9255-d0a0f5060e22" },
          { cells: ["Stem thorn", "Stem (axillary bud)", "Defence", "Citrus, Bougainvillea"] },
          { cells: ["Leaf spine", "Leaf", "Defence, less water loss", "Cactus"] },
          { cells: ["Rhizome", "Underground stem", "Food storage", "Ginger, turmeric"] },
          { cells: ["Fibrous root with parallel venation", "Root and leaf of a monocot", "Marks the plant as a monocot", "Bamboo, wheat, maize"], pyqExampleId: "29b7649a-4b21-4ddc-9362-4e3722acd8dc" },
        ],
      },
      pyqExampleId: "b0aec047-87c5-4cec-ba50-6a6d5a4eca93",
      selfCheckExample: {
        prompt: "A seedling has two seed leaves and a single thick main root going straight down. What venation will its leaves most likely show?",
        steps: [
          "Two seed leaves (cotyledons) and a tap root mark the plant as a dicot.",
          "Dicots have net-like, reticulate venation.",
        ],
        answer: "Reticulate venation, because it is a dicot.",
      },
      practiceSet: [
        { prompt: "What kind of root system does a wheat plant have?", answer: "A fibrous root system" },
        { prompt: "What is the underground food-storing stem of ginger called?", answer: "A rhizome" },
        { prompt: "Into what is the leaf of a cactus modified?", answer: "A spine" },
        { prompt: "Which part of the leaf flattens and turns green to form a phyllode?", answer: "The petiole (leaf stalk)" },
        { prompt: "What type of venation do the leaves of a mango tree have?", answer: "Reticulate venation" },
      ],
      traps: [
        {
          title: "A phyllode is a leaf stalk, a cladode is a stem",
          body: "Both are flat and green and both photosynthesise. A **phyllode** is a modified **petiole** (Acacia); a **cladode** is a modified **stem** (Opuntia, Ruscus).",
        },
        {
          title: "A potato is a stem, not a root",
          body: "The potato is a **stem tuber**: its eyes are buds. A carrot or radish is a swollen **root**. Ginger too is a stem (a rhizome).",
        },
        {
          title: "Bamboo is a monocot even though it grows tall and woody",
          body: "Bamboo is a **grass**, so it has **parallel venation** and **fibrous roots**. Height and woodiness do not make a plant a dicot.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbbpbfo-tissues",
      name: "Simple and complex plant tissues",
      intuition:
        "A tissue is a team of cells doing one job. Some teams have only one kind of cell, which makes them simple tissues. The plant's pipes need several kinds of cell working together, so xylem and phloem are complex tissues.",
      definition:
        "- **Meristematic tissue**: cells that keep dividing, at the tips of roots and shoots (apical) and around the stem (lateral). They grow the plant.\n" +
        "- **Simple permanent tissues** have one kind of cell each: parenchyma, collenchyma and sclerenchyma.\n" +
        "- **Parenchyma**: thin-walled living cells that store food. With chloroplasts it is chlorenchyma; with big air spaces in water plants it is aerenchyma.\n" +
        "- **Collenchyma**: living cells thickened at the corners. Gives **flexibility** to leaf stalks and young stems.\n" +
        "- **Sclerenchyma**: dead cells with walls hardened by **lignin**. Gives **strength**: the husk of a coconut and the fibres of jute.\n" +
        "- **Complex permanent tissues** have several kinds of cell: xylem and phloem.\n" +
        "- **Xylem**: tracheids, vessels, xylem parenchyma and xylem fibres. Carries **water and minerals up** from the roots to the leaves.\n" +
        "- **Phloem**: sieve tubes, companion cells, phloem parenchyma and phloem fibres. Carries **food** made in the leaves to the rest of the plant, up and down.\n" +
        "- **Speed move**: in a \"which is NOT simple\" question, the odd one out is xylem or phloem; the three names ending in -enchyma are simple.",
      table: {
        columns: ["Tissue", "Simple or complex", "Main job"],
        rows: [
          { cells: ["Parenchyma", "Simple", "Storage; photosynthesis as chlorenchyma"] },
          { cells: ["Collenchyma", "Simple", "Flexible support"] },
          { cells: ["Sclerenchyma", "Simple", "Hard support (coconut husk, jute fibre)"] },
          { cells: ["Xylem", "Complex", "Water and minerals from roots to leaves"], pyqExampleId: "bdb07c21-9a92-4108-b8a2-69f18882eb9e" },
          { cells: ["Phloem", "Complex", "Food from leaves to other parts"] },
        ],
      },
      pyqExampleId: "66ba3a3f-dade-4f79-8aeb-9aa4bd46e8a0",
      selfCheckExample: {
        prompt: "Sugar made in a leaf has to reach a potato growing under the ground. Which tissue carries it, and is that tissue simple or complex?",
        steps: [
          "Food made in the leaves moves through the phloem.",
          "Phloem is built of sieve tubes, companion cells, phloem parenchyma and fibres, so it is a complex tissue.",
        ],
        answer: "Phloem, a complex tissue.",
      },
      practiceSet: [
        { prompt: "Which plant tissue has dead cells with walls hardened by lignin?", answer: "Sclerenchyma" },
        { prompt: "Which tissue carries food from the leaves to the rest of the plant?", answer: "Phloem" },
        { prompt: "What is parenchyma that contains chloroplasts called?", answer: "Chlorenchyma" },
        { prompt: "Which simple tissue, thickened at the cell corners, makes leaf stalks flexible?", answer: "Collenchyma" },
        { prompt: "Name the four kinds of cell that make up xylem.", answer: "Tracheids, vessels, xylem parenchyma and xylem fibres" },
      ],
      traps: [
        {
          title: "Xylem carries water, phloem carries food",
          body: "Water and minerals rise through the **xylem**. Food made in the leaves moves through the **phloem**. Options swap the two often.",
        },
        {
          title: "Cortex and epidermis are not conducting tissues",
          body: "The **epidermis** is the outer skin and the **cortex** a packing layer under it. Neither carries water up the plant: that is the **xylem**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbbpbfo-fruits",
      name: "The edible part of a fruit, and latex",
      intuition:
        "The part of a fruit we eat is not always the same part. In a mango it is the fleshy middle wall, in a coconut it is the food store of the seed, and in a pomegranate it is the juicy coat of each seed. Plants also make fluids for defence, and the milky one is latex.",
      definition:
        "Edible parts:\n" +
        "- A fruit's wall is the **pericarp**: outer skin (epicarp), middle (mesocarp) and inner (endocarp). The seed has a **seed coat** (testa) round it.\n" +
        "- **Pomegranate**: the juicy, fleshy **seed coat** round each seed. The leathery rind is the pericarp, and it is not eaten.\n" +
        "- **Mango**: the fleshy **mesocarp**. **Coconut**: the **endosperm** (the white kernel and the water). **Apple**: the fleshy **thalamus**. **Litchi**: the **aril**, a fleshy growth round the seed.\n\n" +
        "Plant fluids:\n" +
        "- **Latex** is a **milky, sticky fluid** made in special cells or tubes. It seals wounds and puts off insects and grazing animals. Rubber, papaya, Calotropis (aak), the banyan and Euphorbia make it. **Natural rubber** is made from the latex of the rubber tree.\n" +
        "- **Cell sap** is the watery fluid inside the vacuole of every plant cell: it is not milky and not a defence.\n" +
        "- **Resin** is a sticky, usually clear secretion of pines and other conifers, not milky.",
      table: {
        columns: ["Fruit or plant", "Part eaten or fluid made"],
        rows: [
          { cells: ["Mango", "Mesocarp"] },
          { cells: ["Coconut", "Endosperm"] },
          { cells: ["Apple", "Thalamus"] },
          { cells: ["Litchi", "Aril"] },
          { cells: ["Rubber tree, papaya, Calotropis", "Latex, a milky defensive fluid"], pyqExampleId: "27ac60ea-6ddf-4dba-99e5-86cd340f3fb1" },
          { cells: ["Pine", "Resin, not milky"] },
        ],
      },
      pyqExampleId: "589db9ee-a166-46e9-83e1-101876c0bb28",
      selfCheckExample: {
        prompt: "When a coconut is cracked open, the white kernel and the sweet water inside are eaten. Which part of the seed are they?",
        steps: [
          "A coconut seed stores its food in the endosperm.",
          "The water is the endosperm while it is still liquid, and the white kernel is the endosperm once it has set solid.",
        ],
        answer: "Both are the endosperm.",
      },
      practiceSet: [
        { prompt: "Which part of a mango is eaten?", answer: "The mesocarp" },
        { prompt: "Which part of an apple is eaten?", answer: "The thalamus" },
        { prompt: "What is the milky, sticky fluid that papaya and Calotropis give out when cut?", answer: "Latex" },
        { prompt: "What is the fleshy edible part of a litchi called?", answer: "The aril" },
        { prompt: "What is the watery fluid inside the vacuole of a plant cell called?", answer: "Cell sap" },
      ],
      traps: [
        {
          title: "In a pomegranate we eat the seed coat, not the pericarp",
          body: "The juicy red grains are the fleshy **seed coat** of each seed. The **pericarp** is the leathery rind outside, which is thrown away.",
        },
        {
          title: "Latex is not cell sap",
          body: "**Cell sap** fills every plant vacuole and is watery. **Latex** is milky and sticky and is made only by some plants, for defence.",
        },
      ],
    },
  ],
};
