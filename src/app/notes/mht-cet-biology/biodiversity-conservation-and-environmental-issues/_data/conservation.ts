import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BC_CONSERVATION_NOTE: SubtopicNote = {
  subtopicName: "Conservation of Biodiversity",
  title: "Conservation of Biodiversity: Reasons, In Situ, Ex Situ and IUCN",
  oneLineDefinition:
    "Why we conserve (narrowly utilitarian, broadly utilitarian, ethical), protection at home in parks, reserves and sacred groves, protection away from home in zoos and seed banks, and the IUCN Red List categories.",
  whyItMatters:
    "7 questions: three from 2025 and four from 2026. They ask the narrowly utilitarian reasons, India's count of national parks, biosphere reserves and sanctuaries, the sacred grove regions, the Pawra tribals' corn, what is NOT traditional knowledge, which method is NOT a modern ex situ technique, and the IUCN categories by percentage decline.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbc-reasons",
      name: "Why conserve: three kinds of reason",
      intuition:
        "Ask what nature does for you. Some gifts you can hold and sell (timber, medicine, perfume). Some you never pay for but cannot live without (oxygen, bees on crops). And some people say we owe other living things a place on earth whether or not they are useful.",
      definition:
        "- **Narrowly utilitarian:** direct material benefits. Food, clothes and shelter; **industrial products** such as **resins, tannins** and perfume bases; aesthetic uses in ornaments; and **medicinal use** of plants and animals, which makes up **25%** of the global medicine market (about 25,000 species are used by tribals as traditional medicine). **Bioprospecting** is the systematic search in nature for new chemicals, genes, organisms and other valuable products.\n" +
        "- **Broadly utilitarian:** services nature gives free: the **oxygen** we breathe (the Amazon forest is estimated to give about 20% of the earth's oxygen), **pollination** and **seed dispersal** by animals, and recreation.\n" +
        "- **Ethical:** all living beings have an **equal right to survive**, whatever their economic use, because we share the earth with them.",
      table: {
        columns: ["Reason", "What it covers", "Book examples"],
        rows: [
          { cells: ["Narrowly utilitarian", "Products we use directly", "Food, resins, tannins, perfume base, medicines"] },
          { cells: ["Broadly utilitarian", "Free ecosystem services", "Oxygen, pollination, seed dispersal, recreation"] },
          { cells: ["Ethical", "Duty to other life", "Equal right of every species to survive"] },
        ],
      },
      pyqExampleId: "ff201088-a771-4764-b1f4-23963b7db76d",
      selfCheckExample: {
        prompt: "Sort these into the three reasons: honey bees pollinating a mango orchard; a perfume made from a forest plant; the belief that frogs have a right to live.",
        steps: [
          "Pollination is a free service, so it is broadly utilitarian.",
          "Perfume is a product we use directly, so it is narrowly utilitarian.",
          "A right to live, whatever the use, is an ethical reason.",
        ],
        answer: "Bees: broadly utilitarian; perfume: narrowly utilitarian; frogs' right to live: ethical.",
      },
      practiceSet: [
        { prompt: "What share of the global medicine market comes from plants and animals?", answer: "25%" },
        { prompt: "What is bioprospecting?", answer: "A systematic search in nature for new chemicals, genes, organisms and other valuable products" },
        { prompt: "Is seed dispersal by birds a narrowly or a broadly utilitarian reason?", answer: "Broadly utilitarian" },
        { prompt: "About what share of the earth's oxygen does the Amazon forest give?", answer: "About 20%" },
      ],
      traps: [
        {
          title: "Pollination is broad, not narrow",
          body: "Pollination feels like a direct benefit to farmers, so students add it to the narrowly utilitarian list. It is a free service: **broadly utilitarian**. The narrow list is products: resins, tannins, medicines.",
        },
        {
          title: "Equal right to survive is ethical",
          body: "An option that puts 'equal right of survival' with industrial products is wrong. That reason is **ethical**, not utilitarian at all.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbc-protected-areas",
      name: "In situ conservation and India's protected areas",
      intuition:
        "Protect the home and the family inside is protected too. Declaring a forest a tiger reserve saves the tiger together with the deer it hunts and the trees the deer eat. That is why the book calls conservation at home the most appropriate method.",
      definition:
        "- **In situ conservation** is conservation '**at home**': protecting an organism by protecting its **natural habitat**, as when **Kanha** forest was declared a tiger reserve. It is the **most appropriate** method.\n" +
        "- It includes the **hotspots** and the network of protected areas. India has **14 biosphere reserves**, **90 national parks** and **448 wildlife sanctuaries**; Maharashtra has 5 national parks and 11 sanctuaries.\n" +
        "- It also includes keeping **traditional varieties** in farming and horticulture (next concept).",
      table: {
        columns: ["Item in India", "Number given in the book"],
        rows: [
          { cells: ["National parks", "90"] },
          { cells: ["Wildlife sanctuaries", "448"] },
          { cells: ["Biosphere reserves", "14"] },
          { cells: ["Varieties of mango", "About 1000"] },
          { cells: ["Biodiversity hotspots", "4"] },
        ],
      },
      pyqExampleId: "fc8e3ac3-4281-4441-ae72-e5bd446e80cb",
      selfCheckExample: {
        prompt: "By the book, Maharashtra has 5 national parks and 11 wildlife sanctuaries. How many protected areas of these two kinds does it have, and how many more sanctuaries than parks?",
        steps: [
          "Together: 5 + 11 = 16.",
          "Difference: 11 − 5 = 6.",
        ],
        answer: "16 protected areas of the two kinds; 6 more sanctuaries than national parks.",
      },
      practiceSet: [
        { prompt: "What does in situ conservation mean?", answer: "Protecting a species by protecting its natural habitat, conservation at home" },
        { prompt: "Is a biosphere reserve an example of in situ or ex situ conservation?", answer: "In situ" },
        { prompt: "Which forest does the book give as a tiger reserve example?", answer: "Kanha" },
        { prompt: "Why does the book call in situ conservation the most appropriate method?", answer: "Protecting the habitat protects the species together with everything it depends on" },
      ],
      traps: [
        {
          title: "Do not swap 90 and 448",
          body: "In a match question the two big numbers trap students. **National parks are fewer (90); wildlife sanctuaries are more (448).** Biosphere reserves are the smallest count, 14.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbc-sacred-groves",
      name: "Sacred groves and traditional knowledge",
      intuition:
        "Long before any law, villages set aside patches of forest for a deity and let no one cut even a branch. Tribal farmers kept sowing the old coloured corn their grandparents grew. Both are conservation at home, carried by tradition.",
      definition:
        "- **Sacred groves** are stretches of forest set aside and protected in the name of a deity. Tribals do not allow even one branch to be cut, so they are the only refuge for some endangered plants and animals.\n" +
        "- They are found in the **Khasi and Jaintia hills (Meghalaya)**, the **Western Ghats of Maharashtra and Karnataka**, the **Aravalli hills of Rajasthan**, and the **Bastar, Chanda and Sarguja** areas, which the book places in Madhya Pradesh.\n" +
        "- In Maharashtra, the **Pawra tribals of the Satpuda hills** have kept varieties of **corn with different coloured kernels** in their farms.\n" +
        "- **Traditional knowledge** passed down the generations covers farming practices, conservation of biological diversity and useful medicines. Modern tools such as **genetically engineered microbes for oil spills** are biotechnology, not traditional knowledge.",
      table: {
        columns: ["Practice", "Where", "What it saves"],
        rows: [
          {
            cells: ["Sacred groves", "Khasi and Jaintia hills, Meghalaya", "Forest patches and their endangered species"],
            noteAmber: "24 April 2026 Shift I: of five regions, Ladakh was the one not on the sacred grove list.",
            pyqExampleId: "150dfa36-d5ee-4ff7-b65b-c68d9b64b74f",
          },
          { cells: ["Sacred groves", "Western Ghats of Maharashtra and Karnataka", "Forest patches and their endangered species"] },
          { cells: ["Sacred groves", "Aravalli hills, Rajasthan; Bastar, Chanda and Sarguja", "Forest patches and their endangered species"] },
          { cells: ["Traditional farming", "Pawra tribals, Satpuda hills, Maharashtra", "Corn with different coloured kernels"] },
          {
            cells: ["Traditional knowledge", "Passed down in communities", "Farming practices, conservation, medicines"],
            noteAmber: "9 April 2025 Shift I: engineered microbes that clean oil spills were the option that is NOT traditional knowledge.",
            pyqExampleId: "5e781196-b81b-47e7-8465-a2a021fc7aa4",
          },
        ],
      },
      pyqExampleId: "d1699dd0-8cce-4292-9ad9-9bf9a9701889",
      selfCheckExample: {
        prompt: "Which one of these is NOT a sacred grove region named in the book: Aravalli hills, Khasi hills, Rann of Kutch, Western Ghats of Karnataka?",
        steps: [
          "The book lists the Khasi and Jaintia hills, the Western Ghats of Maharashtra and Karnataka, the Aravalli hills, and Bastar, Chanda and Sarguja.",
          "The Rann of Kutch is not on that list.",
        ],
        answer: "The Rann of Kutch.",
      },
      practiceSet: [
        { prompt: "What is a sacred grove?", answer: "A stretch of forest set aside and protected in the name of a deity" },
        { prompt: "Which hills of Meghalaya have sacred groves?", answer: "The Khasi and Jaintia hills" },
        { prompt: "Why are sacred groves the only refuge for some endangered species?", answer: "Tribals do not allow even one branch of a tree in them to be cut" },
        { prompt: "Is keeping traditional crop varieties in farms in situ or ex situ conservation?", answer: "In situ" },
      ],
      traps: [
        {
          title: "Coloured corn, not a modern crop",
          body: "Options like Flavr Savr tomato or golden mustard are products of modern breeding and genetic engineering. The **Pawra** tribals keep **corn with different coloured kernels**.",
        },
        {
          title: "A cold desert is not on the list",
          body: "When five regions are given, **Ladakh** is the odd one out; the other four are the book's sacred grove regions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbc-ex-situ",
      name: "Ex situ conservation",
      intuition:
        "When a species is almost gone, waiting for its forest to recover is too slow. So we take some of it into safe keeping: a breeding centre, a seed bank, or a freezer of sperm and eggs, away from the wild.",
      definition:
        "- **Ex situ conservation** protects living beings **away from their natural habitat**, in special settings. It is used when a species is critically endangered.\n" +
        "- Places: **wildlife safari parks**, **zoological parks** and **botanical gardens**. Animals that have fallen in number are bred in captivity, as at the **crocodile bank of Chennai**.\n" +
        "- **Seed banks** keep wild varieties of food grains and vegetables. **Rahibai Popere**, the 'seed mother' of Maharashtra from Ahmednagar district, runs a seed bank of 54 crops and 116 varieties.\n" +
        "- The book's **modern techniques** are **tissue culture**, **in vitro fertilization of eggs** and **cryopreservation of gametes** (storage at −196 °C).",
      table: {
        columns: ["Method", "What it keeps", "Book example"],
        rows: [
          { cells: ["Zoological parks, safari parks", "Live animals out of the wild", "Captive breeding at the crocodile bank, Chennai"] },
          { cells: ["Botanical gardens", "Live plants out of the wild", "Garden collections"] },
          { cells: ["Seed banks", "Wild varieties of grains and vegetables", "Rahibai Popere's seed bank, 54 crops and 116 varieties"] },
          { cells: ["Modern techniques", "Gametes, eggs, tissue of endangered species", "Tissue culture, in vitro fertilization, cryopreservation at −196 °C"] },
        ],
      },
      pyqExampleId: "4f356fd3-312c-427b-b220-0250de37866e",
      selfCheckExample: {
        prompt: "Classify each as in situ or ex situ: a tiger reserve, a frozen store of a rare deer's sperm, a botanical garden, a sacred grove.",
        steps: [
          "The tiger reserve and the sacred grove keep species in their own habitat: in situ.",
          "The sperm store and the botanical garden keep them away from their habitat: ex situ.",
        ],
        answer: "In situ: tiger reserve, sacred grove. Ex situ: frozen sperm store, botanical garden.",
      },
      practiceSet: [
        { prompt: "At what temperature are gametes cryopreserved?", answer: "−196 °C" },
        { prompt: "Give one example of captive breeding from the book.", answer: "The crocodile bank of Chennai" },
        { prompt: "What does a seed bank keep?", answer: "Wild varieties of food grains and vegetables" },
        { prompt: "Who is called the seed mother of Maharashtra?", answer: "Rahibai Popere of Ahmednagar district" },
      ],
      traps: [
        {
          title: "Seed banks are ex situ, but not one of the 'modern techniques'",
          body: "The book describes seed banks first and then names the **modern** techniques separately: **tissue culture, in vitro fertilization and cryopreservation**. In an 'EXCEPT' question on modern techniques, **seed banks** is the answer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbc-iucn",
      name: "IUCN Red List categories",
      intuition:
        "The Red List is a ladder of danger. At the bottom are species doing fine; each step up means fewer left and a faster fall, until the top steps, where a species survives only in a zoo or not at all. The middle steps are told apart by how fast numbers fell over ten years.",
      definition:
        "The **IUCN** (International Union for Conservation of Nature and Natural Resources) keeps the **Red Data Book (Red List)**. It uses five measures of risk: rate of population decline, geographic range, small population size, a very small or restricted population, and a quantitative analysis of the chance of extinction in the wild.\n\n" +
        "- A species is **endangered** in general speech when its numbers start dwindling, and **extinct** when it is totally gone from earth, like the dinosaurs.\n" +
        "- **Endangered (EN):** a fall of **50 to more than 70%**; **Vulnerable (VU):** a fall of **30 to more than 50%**, each over the previous 10 years or three generations.",
      table: {
        columns: ["Category", "Code", "Meaning"],
        rows: [
          { cells: ["Extinct", "EX", "Last individual has died or is not recorded"] },
          { cells: ["Extinct in the Wild", "EW", "Survives only in captivity"] },
          { cells: ["Critically Endangered", "CR", "Extremely high risk; very few left (the book says 50)"] },
          { cells: ["Endangered", "EN", "Very high risk; fall of 50 to more than 70% in 10 years"] },
          { cells: ["Vulnerable", "VU", "Very high risk; fall of 30 to more than 50% in 10 years"] },
          { cells: ["Near Threatened", "NT", "May meet the threatened criteria in the near future"] },
          { cells: ["Least Concern", "LC", "Widespread and abundant after careful assessment"] },
          { cells: ["Data Deficient", "DD", "Data on its risk of extinction are lacking"] },
          { cells: ["Not Evaluated", "NE", "Not assessed; nearly 1.9 million described species"] },
        ],
      },
      pyqExampleId: "d08f152f-1fd3-4420-9f3a-255efe7ce066",
      selfCheckExample: {
        prompt: "A frog's population fell from 2000 to 800 over the last ten years. By the percentage rule, is it endangered or vulnerable?",
        steps: [
          "Fall = 2000 − 800 = 1200.",
          "Percentage fall = 1200 ÷ 2000 × 100 = 60%.",
          "50 to more than 70% is the endangered band; 30 to 50% is vulnerable.",
        ],
        answer: "Endangered (a 60% fall).",
      },
      practiceSet: [
        { prompt: "Which category holds species that survive only in captivity?", answer: "Extinct in the Wild (EW)" },
        { prompt: "What is the IUCN's list of conservation status called?", answer: "The Red Data Book, or Red List" },
        { prompt: "Which category holds the described species the IUCN has not yet assessed?", answer: "Not Evaluated (NE)" },
        { prompt: "A population fell by 40% in ten years. Which category is it?", answer: "Vulnerable (VU)" },
      ],
      traps: [
        {
          title: "50 to 70 is endangered; 30 to 50 is vulnerable",
          body: "The two bands are easy to swap in a match question. The **bigger** fall (50 to 70%) is **Endangered**; the smaller one (30 to 50%) is **Vulnerable**.",
        },
        {
          title: "Least Concern means abundant",
          body: "'Least concern' sounds like a mild warning, so it gets matched with 'may become threatened'. That is **Near Threatened**. Least Concern is for species that are **widespread and abundant**.",
        },
      ],
    },
  ],
};
