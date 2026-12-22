import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_BC_PROTECTION_NOTE: SubtopicNote = {
  subtopicName: "Biodiversity Conservation",
  title: "Biodiversity Conservation",
  oneLineDefinition:
    "We conserve biodiversity for direct goods, for ecosystem services and because every species has its own worth, either on site (hotspots, parks, reserves, sacred groves) or off site (zoos, gardens, seed banks).",
  whyItMatters:
    "4 questions, all from Bihar Board papers: three in 2025 and one in 2026. The MCQs ask the number of biosphere reserves in India, the animal of Kaziranga National Park and the narrowly utilitarian argument; the 2025 paper also set a 2-mark answer on sacred groves.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbbc-reasons",
      name: "Why conserve: the three arguments",
      intuition:
        "Nature pays us three ways: in things we can sell, in work it does for free, and in a value that has nothing to do with money.",
      definition:
        "- The reasons to conserve fall into three groups: **narrowly utilitarian**, **broadly utilitarian** and **ethical**.\n" +
        "- **Narrowly utilitarian:** the **direct economic benefits** people take from nature: food (cereals, pulses, fruits), firewood, fibre, building material, industrial products (tannins, lubricants, dyes, resins, perfumes) and medicines. Over **25 per cent** of the drugs sold in the world come from plants, and some **25,000** plant species are used in traditional medicine.\n" +
        "- **Bioprospecting** is the search through molecular, genetic and species-level diversity for products of economic value. Countries rich in biodiversity stand to gain most from it.\n" +
        "- **Broadly utilitarian:** biodiversity runs **ecosystem services**. The Amazon forest is thought to make about **20 per cent** of the oxygen in the air; bees, bumblebees, birds and bats carry out **pollination**; and nature gives **intangible pleasures** such as a walk in thick woods or a bulbul singing at dawn.\n" +
        "- **Ethical:** every plant, animal and microbe has an **intrinsic value**, even if it is of no use to us. We have a moral duty to care for them and hand them on to future generations.",
      table: {
        columns: ["Argument", "Core idea", "Example"],
        rows: [
          { cells: ["Narrowly utilitarian", "Direct goods with an economic value", "Food, firewood, fibre, dyes, plant medicines"] },
          { cells: ["Broadly utilitarian", "Free services of ecosystems", "Oxygen from forests, pollination, the pleasure of nature"] },
          { cells: ["Ethical", "Every species has its own worth", "A moral duty to pass living species on to future generations"] },
        ],
      },
      selfCheckExample: {
        prompt: "A farmer says wild bees pollinate her mustard crop for nothing, so the hedges where they nest must be kept. Which argument for conservation is she using?",
        steps: [
          "Pollination is a service the ecosystem provides, not a product taken out of it.",
          "Ecosystem services belong to the broadly utilitarian argument.",
        ],
        answer: "The broadly utilitarian argument",
      },
      practiceSet: [
        { prompt: "What is bioprospecting?", answer: "Exploring molecular, genetic and species-level diversity for products of economic importance" },
        { prompt: "Which argument says a species deserves protection even if it is of no use to us?", answer: "The ethical argument (intrinsic value)" },
        { prompt: "What share of the drugs sold worldwide comes from plants?", answer: "More than 25 per cent" },
      ],
      pyqExampleId: "88bf0719-cc85-4991-9ba8-c9a5f85c6b47",
      traps: [
        {
          title: "Goods are narrow, services are broad",
          body: "Anything taken out and used (timber, fibre, medicine) is narrowly utilitarian. Work nature does for us (oxygen, pollination) is broadly utilitarian.",
        },
        {
          title: "The ethical argument has no price",
          body: "The ethical argument rests on intrinsic value and moral duty. If an answer talks of money or services, it is one of the utilitarian arguments.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbbc-protected",
      name: "In situ protection: hotspots, parks and reserves",
      intuition:
        "To save one tiger, keep its whole forest: guard the home and every living thing in it is guarded too.",
      definition:
        "- **In situ (on site) conservation** protects a whole ecosystem where it stands, so its diversity is saved at every level: we save the entire forest to save the tiger.\n" +
        "- There is never enough money to save every species, so conservationists picked **biodiversity hotspots** for the strongest protection: regions with **very high species richness** and **high endemism**. First 25 were named, then nine more, making **34** in NCERT. They are also places where habitats are being lost fast.\n" +
        "- India has three of them: **Western Ghats and Sri Lanka**, **Indo-Burma** and the **Himalaya**. All hotspots together cover under 2 per cent of the earth's land, yet guarding them strictly could cut ongoing mass extinctions by almost 30 per cent.\n" +
        "- In India, rich and unique areas are protected by law as **biosphere reserves, national parks and wildlife sanctuaries**. NCERT prints 14 biosphere reserves, 90 national parks and 448 sanctuaries; the number of biosphere reserves has since grown to **18**.\n" +
        "- National parks are often known for one animal: **Kaziranga** (Assam) for the **one-horned rhinoceros**, **Gir** (Gujarat) for the **Asiatic lion**, the **Sundarbans** (West Bengal) for the Bengal tiger, and **Valmiki** (Bihar) for its tigers.",
      table: {
        columns: ["Protected area", "Known for"],
        rows: [
          { cells: ["Kaziranga National Park, Assam", "One-horned rhinoceros"] },
          { cells: ["Gir National Park, Gujarat", "Asiatic lion"] },
          { cells: ["Sundarbans, West Bengal", "Bengal tiger in a mangrove forest"] },
          { cells: ["Valmiki National Park, Bihar", "Tigers"] },
          {
            cells: ["Biosphere reserves in India", "18 today (NCERT prints 14)"],
            pyqExampleId: "0815a1a4-dc87-4520-b61f-38e920b5c0e7",
            noteAmber: "Board 2025 asked the number with options 10, 18, 23 and 41. NCERT's 14 was not offered, so 18 is the answer.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A state plans to guard a whole hill forest, with its leopards, deer, orchids and streams, where it already stands. Is this in situ or ex situ conservation, and what does it protect?",
        steps: [
          "The forest is protected in its own place, so this is in situ (on site) conservation.",
          "Guarding the whole ecosystem protects its diversity at every level.",
        ],
        answer: "In situ conservation; it protects the whole ecosystem and every species in it",
      },
      practiceSet: [
        { prompt: "Name the three biodiversity hotspots that cover India's richest regions.", answer: "Western Ghats and Sri Lanka, Indo-Burma, and the Himalaya" },
        { prompt: "What share of the earth's land do all the biodiversity hotspots cover together?", answer: "Less than 2 per cent" },
      ],
      pyqExampleId: "83939fa7-8787-4352-8cbe-6f35c530b5fa",
      traps: [
        {
          title: "Kaziranga has tigers too, but it is the rhino park",
          body: "Kaziranga also shelters tigers, yet it is famous for the one-horned rhinoceros. When asked what the park is related to, pick the rhinoceros.",
        },
        {
          title: "A hotspot needs both marks",
          body: "High species richness alone does not make a hotspot. It also needs a high degree of endemism, species found nowhere else.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbbc-groves",
      name: "Sacred groves and ex situ conservation",
      intuition:
        "Some forests were kept safe by faith long before any law, and some species are now kept safe away from home, in zoos, gardens and freezers.",
      definition:
        "- **Sacred groves** are patches of forest that local people set aside for religious and cultural reasons. Every tree and animal in them is worshipped and given **total protection**, so they are a form of **in situ** conservation.\n" +
        "- They are found in the **Khasi and Jaintia Hills** (Meghalaya), the **Aravalli Hills** (Rajasthan), the **Western Ghats** of Karnataka and Maharashtra, and the **Sarguja, Chanda and Bastar** areas of Madhya Pradesh. In Meghalaya they are the **last refuges** of many rare and threatened plants.\n" +
        "- **Ex situ (off site) conservation** takes a threatened plant or animal out of its natural home and cares for it in a special setting: **zoological parks, botanical gardens and wildlife safari parks**. Some animals extinct in the wild live on only in zoos.\n" +
        "- Newer ex situ methods: **cryopreservation** keeps the gametes of threatened species alive and fertile for long periods, eggs can be fertilised **in vitro**, plants can be raised by **tissue culture**, and **seed banks** store the seeds of many strains of crop plants.\n" +
        "- Nations act together too: the **Earth Summit** (Convention on Biological Diversity) at **Rio de Janeiro in 1992**, and the **World Summit on Sustainable Development** at **Johannesburg in 2002**, where 190 countries pledged to cut the rate of biodiversity loss by 2010.",
      table: {
        columns: ["Method", "In situ or ex situ"],
        rows: [
          { cells: ["Sacred groves", "In situ"] },
          { cells: ["National parks, sanctuaries, biosphere reserves", "In situ"] },
          { cells: ["Zoological parks, botanical gardens, safari parks", "Ex situ"] },
          { cells: ["Seed banks and cryopreserved gametes", "Ex situ"] },
        ],
      },
      selfCheckExample: {
        prompt: "Seeds of a rare local rice strain are dried and stored at a very low temperature in a gene bank far from the fields where it grew. Is this in situ or ex situ conservation?",
        steps: [
          "The seeds have been taken out of their natural home.",
          "Keeping material away from its habitat in a special setting is ex situ conservation.",
        ],
        answer: "Ex situ conservation (a seed bank)",
      },
      practiceSet: [
        { prompt: "What does cryopreservation allow for threatened species?", answer: "Their gametes can be kept alive and fertile for long periods" },
        { prompt: "Where and in which year was the Earth Summit on biodiversity held?", answer: "Rio de Janeiro, 1992" },
      ],
      pyqExampleId: "421b584b-5860-49df-b2c2-6b56c1ba519f",
      traps: [
        {
          title: "Sacred groves are in situ",
          body: "A sacred grove protects a forest where it stands, so it is in situ conservation, even though local people, not the government, look after it.",
        },
        {
          title: "Define, then name a place",
          body: "A 2-mark answer on sacred groves needs what they are and why they are protected, plus at least one place, such as the Khasi and Jaintia Hills of Meghalaya.",
        },
      ],
    },
  ],
};
