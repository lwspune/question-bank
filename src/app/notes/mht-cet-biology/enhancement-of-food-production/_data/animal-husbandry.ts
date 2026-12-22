import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EF_ANIMAL_HUSBANDRY_NOTE: SubtopicNote = {
  subtopicName: "Animal Husbandry",
  title: "Animal Husbandry: Breeding Methods, Breeds, Bees, Fish and Silk",
  oneLineDefinition:
    "Raising and breeding livestock, poultry, honey bees, fish and silkworms: the breeding methods, the named breeds and species, and the facts each farm rests on.",
  whyItMatters:
    "16 questions, all from seven shifts of 2026 (21 to 24 April), the most of any page in this chapter. They ask four things: which breeding method a definition or an example belongs to, which breeds are cows or Asiatic poultry, how a queen, worker or drone forms, and which fish is marine or fresh water. Every one was EASY, so this page is the best marks per hour in the chapter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbef-animal-breeding",
      name: "Inbreeding, outbreeding, cross-breeding and MOET",
      intuition:
        "Breeding animals is choosing who mates with whom. Mate close relatives and the line becomes pure but weak; mate strangers and vigour returns; mate two good breeds and a new breed can be born.",
      definition:
        "**Animal husbandry** is breeding and raising livestock: cattle, buffaloes, sheep, goats, pigs and camels, plus poultry, fish, bees, silkworms and lac insects. India and China hold about **70%** of the world's livestock but give only about **25%** of the world's farm produce, so better breeds and management are needed.\n\n" +
        "A **breed** is a group of animals related by descent and alike in most characters. Breeding methods in the book:\n" +
        "- **Inbreeding:** closely related animals for **4 to 6 generations**. It raises homozygosity, gives **pure lines**, helps remove harmful recessive genes and gather superior genes, but it lowers fertility and productivity.\n" +
        "- **Outbreeding:** unrelated animals; they may be of the same breed but share **no common ancestor for 4 to 6 generations**.\n" +
        "- **Outcrossing:** the book defines it as breeding animals of different species (interspecific hybridization), used to remove inbreeding depression.\n" +
        "- **Cross-breeding:** a superior male of one breed with a superior female of another breed. **Hisardale** sheep came from **Bikaneri ewes and Merino rams** in Punjab.\n" +
        "- **Interspecific hybridization:** two different but related species, for example the **mule** (horse and donkey).\n" +
        "- **Artificial insemination:** semen from a chosen superior male is frozen or used at once.\n" +
        "- **MOET (multiple ovulation embryo transfer):** the cow gets an **FSH-like hormone**, so **6 to 8 eggs** mature in one cycle. She is mated with an elite bull or inseminated, and the embryos at the **8 to 32 cell stage** are recovered without surgery and placed in **surrogate mothers**. It is used in cattle, sheep, rabbits and buffaloes.",
      table: {
        columns: ["Method", "Who is mated", "Example or result"],
        rows: [
          {
            cells: ["Inbreeding", "Close relatives, 4 to 6 generations", "Pure lines; harmful recessive genes come out and can be removed"],
            noteAmber: "MHT-CET 2026 (23 April, Shift I): the false statement gave inbreeding the meaning of a cross between two species.",
            pyqExampleId: "3ac44123-dc78-4a91-bd1b-3dc4c7806794",
          },
          { cells: ["Outbreeding", "Unrelated animals with no common ancestor for 4 to 6 generations", "Restores vigour"] },
          {
            cells: ["Cross-breeding", "Superior male of one breed with superior female of another", "Hisardale sheep (Bikaneri ewe and Merino ram)"],
            noteAmber: "MHT-CET 2026 (22 April, Shift II): the wrong definition gave this meaning to outcrossing. It is cross-breeding.",
            pyqExampleId: "d9d8875c-eaaa-4d40-a404-2585889aace7",
          },
          { cells: ["Interspecific hybridization", "Two different but related species", "Mule, from horse and donkey"] },
          {
            cells: ["MOET", "Superovulated cow with an elite bull, embryos moved to surrogates", "Embryos transferred at 8 to 32 cells"],
            noteAmber: "MHT-CET 2026 (21 April, Shift I) asked the stage: 8 to 32 celled embryos, not gastrula, blastula or just-fertilised eggs.",
            pyqExampleId: "91179d7b-9f31-4e15-9832-b7950c246e31",
          },
        ],
      },
      pyqExampleId: "b92de0ee-ed20-4b91-a1d2-692f65c63020",
      selfCheckExample: {
        prompt: "A goat farmer mates brothers with sisters in his herd for five generations. Name the method, give one gain from it and one loss.",
        steps: [
          "Close relatives mated for 4 to 6 generations is inbreeding.",
          "Gain: a pure line, and harmful recessive genes show up so they can be removed.",
          "Loss: fertility and productivity fall.",
        ],
        answer: "Inbreeding; it gives a pure line, but fertility and productivity drop.",
      },
      practiceSet: [
        { prompt: "A mule comes from which two animals, and by which breeding method?", answer: "Horse and donkey; interspecific hybridization" },
        { prompt: "In MOET, how many eggs mature together in one cycle after superovulation?", answer: "6 to 8" },
        { prompt: "What is given to the cow in MOET to make many follicles mature?", answer: "An FSH-like hormone" },
        { prompt: "What share of the world's livestock do India and China hold together?", answer: "About 70%" },
      ],
      traps: [
        {
          title: "Two breeds means cross-breeding",
          body: "\"Superior male of one breed with superior female of another\" is **cross-breeding**, the method behind Hisardale. Students who know only the word outcrossing pick it. The book uses outcrossing for a cross between species, and NCERT uses it for unrelated animals within one breed; neither is two breeds.",
        },
        {
          title: "Hisardale is cross-breeding",
          body: "Bikaneri ewe and Merino ram are two **breeds** of one species (sheep). That makes it cross-breeding, not inbreeding, not outcrossing and not mutation breeding.",
        },
        {
          title: "MOET moves 8 to 32 cell embryos",
          body: "The book calls them blastocysts, which tempts the option **blastula**. Mark **8 to 32 celled embryos**: that is the stage the book states.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbef-dairy-poultry",
      name: "Cattle, buffalo and poultry breeds, and poultry diseases",
      intuition:
        "Dairy and poultry questions are sorting questions. Each breed name sits in one box: cow or buffalo, Indian or exotic, Asiatic or American. Put each name in its box and the wrong options fall away.",
      definition:
        "**Dairy farm management:** milk yield depends on the breed. Good breeds with high yield, fitting the local climate and resisting disease, are the basic need. Feed is **silage** made from legumes, grasses, maize and jowar, topped up with oil cakes, minerals, vitamins and salts. The shed is cleaned daily and a veterinary doctor visits regularly.\n\n" +
        "**Poultry** covers chicken, ducks, turkey and fowls kept for eggs and meat. **Leghorn** is the best **layer** (for eggs); Plymouth Rock, Rhode Island Red, Aseel, Brahma and Kadaknath are preferred as **broilers** (for meat).\n\n" +
        "Poultry diseases by cause:\n" +
        "- **Viral:** Ranikhet, bronchitis, avian influenza (bird flu).\n" +
        "- **Bacterial:** pullorum, cholera, typhoid, TB, CRD, enteritis.\n" +
        "- **Fungal:** aspergillosis, favus, thrush.\n" +
        "- **Parasitic:** lice, round worm, caecal worm. **Protozoan:** coccidiosis.",
      table: {
        columns: ["Animal", "Group", "Breeds"],
        rows: [
          { cells: ["Cow", "Indian", "Sahiwal, Sindhi, Gir"] },
          {
            cells: ["Cow", "Exotic", "Jersey, Brown Swiss, Holstein"],
            noteAmber: "MHT-CET 2026 (24 April, Shift II): Sahiwal, Sindhi and Holstein was the all-cow group; Murrah, Mehsana, Nagpuri, Nili and Surati are buffaloes.",
            pyqExampleId: "becfed46-6510-4e1d-a476-e18e25b731be",
          },
          { cells: ["Buffalo", "Indian", "Jaffarabadi, Mehsana, Murrah, Nagpuri, Nili, Surati"] },
          { cells: ["Poultry", "American", "Plymouth Rock, New Hampshire, Rhode Island Red"] },
          { cells: ["Poultry", "Asiatic", "Brahma, Cochin, Langshan"] },
          {
            cells: ["Poultry", "Mediterranean", "Leghorn (best layer), Minorca"],
            noteAmber: "MHT-CET 2026 (21 April, Shift I) asked the best layer: Leghorn.",
            pyqExampleId: "4723ac8d-9743-4af5-ba91-2bc09b5c6679",
          },
          { cells: ["Poultry", "English", "Australorp"] },
          { cells: ["Poultry", "Indian", "Chittagong, Aseel, Brahma, Kadaknath"] },
        ],
      },
      pyqExampleId: "b53522cd-55e6-4370-8881-527ffe652d8f",
      selfCheckExample: {
        prompt: "A poultry farm loses birds to coccidiosis and, a month later, to bird flu. Name the kind of agent behind each disease.",
        steps: [
          "Coccidiosis is listed as a protozoan disease.",
          "Avian influenza (bird flu) is listed with the viral diseases.",
        ],
        answer: "Coccidiosis: a protozoan. Bird flu: a virus.",
      },
      practiceSet: [
        { prompt: "Name two exotic cow breeds used in Indian dairies.", answer: "Any two of: Jersey, Brown Swiss, Holstein" },
        { prompt: "Murrah and Mehsana are breeds of which animal?", answer: "Buffalo" },
        { prompt: "Name the English poultry breed given in the book.", answer: "Australorp" },
        { prompt: "Aspergillosis of poultry is caused by which kind of microbe?", answer: "A fungus" },
      ],
      traps: [
        {
          title: "Aseel and Kadaknath are Indian, not Asiatic",
          body: "The Asiatic group is only **Brahma, Cochin and Langshan**. Aseel, Kadaknath and Chittagong are **Indian** breeds, New Hampshire is **American** and Leghorn **Mediterranean**. Brahma is named in both the Asiatic and the Indian lists.",
        },
        {
          title: "Gir is a cow, Murrah is a buffalo",
          body: "An option such as \"Gir, Mehsana, Murrah\" mixes one cow with two buffaloes. Check every name in a group before you pick it.",
        },
        {
          title: "Ranikhet is the viral one",
          body: "In a which-is-viral question, coccidiosis (protozoan), enteritis (bacterial) and aspergillosis (fungal) are the distractors. **Ranikhet** is viral.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbef-apiculture",
      name: "Bee keeping: species, products and the three castes",
      intuition:
        "A hive has one mother, thousands of sterile daughters and a few sons. Whether a female egg becomes the mother or a worker depends only on what the larva is fed, and a son comes from an egg that was never fertilised.",
      definition:
        "**Apiculture** (bee keeping) is rearing honey bees for honey, wax, pollen, bee venom, **propolis (bee glue)** and **royal jelly**, and to pollinate crops. It is an old cottage industry. Hives in fields of sunflower, mustard, safflower, chilli, cabbage, cucumber, legumes and fruit trees raise both honey and crop yield.\n\n" +
        "The four honey bees of India:\n" +
        "- *Apis dorsata*: rock bee (wild bee).\n" +
        "- *Apis florea*: little bee.\n" +
        "- *Apis mellifera*: European bee.\n" +
        "- *Apis indica*: Indian bee.\n" +
        "- *A. mellifera* and *A. indica* suit bee keeping, so they are the **domesticated** species.\n\n" +
        "Equipment includes hive boxes with comb foundation sheets, a bee veil, smoker, bee brush, gloves, uncapping knife, swarm net, queen excluder and hive tool.",
      table: {
        columns: ["Caste", "How it forms", "What it is"],
        rows: [
          { cells: ["Queen", "Fertilised (diploid) egg; larva fed royal jelly all through", "Fertile female"] },
          {
            cells: ["Worker", "Fertilised (diploid) egg; larva given royal jelly only briefly, then pollen and honey", "Sterile female"],
            noteAmber: "MHT-CET 2026 (22 April, Shift II): whether a diploid egg becomes a fertile or a sterile female depends on the food, not on the sperm or the egg.",
            pyqExampleId: "74b04567-68ea-4bcb-bfda-cfb7d23d5086",
          },
          { cells: ["Drone", "Unfertilised (haploid) egg, by parthenogenesis", "Male"] },
        ],
      },
      pyqExampleId: "bc0120cc-cdeb-4d5d-8223-5bbaeb7f22a7",
      selfCheckExample: {
        prompt: "A hive loses its queen, but the comb still holds young larvae from fertilised eggs. How can the workers raise a new queen?",
        steps: [
          "A queen is a female, so she must come from a fertilised egg.",
          "What makes a female larva a queen is royal jelly through all its larval life.",
        ],
        answer: "They feed one young female larva on royal jelly throughout its growth, and it becomes a queen.",
      },
      practiceSet: [
        { prompt: "What is propolis?", answer: "Bee glue" },
        { prompt: "Which honey bee is called the rock bee?", answer: "*Apis dorsata*" },
        { prompt: "Name the honey bee called the little bee.", answer: "*Apis florea*" },
        { prompt: "Which two honey bee species are domesticated for bee keeping?", answer: "*Apis mellifera* and *Apis indica*" },
      ],
      traps: [
        {
          title: "Food, not sperm, decides queen or worker",
          body: "Both queen and worker come from **fertilised** eggs. The option \"the sperm which fertilises the egg\" sounds scientific but is wrong: the **food** the larva gets decides it.",
        },
        {
          title: "A drone has no father",
          body: "A drone grows from an **unfertilised** egg by **parthenogenesis**, so it is haploid. It does not come from a sperm, and royal jelly has nothing to do with it.",
        },
        {
          title: "Dorsata is not the Indian bee",
          body: "*Apis indica* is the Indian bee and *A. mellifera* the European bee. *A. dorsata* (rock bee) and *A. florea* (little bee) are the wrong options in a European and Indian question.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbef-fishery-silk",
      name: "Fisheries, sericulture and lac culture",
      intuition:
        "Fish questions come down to one test: does this fish live in fresh water or in the sea? Silk and lac questions turn on one plant each: mulberry for the silkworm, trees like babool for the lac insect.",
      definition:
        "**Fishery** deals with catching, processing, farming and marketing fish and other aquatic animals (prawns, lobsters, oysters, mussels, crabs). Its three divisions:\n" +
        "- **Inland:** fresh water (ponds, lakes, dams, rivers). Fish farming is possible only in fresh water.\n" +
        "- **Marine:** sea water, along India's coastline of about 7500 km.\n" +
        "- **Estuarine:** where a river meets the sea, for example the Sunderbans in West Bengal.\n" +
        "- Fish are kept from spoiling by chilling, freezing, freeze drying, sun drying, smoke drying, salting and canning.\n" +
        "- By-products: fish oil, fish meal, fertilizers, fish guano, fish glue and **isinglass**, used in paints, soaps, oils and medicine.\n\n" +
        "**Sericulture** is rearing silkworms for silk. The best silk, **mulberry silk**, comes from *Bombyx mori*; **tussar and eri silk** are of inferior quality. The quality and quantity of silk depend on the quality of the **mulberry leaves** the larvae eat. A little negligence can spoil the whole crop.\n\n" +
        "**Lac culture:** lac comes from the insect *Tachardia lacca*. The female's dermal glands secrete a pink resin as it feeds on twigs of ber, peepal, palas, kusum and **babool**; the resin hardens into lac. **Shellac** is its purified form, and India gives about 85% of the world's lac.",
      table: {
        columns: ["Common name", "Genus or species", "Water"],
        rows: [
          { cells: ["Rohu", "*Labeo rohita*", "Fresh water"] },
          { cells: ["Catla", "*Catla*", "Fresh water"] },
          { cells: ["Mrigal", "*Cirrhina mrigala*", "Fresh water"] },
          { cells: ["Bombay duck", "*Harpadon*", "Marine"] },
          {
            cells: ["Sardine", "*Sardinella*", "Marine"],
            noteAmber: "MHT-CET 2026 (22 April, Shift I) asked which is NOT a fresh water fish: sardine, beside rohu, catla and mrigala.",
            pyqExampleId: "1308de86-8fed-49e2-b9a7-d2a8c01ef939",
          },
          { cells: ["Mackerel", "*Rastrelliger*", "Marine"] },
          { cells: ["Pomfret", "*Stromateus*", "Marine"] },
        ],
      },
      pyqExampleId: "67862da5-828d-42b1-9dc1-f324c640757d",
      selfCheckExample: {
        prompt: "A coastal family salts and sun dries its catch of pomfret and mackerel. Which division of fishery is this, and name two other ways of keeping fish from spoiling.",
        steps: [
          "Pomfret and mackerel are sea fish, so this is marine fishery.",
          "The book's other preservation methods include chilling, freezing, freeze drying, smoke drying and canning.",
        ],
        answer: "Marine fishery; for example freezing and canning.",
      },
      practiceSet: [
        { prompt: "Which insect produces lac?", answer: "*Tachardia lacca*" },
        { prompt: "Name the silkworm that gives mulberry silk.", answer: "*Bombyx mori*" },
        { prompt: "Name three by-products of fisheries.", answer: "Any three of: fish oil, fish meal, fertilizers, fish guano, fish glue, isinglass" },
        { prompt: "Give an example of an estuary used for fishing in India.", answer: "The Sunderbans in West Bengal" },
      ],
      traps: [
        {
          title: "Mulberry for silk, babool for lac",
          body: "Babool is one of the trees the **lac insect** feeds on. The silkworm *Bombyx mori* feeds on **mulberry** leaves, and silk quality depends on them. A sericulture statement naming babool is the incorrect one.",
        },
        {
          title: "Catla is a fresh water carp",
          body: "Catla sits with rohu and mrigal among the **fresh water** carps. In a which-is-NOT-marine question, Harpadon, Sardinella and Rastrelliger are all sea fish, so **Catla** is the answer.",
        },
        {
          title: "Isinglass comes from fisheries",
          body: "**Isinglass** is a fish by-product. Do not pick sericulture, apiculture or poultry for it.",
        },
      ],
    },
  ],
};
