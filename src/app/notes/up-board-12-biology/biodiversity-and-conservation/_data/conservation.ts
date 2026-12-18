import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_BC_CONSERVATION_NOTE: SubtopicNote = {
  subtopicName: "Biodiversity Conservation",
  title: "Biodiversity Conservation",
  oneLineDefinition:
    "Biodiversity is conserved for narrowly utilitarian, broadly utilitarian and ethical reasons, in situ (hotspots, protected areas, sacred groves) and ex situ (zoos, gardens, seed banks, cryopreservation).",
  whyItMatters:
    "25 UP Board questions, the most in this chapter, twelve of them in 2023. Biodiversity hotspots are asked eight times (what they are, and two examples). The board also asks in situ and ex situ conservation, biosphere reserves and national parks, government steps to protect wildlife, endangered species, and essays on what biodiversity is and how to conserve it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbbc-levels",
      name: "Biodiversity and its three levels",
      intuition:
        "Biodiversity is the variety of life, and it can be counted at three levels: the differences within one species, the number of species in a place, and the number of different kinds of ecosystem in a region.",
      definition:
        "- **Biodiversity** is the term popularised by the sociobiologist **Edward Wilson** to describe the combined diversity at all levels of biological organisation.\n" +
        "- **Genetic diversity**: a single species can show high diversity at the genetic level over its range. The medicinal plant **Rauwolfia vomitoria** of different Himalayan ranges varies in the potency and concentration of its active chemical, **reserpine**. India has more than **50,000** genetically different strains of rice and **1,000** varieties of mango.\n" +
        "- **Species diversity**: diversity at the species level. The **Western Ghats** have a greater amphibian species diversity than the Eastern Ghats.\n" +
        "- **Ecological diversity**: diversity at the ecosystem level. India, with its deserts, rain forests, mangroves, coral reefs, wetlands, estuaries and alpine meadows, has a greater ecosystem diversity than a Scandinavian country like Norway.",
      table: {
        columns: ["Level", "What varies", "Example"],
        rows: [
          { cells: ["Genetic diversity", "Genes within one species", "Rauwolfia vomitoria (reserpine); rice and mango varieties"] },
          { cells: ["Species diversity", "Number of species in an area", "Amphibians: Western Ghats more than Eastern Ghats"] },
          { cells: ["Ecological diversity", "Kinds of ecosystems in a region", "India more than Norway"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two populations of the same wheat species give grains of different protein content. Which level of biodiversity does this show?",
        steps: [
          "Both belong to one species, so the difference is within a species.",
          "Variation within a species is genetic diversity.",
        ],
        answer: "Genetic diversity",
      },
      practiceSet: [
        { prompt: "Who popularised the term biodiversity?", answer: "Edward Wilson" },
        { prompt: "Name the three levels of biodiversity.", answer: "Genetic, species and ecological diversity" },
        { prompt: "Which chemical varies in Rauwolfia vomitoria across the Himalayas?", answer: "Reserpine" },
      ],
      pyqExampleId: "02b7c17a-9603-4716-aff9-987bfabc0071",
      traps: [
        {
          title: "Varieties of one species are genetic diversity",
          body: "Strains of rice or varieties of mango are all one species. Their differences are genetic diversity, not species diversity.",
        },
        {
          title: "Ecological diversity counts ecosystems",
          body: "Ecological diversity is about how many kinds of ecosystem a region has, not how many species live in one of them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbbc-why",
      name: "Why conserve biodiversity",
      intuition:
        "Nature gives us goods we can sell, services we cannot easily pay for, and other species have a value of their own.",
      definition:
        "- The reasons fall into three groups: **narrowly utilitarian**, **broadly utilitarian** and **ethical**.\n" +
        "- **Narrowly utilitarian:** direct economic benefits: food (cereals, pulses, fruits), firewood, fibre, construction material, industrial products (tannins, lubricants, dyes, resins, perfumes) and medicines. **More than 25 per cent** of drugs sold worldwide come from plants, and **25,000** plant species contribute to traditional medicines.\n" +
        "- **Bioprospecting** is exploring molecular, genetic and species-level diversity for **products of economic importance**; nations rich in biodiversity can expect enormous benefits from it.\n" +
        "- **Broadly utilitarian:** biodiversity plays a major role in **ecosystem services**. The Amazon forest produces about **20 per cent** of the oxygen in the atmosphere; **pollination** by bees, bumblebees, birds and bats; and **intangible benefits**: the aesthetic pleasure of walking through woods, spring flowers, a bulbul's song.\n" +
        "- **Ethical:** every species has an **intrinsic value**, even with no economic value to us. We have a moral duty to care for their well-being and pass on our biological legacy to future generations.",
      table: {
        columns: ["Argument", "Example NCERT gives"],
        rows: [
          { cells: ["Narrowly utilitarian", "Food, fibre, firewood, industrial products, and more than 25 per cent of drugs"] },
          {
            cells: ["Broadly utilitarian", "Oxygen from the Amazon, pollination, aesthetic pleasures"],
          },
          {
            cells: ["Ethical", "Every species has an intrinsic value; a moral duty to future generations"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A villager says, 'This forest gives us honey, firewood and medicines, so we must protect it.' Which argument for conservation is this?",
        steps: [
          "Honey, firewood and medicines are direct economic benefits.",
          "Direct benefits are the narrowly utilitarian argument.",
        ],
        answer: "The narrowly utilitarian argument",
      },
      practiceSet: [
        { prompt: "What share of atmospheric oxygen does NCERT say the Amazon forest produces?", answer: "About 20 per cent" },
        { prompt: "Name two intangible benefits of nature.", answer: "Any two: the pleasure of walking through woods, watching spring flowers, waking to a bulbul's song" },
      ],
      pyqExampleId: "ace2cc01-2898-489c-9284-e758c784d209",
      traps: [
        {
          title: "Services are broadly utilitarian",
          body: "Oxygen production, pollination and aesthetic pleasure are ecosystem services: the broadly utilitarian argument, not the narrowly utilitarian one.",
        },
        {
          title: "Medicines are narrowly utilitarian",
          body: "Drugs from plants are a direct economic benefit: more than 25 per cent of drugs sold worldwide come from plants, an example of the narrowly utilitarian argument.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbbc-insitu",
      name: "In situ conservation: hotspots, protected areas, sacred groves",
      intuition:
        "Save the whole forest to save the tiger: protect the place, and everything in it is protected.",
      definition:
        "- **In situ (on site) conservation** protects the whole ecosystem, so its biodiversity at all levels is protected: **we save the entire forest to save the tiger**.\n" +
        "- Species needing rescue far exceed the resources, so conservationists identified **biodiversity hotspots** for maximum protection: regions with **very high species richness** and a **high degree of endemism** (species confined to that region). Initially **25** were identified; nine more brought the total to **34**. Hotspots are also regions of accelerated habitat loss.\n" +
        "- Three hotspots cover India's richest regions: **Western Ghats and Sri Lanka, Indo-Burma, and Himalaya**.\n" +
        "- All hotspots together cover **less than 2 per cent** of the earth's land area but hold very many species; strict protection could reduce ongoing mass extinctions by **almost 30 per cent**.\n" +
        "- In India, unique regions are legally protected as **biosphere reserves, national parks and sanctuaries**: **14** biosphere reserves, **90** national parks and **448** wildlife sanctuaries.\n" +
        "- Laws and projects: the **Wildlife (Protection) Act, 1972**, and projects such as **Project Tiger (1973)** protect endangered species and their habitats.\n" +
        "- **Sacred groves**: tracts of forest set aside by religious and cultural tradition, whose trees and wildlife are given total protection. They are found in the **Khasi and Jaintia Hills** (Meghalaya), the **Aravalli Hills** (Rajasthan), the **Western Ghats** of Karnataka and Maharashtra, and the **Sarguja, Chanda and Bastar** areas of Madhya Pradesh. In Meghalaya they are the last refuges for many rare and threatened plants.",
      table: {
        columns: ["In situ measure", "In India"],
        rows: [
          {
            cells: ["Biodiversity hotspots", "Western Ghats and Sri Lanka, Indo-Burma, Himalaya"],
          },
          { cells: ["Protected areas", "14 biosphere reserves, 90 national parks, 448 wildlife sanctuaries"] },
          {
            cells: ["Sacred groves", "Khasi and Jaintia Hills (Meghalaya), Aravalli Hills, Western Ghats, Sarguja, Chanda, Bastar"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Hotspots cover under 2 per cent of the land. Why is protecting them still worth so much?",
        steps: [
          "Hotspots hold extremely high numbers of species, many found nowhere else.",
          "Strict protection could reduce ongoing mass extinctions by almost 30 per cent.",
        ],
        answer: "They hold very many species, so protecting them could cut ongoing extinctions by almost 30 per cent",
      },
      practiceSet: [
        { prompt: "How many biodiversity hotspots are there in the world?", answer: "34" },
        { prompt: "What is endemism?", answer: "Species confined to a region and not found anywhere else" },
      ],
      pyqExampleId: "39133325-3b73-449a-8245-8889aba3858e",
      traps: [
        {
          title: "34 hotspots, three in India",
          body: "25 were identified first and nine added, making 34. Three of them cover India's richest regions.",
        },
        {
          title: "Sacred groves are spread across India",
          body: "Sacred groves are found in Meghalaya, Rajasthan, Karnataka, Maharashtra and Madhya Pradesh; in Meghalaya they are the last refuges for a large number of rare and threatened plants.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbbc-exsitu",
      name: "Ex situ conservation and international efforts",
      intuition:
        "When a species cannot survive where it lives, take it, or its seeds and gametes, somewhere safe.",
      definition:
        "- **Ex situ (off site) conservation** is the desirable approach when an animal or plant is **endangered or threatened** and needs urgent measures.\n" +
        "- Threatened animals and plants are taken out of their natural habitat and placed in **special settings** where they are protected and cared for: **zoological parks, botanical gardens and wildlife safari parks**. Many animals extinct in the wild survive in zoological parks.\n" +
        "- Advanced methods: **gametes** of threatened species preserved viable and fertile for long periods by **cryopreservation**; eggs **fertilised in vitro**; plants propagated by **tissue culture**; seeds of genetic strains of commercially important plants kept in **seed banks**.\n" +
        "- Biodiversity knows no political boundaries. The **Convention on Biological Diversity ('The Earth Summit')** at **Rio de Janeiro in 1992** called on all nations to conserve biodiversity and use its benefits sustainably. At the **World Summit on Sustainable Development**, **Johannesburg, 2002**, **190 countries** pledged a significant reduction in the rate of biodiversity loss by 2010.",
      table: {
        columns: ["Setting or event", "What it does"],
        rows: [
          {
            cells: ["Zoological parks", "Keep animals that are extinct in the wild"],
          },
          { cells: ["Botanical gardens, wildlife safari parks", "Protect and care for threatened plants and animals"] },
          { cells: ["Earth Summit, Rio de Janeiro, 1992", "Called on all nations to conserve biodiversity"] },
          { cells: ["World Summit, Johannesburg, 2002", "190 countries pledged to cut the rate of loss by 2010"] },
        ],
      },
      selfCheckExample: {
        prompt: "In 2002, 190 countries pledged to bring about a significant reduction in the rate of biodiversity loss by 2010. At which meeting was this pledge made, and in which city?",
        steps: [
          "The pledge followed the 1992 Earth Summit at Rio de Janeiro.",
          "It was made at the World Summit on Sustainable Development, held in Johannesburg, South Africa.",
        ],
        answer: "The World Summit on Sustainable Development, Johannesburg",
      },
      practiceSet: [
        { prompt: "Where and when was the Earth Summit held?", answer: "Rio de Janeiro, 1992" },
        { prompt: "When is ex situ conservation the desirable approach?", answer: "When a species is endangered or threatened and needs urgent measures" },
      ],
      pyqExampleId: "ef0c1be6-f242-405c-a96a-8e73b4680461",
      traps: [
        {
          title: "Sacred groves are in situ",
          body: "Sacred groves protect species where they live, so they are in situ. Zoos, botanical gardens and seed banks are ex situ.",
        },
        {
          title: "Rio 1992, Johannesburg 2002",
          body: "The Earth Summit was at Rio de Janeiro in 1992; the World Summit on Sustainable Development at Johannesburg in 2002.",
        },
      ],
    },
  ],
};
