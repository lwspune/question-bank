import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RE_ASEXUAL_NOTE: SubtopicNote = {
  subtopicName: "Asexual Reproduction",
  title: "Asexual Reproduction in Plants",
  oneLineDefinition:
    "One parent and no gametes: what asexual reproduction gives, the modes seen in algae, fungi and liverworts, and the cuttings and grafts used to multiply a chosen variety.",
  whyItMatters:
    "9 questions: two from the 2025 shifts and seven from 2026. Every one is a fact question. The shifts like a match of mode with organism (budding, conidia, gemmae, binary fission), a match of cutting with plant, the stock and scion of a graft, and statement pairs on clones. Each takes under a minute once the examples are learnt.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbre-asexual-clones",
      name: "What asexual reproduction is, and what it gives",
      intuition:
        "Asexual reproduction is copying. A single parent makes new plants without any gametes meeting, so every offspring carries exactly the parent's genes. Sexual reproduction mixes genes from two gametes, and that mixing is where variation comes from.",
      definition:
        "- **Asexual reproduction** has **no fusion of gametes**. A **single parent** gives the new individuals.\n" +
        "- The offspring **inherit the genes of the parent** and are **genetically identical** to it. Such identical individuals are called **clones**.\n" +
        "- **Sexual reproduction** has **fusion of two compatible gametes**. Its **two major events** are **meiosis** and the **fusion of gametes** that forms a diploid zygote, and it gives **genetically dissimilar** offspring.\n" +
        "- The variation of sexual reproduction helps a species survive and evolve. The sameness of asexual reproduction is what a gardener wants when a good variety must be kept unchanged.\n" +
        "- Plants have **several modes** of asexual reproduction, from fragments and buds to spores and vegetative parts.",
      table: {
        columns: ["Point", "Asexual reproduction", "Sexual reproduction"],
        rows: [
          { cells: ["Gametes", "None fuse", "Two compatible gametes fuse"] },
          { cells: ["Parents", "One", "Usually two"] },
          {
            cells: ["Key events", "Neither meiosis nor gamete fusion", "Meiosis and fusion of gametes"],
            noteAmber: "MHT-CET 2025, 9 April Shift II: both statements were true, that plants have many asexual modes and that sexual reproduction has two major events.",
            pyqExampleId: "32b02e15-099e-4d95-bbb2-39fb00ffc096",
          },
          {
            cells: ["Offspring", "Clones, genetically identical to the parent", "Genetically dissimilar, with variation"],
            noteAmber: "MHT-CET 2026, 23 April Shift II: the INCORRECT statement was that asexual progeny differ genetically from the parent.",
            pyqExampleId: "fd9c816c-f1c8-4ba5-b6c3-e8c9b1ff0276",
          },
        ],
      },
      pyqExampleId: "335d260c-e475-4570-84b7-981fb7307de3",
      selfCheckExample: {
        prompt: "A farmer grows twenty mango trees from grafts of one prize tree. Are the new trees clones, and does their making need meiosis?",
        steps: [
          "Grafting uses a vegetative part of one parent, so no gametes fuse.",
          "Without fusion of gametes the offspring carry only the parent's genes.",
          "Identical copies of one parent are clones, and no meiosis is needed to make them.",
        ],
        answer: "Yes, they are clones. No meiosis is involved.",
      },
      practiceSet: [
        { prompt: "What are morphologically and genetically identical individuals from one parent called?", answer: "Clones" },
        { prompt: "Name the two major events of sexual reproduction.", answer: "Meiosis and fusion of gametes (forming a diploid zygote)" },
        { prompt: "Does asexual reproduction give genetic variation?", answer: "No. The offspring are genetically identical to the parent." },
        { prompt: "How many parents take part in asexual reproduction?", answer: "One" },
      ],
      traps: [
        {
          title: "Fusion of gametes belongs to sexual reproduction",
          body: "A statement that puts **fusion of compatible gametes** under asexual reproduction is false. Asexual reproduction has **no gamete fusion** at all.",
        },
        {
          title: "\"Differs genetically\" is the false line",
          body: "In an INCORRECT-statement question, the hurried pick is \"it inherits the genes of the parent\", because it sounds odd. That line is true. The false one says the progeny **differ genetically** from the parent.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbre-lower-modes",
      name: "Modes of asexual reproduction in lower organisms",
      intuition:
        "Each lower organism has its own trick for making copies: splitting in two, pushing out a bud, breaking into pieces, or releasing spores. The CET asks you to pair the trick with the organism, so learn each pair as one unit.",
      definition:
        "- **Fragmentation:** a multicellular body breaks into pieces, and each piece grows into a new individual. Example: *Spirogyra*.\n" +
        "- **Budding:** one or more outgrowths (buds) form, usually in favourable conditions, and each separates to become a new individual. It is the **most common** mode in **unicellular yeast** and *Protosiphon*.\n" +
        "- **Zoospores:** flagellated, **motile** spores that grow into new individuals, as in *Chlamydomonas*.\n" +
        "- **Binary fission:** one cell divides into two, as in *Chlorella*, **diatoms** and *Chlamydomonas*.\n" +
        "- **Conidia:** spores cut off at the tips of hyphae, as in *Penicillium*.\n" +
        "- **Gemmae:** small multicellular bodies that grow into new plants, as in the liverwort *Marchantia*.",
      table: {
        columns: ["Mode", "Example in the book", "What separates"],
        rows: [
          { cells: ["Fragmentation", "*Spirogyra*", "A piece of the filament"] },
          {
            cells: ["Budding", "Yeast, *Protosiphon*", "An outgrowth of the parent cell"],
            noteAmber: "MHT-CET 2026, 21 April Shift I: budding was the most common asexual mode of unicellular yeast.",
            pyqExampleId: "c9dd96a8-7298-4635-834f-d1fd5df05d8d",
          },
          { cells: ["Zoospores", "*Chlamydomonas*", "Motile flagellated spores"] },
          { cells: ["Binary fission", "*Chlorella*, diatoms, *Chlamydomonas*", "Two daughter cells"] },
          { cells: ["Conidia", "*Penicillium*", "Non-motile spores"] },
          { cells: ["Gemmae", "*Marchantia*", "Small multicellular buds"] },
        ],
      },
      pyqExampleId: "e0317e17-bb35-4fb5-a9d9-147d0b8aaf80",
      selfCheckExample: {
        prompt: "Pair each organism with its mode: Spirogyra, Penicillium, Marchantia.",
        steps: [
          "Spirogyra is a filament that breaks into pieces: fragmentation.",
          "Penicillium is a fungus that cuts off spores at hyphal tips: conidia.",
          "Marchantia is a liverwort that bears small multicellular bodies: gemmae.",
        ],
        answer: "Spirogyra: fragmentation. Penicillium: conidia. Marchantia: gemmae.",
      },
      practiceSet: [
        { prompt: "Which alga forms flagellated motile zoospores?", answer: "*Chlamydomonas*" },
        { prompt: "By which mode does *Spirogyra* reproduce asexually?", answer: "Fragmentation" },
        { prompt: "Name the mode of asexual reproduction in diatoms.", answer: "Binary fission" },
        { prompt: "Besides yeast, which organism does the book name for budding?", answer: "*Protosiphon*" },
      ],
      traps: [
        {
          title: "Yeast buds, it does not split",
          body: "Yeast is unicellular, so **binary fission** looks right to a hurried eye. Its most common mode is **budding**. Binary fission is the mode of diatoms and *Chlorella*.",
        },
        {
          title: "Gemmae and conidia are not the same thing",
          body: "**Gemmae** are multicellular bodies of the liverwort *Marchantia*. **Conidia** are spores of the fungus *Penicillium*. A match option that swaps them is the commonest wrong pick.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbre-artificial-propagation",
      name: "Cuttings, grafting and tissue culture",
      intuition:
        "A gardener who wants a hundred copies of one good rose does not sow seeds, because seeds mix genes. Instead a piece of the plant itself is made to grow: a cut stem, a leaf, a root, or a shoot fixed onto another rooted plant.",
      definition:
        "- **Natural vegetative propagation** uses roots (sweet potato, *Dahlia*, *Asparagus*), leaves (*Bryophyllum*, *Kalanchoe*, *Begonia*) and stems (rhizome of turmeric, tuber of potato, bulb of onion).\n" +
        "- **Cutting:** a small piece of a vegetative part with one or more buds is planted.\n" +
        "- **Grafting:** parts of two plants are joined to grow as one. The **rooted plant** is the **stock**. The piece of stem with **more than one bud** joined to it is the **scion**.\n" +
        "- **Bud grafting (budding):** only **one bud** is joined to the stock, as in apple, pear and rose.\n" +
        "- **Tissue culture:** a small piece of tissue is grown in a nutrient medium into many plantlets. **Micropropagation** uses this method.",
      table: {
        columns: ["Method", "Part used", "Example"],
        rows: [
          { cells: ["Stem cutting", "A piece of stem with buds", "Rose, *Bougainvillea*"] },
          {
            cells: ["Leaf cutting", "A leaf", "*Sansevieria*"],
            noteAmber: "MHT-CET 2026, 24 April Shift II: Sansevieria is propagated by leaf cutting.",
            pyqExampleId: "b7c84266-18c3-4434-ad24-6f89e669ccb8",
          },
          { cells: ["Root cutting", "A piece of root", "Blackberry"] },
          {
            cells: ["Grafting", "Scion (stem with more than one bud) on a rooted stock", "Rose"],
            noteAmber: "MHT-CET 2026, 10 May Shift I: the rooted plant in grafting is the stock.",
            pyqExampleId: "b69fbbf1-d0b6-4a50-b340-500fa0917d5f",
          },
          {
            cells: ["Bud grafting", "A single bud on the stock", "Apple, pear, rose"],
            noteAmber: "MHT-CET 2025, 9 April Shift I: root cutting, bud grafting, stem cutting and leaf cutting were matched with blackberry, apple, rose and Sansevieria.",
            pyqExampleId: "38a1f447-d777-4376-bd22-6eb598b24c3a",
          },
          { cells: ["Tissue culture", "A small piece of tissue in a medium", "Micropropagation of many plantlets"] },
        ],
      },
      pyqExampleId: "3507956a-6681-4228-9781-cac508fa1d8f",
      selfCheckExample: {
        prompt: "A nursery joins a single bud of a sweet pear variety onto a hardy rooted pear seedling. Name the method, and name the rooted plant.",
        steps: [
          "Only one bud is joined, not a stem piece with several buds.",
          "Joining a single bud onto a rooted plant is bud grafting.",
          "In any graft the rooted plant that receives the part is the stock.",
        ],
        answer: "Bud grafting. The rooted seedling is the stock.",
      },
      practiceSet: [
        { prompt: "Which plant does the book name for root cutting?", answer: "Blackberry" },
        { prompt: "What is the piece of stem with more than one bud, joined in grafting, called?", answer: "The scion" },
        { prompt: "Name two plants grown from stem cuttings.", answer: "Rose and *Bougainvillea*" },
        { prompt: "By which part does *Bryophyllum* propagate naturally?", answer: "The leaf" },
      ],
      traps: [
        {
          title: "Stock has the roots, scion is the shoot",
          body: "The hurried pick for \"rooted plant\" is **scion**, because the scion is the part the gardener cares about. The scion is the **shoot joined on**. The rooted plant is the **stock**.",
        },
        {
          title: "Rose sits in two rows",
          body: "Rose grows from **stem cuttings** and also by **bud grafting**. In a match with apple in the list, apple takes bud grafting, so rose must go to **stem cutting**.",
        },
      ],
    },
  ],
};
