import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EF_BREEDING_NOTE: SubtopicNote = {
  subtopicName: "Plant Breeding",
  title: "Plant Breeding: Crop Varieties, Mutants and Resistant Strains",
  oneLineDefinition:
    "How breeders make better crops by crossing and by mutation, and which named variety of wheat, rice, sugarcane, millet or vegetable came out of each method.",
  whyItMatters:
    "13 questions: one from the 2025 paper (9 April, Shift I) and twelve from nine shifts of 2026. Almost every one is a name: the mutant variety of rice or wheat, the bajra variety, the disease each Pusa variety resists, or the kind of cross that made the Coimbatore sugarcanes. Learn the three tables and most of these marks are yours.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbef-hybridization",
      name: "Hybridization, kinds of cross and the Green Revolution varieties",
      intuition:
        "A breeder picks two parents that each have something good, makes each parent pure, crosses them by hand and keeps only the offspring that carry both good things. The CET then asks you to name the result: which crop, which variety, which kind of cross.",
      definition:
        "**Plant breeding** is the purposeful manipulation of the heredity of crops to produce new, superior varieties. **Hybridization** is its chief method: it joins the useful characters of two or more varieties and uses **hybrid vigour**.\n\n" +
        "The five steps, in order:\n" +
        "- **Collection of variability:** gather wild relatives and cultivated types. All the diverse alleles of all the genes of one crop form its **germplasm collection**, kept in situ (forests, natural reserves) or ex situ (botanical gardens, seed banks).\n" +
        "- **Evaluation and selection of parents:** choose healthy parents with complementary features and self them for three to four generations, so each becomes a pure (homozygous) line.\n" +
        "- **Hybridization:** the better parent is the female (recurrent) parent. Its stamens are removed (**emasculation**), pollen from the male (donor) parent is dusted on, and the flower is bagged and tagged.\n" +
        "- **Selection and testing of superior recombinants:** keep F1 plants better than both parents and self them until they stop segregating.\n" +
        "- **Testing, release and commercialisation:** grow the new line for at least three generations in different agroclimatic zones, then release it to farmers.\n\n" +
        "Kinds of cross, by how close the parents are:\n" +
        "- **Intervarietal:** two varieties of the same species.\n" +
        "- **Interspecific:** two species of the same genus.\n" +
        "- **Intergeneric:** two genera of the same family.\n\n" +
        "The **Green Revolution** is the record farm output in India since 1961. **Norman Borlaug** (Nobel 1970) bred semi-dwarf wheat; **M. S. Swaminathan** is the Father of the Green Revolution in India.",
      table: {
        columns: ["Crop", "Indian variety", "What the CET wants you to know"],
        rows: [
          { cells: ["Wheat", "Sonalika, Kalyan Sona", "Semi-dwarf, high yielding"] },
          {
            cells: ["Rice", "Jaya, Padma, Ratna", "Semi-dwarf, bred from IR-8 and Taichung Native-1"],
            noteAmber: "MHT-CET 2026 (23 April, Shift II) called Jaya, Ratna and Padma wheat in a wrong option. They are rice.",
            pyqExampleId: "a58deba8-5ae5-4417-9046-560c6a8cefcd",
          },
          { cells: ["Sugarcane", "CO-419, CO-421, CO-453", "*S. barberi* (North India) crossed with *S. officinarum* (South India) at Coimbatore"] },
          { cells: ["Maize", "Ganga-3", "Hybrid, high yield, tolerates water stress"] },
          { cells: ["Jowar", "CO-12", "Hybrid, high yield, tolerates water stress"] },
          {
            cells: ["Bajra", "Niphad", "Hybrid, high yield, tolerates water stress"],
            noteAmber: "MHT-CET 2026 (21 April, Shift I) asked the bajra variety. Ganga-3 (maize), CO-12 (jowar) and Sonalika (wheat) were the wrong options.",
            pyqExampleId: "85245126-9786-4984-928b-1dd68e2c220e",
          },
        ],
      },
      pyqExampleId: "a12af1be-b5a8-4a94-862d-5df964178f66",
      selfCheckExample: {
        prompt: "Triticale is made by crossing bread wheat (genus *Triticum*) with rye (genus *Secale*). Both belong to the grass family. What kind of cross is this?",
        steps: [
          "The two parents are in different genera: *Triticum* and *Secale*.",
          "They share the same family, the grasses.",
          "A cross between two genera of one family is intergeneric.",
        ],
        answer: "An intergeneric cross.",
      },
      practiceSet: [
        { prompt: "Two varieties of the same rice species are crossed. Name this kind of cross.", answer: "An intervarietal cross" },
        { prompt: "Name the two ways a germplasm collection is conserved, with one place for each.", answer: "In situ (forests, natural reserves) and ex situ (botanical gardens, seed banks)" },
        { prompt: "From which two rice varieties did India get its semi-dwarf rice?", answer: "IR-8 (from IRRI) and Taichung Native-1 (from Taiwan)" },
        { prompt: "In hybridization, which parent gives the pollen: the recurrent parent or the donor parent?", answer: "The donor (male) parent" },
      ],
      traps: [
        {
          title: "The sugarcane cross is interspecific",
          body: "The book calls *S. barberi* and *S. officinarum* \"two varieties\" in one line, so a hurried student picks **intervarietal**. They are two **species** of one genus, *Saccharum*, so the cross is **interspecific**.",
        },
        {
          title: "Barberi is North, officinarum is South",
          body: "*S. barberi* is native to **North** India. *S. officinarum*, with the thick stem and high sugar, belongs to **South** India but grows poorly in the North. An option that swaps them is wrong.",
        },
        {
          title: "Match each variety to its own crop",
          body: "Jaya, Padma and Ratna are **rice**; Sonalika and Kalyan Sona are **wheat**; CO-419, 421 and 453 are **sugarcane**, not rice. Ganga-3 is maize, CO-12 jowar and Niphad bajra.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbef-mutation",
      name: "Mutation breeding and the mutant varieties",
      intuition:
        "Nature changes genes rarely. A breeder speeds this up with radiation or chemicals, then grows thousands of treated seedlings and keeps the few that turn out better. Four mutant varieties carry almost every CET question on this method.",
      definition:
        "A **mutation** is a sudden heritable change in the genotype. It happens naturally and can also be **induced**.\n" +
        "- **Physical mutagens:** high temperature, a high concentration of CO₂, X rays and UV rays. Seeds or seedlings are irradiated with **cobalt-60**, UV lamps or X ray machines.\n" +
        "- **Chemical mutagens** in the book: nitrous acid, **EMS** (ethyl methyl sulphonate), mustard gas and colchicine.\n" +
        "- Mutagens cause gene mutations and chromosome changes. The treated seedlings are screened for disease or pest resistance and high yield.\n" +
        "- **M. S. Swaminathan** pioneered mutation breeding in India.",
      table: {
        columns: ["Mutant variety", "Crop", "Its gain"],
        rows: [
          {
            cells: ["Jagannath", "Rice", "High yielding, disease resistant"],
            noteAmber: "MHT-CET 2026 (23 April, Shift I): the rice answer was Jagannath. NP 836, Regina-II and Indore-2 belong to wheat, cabbage and cotton.",
            pyqExampleId: "2a35c5f7-d75a-4def-b9e5-5126614808da",
          },
          {
            cells: ["NP 836", "Wheat", "Rust resistant"],
            noteAmber: "MHT-CET 2026 (25 April, Shift II): Himgiri, Sonalika and Kalyan Sona are wheat too, but not mutants. Only NP 836 is.",
            pyqExampleId: "3dce07e7-43c5-4a93-8167-05129e1194c6",
          },
          { cells: ["Indore-2", "Cotton", "Resistant to bollworm"] },
          { cells: ["Regina-II", "Cabbage", "Resistant to bacterial rot"] },
        ],
      },
      pyqExampleId: "8dcdca3d-e12e-4822-9a1a-df7e23542a40",
      selfCheckExample: {
        prompt: "A breeder soaks barley seeds in EMS, sows them and finds one plant that no longer gets mildew. Name the breeding method and the kind of mutagen used.",
        steps: [
          "A chemical was used to change the genes, then a useful plant was picked out.",
          "That is mutation breeding.",
          "EMS is on the book's list of chemical mutagens.",
        ],
        answer: "Mutation breeding with a chemical mutagen.",
      },
      practiceSet: [
        { prompt: "Seeds are kept near a cobalt-60 source. Is this a physical or a chemical mutagen?", answer: "Physical (radiation)" },
        { prompt: "Name two physical mutagens from the book.", answer: "Any two of: high temperature, a high concentration of CO₂, X rays, UV rays" },
        { prompt: "After treatment with a mutagen, what are the seedlings screened for?", answer: "Resistance to disease or pests, high yield and other useful features" },
        { prompt: "Who pioneered mutation breeding in India?", answer: "M. S. Swaminathan" },
      ],
      traps: [
        {
          title: "Himgiri is not a mutant",
          body: "Himgiri, Sonalika and Kalyan Sona are wheat varieties from **hybridization**. The mutant wheat is **NP 836**. Do not pick a wheat name just because the crop matches.",
        },
        {
          title: "Colchicine as the odd one out",
          body: "Balbharati lists colchicine with the chemical mutagens. But when an option list sets it beside chemicals that change DNA bases directly (methyl methane sulphonate, sodium azide, hydroxylamine) and asks which is NOT a chemical mutagen, mark **colchicine**: it stops spindle formation and doubles the chromosome number, which is why it is the tool of **polyploidy** breeding.",
        },
        {
          title: "NP 836, Indore-2 and Regina-II share one method",
          body: "When a question lists these three together, the method is **mutation breeding**, not hybridization, polyploidy breeding or rDNA technology.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbef-resistance",
      name: "Varieties bred to resist disease and insect pests",
      intuition:
        "A resistant plant fights off a pathogen or an insect on its own, so the farmer sprays less. Each Pusa variety has one crop and one enemy, and the CET sets them as match the columns.",
      definition:
        "Breeding for **disease resistance** builds into the plant an ability to stop the pathogen from causing disease. It uses the same steps as normal hybridization. Diseases it targets: brown rust of wheat, red rot of sugarcane and late blight of potato (fungi), black rot of crucifers (bacteria), tobacco mosaic (virus).\n\n" +
        "Breeding for **insect pest resistance** works in two ways:\n" +
        "- **Morphological characters:** hairy leaves in cotton keep off **jassids**; hairy leaves in wheat keep off the **cereal leaf beetle**; a **solid stem** in wheat keeps off **stem borers**; **nectar-less cotton with smooth leaves** resists **bollworms**.\n" +
        "- **Biochemical characters:** maize with **high aspartic acid and low nitrogen and sugar** resists **stem borers**.",
      table: {
        columns: ["Crop", "Variety", "Resists"],
        rows: [
          {
            cells: ["Wheat", "Himgiri", "Leaf and stripe rust, hill bunt"],
            noteAmber: "MHT-CET 2026 (21 April, Shift II) asked both blanks: wheat, and leaf and stripe rust with hill bunt. White rust belongs to Pusa Swarnim.",
            pyqExampleId: "76aeb252-1ca0-4756-adaf-0bbcc0430dc9",
          },
          { cells: ["Brassica", "Pusa Swarnim", "White rust"] },
          { cells: ["Cauliflower", "Pusa Shubra", "Black rot and curl blight black rot"] },
          { cells: ["Chilli", "Pusa Sadabahar", "Chilli mosaic virus, tobacco mosaic virus, leaf curl"] },
          { cells: ["Brassica", "Pusa Gaurav", "Aphids"] },
          { cells: ["Flat bean", "Pusa Sem 2, Pusa Sem 3", "Jassids, aphids and fruit borer"] },
          {
            cells: ["Okra", "Pusa Sawani, Pusa A-4", "Shoot and fruit borer"],
            noteAmber: "MHT-CET 2026 (23 April, Shift II): Pusa Sawani is okra and Pusa Sem 3 is flat bean.",
            pyqExampleId: "b408e174-e827-4e82-9fe4-814032844ffa",
          },
        ],
      },
      pyqExampleId: "47627085-4927-45ab-83cb-c85e733d68cd",
      selfCheckExample: {
        prompt: "A wheat line has a solid stem in place of the usual hollow one. Which insect does it resist, and is this a morphological or a biochemical defence?",
        steps: [
          "A solid stem leaves no hollow for the larva to bore into.",
          "The book links the solid wheat stem to stem borers.",
          "A change in the plant's shape is a morphological character.",
        ],
        answer: "Stem borers; a morphological defence.",
      },
      practiceSet: [
        { prompt: "Pusa Gaurav is a Brassica variety. Which pest does it resist?", answer: "Aphids" },
        { prompt: "Hairy leaves in wheat protect it from which insect?", answer: "The cereal leaf beetle" },
        { prompt: "Besides Pusa Sawani, which okra variety resists shoot and fruit borer?", answer: "Pusa A-4" },
        { prompt: "Which chemical make-up of maize lets it resist stem borers?", answer: "High aspartic acid with low nitrogen and sugar" },
      ],
      traps: [
        {
          title: "Hairy wheat stops the cereal leaf beetle",
          body: "Hairy leaves in **cotton** stop jassids and in **wheat** the **cereal leaf beetle**. A statement that hairy wheat resists stem borers is wrong: stem borers are kept off by a **solid stem** in wheat, or by the chemistry of maize.",
        },
        {
          title: "Swarnim is white rust, Shubra is black rot",
          body: "In a match the columns, the wrong option often swaps these two. **Pusa Swarnim** (Brassica) resists **white rust**; **Pusa Shubra** (cauliflower) resists **black rot** and curl blight black rot.",
        },
        {
          title: "Smooth, nectar-less cotton for bollworms",
          body: "Hairy cotton resists jassids. The cotton that resists **bollworms** is the **nectar-less** type with **smooth** leaves. Do not attach \"hairy\" to the bollworm line.",
        },
      ],
    },
  ],
};
