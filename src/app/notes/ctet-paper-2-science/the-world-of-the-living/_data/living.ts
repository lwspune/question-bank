import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SC_WL_LIVING_NOTE: SubtopicNote = {
  subtopicName: "The World of the Living",
  title: "Cells, reproduction, hormones, life processes and microbes",
  oneLineDefinition:
    "The World of the Living is the biology of Classes 6 to 8: what every cell has, how plants and animals reproduce, what each hormone does, how living things feed, breathe and move blood, and which microorganisms help or harm us.",
  whyItMatters:
    "47 questions, all from Paper II, from all eight sittings: six from August 2023, twenty-three from the five 2024 sittings and eighteen from the three 2026 sittings. The papers ask which parts every cell has, which plants have bisexual flowers and how pollination works, the modes of asexual reproduction, zygote, embryo and foetus, which gland makes which hormone and what its lack causes, the order of the nitrogen cycle, what each part of the gut does, how animals breathe, the path of blood through the heart, and which microbe causes which disease.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2swlli-cells",
      name: "The cell and its parts",
      intuition:
        "Every cell has a boundary, the cell membrane. The other parts depend on the kind of cell: plants add a wall and plastids, and bacteria do without a proper nucleus.",
      definition:
        "- The **cell** is the basic unit of life. Most cells are tiny, but not all: the **egg of a hen or an ostrich** is a single cell seen with the naked eye.\n" +
        "- **Every cell** has a **cell membrane**, which encloses the cytoplasm and lets only some substances pass: it is **selectively permeable**.\n" +
        "- **Plant cells** also have a **cell wall** outside the membrane, **plastids** (chloroplasts) and usually **one large vacuole**. **Animal cells** have **no cell wall** and small vacuoles, if any.\n" +
        "- **Eukaryotic** cells have a **well organised nucleus** with a **nuclear membrane**. Eukaryotes may be **unicellular** (Amoeba) or **multicellular** (plants and animals).\n" +
        "- **Prokaryotic** cells, such as **bacteria** and **blue-green algae**, have **no nuclear membrane**: their nuclear material lies in the cytoplasm.\n" +
        "- Besides the **nucleus**, **mitochondria** and **plastids** carry **their own DNA**. A vacuole holds cell sap and has no DNA.\n" +
        "- **Osmosis** is the movement of water through a selectively permeable membrane. A dried raisin kept in plain water swells because water enters its cells by osmosis.",
      table: {
        columns: ["Part", "Plant cell", "Animal cell", "Bacterial cell"],
        rows: [
          {
            cells: ["Cell membrane", "Present", "Present", "Present"],
            pyqExampleId: "b125ac51-a94e-42ed-ad7a-c361247293af",
            noteAmber: "Paper II, August 2023: the cell membrane is the one part ALL cells have.",
          },
          { cells: ["Cell wall", "Present", "Absent", "Present"] },
          { cells: ["Nuclear membrane", "Present", "Present", "Absent"] },
          { cells: ["Plastids", "Present", "Absent", "Absent"] },
          {
            cells: ["Where DNA is found", "Nucleus, mitochondria, plastids", "Nucleus, mitochondria", "Free in the cytoplasm"],
            pyqExampleId: "f6d24032-bca5-4533-b457-8cc058e24deb",
            noteAmber: "Paper II, August 2023: plastids, mitochondria and the nucleus carry DNA; a vacuole does not.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Under a microscope a student sees cells with a thick outer wall and green bodies inside. A second slide shows cells with no wall and no green bodies, each with a clear nucleus. Which slide is from a leaf and which from the inside of a cheek?",
        steps: [
          "A cell wall and green plastids (chloroplasts) are found only in plant cells: the first slide is from a leaf.",
          "No wall and no plastids, but a nucleus with a membrane: an animal cell, so the second slide is from the cheek.",
        ],
        answer: "The first slide is the leaf (plant cells), the second the cheek (animal cells)",
      },
      practiceSet: [
        { prompt: "Which part of a cell is present in plant, animal and bacterial cells alike?", answer: "The cell membrane" },
        { prompt: "Name a single cell that can be seen without a microscope.", answer: "The egg of a hen (or of an ostrich)" },
        { prompt: "Which two cell organelles, apart from the nucleus, carry their own DNA?", answer: "Mitochondria and plastids" },
        { prompt: "A peeled potato piece is kept in plain water and becomes firmer. By which process did water enter its cells?", answer: "Osmosis" },
      ],
      pyqExampleId: "ae5d2147-5c22-4991-9c8f-d69cb50a0045",
      traps: [
        {
          title: "Not every cell has a wall",
          body: "Animal cells have no cell wall. A statement that ALL cells have a cell wall, or a nucleus with a membrane, is false; only the cell membrane is common to all.",
        },
        {
          title: "Blue-green algae are prokaryotes",
          body: "The name says algae, but blue-green algae have no nuclear membrane. They are prokaryotes, like bacteria.",
        },
        {
          title: "Not all cells are microscopic",
          body: "Most cells are tiny, but a hen's egg is one cell. 'All cells are microscopic' is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2swlli-asexual",
      name: "Asexual reproduction in plants",
      intuition:
        "In asexual reproduction one parent makes new plants without seeds: a bud, a broken piece, a spore or a part of the body grows into a new plant.",
      definition:
        "- **Asexual reproduction** gives new plants **without seeds**, from a single parent.\n" +
        "- **Budding**: a small bud grows out of the parent and separates (**yeast**). Hydra, an animal, also reproduces by budding.\n" +
        "- **Fragmentation**: the body breaks into pieces and each piece grows into a new individual (**Spirogyra**, an alga).\n" +
        "- **Spore formation**: tiny light **spores** are carried by air and grow in a moist place. **Fungi** (bread mould), **moss** and **ferns** reproduce by spores.\n" +
        "- **Vegetative propagation**: a new plant grows from a **root, stem or leaf**. Rose and sugarcane grow from **stem cuttings**, potato from the **eye** (bud) on its stem, Bryophyllum from buds on its **leaf** margin.\n" +
        "- **Layering**: a branch is bent and buried in moist soil **while still attached** to the parent; roots form and it becomes a new plant (**jasmine**). In a **cutting** the piece is cut off first.\n" +
        "- **Pollination** is a step of **sexual** reproduction, never a mode of asexual reproduction.",
      table: {
        columns: ["Mode", "How it happens", "Example"],
        rows: [
          { cells: ["Budding", "A bud grows out and separates", "Yeast"] },
          { cells: ["Fragmentation", "The body breaks into pieces, each grows", "Spirogyra"] },
          { cells: ["Spore formation", "Light spores grow in a moist place", "Bread mould, moss, fern"] },
          {
            cells: ["Vegetative propagation", "A new plant from root, stem or leaf", "Rose (stem cutting), potato (eye)"],
            pyqExampleId: "49254033-8d6c-44f9-b8f1-7855c832c5cc",
            noteAmber: "Paper II, January 2024: rose by vegetative propagation, yeast by budding, ferns by spores, Spirogyra by fragmentation.",
          },
          {
            cells: ["Layering", "A branch buried in soil, still attached to the parent", "Jasmine"],
            pyqExampleId: "ef7c5bcb-1485-4965-8dd5-9c83ef1c781e",
            noteAmber: "Paper II, 14 December 2024: still attached to the parent means layering, not cutting.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A gardener cuts a piece of sugarcane stem with a few buds and plants it in moist soil. Her neighbour bends a low branch of a jasmine plant into the soil and covers part of it, without cutting it. Name the method each one used.",
        steps: [
          "The sugarcane piece was cut off and then planted: a stem cutting, a kind of vegetative propagation.",
          "The jasmine branch stays joined to the parent while it roots: layering.",
        ],
        answer: "Sugarcane: stem cutting; jasmine: layering",
      },
      practiceSet: [
        { prompt: "By which method does yeast reproduce?", answer: "Budding" },
        { prompt: "Spirogyra breaks into pieces and each piece grows into a new plant. What is this called?", answer: "Fragmentation" },
        { prompt: "From which part of a potato does a new plant grow?", answer: "The eye (bud) on the potato" },
        { prompt: "Is pollination a mode of asexual reproduction?", answer: "No. It is a step of sexual reproduction." },
      ],
      pyqExampleId: "d086baa9-0a14-4ed9-92fa-3c08df31b358",
      traps: [
        {
          title: "Layering keeps the branch attached",
          body: "If the branch is buried while still joined to the parent, it is layering. Cutting, grafting and budding are different methods.",
        },
        {
          title: "Pollination is not asexual",
          body: "In a matching list of asexual modes, 'pollination' is the extra option. It belongs to sexual reproduction in flowers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2swlli-flowers",
      name: "Flowers, pollination, fertilisation and seeds",
      intuition:
        "A flower is the plant's reproductive part. Pollen must reach the stigma, the male cell must fuse with the egg, and only then can a seed and later a seedling form.",
      definition:
        "- The **stamen** is the **male** part: its **anther** makes **pollen grains**. The **pistil** is the **female** part: **stigma, style and ovary**. The **ovary** holds **ovules**, and each ovule has an **egg** (the female gamete).\n" +
        "- **Petals** are coloured and **attract insects**; **sepals** protect the bud.\n" +
        "- A **bisexual** flower has both stamens and pistil (**mustard, rose, petunia**). A **unisexual** flower has only one of them (**corn, papaya, cucumber**).\n" +
        "- **Pollination** is the transfer of pollen from the anther to the stigma. **Self-pollination**: pollen lands on the stigma of the **same flower or another flower of the same plant**. **Cross-pollination**: pollen reaches a flower on a **different plant** of the same kind.\n" +
        "- So a **bisexual flower can be self-pollinated or cross-pollinated**.\n" +
        "- The order is: **pollination**, then **fertilisation** (the male gamete fuses with the egg to form a **zygote**), then the zygote develops into an **embryo** inside the seed. The ovary becomes the **fruit**, the ovule the **seed**. A **seedling** forms only when the seed **germinates**.\n" +
        "- **Seed dispersal** (by wind, water and animals) carries seeds away from the parent. It **prevents overcrowding**, saves the seedlings from competing for sunlight, water and minerals, and lets the plant reach **new habitats**. It does not make new varieties.",
      table: {
        columns: ["Term", "What it is", "Example"],
        rows: [
          {
            cells: ["Bisexual flower", "Has both stamens and pistil", "Mustard, rose, petunia"],
            pyqExampleId: "10ca41d3-eb91-4c80-874b-33c563c1a85a",
            noteAmber: "Paper II, August 2023: mustard, rose and petunia together; corn, papaya and cucumber are unisexual.",
          },
          { cells: ["Unisexual flower", "Has either stamens or pistil", "Corn, papaya, cucumber"] },
          {
            cells: ["Self-pollination", "Pollen to the stigma of the same flower or another flower of the same plant", "Possible in bisexual flowers and in unisexual flowers of one plant"],
            pyqExampleId: "47cc8507-90ff-4f15-bbc9-fe7a97a6d13f",
            noteAmber: "Paper II, July 2024: a bisexual flower can be self-pollinated and cross-pollinated.",
          },
          { cells: ["Cross-pollination", "Pollen to a flower on another plant of the same kind", "Carried by wind, water or insects"] },
          {
            cells: ["Seedling", "A young plant from a germinating seed", "Forms after pollination, fertilisation and embryo"],
            pyqExampleId: "055bf8de-8814-48e7-8c96-4d0cbd49c96c",
            noteAmber: "Paper II, 15 December 2024: the seedling comes last, after the embryo has formed.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Put these in the order they happen in a pea plant: the seed germinates; pollen reaches the stigma; the embryo develops in the seed; the male gamete fuses with the egg.",
        steps: [
          "Pollen must first reach the stigma: pollination.",
          "Then the male gamete fuses with the egg: fertilisation, giving a zygote.",
          "The zygote grows into the embryo inside the seed.",
          "Last, the seed germinates into a seedling.",
        ],
        answer: "Pollination, fertilisation, embryo, germination",
      },
      practiceSet: [
        { prompt: "Name the female reproductive part of a flower and its three parts.", answer: "The pistil: stigma, style and ovary" },
        { prompt: "Is the flower of papaya bisexual or unisexual?", answer: "Unisexual" },
        { prompt: "After fertilisation, what does the ovule become?", answer: "The seed" },
        { prompt: "Give two ways seed dispersal helps a plant.", answer: "It prevents overcrowding and lets the plant reach new habitats (seedlings also avoid competing for sunlight, water and minerals)." },
      ],
      pyqExampleId: "8511806b-edd9-4a07-a264-a1e86e06af37",
      traps: [
        {
          title: "Another flower on the same plant is still self",
          body: "Self-pollination includes pollen reaching another flower of the SAME plant. Read 'only' statements about bisexual and unisexual flowers against this definition before you mark them.",
        },
        {
          title: "The seedling comes last",
          body: "No seedling before the embryo, and no embryo before pollination and fertilisation. Statements that put the seedling or the embryo earlier are false.",
        },
        {
          title: "Anther, not stamen; ovary, not ovule",
          body: "Pollen is made in the anther (a part of the stamen); the egg is formed inside the ovules of the ovary; pollen lands on the stigma. Sepals do not attract insects, petals do.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2swlli-animalrep",
      name: "Reproduction in animals",
      intuition:
        "One sperm and one egg make one zygote. Everything after that is the zygote dividing and growing: a ball of cells, an embryo, then a foetus with all its body parts.",
      definition:
        "- In **sexual reproduction** a **sperm** (male gamete) fuses with an **egg** (female gamete): this is **fertilisation**, and it forms a **zygote**.\n" +
        "- **Internal fertilisation** takes place inside the female's body (humans, cows, dogs, **hens**, lizards, butterflies). **External fertilisation** takes place outside, usually in water (**frogs, fish, starfish**), and the animal lays a very large number of eggs.\n" +
        "- The zygote divides again and again into a **ball of cells**. This developing structure is the **embryo**, and it gets **embedded in the wall of the uterus**.\n" +
        "- The stage of the embryo in which **all the body parts can be identified** is the **foetus**. When it is fully developed, the baby is born.\n" +
        "- **Identical twins** come from **one zygote** that splits into two. **Fraternal twins** come from **two eggs fertilised by two sperms**: two zygotes, so they need not look alike and may differ in sex.\n" +
        "- Animals that give birth to young ones are **viviparous** (humans, cows); those that lay eggs are **oviparous** (hens, frogs).",
      table: {
        columns: ["Term", "What it is", "Example"],
        rows: [
          { cells: ["Zygote", "The cell formed when sperm and egg fuse", "The first cell of every baby"] },
          { cells: ["Embryo", "The ball of cells growing from the zygote", "Embedded in the wall of the uterus"] },
          {
            cells: ["Foetus", "The embryo once all body parts can be identified", "Grows in the uterus until birth"],
            pyqExampleId: "4c1adece-43ff-461b-b534-40348e5baf34",
            noteAmber: "Paper II, August 2023: zygote, embryo, uterus, foetus, in that order.",
          },
          { cells: ["Internal fertilisation", "Sperm and egg fuse inside the female", "Humans, hens, lizards, butterflies"] },
          {
            cells: ["External fertilisation", "Sperm and egg fuse outside, in water", "Frogs, fish, starfish"],
            pyqExampleId: "cbfa45c6-9ceb-4be2-b671-99c7e4e67381",
            noteAmber: "Paper II, January 2024: hens, lizards and butterflies all fertilise internally.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A frog lays hundreds of eggs in a pond, but a cow gives birth to a single calf. Where does fertilisation happen in each, and which one is viviparous?",
        steps: [
          "Frog eggs are fertilised in the water, outside the body: external fertilisation. That is why so many eggs are laid.",
          "In the cow the egg is fertilised inside her body: internal fertilisation.",
          "The cow gives birth to a young one, so the cow is viviparous; the frog lays eggs and is oviparous.",
        ],
        answer: "Frog: external; cow: internal, and the cow is viviparous",
      },
      practiceSet: [
        { prompt: "What is the cell formed by the fusion of a sperm and an egg called?", answer: "A zygote" },
        { prompt: "In which organ does the embryo get embedded in humans?", answer: "In the wall of the uterus" },
        { prompt: "What is the embryo called once all its body parts can be identified?", answer: "A foetus" },
        { prompt: "Does a hen show internal or external fertilisation?", answer: "Internal fertilisation" },
      ],
      pyqExampleId: "14d900f5-ae05-4ef7-a095-2438b7e4eab0",
      traps: [
        {
          title: "Embryo before foetus",
          body: "The order is zygote, embryo, foetus. The foetus is the later stage, when the body parts can be seen.",
        },
        {
          title: "Egg layers can fertilise internally",
          body: "A hen lays eggs, but her eggs are fertilised inside her body. Do not put hens, lizards or butterflies with external fertilisation.",
        },
        {
          title: "Count the zygotes for twins",
          body: "One zygote that splits: identical twins. Two zygotes from two eggs and two sperms: fraternal twins.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2swlli-hormones",
      name: "Endocrine glands and hormones",
      intuition:
        "Hormones are chemical messengers poured straight into the blood. The pituitary sits under the brain and gives orders to several other glands.",
      definition:
        "- **Endocrine glands** release **hormones** directly into the **bloodstream**; they have no ducts, so they are called **ductless glands**.\n" +
        "- The **pituitary** gland is attached to the brain. Its hormones order the **thyroid**, the **adrenals**, the **testes** and the **ovaries** to release their hormones. It also makes **growth hormone**; too little in childhood causes **dwarfism**.\n" +
        "- The **thyroid** makes **thyroxine**, which regulates carbohydrate, protein and fat metabolism. Making thyroxine needs **iodine** in the diet; its lack causes **goitre**. Thyroxine also controls **metamorphosis**, the change of a tadpole into a frog.\n" +
        "- The **pancreas** makes **insulin**, which controls blood sugar; too little causes **diabetes**.\n" +
        "- The **adrenal glands** make hormones that keep the right **salt balance** in the blood, and **adrenalin**, which helps the body cope with stress, anger or fear.\n" +
        "- At **puberty** the **testes** make **testosterone** and the **ovaries** enlarge and make **estrogen**. These sex hormones are controlled by the pituitary.",
      table: {
        columns: ["Gland", "Hormone", "What it does", "Remember"],
        rows: [
          {
            cells: ["Pituitary", "Growth hormone, and hormones that order other glands", "Normal growth; controls thyroid, adrenals, testes, ovaries", "Too little growth hormone in childhood: dwarfism"],
            pyqExampleId: "cff086f5-06b4-4460-b72a-1f564a56a22e",
            noteAmber: "Paper II, August 2023: thyroid and adrenals secrete when the pituitary orders them.",
          },
          {
            cells: ["Thyroid", "Thyroxine", "Metabolism; metamorphosis in frogs", "Needs iodine; its lack causes goitre"],
            pyqExampleId: "a0d4cf1b-8ca7-4a1e-8e16-6468172cff87",
            noteAmber: "Paper II, 14 December 2024: thyroxine, thyroid and iodine go together.",
          },
          { cells: ["Pancreas", "Insulin", "Controls blood sugar", "Too little insulin: diabetes"] },
          {
            cells: ["Adrenals", "Adrenalin and other hormones", "Salt balance; coping with stress", "Too little: salt imbalance in the blood"],
            pyqExampleId: "15064557-7dbc-4fbc-9b7f-8501e3c4d276",
            noteAmber: "Paper II, 8 February 2026: adrenal hormone with salt imbalance, growth hormone with dwarfism.",
          },
          {
            cells: ["Ovaries and testes", "Estrogen and testosterone", "Changes at puberty", "Made from puberty, under the pituitary's control"],
            pyqExampleId: "a6cef455-eb69-468f-8d12-01d94245c09d",
            noteAmber: "Paper II, 7 February 2026: ovaries enlarge and make estrogen; the pituitary controls both sex hormones.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a village where the water and food lack iodine, many people have a swelling in the neck. Which gland is affected, which hormone is short, and what is the simple remedy?",
        steps: [
          "The thyroid needs iodine to make thyroxine.",
          "Too little thyroxine makes the thyroid swell: goitre.",
          "Adding iodine to the diet, as in iodised salt, prevents it.",
        ],
        answer: "Thyroid; thyroxine; iodised salt",
      },
      practiceSet: [
        { prompt: "Why are endocrine glands called ductless glands?", answer: "They release their hormones straight into the blood, without ducts." },
        { prompt: "Which hormone controls blood sugar, and which gland makes it?", answer: "Insulin, made by the pancreas" },
        { prompt: "Which hormone controls the change of a tadpole into a frog?", answer: "Thyroxine" },
        { prompt: "Which gland controls the release of testosterone and estrogen?", answer: "The pituitary" },
      ],
      pyqExampleId: "e36baa13-a311-4d3b-acc9-e69c91d00e7f",
      traps: [
        {
          title: "No ducts",
          body: "Endocrine glands secrete into the blood, not through ducts. 'Endocrine glands secrete hormones through ducts' is the false statement.",
        },
        {
          title: "Adrenalin is from the adrenals",
          body: "The pituitary does not make adrenalin. Match each hormone to its own gland: adrenalin, adrenals; thyroxine, thyroid; insulin, pancreas.",
        },
        {
          title: "The pituitary gives the orders",
          body: "The pituitary orders the thyroid and the adrenals, not the other way round, and the thyroid does not control the pancreas or the sex glands.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2swlli-plantfood",
      name: "Plant nutrients and the nitrogen cycle",
      intuition:
        "Plants take minerals from the soil, some in large amounts and some in tiny traces. Nitrogen from the air reaches them only after bacteria or blue-green algae fix it into the soil.",
      definition:
        "- **Macronutrients** are needed in **large amounts**: nitrogen, phosphorus, potassium, calcium, magnesium and sulphur.\n" +
        "- **Micronutrients** are needed in **small amounts**: iron, manganese, zinc, copper, boron, molybdenum and chlorine. Aluminium is not a plant nutrient.\n" +
        "- Plants and animals **cannot use nitrogen gas** from the air directly. The **nitrogen cycle** runs in this order:\n" +
        "- **Fixation**: certain **bacteria** (such as **Rhizobium** in the root nodules of pulses) and **blue-green algae** turn atmospheric nitrogen into nitrogen compounds in the soil. Lightning also fixes some nitrogen.\n" +
        "- **Uptake**: plants take these compounds in through their **roots**.\n" +
        "- **Use**: plants make **proteins** and other compounds; animals get them by eating plants.\n" +
        "- **Return**: when plants and animals die, **bacteria and fungi** in the soil turn their **nitrogenous wastes** back into compounds plants can use. Some other bacteria release nitrogen gas to the air, so the air's share of nitrogen stays nearly constant.",
      table: {
        columns: ["Nutrient", "Needed in", "Examples"],
        rows: [
          { cells: ["Macronutrients", "Large amounts", "Nitrogen, phosphorus, potassium, calcium, magnesium, sulphur"] },
          {
            cells: ["Micronutrients", "Small amounts", "Iron, manganese, zinc, copper, boron, molybdenum, chlorine"],
            pyqExampleId: "07293ed2-6f2b-42d0-87d0-1d0a6a65ae76",
            noteAmber: "Paper II, January 2024: zinc, iron and manganese is the set with no macronutrient in it.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A farmer grows gram (a pulse) one season and wheat the next. Why does the wheat need less nitrogen fertiliser after the gram crop?",
        steps: [
          "Gram is a leguminous plant; Rhizobium bacteria in its root nodules fix nitrogen from the air.",
          "The fixed nitrogen compounds stay in the soil, so the next crop finds more nitrogen there.",
        ],
        answer: "Rhizobium in the gram roots fixed nitrogen into the soil",
      },
      practiceSet: [
        { prompt: "Is potassium a macronutrient or a micronutrient?", answer: "A macronutrient" },
        { prompt: "Name the bacterium that lives in the root nodules of leguminous plants.", answer: "Rhizobium" },
        { prompt: "Which living things in the soil turn the wastes of dead plants and animals back into nitrogen compounds?", answer: "Bacteria and fungi" },
        { prompt: "Can plants take nitrogen gas from the air directly?", answer: "No. It must first be fixed into compounds." },
      ],
      pyqExampleId: "ebb2b2f3-a338-45af-9adf-ddb4ab0b324c",
      traps: [
        {
          title: "Fixation first, decay last",
          body: "The cycle starts with bacteria and blue-green algae fixing nitrogen, then uptake by roots, then proteins. Decomposers working on dead bodies come at the end.",
        },
        {
          title: "One macronutrient spoils the set",
          body: "In a 'set of micronutrients', a single macronutrient such as potassium, calcium or sulphur makes the option wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2swlli-digestion",
      name: "Nutrition in animals and human digestion",
      intuition:
        "Food is broken down in the mouth, the stomach and the small intestine. The tubes on either side of them mostly carry, absorb water or store.",
      definition:
        "- **Digestion** is the breaking of food into simpler substances. In humans it happens in the **buccal cavity** (saliva breaks starch into sugar), the **stomach** and the **small intestine**.\n" +
        "- The **oesophagus** only carries food to the stomach. The **large intestine** absorbs **water and some salts**. The **rectum** stores the waste until it is passed out.\n" +
        "- The **liver** makes **bile**. The food coming from the stomach is **acidic**; bile makes it **alkaline** and helps in the **digestion of fats**.\n" +
        "- Digestion of carbohydrates, proteins and fats is **completed in the small intestine**. Its wall has many finger-like **villi**, which give a large surface for **absorbing** digested food.\n" +
        "- **Ruminants** (cow, buffalo) **swallow grass quickly** and **store** it in the **rumen**, part of the stomach. There it is **partly digested** into **cud**, which comes back to the mouth in small lumps to be **chewed**.\n" +
        "- Animals take food in different ways: housefly **sponging**, humming bird **sucking** nectar, cockroach **biting and chewing**, human infants **suckling** milk.",
      table: {
        columns: ["Part", "What happens there"],
        rows: [
          { cells: ["Buccal cavity", "Teeth chew; saliva breaks starch into sugar"] },
          { cells: ["Oesophagus", "Carries food to the stomach; no digestion"] },
          { cells: ["Stomach", "Acid and digestive juices act on proteins"] },
          {
            cells: ["Liver (bile)", "Makes acidic food alkaline; helps digest fats"],
            pyqExampleId: "cfddadf8-fabd-44cb-b679-33514187db39",
            noteAmber: "Paper II, 14 December 2024: both jobs of bile are true.",
          },
          { cells: ["Small intestine", "Digestion completed; villi absorb digested food"] },
          {
            cells: ["Large intestine and rectum", "Water and salts absorbed; waste stored"],
            pyqExampleId: "0bc8be3a-0929-4d3d-914b-7069601697ba",
            noteAmber: "Paper II, 7 February 2026: oesophagus, large intestine and rectum do not break food down.",
          },
          {
            cells: ["Mouthparts of animals", "Sponging (housefly), sucking (humming bird), chewing (cockroach), suckling (infants)"],
            pyqExampleId: "19d78edf-b2a0-408a-9953-e21e37b30802",
            noteAmber: "Paper II, 8 February 2026: housefly sponges, humming bird sucks.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A child chews a piece of plain boiled rice for a long time and it starts to taste sweet. Where did digestion start, and what caused it?",
        steps: [
          "Rice is mostly starch.",
          "Saliva in the buccal cavity breaks starch into sugar, which tastes sweet.",
        ],
        answer: "In the buccal cavity: saliva broke the starch into sugar",
      },
      practiceSet: [
        { prompt: "In which part of the gut is the digestion of food completed?", answer: "The small intestine" },
        { prompt: "What do the villi of the small intestine help with?", answer: "Absorbing digested food, by giving a large surface" },
        { prompt: "Which organ makes bile?", answer: "The liver" },
        { prompt: "What does the large intestine absorb?", answer: "Water and some salts" },
      ],
      pyqExampleId: "1797362c-4152-4d6b-ad17-d7aef7afc71d",
      traps: [
        {
          title: "The mouth does digest",
          body: "Saliva starts the digestion of starch, so the buccal cavity is part of digestion. The organs that do NOT digest are the oesophagus, the large intestine and the rectum.",
        },
        {
          title: "Bile has two jobs",
          body: "Bile makes the acidic food alkaline AND helps digest fats. Do not mark either statement false.",
        },
        {
          title: "Chewing the cud comes last",
          body: "A cow swallows quickly first, stores the grass in the rumen, lets it partly digest into cud, and chews the cud at the end.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2swlli-respiration",
      name: "Respiration and breathing",
      intuition:
        "Respiration is how cells get energy from food. With oxygen it gives carbon dioxide and water; without oxygen it gives alcohol in yeast and lactic acid in our muscles.",
      definition:
        "- **Aerobic respiration** breaks glucose down using **oxygen** and gives **carbon dioxide, water and energy**.\n" +
        "- **Anaerobic respiration** happens **without oxygen**. In **yeast** glucose gives **alcohol (ethanol), carbon dioxide and energy**. In our **muscles** during hard exercise glucose gives **lactic acid** and energy; lactic acid build-up causes **muscle cramps**.\n" +
        "- **Photosynthesis takes in energy** from sunlight (an **endothermic** reaction). **Respiration releases energy** (an **exothermic** reaction).\n" +
        "- Breathing organs differ: **lungs** in humans and other mammals; **gills** in fish and **tadpoles**; moist **skin** in the **earthworm**; **spiracles** and air tubes (tracheae) in **insects**; **stomata** in leaves.\n" +
        "- Insects have spiracles on the **sides** of the body; a leaf has a very large number of stomata, mostly on its **lower surface**.\n" +
        "- **Whales and dolphins** are mammals: they breathe air with lungs through **nostrils (blowholes)** on top of the head, cannot use dissolved oxygen, and come up to the surface to breathe. **Snakes** breathe with lungs too.\n" +
        "- Water holds much **less dissolved oxygen** than air holds, so aquatic animals do not have plenty of oxygen around them.",
      formula: {
        label: "Aerobic respiration",
        latex: "\\text{Glucose} + \\text{Oxygen} \\rightarrow \\text{Carbon dioxide} + \\text{Water} + \\text{Energy}",
      },
      authoredExample: {
        prompt:
          "A boy runs a fast 400 m race and his leg muscles cramp. After a hot bath and a massage the cramps ease. Explain what happened in his muscles and why the bath helped.",
        steps: [
          "During the fast run his muscles needed energy faster than oxygen could reach them.",
          "So the muscle cells broke glucose down without oxygen: anaerobic respiration.",
          "In muscles this gives lactic acid, and its build-up caused the cramps.",
          "The hot bath and massage improve blood flow, bringing more oxygen, so the lactic acid is broken down into carbon dioxide and water.",
        ],
        answer: "Anaerobic respiration made lactic acid; better blood flow brought oxygen to break it down",
      },
      selfCheckExample: {
        prompt:
          "Sugar solution with yeast is kept in a closed bottle, and the gas formed is passed into lime water, which turns milky. Which kind of respiration took place, and what two substances did it make?",
        steps: [
          "Yeast in a closed bottle has little oxygen: anaerobic respiration.",
          "In yeast this gives alcohol and carbon dioxide; carbon dioxide turns lime water milky.",
        ],
        answer: "Anaerobic respiration; alcohol and carbon dioxide",
      },
      practiceSet: [
        { prompt: "What are the products of aerobic respiration?", answer: "Carbon dioxide, water and energy" },
        { prompt: "Through which openings does a grasshopper take in air?", answer: "Spiracles" },
        { prompt: "Is respiration an endothermic or an exothermic reaction?", answer: "Exothermic: it releases energy." },
        { prompt: "How does a fish take in oxygen dissolved in water?", answer: "Through its gills" },
      ],
      pyqExampleId: "5dc11430-3b3d-4084-90d6-31bcffcfec7d",
      traps: [
        {
          title: "Lactic acid in muscles, alcohol in yeast",
          body: "Anaerobic respiration in human muscles gives lactic acid. In yeast it gives alcohol and carbon dioxide, which is what makes dough rise.",
        },
        {
          title: "Whales and dolphins have no gills",
          body: "They live in water but are mammals with lungs. They breathe air through blowholes and cannot use dissolved oxygen.",
        },
        {
          title: "Water is poor in oxygen",
          body: "Water does not hold a large amount of dissolved oxygen; it holds far less than air. A reason that says it does is false.",
        },
        {
          title: "Spiracles are few, stomata are many",
          body: "An insect has only a few pairs of spiracles, along the sides of its body. A leaf has thousands of stomata, mostly underneath.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2swlli-circulation",
      name: "The heart and blood circulation",
      intuition:
        "The right side of the heart handles blood coming back from the body and sends it to the lungs. The left side takes the fresh blood from the lungs and pumps it to the whole body.",
      definition:
        "- The heart has **four chambers**: two upper **atria (auricles)** that receive blood and two lower **ventricles** that pump it out.\n" +
        "- The **right atrium** receives **deoxygenated** blood from all parts of the body. The **right ventricle** pumps it into the **pulmonary artery**, and the **pulmonary arteries** take it to the **lungs**.\n" +
        "- The **pulmonary veins** bring **oxygenated** blood from the lungs to the **left atrium**. From there it goes to the **left ventricle**, which pumps it to the body.\n" +
        "- **Arteries** carry blood **away from the heart** under **high pressure**, so they have **thick, elastic walls**. **Veins** carry blood **to the heart** at **low pressure**; their walls are **thin** and they have **valves**. **Capillaries** are the thin tubes joining them.\n" +
        "- In humans blood always flows inside vessels: a **closed** system. It passes through the heart **twice** in each round, once for the lungs and once for the body: **double circulation**.",
      table: {
        columns: ["Part", "Carries or does", "Blood"],
        rows: [
          { cells: ["Right atrium", "Receives blood from the body", "Deoxygenated"] },
          { cells: ["Right ventricle", "Pumps blood into the pulmonary artery", "Deoxygenated"] },
          { cells: ["Pulmonary veins", "Bring blood from the lungs to the left atrium", "Oxygenated"] },
          { cells: ["Left ventricle", "Pumps blood to the whole body", "Oxygenated"] },
          {
            cells: ["Arteries", "Thick, elastic walls; high pressure, away from the heart", "Oxygenated, except the pulmonary artery"],
            pyqExampleId: "e28f8c7b-e351-44c4-bc91-21f17ac0a9ba",
            noteAmber: "Paper II, 14 December 2024: thick walls are true, 'low pressure in arteries' is false.",
          },
          { cells: ["Veins", "Thin walls with valves; low pressure, to the heart", "Deoxygenated, except the pulmonary veins"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A doctor feels the pulse at a boy's wrist. Is the doctor feeling an artery or a vein, and why does that vessel throb?",
        steps: [
          "The pulse is the throbbing of an artery.",
          "Arteries carry blood straight from the heart under high pressure, and each heartbeat pushes the elastic wall out.",
        ],
        answer: "An artery: blood pumped from the heart at high pressure makes it throb",
      },
      practiceSet: [
        { prompt: "Which chamber of the heart pumps oxygenated blood to the whole body?", answer: "The left ventricle" },
        { prompt: "Why do veins have valves?", answer: "To let blood flow only towards the heart, since it moves at low pressure." },
        { prompt: "Why is human circulation called closed?", answer: "Blood always flows inside blood vessels." },
        { prompt: "How many times does blood pass through the heart in one full round of the human body?", answer: "Twice (double circulation)" },
      ],
      pyqExampleId: "95ba61ef-ef8d-49a4-807a-419dd8a8387a",
      traps: [
        {
          title: "High pressure in arteries",
          body: "Arteries carry blood at HIGH pressure, which is why their walls are thick and elastic. 'Pressure is lower in arteries than in veins' is false.",
        },
        {
          title: "Pulmonary vessels break the colour rule",
          body: "The pulmonary artery carries deoxygenated blood to the lungs; the pulmonary veins carry oxygenated blood back. Name a vessel by its direction, not by its blood.",
        },
        {
          title: "Closed and double",
          body: "Human circulation is closed (always in vessels) and double (twice through the heart). Open or single is wrong for humans.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2swlli-microbes",
      name: "Microorganisms: friend and foe",
      intuition:
        "Microbes make our curd and bread, enrich the soil and give us medicines. Some of them cause diseases, and every way of preserving food at home works by stopping them.",
      definition:
        "- **Useful microbes**: **Lactobacillus** turns milk into curd; **yeast** makes bread dough rise (it releases carbon dioxide) and makes alcohol; microbes give **antibiotics** and **vaccines**; nitrogen fixing bacteria **increase soil fertility**; microbes **decompose organic waste**.\n" +
        "- **Baking powder** is a raising agent in its own right: it gives off carbon dioxide and can be used in place of yeast. It is not food for yeast.\n" +
        "- **Food preservation** at home (salt, sugar, oil and vinegar, refrigeration, heating) works by **stopping microbes** from growing. It is not done by microbes.\n" +
        "- Food left in the open is spoiled by microbes from the air; **bacteria** growing in it give a **foul smell**.\n" +
        "- **Communicable diseases** spread from person to person through air, water, food or contact (cholera, tuberculosis, measles, chicken pox, common cold). **Asthma, cancer and high blood pressure** are not caused by microbes and do not spread.\n" +
        "- **Antibodies** are made by our own body when a germ enters, not by the microbes.",
      table: {
        columns: ["Disease", "Caused by", "Spread or host"],
        rows: [
          { cells: ["Cholera, typhoid", "Bacteria", "Water, food"] },
          { cells: ["Tuberculosis", "Bacteria", "Air"] },
          { cells: ["Measles, chicken pox", "Virus", "Air, contact"] },
          { cells: ["AIDS", "Virus (HIV)", "Body fluids"] },
          {
            cells: ["Malaria", "Protozoa", "Female Anopheles mosquito"],
            pyqExampleId: "3f5f0c7e-c4ce-4b7d-8432-75eee739aec8",
            noteAmber: "Paper II, 8 February 2026: yeast with bread, protozoan with malaria, bacteria with cholera, virus with AIDS.",
          },
          {
            cells: ["Citrus canker", "Bacteria", "Plant disease, spread by air"],
            pyqExampleId: "9c3ddb3a-6f7d-48a8-b2fe-3fbd647c3021",
            noteAmber: "Paper II, January 2024: of the three plant diseases, only citrus canker is bacterial.",
          },
          { cells: ["Rust of wheat", "Fungi", "Plant disease, spread by air and seeds"] },
          { cells: ["Yellow vein mosaic of bhindi", "Virus", "Plant disease, spread by insects"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A mother keeps raw mangoes in salt and oil for pickle, and stores milk in the refrigerator. What is common to the way both methods work?",
        steps: [
          "Salt, oil and low temperature all make it hard for microbes to grow.",
          "So the food does not spoil: both are ways of preserving food against microbes.",
        ],
        answer: "Both stop microorganisms from growing, so the food is preserved",
      },
      practiceSet: [
        { prompt: "Which bacterium turns milk into curd?", answer: "Lactobacillus" },
        { prompt: "Which disease of wheat is caused by a fungus?", answer: "Rust of wheat" },
        { prompt: "Which gas released by yeast makes dough rise?", answer: "Carbon dioxide" },
        { prompt: "Which kind of microorganism causes malaria?", answer: "A protozoan (Plasmodium)" },
      ],
      pyqExampleId: "e45571d0-d9a0-4515-b212-324f5d6cc5a3",
      traps: [
        {
          title: "Preservation fights microbes",
          body: "Microbes decompose waste, enrich soil and help make medicines. Preserving food at home is done AGAINST microbes, not by them.",
        },
        {
          title: "Not every illness spreads",
          body: "Asthma, cancer and hypertension are not communicable. One of them in a set makes the 'communicable diseases' option wrong.",
        },
        {
          title: "Bhindi mosaic is a virus",
          body: "Citrus canker is bacterial, rust of wheat is fungal, and yellow vein mosaic of bhindi is viral. Do not group the three together.",
        },
        {
          title: "Baking powder does not feed yeast",
          body: "Baking powder raises dough by giving off carbon dioxide itself. Yeast feeds on the sugar in the dough.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2swlli-adaptation",
      name: "Body temperature and adaptations",
      intuition:
        "Birds and mammals keep a steady body temperature; most other animals warm and cool with their surroundings. Plants and animals of water carry features that suit life in water.",
      definition:
        "- **Warm-blooded** animals keep a **constant body temperature**: **birds** and **mammals** (parrot, pigeon, humans, whale, dolphin).\n" +
        "- **Cold-blooded** animals cannot keep it constant; it changes with the surroundings: **fish**, **amphibians** (frog), **reptiles** (snake, lizard) and **insects** (cockroach), as well as earthworms.\n" +
        "- **Aquatic plants**: some have **large flat leaves** that float on water (lotus, water lily); submerged plants have **narrow, ribbon-like leaves** that bend with flowing water; stems with **large air spaces** keep the plant light and afloat; a **waxy coating** on leaves keeps water off and protects them from rotting.",
      table: {
        columns: ["Living thing", "Feature", "How it helps"],
        rows: [
          { cells: ["Birds and mammals", "Constant body temperature", "Warm-blooded"] },
          { cells: ["Fish, frogs, snakes, insects", "Body temperature changes with surroundings", "Cold-blooded"] },
          { cells: ["Lotus, water lily", "Large flat floating leaves", "Keep the plant afloat"] },
          {
            cells: ["Submerged water plants", "Narrow, ribbon-like leaves", "Bend with currents instead of tearing"],
            pyqExampleId: "4bb4b568-94fe-4ff3-a743-5276fd2910d5",
            noteAmber: "Paper II, 14 December 2024: waxy coating against decay, ribbon-like leaves against water currents.",
          },
          { cells: ["Water plants with hollow stems", "Large air spaces in the stem", "Make the plant light so it floats"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "On a winter morning a lizard lies still in the sun before it moves about, while a sparrow beside it is already active. Which animal is cold-blooded, and why does it bask?",
        steps: [
          "The lizard is a reptile; its body temperature falls with the cold air, so it is cold-blooded.",
          "It basks to warm its body before it can move fast. The sparrow, a bird, keeps a constant temperature.",
        ],
        answer: "The lizard is cold-blooded and basks to warm up",
      },
      practiceSet: [
        { prompt: "Is a whale warm-blooded or cold-blooded?", answer: "Warm-blooded (it is a mammal)" },
        { prompt: "Why do submerged water plants have narrow, ribbon-like leaves?", answer: "So that they bend with flowing water and are not torn" },
        { prompt: "What does a waxy coating on the leaves of a water plant do?", answer: "It keeps water off and protects the leaves from rotting." },
        { prompt: "Name two groups of animals that are warm-blooded.", answer: "Birds and mammals" },
      ],
      pyqExampleId: "c234aabc-cd49-4dfe-9adb-bd55ba1734a9",
      traps: [
        {
          title: "Living in water does not make it cold-blooded",
          body: "Whales and dolphins live in water but are mammals, so they are warm-blooded. A set with a bird or a mammal is not a cold-blooded set.",
        },
        {
          title: "Wax against decay",
          body: "The waxy coating protects the leaf from water and rotting; it is not what keeps the plant afloat. Air spaces and floating leaves do that.",
        },
      ],
    },
  ],
};
